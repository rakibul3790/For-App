package com.rakib.freelancerhisab.scanner

import android.content.Context
import android.net.Uri
import com.tom_roush.pdfbox.android.PDFBoxResourceLoader
import com.tom_roush.pdfbox.pdmodel.PDDocument
import com.tom_roush.pdfbox.pdmodel.encryption.InvalidPasswordException
import com.tom_roush.pdfbox.text.PDFTextStripper

sealed class StatementText {
    data class Ok(val text: String) : StatementText()
    /** The PDF is locked; ask for its password (wrong = a password was given but did not work). */
    data class NeedsPassword(val wrong: Boolean) : StatementText()
    data class Failed(val message: String) : StatementText()
}

/** Turns a statement PDF (bKash / Nagad app download) into plain text, on the phone. */
object StatementReader {
    fun read(context: Context, uri: Uri, password: String?): StatementText {
        PDFBoxResourceLoader.init(context.applicationContext)
        return try {
            context.contentResolver.openInputStream(uri).use { input ->
                if (input == null) return StatementText.Failed("Cannot open file")
                val doc = if (password.isNullOrEmpty()) PDDocument.load(input) else PDDocument.load(input, password)
                doc.use {
                    val stripper = PDFTextStripper().apply { sortByPosition = true }
                    StatementText.Ok(stripper.getText(it))
                }
            }
        } catch (_: InvalidPasswordException) {
            StatementText.NeedsPassword(wrong = !password.isNullOrEmpty())
        } catch (e: Exception) {
            StatementText.Failed(e.message ?: e.javaClass.simpleName)
        }
    }
}
