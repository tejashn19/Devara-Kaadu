package com.devarakaadu

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.navigation.compose.*
import androidx.room.Room
import com.devarakaadu.ui.chat.ChatScreen
import com.devarakaadu.ui.chat.ChatViewModel
import com.devarakaadu.data.repository.GeminiRepository
import com.devarakaadu.util.LanguageHelper
import com.devarakaadu.data.db.AppDatabase

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        // Ensure you set your API Key securely in a real app
        val apiKey = "YOUR_GEMINI_API_KEY_HERE"
        val geminiRepository = GeminiRepository(apiKey)
        val chatViewModel = ChatViewModel(geminiRepository)
        
        val db = Room.databaseBuilder(
            applicationContext,
            AppDatabase::class.java, "devarakaadu-db"
        ).build()
        val badgeViewModel = com.devarakaadu.ui.profile.BadgeViewModel(db.badgeDao())

        setContent {
            MaterialTheme {
                val navController = rememberNavController()
                val isKannada by LanguageHelper.isKannada.collectAsState()

                Scaffold(
                    topBar = {
                        TopAppBar(
                            title = { Text(LanguageHelper.getString("app_name")) },
                            actions = {
                                Button(onClick = { LanguageHelper.toggleLanguage() }) {
                                    Text(if (isKannada) "EN" else "ಕನ್ನಡ")
                                }
                            }
                        )
                    },
                    bottomBar = {
                        NavigationBar {
                            val currentRoute = navController.currentBackStackEntryAsState().value?.destination?.route
                            NavigationBarItem(
                                icon = { Icon(Icons.Default.Home, contentDescription = "Home") },
                                label = { Text(LanguageHelper.getString("home")) },
                                selected = currentRoute == "home",
                                onClick = { navController.navigate("home") }
                            )
                            NavigationBarItem(
                                icon = { Icon(Icons.Default.Place, contentDescription = "Map") },
                                label = { Text(LanguageHelper.getString("directory")) },
                                selected = currentRoute == "map",
                                onClick = { navController.navigate("map") }
                            )
                            NavigationBarItem(
                                icon = { Icon(Icons.Default.Search, contentDescription = "Scan") },
                                label = { Text(LanguageHelper.getString("scan")) },
                                selected = currentRoute == "scan",
                                onClick = { navController.navigate("scan") }
                            )
                            NavigationBarItem(
                                icon = { Icon(Icons.Default.MailOutline, contentDescription = "Chat") },
                                label = { Text("Chat") },
                                selected = currentRoute == "chat",
                                onClick = { navController.navigate("chat") }
                            )
                            NavigationBarItem(
                                icon = { Icon(Icons.Default.Person, contentDescription = "Profile") },
                                label = { Text(LanguageHelper.getString("profile")) },
                                selected = currentRoute == "profile",
                                onClick = { navController.navigate("profile") }
                            )
                        }
                    }
                ) { paddingValues ->
                    NavHost(
                        navController = navController,
                        startDestination = "home",
                        modifier = Modifier.padding(paddingValues)
                    ) {
                        composable("home") { com.devarakaadu.ui.home.HomeScreen() }
                        composable("map") { com.devarakaadu.ui.map.GroveMapScreen(com.devarakaadu.ui.map.GPSUnlockViewModel()) }
                        composable("scan") { com.devarakaadu.ui.camera.ARSpeciesScreen(com.devarakaadu.ui.camera.CameraViewModel(geminiRepository)) }
                        composable("chat") { ChatScreen(chatViewModel) }
                        composable("profile") { com.devarakaadu.ui.profile.ProfileScreen(badgeViewModel) }
                    }
                }
            }
        }
    }
}
