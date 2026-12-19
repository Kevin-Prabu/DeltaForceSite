-- ============================================================
-- Delta Force Support Database Schema (MySQL 8.0+)
-- Database: weapons
-- Single normalized `weapons` table covering all 8 categories,
-- linked to `weapon_stats` (per-mode: operations / warfare)
-- and `weapon_loadouts` (Gunsmith builds & share codes).
-- Supplementary tables: operators, seasons, items.
-- ============================================================

CREATE DATABASE IF NOT EXISTS `weapons`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `weapons`;

-- Drop tables in FK-safe order when re-running schema
DROP TABLE IF EXISTS `weapon_loadouts`;
DROP TABLE IF EXISTS `weapon_stats`;
DROP TABLE IF EXISTS `weapons`;
DROP TABLE IF EXISTS `operators`;
DROP TABLE IF EXISTS `seasons`;
DROP TABLE IF EXISTS `items`;

-- 1. Single normalized weapons table (all 8 weapon types together)
CREATE TABLE `weapons` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(64) NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `category` ENUM(
    'Assault Rifle',
    'SMG',
    'LMG',
    'Shotgun',
    'Pistol',
    'Marksman Rifle',
    'Sniper Rifle',
    'Special'
  ) NOT NULL,
  `ammo_caliber` VARCHAR(48) NOT NULL,
  `fire_mode` VARCHAR(32) NOT NULL COMMENT 'e.g. Auto / Semi, Semi, Burst, Single',
  `capacity` SMALLINT UNSIGNED NOT NULL COMMENT 'Base magazine capacity',
  `muzzle_velocity` SMALLINT UNSIGNED NOT NULL COMMENT 'Base muzzle velocity in m/s',
  `season_added` VARCHAR(16) NOT NULL DEFAULT 'Launch',
  `short_description` TEXT NOT NULL,
  `is_featured` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_weapons_slug` (`slug`),
  KEY `idx_weapons_category` (`category`),
  KEY `idx_weapons_season` (`season_added`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Mode-specific weapon stats (operations vs. warfare)
CREATE TABLE `weapon_stats` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `weapon_id` INT UNSIGNED NOT NULL,
  `mode` ENUM('operations', 'warfare') NOT NULL,
  `damage` DECIMAL(6,2) NOT NULL COMMENT 'Numeric base damage (total pellet sum or per-shot)',
  `damage_display` VARCHAR(24) NOT NULL COMMENT 'Human-readable damage, e.g. 30x8 for shotguns',
  `range_m` SMALLINT UNSIGNED NOT NULL COMMENT 'Effective damage range in meters',
  `control` SMALLINT UNSIGNED NOT NULL COMMENT 'Recoil control score (0-100)',
  `handling` SMALLINT UNSIGNED NOT NULL COMMENT 'ADS & mobility score (0-100)',
  `stability` SMALLINT UNSIGNED NOT NULL COMMENT 'Horizontal recoil & sway score (0-100)',
  `accuracy` SMALLINT UNSIGNED NOT NULL COMMENT 'Hip-fire & spread score (0-100)',
  `fire_rate_rpm` SMALLINT UNSIGNED NOT NULL COMMENT 'Rounds per minute',
  `capacity` SMALLINT UNSIGNED NOT NULL COMMENT 'Standard mode magazine capacity',
  `fire_mode` VARCHAR(32) NOT NULL,
  `muzzle_velocity` SMALLINT UNSIGNED NOT NULL COMMENT 'Muzzle velocity in m/s',
  `ammo_caliber` VARCHAR(48) NOT NULL,
  `tier` ENUM('S+', 'S', 'A', 'B', 'C') NOT NULL DEFAULT 'B',
  `recommended_role` VARCHAR(100) NOT NULL,
  `pick_priority` SMALLINT UNSIGNED NOT NULL DEFAULT 99 COMMENT 'Lower = take first recommendation',
  `why_take_first` VARCHAR(255) NOT NULL DEFAULT '',
  `estimated_cost_alloy` INT UNSIGNED NOT NULL DEFAULT 0 COMMENT 'Typical Operations build cost in Tekniq Alloy',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_weapon_mode` (`weapon_id`, `mode`),
  KEY `idx_stats_mode_tier` (`mode`, `tier`),
  KEY `idx_stats_priority` (`mode`, `pick_priority`),
  KEY `idx_stats_damage` (`mode`, `damage`),
  KEY `idx_stats_control` (`mode`, `control`),
  CONSTRAINT `fk_weapon_stats_weapon`
    FOREIGN KEY (`weapon_id`) REFERENCES `weapons` (`id`)
    ON DELETE CASCADE
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Recommended Gunsmith loadouts & share codes per weapon/mode
CREATE TABLE `weapon_loadouts` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `weapon_id` INT UNSIGNED NOT NULL,
  `mode` ENUM('operations', 'warfare') NOT NULL,
  `build_name` VARCHAR(100) NOT NULL,
  `playstyle` VARCHAR(64) NOT NULL,
  `budget_tier` ENUM('Budget', 'Balanced', 'Meta', 'Max-Tier') NOT NULL DEFAULT 'Meta',
  `share_code` VARCHAR(128) NOT NULL,
  `attachments_json` JSON NOT NULL COMMENT 'Recommended attachments keyed by slot',
  `notes` TEXT,
  PRIMARY KEY (`id`),
  KEY `idx_loadouts_weapon_mode` (`weapon_id`, `mode`),
  CONSTRAINT `fk_weapon_loadouts_weapon`
    FOREIGN KEY (`weapon_id`) REFERENCES `weapons` (`id`)
    ON DELETE CASCADE
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Supplementary table: Operators (sourced from deltaforceapi.com & wiki)
CREATE TABLE `operators` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(64) NOT NULL,
  `name` VARCHAR(64) NOT NULL,
  `real_name` VARCHAR(100) NOT NULL,
  `class` ENUM('Assault', 'Support', 'Engineer', 'Recon') NOT NULL,
  `division` VARCHAR(100) NOT NULL,
  `season_added` VARCHAR(16) NOT NULL DEFAULT 'Launch',
  `tactical_gear` VARCHAR(200) NOT NULL,
  `best_categories` VARCHAR(120) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_operators_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Supplementary table: Seasons (sourced from deltaforceapi.com & wiki)
CREATE TABLE `seasons` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `code` VARCHAR(16) NOT NULL,
  `name` VARCHAR(80) NOT NULL,
  `release_year` VARCHAR(16) NOT NULL,
  `highlight_weapons` VARCHAR(200) NOT NULL,
  `summary` TEXT NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_seasons_code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Supplementary table: Operations Items & Ammo (deltaforceapi.com style)
CREATE TABLE `items` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `item_type` VARCHAR(48) NOT NULL,
  `quality` TINYINT UNSIGNED NOT NULL DEFAULT 3 COMMENT '1=Common .. 6=Red/Mythic',
  `avg_price_alloy` INT UNSIGNED NOT NULL DEFAULT 0,
  `description` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_items_type` (`item_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
