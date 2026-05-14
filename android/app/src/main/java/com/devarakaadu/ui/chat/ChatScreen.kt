package com.devarakaadu.ui.chat

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.devarakaadu.util.LanguageHelper
import com.devarakaadu.data.model.ChatMessage

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ChatScreen(viewModel: ChatViewModel) {
    val messages by viewModel.messages.collectAsState()
    val isTyping by viewModel.isTyping.collectAsState()
    var inputText by remember { mutableStateOf("") }
    val isKannada by LanguageHelper.isKannada.collectAsState()

    Column(modifier = Modifier.fillMaxSize().background(Color(0xFFF9F6F0))) {
        TopAppBar(
            title = { Text(LanguageHelper.getString("chat_title"), color = Color(0xFFF9F6F0)) },
            colors = TopAppBarDefaults.topAppBarColors(containerColor = Color(0xFF2E7D32))
        )

        LazyColumn(
            modifier = Modifier.weight(1f).padding(16.dp),
            contentPadding = PaddingValues(bottom = 16.dp),
            reverseLayout = false
        ) {
            items(messages) { message ->
                ChatBubble(message)
                Spacer(modifier = Modifier.height(8.dp))
            }
            if (isTyping) {
                item {
                    Text("Grove Guide is typing...", style = MaterialTheme.typography.bodySmall, color = Color.Gray)
                }
            }
        }

        Row(
            modifier = Modifier.fillMaxWidth().padding(16.dp).background(Color.White, RoundedCornerShape(24.dp)).padding(horizontal = 8.dp, vertical = 4.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            TextField(
                value = inputText,
                onValueChange = { inputText = it },
                placeholder = { Text(LanguageHelper.getString("chat_placeholder")) },
                modifier = Modifier.weight(1f),
                colors = TextFieldDefaults.colors(
                    focusedContainerColor = Color.Transparent,
                    unfocusedContainerColor = Color.Transparent,
                    focusedIndicatorColor = Color.Transparent,
                    unfocusedIndicatorColor = Color.Transparent
                )
            )
            Button(
                onClick = {
                    viewModel.sendMessage(inputText, isKannada)
                    inputText = ""
                },
                colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF2E7D32))
            ) {
                Text("Send")
            }
        }
    }
}

@Composable
fun ChatBubble(message: ChatMessage) {
    val alignment = if (message.isFromUser) Alignment.CenterEnd else Alignment.CenterStart
    val bgColor = if (message.isFromUser) Color(0xFFA5D6A7) else Color.White
    val textColor = if (message.isFromUser) Color(0xFF1B5E20) else Color(0xFF5D4037)

    Box(
        modifier = Modifier.fillMaxWidth(),
        contentAlignment = alignment
    ) {
        Surface(
            color = bgColor,
            shape = RoundedCornerShape(16.dp),
            shadowElevation = 1.dp,
            modifier = Modifier.widthIn(max = 300.dp)
        ) {
            Text(
                text = message.text,
                modifier = Modifier.padding(12.dp),
                color = textColor,
                fontSize = 15.sp,
                fontWeight = FontWeight.Medium
            )
        }
    }
}
