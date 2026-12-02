package com.rakib.reelunestudio

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.dp

@Composable
fun LoginScreen() {
    val api = Store.api
    var project by rememberSaveable { mutableStateOf(api.projectId) }
    var key by rememberSaveable { mutableStateOf(api.apiKey) }
    var email by rememberSaveable { mutableStateOf(api.email) }
    var password by rememberSaveable { mutableStateOf("") }
    var show by rememberSaveable { mutableStateOf(false) }

    Column(
        Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        Gap(24)
        Text("REELUNE STUDIO", color = Gold, style = MaterialTheme.typography.headlineMedium, fontWeight = FontWeight.Black)
        Text("Control everything in the Reelune app from here.", color = TextDim)
        Gap(8)
        Panel {
            SectionTitle("Your Firebase project")
            Field("Project ID", project, { project = it.trim() }, placeholder = "reelune-12345")
            Field("Web API key", key, { key = it.trim() }, placeholder = "AIza...")
            Hint("Both are in Firebase console > Project settings > General.")
        }
        Panel {
            SectionTitle("Admin sign-in")
            Field("Email", email, { email = it.trim() }, keyboard = KeyboardType.Email)
            OutlinedTextField(
                value = password,
                onValueChange = { password = it },
                label = { Text("Password") },
                singleLine = true,
                visualTransformation = if (show) VisualTransformation.None else PasswordVisualTransformation(),
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password),
                trailingIcon = { TextButton(onClick = { show = !show }) { Text(if (show) "Hide" else "Show") } },
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(12.dp),
                colors = OutlinedTextFieldDefaults.colors(focusedBorderColor = Gold, unfocusedBorderColor = Line, focusedLabelColor = Gold, cursorColor = Gold),
            )
            Hint("Use the admin user you added in Firebase Authentication. Only that email can change the app.")
        }
        GoldButton(
            if (Store.busy) "Signing in..." else "Sign in",
            { Store.signIn(project, key, email, password) },
            Modifier.fillMaxWidth(),
            enabled = !Store.busy,
        )
        TextButton(onClick = { Store.open(Page.Help) }) { Text("How do I set this up?", color = Gold) }
    }
}
