package com.rakib.freelancerhisab.parser

/** Transaction type keys shared by the parser, database and UI. */
object TxnType {
    const val SEND_MONEY = "send_money"
    const val CASH_IN = "cash_in"
    const val CASH_OUT = "cash_out"
    const val CASH_RECEIVE = "cash_receive"
    const val PAYMENT = "payment"
    const val FREELANCE_INCOME = "freelance_income"
    const val FEE = "fee"
    /** Balance corrections (set real balance / missing money). Not income or expense. */
    const val ADJUST_IN = "adjust_in"
    const val ADJUST_OUT = "adjust_out"

    /** Types the user can pick in the form. */
    val all = listOf(SEND_MONEY, CASH_IN, CASH_OUT, CASH_RECEIVE, PAYMENT, FREELANCE_INCOME, FEE)

    /** Money coming into the wallet (real income, not adjustments). */
    fun isIncome(type: String) = type == CASH_IN || type == CASH_RECEIVE || type == FREELANCE_INCOME

    fun isAdjustment(type: String) = type == ADJUST_IN || type == ADJUST_OUT

    /** Real spending (not adjustments). */
    fun isExpense(type: String) = !isIncome(type) && !isAdjustment(type)

    /** Money in for display purposes (income or upward adjustment). */
    fun isInflow(type: String) = isIncome(type) || type == ADJUST_IN

    /**
     * How much this transaction changes the wallet balance.
     * Income adds the amount (fee, if any, is taken out); outflows remove amount + fee.
     */
    fun balanceDelta(type: String, amount: Double, fee: Double): Double = when {
        isIncome(type) -> amount - fee
        type == ADJUST_IN -> amount
        type == ADJUST_OUT -> -amount
        type == FEE -> -amount
        else -> -(amount + fee)
    }
}

data class ParsedTransaction(
    val type: String,
    val amount: Double,
    val fee: Double = 0.0,
    val balanceAfter: Double? = null,
    val counterparty: String? = null,
    val trxId: String? = null,
    /** Time written inside the SMS, if it had one (epoch millis). */
    val timestamp: Long? = null,
    val rawText: String = ""
)
