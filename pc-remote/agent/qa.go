package main

import (
	"encoding/base64"
	"errors"
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strings"
	"time"
)

// Quick actions: one tap on the phone opens a website (in a chosen browser
// profile) or an installed app on the PC. The pictures shown on the tiles are
// the site's own icon and the app's own logo.

// favicon fetches a website's own icon (from the site itself) as a data: URL.
func favicon(raw string) string {
	u, err := url.Parse(strings.TrimSpace(raw))
	if err != nil || u.Host == "" {
		return ""
	}
	if u.Scheme != "http" && u.Scheme != "https" {
		u.Scheme = "https"
	}
	c := &http.Client{Timeout: 8 * time.Second}
	get := func(target string, limit int64) ([]byte, string, error) {
		req, _ := http.NewRequest("GET", target, nil)
		req.Header.Set("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36")
		res, err := c.Do(req)
		if err != nil {
			return nil, "", err
		}
		defer res.Body.Close()
		if res.StatusCode != 200 {
			return nil, "", errors.New(res.Status)
		}
		b, err := io.ReadAll(io.LimitReader(res.Body, limit))
		return b, res.Header.Get("Content-Type"), err
	}
	var candidates []string
	page := u.Scheme + "://" + u.Host + "/"
	if html, _, err := get(page, 512<<10); err == nil {
		linkRe := regexp.MustCompile(`(?is)<link\b[^>]*>`)
		relRe := regexp.MustCompile(`(?i)\brel\s*=\s*["']?([^"'>]+)`)
		hrefRe := regexp.MustCompile(`(?i)\bhref\s*=\s*["']?([^"'\s>]+)`)
		var touch, icons []string
		for _, tag := range linkRe.FindAllString(string(html), -1) {
			rel, href := relRe.FindStringSubmatch(tag), hrefRe.FindStringSubmatch(tag)
			if rel == nil || href == nil {
				continue
			}
			ref, err := url.Parse(strings.ReplaceAll(href[1], "&amp;", "&"))
			if err != nil {
				continue
			}
			abs := u.ResolveReference(ref).String()
			r := strings.ToLower(rel[1])
			switch {
			case strings.Contains(r, "apple-touch-icon"):
				touch = append(touch, abs)
			case strings.Contains(r, "icon"):
				icons = append(icons, abs)
			}
		}
		candidates = append(append(candidates, touch...), icons...)
	}
	candidates = append(candidates, u.Scheme+"://"+u.Host+"/favicon.ico")
	for _, cand := range candidates {
		b, ct, err := get(cand, 200<<10)
		if err != nil || len(b) < 16 {
			continue
		}
		mime := iconMime(b, ct)
		if mime == "" {
			continue
		}
		return "data:" + mime + ";base64," + base64.StdEncoding.EncodeToString(b)
	}
	return ""
}

func iconMime(b []byte, ct string) string {
	switch {
	case len(b) > 8 && string(b[1:4]) == "PNG":
		return "image/png"
	case len(b) > 4 && b[0] == 0 && b[1] == 0 && b[2] == 1 && b[3] == 0:
		return "image/x-icon"
	case len(b) > 3 && b[0] == 0xFF && b[1] == 0xD8:
		return "image/jpeg"
	case len(b) > 12 && string(b[0:4]) == "RIFF" && string(b[8:12]) == "WEBP":
		return "image/webp"
	case len(b) > 6 && string(b[0:3]) == "GIF":
		return "image/gif"
	case strings.Contains(strings.ToLower(string(b[:min(len(b), 400)])), "<svg"):
		return "image/svg+xml"
	}
	if strings.HasPrefix(ct, "image/") {
		return strings.Split(ct, ";")[0]
	}
	return ""
}

func (s *session) quickAction(m M) {
	switch str(m, "t") {
	case "qa.profiles":
		s.reply(m, M{"profiles": browserProfiles()}, nil)
	case "qa.apps":
		apps, err := installedApps()
		s.reply(m, M{"apps": apps}, err)
	case "qa.icon":
		s.reply(m, M{"icon": appIcon(str(m, "app"))}, nil)
	case "qa.favicon":
		s.reply(m, M{"icon": favicon(str(m, "url"))}, nil)
	case "qa.run":
		s.reply(m, nil, runQuickAction(m))
	case "qa.detect":
		res, err := detectForeground()
		if err == nil {
			if res["kind"] == "url" {
				res["icon"] = favicon(str(res, "url"))
			} else if a := str(res, "app"); a != "" {
				res["icon"] = appIcon(a)
			}
		}
		s.reply(m, res, err)
	}
}
