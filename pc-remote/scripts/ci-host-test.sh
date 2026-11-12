#!/usr/bin/env bash
# Runs inside the CI emulator: installs the app, turns this "phone" into a
# controlled device and drives it with the same protocol the main phone uses.
set -uo pipefail
PKG=com.rakib.pcremote
CODE=TEST-ABCD-EFGH-2345
OUT="$PWD/host-test-out"
mkdir -p "$OUT"
shot() { adb exec-out screencap -p > "$OUT/$1.png" || true; }

adb install -r "$1"
adb shell pm grant $PKG android.permission.POST_NOTIFICATIONS || true
adb shell pm grant $PKG android.permission.CAMERA || true
adb shell settings put secure enabled_accessibility_services $PKG/$PKG.ControlService
adb shell settings put secure accessibility_enabled 1
adb shell appops set $PKG PROJECT_MEDIA allow || true

# 1) the normal app, to see the interface in a real Android WebView
adb shell cmd uimode night yes || true
adb shell am start -n $PKG/.MainActivity
sleep 25
shot app-1-home-dark
adb shell input tap 540 1215 || true
sleep 4
shot app-2-add-device-dark
adb shell cmd uimode night no || true
sleep 4
shot app-3-add-device-light
adb shell am force-stop $PKG
# Force-stopping an app switches its accessibility service off, so switch it on again.
adb shell settings put secure enabled_accessibility_services '""'
sleep 1
adb shell settings put secure enabled_accessibility_services $PKG/$PKG.ControlService
adb shell settings put secure accessibility_enabled 1
sleep 3
adb shell dumpsys accessibility | grep -i -E "pcremote|Bound services|Enabled services" | head -6 || true

# 2) start sharing
adb shell am start -n $PKG/.MainActivity --ez autohost true --es code $CODE
sleep 9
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
shot host-2-running
adb shell dumpsys activity services $PKG | grep -E "ServiceRecord|isForeground" | head -6 || true
adb logcat -d -s PCRemoteHost:V AndroidRuntime:E | tail -40 || true

adb forward tcp:47700 tcp:47700
cd pc-remote/agent
PCR_HOST=127.0.0.1:47700 PCR_CODE=$CODE PCR_OUT="$OUT" go test -count=1 -tags hosttest -run Host -v .
status=$?
shot host-3-after-test
adb logcat -d -s PCRemoteHost:V AndroidRuntime:E | tail -30 || true
adb shell dumpsys accessibility | grep -i -E "Bound services|Enabled services|Crashed" | head -6 || true
exit $status
