package com.devarakaadu.ui.map

import android.annotation.SuppressLint
import android.os.Looper
import androidx.lifecycle.ViewModel
import com.devarakaadu.data.model.Grove
import com.devarakaadu.util.HaversineCalculator
import com.google.android.gms.location.*
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

class GPSUnlockViewModel : ViewModel() {

    private val _userLocation = MutableStateFlow<Pair<Double, Double>?>(null)
    val userLocation: StateFlow<Pair<Double, Double>?> = _userLocation.asStateFlow()

    private val _unlockedGroves = MutableStateFlow<Set<String>>(emptySet())
    val unlockedGroves: StateFlow<Set<String>> = _unlockedGroves.asStateFlow()

    private val _showUnlockBanner = MutableStateFlow<Grove?>(null)
    val showUnlockBanner: StateFlow<Grove?> = _showUnlockBanner.asStateFlow()

    private var fusedLocationProviderClient: FusedLocationProviderClient? = null

    val groves = listOf(
        Grove("g1", "Kodachadri Kaavu", "Kaavu", "Shimoga", 13.617, 75.033, listOf("Cinnamomum malabatrum"), "Protected by Chowdeshwari", "Climax evergreen span"),
        Grove("g2", "Malai Mahadeshwara Bana", "Bana", "Chamarajanagar", 11.983, 77.05, listOf("Sandalwood"), "Abode of Lord Mahadeshwara", "Deciduous scrub transition"),
        Grove("g3", "Kukke Sarpa Kavu", "Sarpa Kavu", "Dakshina Kannada", 12.887, 75.426, listOf("King Cobra Habitat"), "Sacred to Nagaraja", "Rich riparian ecosystem"),
        Grove("g4", "Nandi Dev Van", "Dev Van", "Chikkaballapur", 13.362, 77.684, listOf("Ficus benghalensis"), "Nandi the sacred bull", "Hilltop microclimate"),
        Grove("g5", "Biligiri Orans", "Orans", "Chamarajanagar", 11.966, 77.166, listOf("Cycas beddomei"), "Soliga tribes' sacred space", "Shola forest mix")
    )

    private val locationCallback = object : LocationCallback() {
        override fun onLocationResult(locationResult: LocationResult) {
            val location = locationResult.lastLocation ?: return
            _userLocation.value = Pair(location.latitude, location.longitude)
            checkProximity(location.latitude, location.longitude)
        }
    }

    @SuppressLint("MissingPermission")
    fun startTracking(client: FusedLocationProviderClient) {
        fusedLocationProviderClient = client
        val locationRequest = LocationRequest.Builder(Priority.PRIORITY_HIGH_ACCURACY, 5000)
            .setMinUpdateIntervalMillis(2000)
            .build()
        
        client.requestLocationUpdates(locationRequest, locationCallback, Looper.getMainLooper())
    }

    fun stopTracking() {
        fusedLocationProviderClient?.removeLocationUpdates(locationCallback)
    }

    private fun checkProximity(lat: Double, lon: Double) {
        val newlyUnlocked = mutableListOf<Grove>()
        val currentUnlocked = _unlockedGroves.value.toMutableSet()
        
        for (grove in groves) {
            if (!currentUnlocked.contains(grove.id)) {
                val distance = HaversineCalculator.calculateDistance(lat, lon, grove.latitude, grove.longitude)
                if (distance < 500.0) { // 500 meters unlock radius
                    currentUnlocked.add(grove.id)
                    newlyUnlocked.add(grove)
                }
            }
        }
        
        if (newlyUnlocked.isNotEmpty()) {
            _unlockedGroves.value = currentUnlocked
            _showUnlockBanner.value = newlyUnlocked.first() // Show banner for the first one discovered
        }
    }

    fun dismissBanner() {
        _showUnlockBanner.value = null
    }
}
