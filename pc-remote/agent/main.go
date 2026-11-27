package main

import (
	_ "embed"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"flag"
	"fmt"
	"io"
	"log"
	"net"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"

	qrcode "github.com/skip2/go-qrcode"
)

const version = "3.6.0"

type config struct {
	Code   string `json:"code"`
	Name   string `json:"name"`
	Port   int    `json:"port"`
	Ntfy   string `json:"ntfy"`
	Tunnel bool   `json:"tunnel"`
}

type cfgStore struct {
	mu sync.Mutex
	c  config
}

var cfg cfgStore

func (s *cfgStore) get() config  { s.mu.Lock(); defer s.mu.Unlock(); return s.c }
func (s *cfgStore) path() string { return filepath.Join(dataDir(), "config.json") }
func (s *cfgStore) load() {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.c = config{Port: 47600, Ntfy: "https://ntfy.sh", Tunnel: true}
	if b, err := os.ReadFile(s.path()); err == nil {
		json.Unmarshal(b, &s.c)
	}
	changed := false
	if len(normalizeCode(s.c.Code)) != 16 {
		s.c.Code = newCode()
		changed = true
	}
	if s.c.Name == "" {
		s.c.Name, _ = os.Hostname()
		changed = true
	}
	if s.c.Port == 0 {
		s.c.Port = 47600
	}
	if s.c.Ntfy == "" {
		s.c.Ntfy = "https://ntfy.sh"
	}
	if changed {
		s.saveLocked()
	}
}
func (s *cfgStore) saveLocked() {
	b, _ := json.MarshalIndent(s.c, "", "  ")
	os.WriteFile(s.path(), b, 0o600)
}
func (s *cfgStore) update(fn func(*config)) {
	s.mu.Lock()
	fn(&s.c)
	s.saveLocked()
	s.mu.Unlock()
}

func lanAddrs() []string {
	out := []string{}
	addrs, _ := net.InterfaceAddrs()
	port := cfg.get().Port
	for _, a := range addrs {
		ipn, ok := a.(*net.IPNet)
		if !ok {
			continue
		}
		ip := ipn.IP.To4()
		if ip == nil || ip.IsLoopback() || ip.IsLinkLocalUnicast() || !ip.IsPrivate() {
			continue
		}
		out = append(out, fmt.Sprintf("%s:%d", ip, port))
	}
	return out
}

func pairLink() string {
	c := cfg.get()
	return "pcremote://pair?k=pc&c=" + c.Code + "&n=" + url.QueryEscape(c.Name) + "&h=" + strings.Join(lanAddrs(), ",")
}

//go:embed dashboard.html
var dashboardHTML []byte

var quitCh = make(chan struct{})
var quitOnce sync.Once

func requestQuit() { quitOnce.Do(func() { close(quitCh) }) }

func main() {
	background := flag.Bool("background", false, "start without opening the dashboard")
	installed := flag.Bool("installed", false, "internal: first start after installing")
	noInstall := flag.Bool("no-install", false, "run from the current location")
	noTunnel := flag.Bool("no-tunnel", false, "do not create an internet tunnel")
	noAnnounce := flag.Bool("no-announce", false, "do not publish presence")
	flag.Parse()

	if lf, err := os.OpenFile(filepath.Join(dataDir(), "agent.log"), os.O_CREATE|os.O_WRONLY|os.O_TRUNC, 0o600); err == nil {
		log.SetOutput(io.MultiWriter(os.Stderr, lf))
	}
	platformInit()
	cfg.load()
	c := cfg.get()
	dashPort := c.Port + 1
	dashURL := fmt.Sprintf("http://127.0.0.1:%d/", dashPort)

	if !*noInstall && !*installed && ensureInstalled(dashPort) {
		return
	}

	dashLn, err := net.Listen("tcp", fmt.Sprintf("127.0.0.1:%d", dashPort))
	if err != nil { // already running: just show it
		if !*background {
			openBrowser(dashURL)
		}
		return
	}
	mainLn, err := net.Listen("tcp", fmt.Sprintf(":%d", c.Port))
	if err != nil {
		log.Fatalf("port %d is in use: %v", c.Port, err)
	}
	if *installed {
		setAutostart(true)
	}
	log.Printf("PC Remote %s — listening on %v, dashboard %s", version, lanAddrs(), dashURL)

	mux := http.NewServeMux()
	mux.HandleFunc("/ws", handleWS)
	mux.HandleFunc("/relay", handleRelay)
	mux.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) { io.WriteString(w, "ok") })
	go http.Serve(mainLn, mux)
	go http.Serve(dashLn, dashboardMux(dashPort))

	if u, kx := os.Getenv("PCR_RELAY_URL"), os.Getenv("PCR_RELAY_KEY"); u != "" && kx != "" { // test stand-in acting as a phone
		if key, err := hex.DecodeString(kx); err == nil {
			go relayHostLoop(u, key)
		}
	}
	go clipWatch()
	if deviceKind() == "pc" {
		go schedLoop()
	}
	killOrphans()
	if c.Tunnel && !*noTunnel {
		go runTunnel(c.Port)
	}
	if !*noAnnounce {
		go announceLoop()
	}
	if !*background {
		openBrowser(dashURL)
	}
	go func() {
		<-quitCh
		audioRestoreAll()
		stopTunnel()
		log.Printf("bye")
		os.Exit(0)
	}()
	// The tray icon needs the main thread; this call blocks until "Quit" is chosen.
	runTray(func() { openBrowser(dashURL) }, requestQuit)
	requestQuit()
	time.Sleep(3 * time.Second)
}

