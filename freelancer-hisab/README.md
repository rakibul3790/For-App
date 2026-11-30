# Freelancer Hisab

Personal freelancer finance tracker for Bangladesh — native Android (Kotlin, Jetpack Compose, Room).
Everything stays on the phone; there is no server.

## Download

The APK is built automatically by GitHub Actions on every change in this folder.
Get **freelancer-hisab.apk** from the repo's **Releases** page (`freelancer-hisab-latest`).

## Build it yourself

1. Install Android Studio and open the `freelancer-hisab` folder.
2. Let Gradle sync, then **Build → Build App Bundle(s) / APK(s) → Build APK(s)**.
3. Or from a terminal with Gradle 8.10: `gradle assembleRelease` → `app/build/outputs/apk/release/app-release.apk`.
4. Parser tests: `gradle testReleaseUnitTest`.

## Install on the phone

1. Copy the APK to the phone and open it. Allow "install unknown apps" when Android asks.
2. Open the app → **Settings → Step 1**: allow SMS, notifications and Notification access.
3. **Scanner**: check the registered senders, add your bank's SMS sender name (e.g. `DBBL`, `BRACBANK`, `EBL`) exactly as it appears in your SMS app.

## Why this is a sideload-only app

Google Play only lets the default SMS app use `READ_SMS` / `RECEIVE_SMS`. This app needs both to scan
bKash / Nagad / bank SMS, so it is meant for personal use, installed from the APK — not for the Play Store.

## Features

- **Wallets**: Bank, bKash, Nagad, Cash by default, plus any custom wallet (Rocket, Upay, Payoneer, Wise…).
  Clean Home: total balance and one row per wallet. Chart and full list are on History.
- **Transactions**: Send Money, Cash In, Cash Out, Cash Receive, Payment, Freelance Income, Fee.
  Add / edit / delete; the wallet balance is adjusted every time.
- **Draggable +**: tap for a new entry, or press-hold the + and drop it on a wallet to open that wallet's
  quick entry (type amount, paste SMS, or pick a screenshot — read on the phone with ML Kit).
- **Scanner**:
  - Only *registered* senders are accepted, matched **exactly** (`16247` does not match `01716247xxx`).
    Money-looking SMS from anyone else are counted as fake and never saved.
  - SCAN reads the inbox (last 12 months), shows new / duplicate items, then saves the new ones.
  - Single SMS: paste → editable form → Save (balance changes only on Save).
  - Bulk paste: many SMS separated by a blank line → report of scanned / new / duplicate / unreadable / fake.
  - Duplicates are skipped by TrxID (or by the exact SMS text when there is no TrxID).
  - If the SMS states a balance, the wallet balance is set to it (the SMS wins), and the record is kept.
- **Background auto-detect**: SMS receiver + notification listener + optional foreground service.
  Settings → Step 2 picks which sources are tracked; app-notification tracking is only possible when that
  app is installed.
- **Security**: None, 6-digit PIN, password, fingerprint, face. Salted SHA-256 hashes in
  EncryptedSharedPreferences; biometric/face always has a backup PIN. Locks on launch and when you come back.
- **Languages**: English, বাংলা, हिन्दी, اردو, العربية (Urdu/Arabic are right-to-left). Light / Dark / System.

## Keeping the balance right when an SMS never arrives

- **Wallet balance is always derived**: the newest balance from an SMS, a statement or "Set real balance",
  plus everything recorded after it. Editing, deleting or importing older transactions can never double-count.
- **Missing-transaction detection**: every bKash/Nagad SMS states the balance after the transaction. When two
  balances don't chain, the wallet page marks the spot ("৳500 came in unrecorded") with *Add missing* / *Ignore*.
- **Statement import**: bKash app → menu → Statements → download PDF, then Scanner → Import statement. The
  password-protected PDF is opened on the phone (the password is not saved). Direction (in/out) is read from the
  running balance, so received "Send Money" is not mistaken for sent money. Duplicates skipped by TrxID.
- **Set real balance**: type (or screenshot) the balance shown in the bKash/Nagad app; the difference is
  recorded as an Adjustment.
- **App notifications**: Settings → Step 2 → App switch for bKash/Nagad, deduplicated against SMS.

## Fonts

Manrope (SIL Open Font License 1.1, https://github.com/googlefonts/manrope). Bengali, Hindi, Urdu and Arabic
text uses the phone's system fonts.

## Project layout

```
app/src/main/java/com/rakib/freelancerhisab/
  MainActivity.kt, HisabApp.kt
  data/      Room entities + DAOs, repository (balances, duplicates, trusted senders), catalog, prefs
  parser/    SmsParser, BkashParser, NagadParser, GenericParser (Rocket/Upay/banks)
  scanner/   InboxScanner, ScannerViewModel
  service/   SmsReceiver, HisabNotificationListener, AutoDetectService, BootReceiver
  security/  SecurityManager, LockScreen
  ui/        Home, History, Scanner, Settings, transaction sheet, theme, components
app/src/test/  parser unit tests with sample bKash / Nagad / bank SMS
```

