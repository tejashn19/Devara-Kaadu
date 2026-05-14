package com.devarakaadu.ui.profile

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.devarakaadu.data.db.BadgeDao
import com.devarakaadu.data.model.Badge
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

class BadgeViewModel(private val badgeDao: BadgeDao) : ViewModel() {

    val badges: StateFlow<List<Badge>> = badgeDao.getAllBadges()
        .stateIn(viewModelScope, SharingStarted.Lazily, emptyList())

    fun initializeBadges() {
        viewModelScope.launch {
            val defaultBadges = listOf(
                Badge("b1", "Sapling", "First grove visited (GPS unlock)"),
                Badge("b2", "Grove Walker", "Visit 3 different groves"),
                Badge("b3", "Forest Guardian", "Visit all 5 groves"),
                Badge("b4", "Botanist", "Scan 5 species with AI"),
                Badge("b5", "Myth Keeper", "Read 5 legend stories"),
                Badge("b6", "Eco Warrior", "Submit 3 conservation alerts"),
                Badge("b7", "Grove Whisperer", "Chat 10 messages with Grove Guide"),
                Badge("b8", "Kannada Scholar", "Switch app to Kannada language")
            )
            badgeDao.insertBadges(defaultBadges)
        }
    }

    fun unlockBadge(badgeId: String) {
        viewModelScope.launch {
            badgeDao.unlockBadge(badgeId)
        }
    }
}