func dashboardMux(port int) http.Handler {
	mux := http.NewServeMux()
	guard := func(h http.HandlerFunc) http.HandlerFunc {
		return func(w http.ResponseWriter, r *http.Request) {
			host := r.Host
			// Only the PC itself may open this page (it shows the pairing code).
			if host != fmt.Sprintf("127.0.0.1:%d", port) && host != fmt.Sprintf("localhost:%d", port) {
				http.Error(w, "forbidden", http.StatusForbidden)
				return
			}
			if r.Method != http.MethodGet && r.Header.Get("X-PCR") != "1" {
				http.Error(w, "forbidden", http.StatusForbidden)
				return
			}
			h(w, r)
		}
	}
	mux.HandleFunc("/", guard(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/" {
			http.NotFound(w, r)
			return
		}
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		w.Header().Set("Cache-Control", "no-store")
		w.Write(dashboardHTML)
	}))
	mux.HandleFunc("/api/state", guard(func(w http.ResponseWriter, r *http.Request) {
		c := cfg.get()
		link := pairLink()
		qr := ""
		if png, err := qrcode.Encode(link, qrcode.Medium, 360); err == nil {
			qr = "data:image/png;base64," + base64.StdEncoding.EncodeToString(png)
		}
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(M{"name": c.Name, "code": c.Code, "link": link, "qr": qr, "lan": lanAddrs(),
			"tunnel": tunnelURL(), "tunnelEnabled": c.Tunnel, "tunnelStatus": tunnelStatus(), "clients": sessionCount(),
			"autostart": autostartEnabled(), "version": version, "announced": lastAnnounceOK(),
			"relayKey": hex.EncodeToString(deriveKeys(c.Code).relay)})
	}))
	mux.HandleFunc("/api/newcode", guard(func(w http.ResponseWriter, r *http.Request) {
		cfg.update(func(c *config) { c.Code = newCode() })
		sessMu.Lock()
		for s := range sessions {
			go s.close()
		}
		sessMu.Unlock()
		kickAnnounce()
		w.Write([]byte("{}"))
	}))
	mux.HandleFunc("/api/autostart", guard(func(w http.ResponseWriter, r *http.Request) {
		setAutostart(r.URL.Query().Get("on") == "1")
		w.Write([]byte("{}"))
	}))
	mux.HandleFunc("/api/phones", guard(func(w http.ResponseWriter, r *http.Request) {
		st := phonesState()
		h := historyList()
		if len(h) > 40 {
			h = h[:40]
		}
		st["history"] = h
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(st)
	}))
	mux.HandleFunc("/api/phone", guard(func(w http.ResponseWriter, r *http.Request) {
		q := r.URL.Query()
		var view *bool
		if v := q.Get("view"); v != "" {
			b := v == "1"
			view = &b
		}
		if err := phoneChange(q.Get("id"), view, q.Get("remove") == "1"); err != nil {
			http.Error(w, err.Error(), http.StatusNotFound)
			return
		}
		w.Write([]byte("{}"))
	}))
	mux.HandleFunc("/api/ask", guard(func(w http.ResponseWriter, r *http.Request) {
		setAsk(r.URL.Query().Get("on") == "1")
		w.Write([]byte("{}"))
	}))
	mux.HandleFunc("/api/quit", guard(func(w http.ResponseWriter, r *http.Request) {
		w.Write([]byte("{}"))
		go func() { time.Sleep(200 * time.Millisecond); requestQuit() }()
	}))
	return mux
}
