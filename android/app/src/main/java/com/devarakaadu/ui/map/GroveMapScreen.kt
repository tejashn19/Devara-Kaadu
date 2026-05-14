package com.devarakaadu.ui.map

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.google.android.gms.maps.model.CameraPosition
import com.google.android.gms.maps.model.LatLng
import com.google.maps.android.compose.*

@Composable
fun GroveMapScreen(viewModel: GPSUnlockViewModel) {
    val unlockedGroves by viewModel.unlockedGroves.collectAsState()
    val showUnlockBanner by viewModel.showUnlockBanner.collectAsState()
    val userLocation by viewModel.userLocation.collectAsState()

    val karnataka = LatLng(14.520389, 75.722366)
    val cameraPositionState = rememberCameraPositionState {
        position = CameraPosition.fromLatLngZoom(karnataka, 6f)
    }

    Box(modifier = Modifier.fillMaxSize()) {
        GoogleMap(
            modifier = Modifier.fillMaxSize(),
            cameraPositionState = cameraPositionState,
            properties = MapProperties(isMyLocationEnabled = userLocation != null)
        ) {
            viewModel.groves.forEach { grove ->
                val isUnlocked = unlockedGroves.contains(grove.id)
                Marker(
                    state = MarkerState(position = LatLng(grove.latitude, grove.longitude)),
                    title = grove.name,
                    snippet = if (isUnlocked) "Unlocked: ${grove.type}" else "Locked: Get closer to explore",
                )
            }
        }

        if (showUnlockBanner != null) {
            Card(
                modifier = Modifier
                    .align(Alignment.BottomCenter)
                    .padding(16.dp)
                    .fillMaxWidth(),
                colors = CardDefaults.cardColors(containerColor = Color(0xFFA5D6A7)),
                elevation = CardDefaults.cardElevation(defaultElevation = 8.dp)
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Text("You are inside ${showUnlockBanner!!.name}! Content Unlocked \uD83C\uDF3F", fontWeight = FontWeight.Bold, color = Color(0xFF1B5E20))
                    Spacer(modifier = Modifier.height(8.dp))
                    Text("Legend: ${showUnlockBanner!!.legend}", fontSize = 14.sp)
                    Button(
                        onClick = { viewModel.dismissBanner() },
                        modifier = Modifier.align(Alignment.End),
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF2E7D32))
                    ) {
                        Text("Awesome!")
                    }
                }
            }
        }
    }
}
