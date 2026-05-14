package com.devarakaadu.data.db

import androidx.room.*
import com.devarakaadu.data.model.Badge
import com.devarakaadu.data.model.Species
import kotlinx.coroutines.flow.Flow

@Dao
interface BadgeDao {
    @Query("SELECT * FROM badges")
    fun getAllBadges(): Flow<List<Badge>>

    @Insert(onConflict = OnConflictStrategy.IGNORE)
    suspend fun insertBadges(badges: List<Badge>)

    @Query("UPDATE badges SET isUnlocked = 1, unlockedAt = :timestamp WHERE id = :id")
    suspend fun unlockBadge(id: String, timestamp: Long = System.currentTimeMillis())
}

@Dao
interface SpeciesDao {
    @Query("SELECT * FROM species ORDER BY timestamp DESC")
    fun getAllSpecies(): Flow<List<Species>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertSpecies(species: Species)
}

@Database(entities = [Badge::class, Species::class], version = 1, exportSchema = false)
abstract class AppDatabase : RoomDatabase() {
    abstract fun badgeDao(): BadgeDao
    abstract fun speciesDao(): SpeciesDao
}
