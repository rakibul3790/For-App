#!/usr/bin/env bash
# Runs inside the CI emulator: installs the app, turns this "phone" into a
# controlled device and drives it with the same protocol the main phone uses.
set -uo pipefail
PKG=com.rakib.pcremote
CODE=TEST-ABCD-EFGH-2345
OUT="$PWD/host-test-out"
mkdir -p "$OUT"
shot() { adb exec-out screencap -p > "$OUT/$1.png" || true; }
bound() { adb shell dumpsys accessibility | grep "Bound services" | grep -q "PC Remote"; }
front() { adb shell dumpsys activity activities | grep -E "topResumedActivity|mResumedActivity" | head -1; }

# A freshly booted emulator is busy for a while; starting too early gets apps killed.
adb shell 'while [ "$(getprop sys.boot_completed)" != "1" ]; do sleep 1; done'
sleep 40
adb shell input keyevent KEYCODE_WAKEUP || true
adb shell wm dismiss-keyguard || true
adb shell am broadcast -a android.intent.action.CLOSE_SYSTEM_DIALOGS >/dev/null 2>&1 || true

adb install -r "$1"
adb shell pm grant $PKG android.permission.POST_NOTIFICATIONS || true
adb shell pm grant $PKG android.permission.CAMERA || true
adb shell pm grant $PKG android.permission.RECORD_AUDIO || true
adb shell appops set $PKG PROJECT_MEDIA allow || true
adb shell appops set $PKG MANAGE_EXTERNAL_STORAGE allow || true

# A stand-in "PC" on this machine, so the phone can be reached through a relay.
( cd pc-remote/agent && go build -o /tmp/pcr-pc . )
PCR_DATA=/tmp/pcr-pc-data /tmp/pcr-pc --no-tunnel --no-announce --background >/tmp/pcr-pc.log 2>&1 &
sleep 2
RELAY_KEY=$(curl -s http://127.0.0.1:47601/api/state | python3 -c "import sys,json;print(json.load(sys.stdin)['relayKey'])")

# 1) "Allow control": switch the accessibility service on and wait until Android has connected it
for i in 1 2 3 4 5; do
  adb shell settings put secure enabled_accessibility_services $PKG/$PKG.ControlService
  adb shell settings put secure accessibility_enabled 1
  sleep 4
  if bound; then echo "control service connected (try $i)"; break; fi
  adb shell settings delete secure enabled_accessibility_services || true
  sleep 2
done
bound || echo "WARNING: control service is not connected"

# 2) "Start sharing"
adb shell am start -n $PKG/.MainActivity --ez autohost true --es code $CODE
sleep 12
shot host-1-consent
# If Android still shows its permission dialog, press its confirm button.
for i in 1 2 3; do
  if adb shell dumpsys activity services $PKG | grep -q HostService; then break; fi
  adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1 || true
  adb pull /sdcard/ui.xml "$OUT/ui-$i.xml" >/dev/null 2>&1 || true
  python3 - "$OUT/ui-$i.xml" <<'PY' | while read x y; do adb shell input tap "$x" "$y"; done
import re, sys
try:
    xml = open(sys.argv[1], encoding='utf-8', errors='ignore').read()
except OSError:
    sys.exit(0)
for want in ('Start now', 'Start', 'Share screen', 'Share', 'Allow', 'Next'):
    m = re.search(r'text="%s"[^>]*?bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"' % re.escape(want), xml)
    if m:
        a, b, c, d = map(int, m.groups())
        print((a + c) // 2, (b + d) // 2)
        break
PY
  sleep 5
done
sleep 8
shot host-2-running
adb shell dumpsys activity services $PKG | grep -E "isForeground" | head -3 || true

# 3) control it like the main phone would
adb forward tcp:47700 tcp:47700
( cd pc-remote/agent && PCR_HOST=127.0.0.1:47700 PCR_CODE=$CODE PCR_OUT="$OUT" \
    PCR_RELAY=127.0.0.1:47600 PCR_RELAY_KEY=$RELAY_KEY PCR_RELAY_FOR_PHONE=ws://10.0.2.2:47600 \
    go test -count=1 -tags hosttest -run Host -v . )
status=$?
adb logcat -d -s PCRemoteHost:V AndroidRuntime:E | tail -30 || true
adb logcat -d -b crash | tail -30 || true
grep relay /tmp/pcr-pc.log | tail -6 || true

# 4) the phone's Back button inside the app: one page back, and never a closed app
adb shell cmd uimode night yes || true
adb shell am start -n $PKG/.MainActivity
sleep 6
adb shell input tap 540 300 || true        # dismiss nothing in particular; makes sure the page has focus
# first run shows the introduction: skip it (top-right)
adb shell input tap 980 190 || true
sleep 2
shot app-1-home-dark
adb shell input tap 968 190 || true        # Settings (top-right icon)
sleep 3
shot app-2-settings-dark
adb shell input keyevent KEYCODE_BACK
sleep 3
shot app-3-after-back
echo "after Back inside the app: $(front)"
if front | grep -q "$PKG"; then echo "BACK-TEST: app still open after Back from a page (good)"; else echo "BACK-TEST: FAILED - the app left the screen"; status=1; fi
adb shell input keyevent KEYCODE_BACK
sleep 3
echo "after Back on the first page: $(front)"
if adb shell pidof $PKG >/dev/null; then echo "BACK-TEST: app is still running in the background (good)"; else echo "BACK-TEST: FAILED - the app was closed"; status=1; fi
if adb shell dumpsys activity services $PKG | grep -q HostService; then echo "BACK-TEST: sharing kept running (good)"; else echo "BACK-TEST: FAILED - sharing stopped"; status=1; fi

# 5) pictures of the interface in a real Android WebView, light theme
adb shell cmd uimode night no || true
adb shell am start -n $PKG/.MainActivity
sleep 5
shot app-4-home-light
exit $status
