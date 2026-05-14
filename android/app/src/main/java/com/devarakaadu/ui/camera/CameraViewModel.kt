package com.devarakaadu.ui.camera

import android.graphics.Bitmap
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.devarakaadu.data.repository.GeminiRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

class CameraViewModel(private val repository: GeminiRepository) : ViewModel() {
    private val _scanResult = MutableStateFlow<String?>(null)
    val scanResult: StateFlow<String?> = _scanResult.asStateFlow()

    private val _isScanning = MutableStateFlow(false)
    val isScanning: StateFlow<Boolean> = _isScanning.asStateFlow()

    fun analyzeImage(bitmap: Bitmap, isKannada: Boolean) {
        viewModelScope.launch {
            _isScanning.value = true
            try {
                val result = repository.identifySpecies(bitmap, isKannada)
                _scanResult.value = result
            } catch (e: Exception) {
                _scanResult.value = "{\"error\": \"Could not analyze image. ${e.message}\"}"
            } finally {
                _isScanning.value = false
            }
        }
    }

    fun dismissResult() {
        _scanResult.value = null
    }
}
