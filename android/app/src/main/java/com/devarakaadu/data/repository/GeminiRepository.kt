package com.devarakaadu.data.repository

import android.graphics.Bitmap
import com.google.ai.client.generativeai.GenerativeModel
import com.google.ai.client.generativeai.type.content
import com.google.ai.client.generativeai.type.generationConfig
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

class GeminiRepository(private val apiKey: String) {

    private val chatModel by lazy {
        GenerativeModel(
            modelName = "gemini-2.0-flash",
            apiKey = apiKey,
            generationConfig = generationConfig {
                temperature = 0.7f
            },
            systemInstruction = content {
                text("You are Grove Guide, an expert on Karnataka's Sacred Groves (Devara Kaadu). You know the ecology, mythology, rare species, and conservation status of groves like Kaavu, Bana, Dev Van, Orans, and Sarpa Kavu. Always separate Traditional Belief from Scientific Fact in your answers. Respond in a calm, respectful, nature-journal tone.")
            }
        )
    }

    private var chatSession = chatModel.startChat()

    private val visionModel by lazy {
        GenerativeModel(
            modelName = "gemini-2.0-flash",
            apiKey = apiKey,
            generationConfig = generationConfig {
                responseMimeType = "application/json"
            }
        )
    }

    fun resetChat() {
        chatSession = chatModel.startChat()
    }

    suspend fun sendMessage(message: String, isKannada: Boolean): Flow<String> {
        val prompt = if (isKannada) {
            "$message\nRespond entirely in Kannada (ಕನ್ನಡ) script."
        } else {
            message
        }
        return chatSession.sendMessageStream(prompt).map { it.text ?: "" }
    }

    suspend fun identifySpecies(bitmap: Bitmap, isKannada: Boolean): String {
        val prompt = if (isKannada) {
            "You are a botanist specializing in Karnataka forest species. Analyze this plant/tree image and return ONLY a JSON response:\n" +
            "{ \"commonName\": \"\", \"kannadaName\": \"\", \"scientificName\": \"\", \"conservationStatus\": \"Endangered/Rare/Common\", \"traditionalBelief\": \"\", \"scientificFact\": \"\", \"foundInGroves\": [\"grove1\", \"grove2\"], \"confidence\": 95 }\n" +
            "Respond entirely in Kannada (ಕನ್ನಡ) script for all text fields except scientificName."
        } else {
             "You are a botanist specializing in Karnataka forest species. Analyze this plant/tree image and return ONLY a JSON response:\n" +
            "{ \"commonName\": \"\", \"kannadaName\": \"\", \"scientificName\": \"\", \"conservationStatus\": \"Endangered/Rare/Common\", \"traditionalBelief\": \"\", \"scientificFact\": \"\", \"foundInGroves\": [\"grove1\", \"grove2\"], \"confidence\": 95 }"
        }

        val response = visionModel.generateContent(
            content {
                image(bitmap)
                text(prompt)
            }
        )
        return response.text ?: "{}"
    }
}
