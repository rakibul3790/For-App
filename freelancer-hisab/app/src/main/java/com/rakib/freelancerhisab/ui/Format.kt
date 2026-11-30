package com.rakib.freelancerhisab.ui

import com.rakib.freelancerhisab.R
import com.rakib.freelancerhisab.parser.TxnType
import java.text.DecimalFormat
import java.text.DecimalFormatSymbols
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale
import kotlin.math.abs

private val moneyFmt = DecimalFormat("#,##0.00", DecimalFormatSymbols(Locale.US))

fun formatMoney(v: Double): String = (if (v < -0.004) "−৳" else "৳") + moneyFmt.format(abs(v))

/** "+৳500.00" / "−৳500.00" */
fun formatSigned(v: Double): String = (if (v >= 0) "+" else "−") + "৳" + moneyFmt.format(abs(v))

fun formatPlain(v: Double): String =
    if (v == Math.floor(v)) v.toLong().toString() else DecimalFormat("0.##", DecimalFormatSymbols(Locale.US)).format(v)

fun formatDateTime(t: Long): String = SimpleDateFormat("d MMM yyyy, h:mm a", Locale.ENGLISH).format(Date(t))
fun formatDay(t: Long): String = SimpleDateFormat("EEEE, d MMM", Locale.ENGLISH).format(Date(t))
fun formatShortDate(t: Long): String = SimpleDateFormat("d MMM, h:mm a", Locale.ENGLISH).format(Date(t))
fun formatTime(t: Long): String = SimpleDateFormat("h:mm a", Locale.ENGLISH).format(Date(t))

fun startOfDay(t: Long): Long = Calendar.getInstance().apply {
    timeInMillis = t; set(Calendar.HOUR_OF_DAY, 0); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0)
}.timeInMillis

fun startOfMonth(): Long = Calendar.getInstance().apply {
    set(Calendar.DAY_OF_MONTH, 1); set(Calendar.HOUR_OF_DAY, 0); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0)
}.timeInMillis

fun typeLabelRes(type: String): Int = when (type) {
    TxnType.SEND_MONEY -> R.string.t_send_money
    TxnType.CASH_IN -> R.string.t_cash_in
    TxnType.CASH_OUT -> R.string.t_cash_out
    TxnType.CASH_RECEIVE -> R.string.t_cash_receive
    TxnType.PAYMENT -> R.string.t_payment
    TxnType.FREELANCE_INCOME -> R.string.t_freelance_income
    TxnType.FEE -> R.string.t_fee
    TxnType.ADJUST_IN, TxnType.ADJUST_OUT -> R.string.t_adjustment
    else -> R.string.t_payment
}

fun sourceLabelRes(source: String): Int = when (source) {
    "sms" -> R.string.src_sms
    "notification" -> R.string.src_notification
    "inbox" -> R.string.src_inbox
    "paste" -> R.string.src_paste
    "screenshot" -> R.string.src_screenshot
    "statement" -> R.string.src_statement
    "adjust" -> R.string.src_adjust
    "gap" -> R.string.src_gap
    else -> R.string.src_manual
}
