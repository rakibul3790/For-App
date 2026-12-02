package com.rakib.reelix.data

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue

/** Player choices the screens read at once. Saved in Prefs and copied here when the app starts. */
object PlayerLook {
    var subSize by mutableIntStateOf(1)
    var subColor by mutableIntStateOf(0)
    var subBox by mutableStateOf(false)
    var wifiOnly by mutableStateOf(false)

    /** Sound only: the picture is switched off and the video keeps playing with the screen off. Not saved. */
    var audioOnly by mutableStateOf(false)

    val sizeLabels = listOf("Small", "Medium", "Large", "Extra large")
    val sizeSp = listOf(14f, 18f, 23f, 28f)
    val colorLabels = listOf("White", "Yellow", "Cyan")
    val colorArgb = listOf(0xFFFFFFFF.toInt(), 0xFFFFE14D.toInt(), 0xFF7FE7FF.toInt())
}
