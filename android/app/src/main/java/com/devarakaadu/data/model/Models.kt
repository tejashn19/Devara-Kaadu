package com.devarakaadu.data.model

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "badges")
data class Badge(
    @PrimaryKey val id: String,
    val name: String,
    val condition: String,
    val isUnlocked: Boolean = false,
    val unlockedAt: Long? = null
)

@Entity(tableName = "species")
data class Species(
    @PrimaryKey val id: String,
    val commonName: String,
    val kannadaName: String,
    val scientificName: String,
    val conservationStatus: String,
    val traditionalBelief: String,
    val scientificFact: String,
    val timestamp: Long = System.currentTimeMillis()
)

data class Grove(
    val id: String,
    val name: String,
    val type: String,
    val district: String,
    val latitude: Double,
    val longitude: Double,
    val rareSpecies: List<String>,
    val legend: String,
    val ecologicalHistory: String
)

data class ChatMessage(
    val id: String,
    val text: String,
    val isFromUser: Boolean,
    val timestamp: Long = System.currentTimeMillis()
)
