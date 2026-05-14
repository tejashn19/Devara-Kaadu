package com.devarakaadu.ui.chat

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.devarakaadu.data.model.ChatMessage
import com.devarakaadu.data.repository.GeminiRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import java.util.UUID

class ChatViewModel(private val repository: GeminiRepository) : ViewModel() {

    private val _messages = MutableStateFlow<List<ChatMessage>>(emptyList())
    val messages: StateFlow<List<ChatMessage>> = _messages.asStateFlow()

    private val _isTyping = MutableStateFlow(false)
    val isTyping: StateFlow<Boolean> = _isTyping.asStateFlow()

    fun sendMessage(text: String, isKannada: Boolean) {
        if (text.isBlank()) return

        val userMessage = ChatMessage(id = UUID.randomUUID().toString(), text = text, isFromUser = true)
        _messages.value = _messages.value + userMessage
        _isTyping.value = true

        val botMessageId = UUID.randomUUID().toString()
        _messages.value = _messages.value + ChatMessage(id = botMessageId, text = "", isFromUser = false)

        viewModelScope.launch {
            try {
                repository.sendMessage(text, isKannada).collect { chunk ->
                    _messages.value = _messages.value.map { msg ->
                        if (msg.id == botMessageId) {
                            msg.copy(text = msg.text + chunk)
                        } else {
                            msg
                        }
                    }
                }
            } catch (e: Exception) {
               _messages.value = _messages.value.map { msg ->
                    if (msg.id == botMessageId) {
                        msg.copy(text = "Sorry, the grove spirits are unavailable right now. (Error: ${e.message})")
                    } else {
                        msg
                    }
               }
            } finally {
                _isTyping.value = false
            }
        }
    }
}
