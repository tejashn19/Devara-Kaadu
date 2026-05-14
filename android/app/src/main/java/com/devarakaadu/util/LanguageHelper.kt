package com.devarakaadu.util

import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

object LanguageHelper {
    private val _isKannada = MutableStateFlow(false)
    val isKannada: StateFlow<Boolean> = _isKannada.asStateFlow()

    fun toggleLanguage() {
        _isKannada.value = !_isKannada.value
    }

    fun getString(key: String): String {
        val eng = mapOf(
            "app_name" to "Devara-Kaadu",
            "home" to "Home",
            "directory" to "Grove Directory",
            "scan" to "Species Scan",
            "myths" to "Myth & Legend",
            "alerts" to "Conservation Alert",
            "chat_title" to "Grove Guide",
            "chat_placeholder" to "Ask about the sacred groves...",
            "profile" to "Profile",
            "traditional_belief" to "🌿 Traditional Belief",
            "scientific_fact" to "🔬 Scientific Fact"
        )

        val kan = mapOf(
            "app_name" to "ದೇವರ ಕಾಡು",
            "home" to "ಮುಖಪುಟ",
            "directory" to "ಕಾಡಿನ ಪಟ್ಟಿ",
            "scan" to "ಜಾತಿ ಸ್ಕ್ಯಾನ್",
            "myths" to "ಐತಿಹ್ಯ ಮತ್ತು ದಂತಕಥೆ",
            "alerts" to "ಸಂರಕ್ಷಣೆ ಎಚ್ಚರಿಕೆ",
            "chat_title" to "ಕಾಡಿನ ಮಾರ್ಗದರ್ಶಿ",
            "chat_placeholder" to "ಪವಿತ್ರ ಕಾಡುಗಳ ಬಗ್ಗೆ ಕೇಳಿ...",
            "profile" to "ಪ್ರೊಫೈಲ್",
            "traditional_belief" to "🌿 ಸಾಂಪ್ರದಾಯಿಕ ನಂಬಿಕೆ",
            "scientific_fact" to "🔬 ವೈಜ್ಞಾನಿಕ ಸತ್ಯ"
        )

        val dict = if (_isKannada.value) kan else eng
        return dict[key] ?: key
    }
}
