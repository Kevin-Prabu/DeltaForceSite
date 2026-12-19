// Normalized Delta Force weapon, loadout, operator, season, and item dataset
// Compiled from deltaforcedb.com/wiki, official Delta Force Wiki (fandom),
// deltaforcetools.gg, and deltaforceapi.com metadata structure.

const weapons = [
  // ======================== ASSAULT RIFLES (16) ========================
  {
    slug: 'm4a1',
    name: 'M4A1',
    category: 'Assault Rifle',
    ammo_caliber: '5.56x45mm NATO',
    fire_mode: 'Auto / Semi',
    capacity: 30,
    muzzle_velocity: 620,
    season_added: 'Launch',
    is_featured: 1,
    short_description: 'The benchmark zero-recoil laser rifle. Exceptional attachment ecosystem makes it the safest first pick in both modes.',
    stats: {
      operations: {
        damage: 21, damage_display: '21', range_m: 32, control: 45, handling: 60, stability: 56, accuracy: 56,
        fire_rate_rpm: 800, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 620, ammo_caliber: '5.56x45mm NATO',
        tier: 'S+', recommended_role: 'All-Rounder / Zero-Recoil Laser', pick_priority: 1,
        why_take_first: 'Easiest recoil in the game, cheap to build mid-tier, shreds Level 3–4 armor with AP ammo.',
        estimated_cost_alloy: 185000
      },
      warfare: {
        damage: 20, damage_display: '20', range_m: 30, control: 41, handling: 58, stability: 55, accuracy: 55,
        fire_rate_rpm: 800, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 620, ammo_caliber: '5.56x45mm NATO',
        tier: 'S+', recommended_role: 'All-Rounder / Mid-Range Beam', pick_priority: 1,
        why_take_first: 'Reliable across every Havoc Warfare map with minimal recoil climb and fast TTK.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'Balanced Extraction Laser',
        playstyle: 'Low-Recoil Mid-Range',
        budget_tier: 'Balanced',
        share_code: 'M4A1 Assault Rifle-Operations-6G2EUN00CA314K14OPS01',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'AR Gabriel Long Barrel', Foregrip: 'Secret Order Bevel Foregrip', Magazine: '45-Round Extended Mag', Stock: '416 Light Stock', Optic: 'Panoramic Red Dot' },
        notes: 'Pair with 5.56x45mm M855A1 (Lv.4) for consistent Dam/Brakkesh extractions.'
      },
      warfare: {
        build_name: 'Zero-Recoil Warfare Beam',
        playstyle: 'Objective Anchor',
        budget_tier: 'Meta',
        share_code: 'M4A1 Assault Rifle-Warfare-6G2EUN00CA314K14ST7SS',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'AR Gabriel Long Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '45-Round Extended Mag', Stock: 'Skeleton Sniper Stock', Optic: 'VMX Sight' },
        notes: 'Virtually zero vertical kick out to 55m. Ideal first unlock to max out.'
      }
    }
  },
  {
    slug: 'ci-19',
    name: 'CI-19',
    category: 'Assault Rifle',
    ammo_caliber: '5.8x42mm',
    fire_mode: 'Auto / Semi',
    capacity: 30,
    muzzle_velocity: 645,
    season_added: 'S1',
    is_featured: 1,
    short_description: 'Hard-hitting modern bullpup/service rifle dominating mid-range fights with crisp damage-per-shot and rapid handling.',
    stats: {
      operations: {
        damage: 27, damage_display: '27', range_m: 30, control: 44, handling: 61, stability: 52, accuracy: 56,
        fire_rate_rpm: 706, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 645, ammo_caliber: '5.8x42mm',
        tier: 'S+', recommended_role: 'Aggressive Mid-Range Meta', pick_priority: 2,
        why_take_first: 'Higher per-bullet damage than M4A1 with snappy ADS; excels against geared extraction squads.',
        estimated_cost_alloy: 260000
      },
      warfare: {
        damage: 26, damage_display: '26', range_m: 27, control: 42, handling: 60, stability: 50, accuracy: 56,
        fire_rate_rpm: 706, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 645, ammo_caliber: '5.8x42mm',
        tier: 'S+', recommended_role: 'Versatile Frontline Meta', pick_priority: 2,
        why_take_first: 'Community favorite Warfare rifle with effortless 3-to-4 tap potential at mid range.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'CI-19 Raider AP Build',
        playstyle: 'High-Tier Squad Wipe',
        budget_tier: 'Meta',
        share_code: 'CI-19 Assault Rifle-Operations-6HNEL2G0EIPHRNLIOPS02',
        attachments: { Muzzle: 'Practical Suppressor', Barrel: 'New Leviathan Long Barrel', Foregrip: 'K1 Elite Bevel Grip', Magazine: '60-Round Drum Mag', Stock: 'PT-3 Stock', Optic: 'Cobra Accurate Sight' },
        notes: 'High pen 5.8x42mm melts Level 4–5 helmets quickly.'
      },
      warfare: {
        build_name: 'CI-19 All-Rounder Meta',
        playstyle: 'Frontline Slayer',
        budget_tier: 'Meta',
        share_code: 'CI-19 Assault Rifle-Warfare-6HNEL2G0EIPHRNLI0J8JI',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'New Leviathan Long Barrel', Foregrip: 'Secret Order Bevel Foregrip', Magazine: '60-Round Drum Mag', Stock: 'PT-3 Stock', Optic: 'Panoramic Red Dot' },
        notes: 'Verified meta community code balancing recoil, velocity, and magazine depth.'
      }
    }
  },
  {
    slug: 'k416',
    name: 'K416',
    category: 'Assault Rifle',
    ammo_caliber: '5.56x45mm NATO',
    fire_mode: 'Auto / Semi',
    capacity: 30,
    muzzle_velocity: 610,
    season_added: 'Launch',
    is_featured: 1,
    short_description: 'High fire-rate close-to-mid assault rifle that shreds up close while staying controllable with a foregrip.',
    stats: {
      operations: {
        damage: 22, damage_display: '22', range_m: 22, control: 45, handling: 62, stability: 52, accuracy: 57,
        fire_rate_rpm: 880, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 610, ammo_caliber: '5.56x45mm NATO',
        tier: 'S', recommended_role: 'Close-Mid Entry Fragger', pick_priority: 6,
        why_take_first: '880 RPM gives SMG-like close TTK while keeping rifle range versatility.',
        estimated_cost_alloy: 295000
      },
      warfare: {
        damage: 21, damage_display: '21', range_m: 20, control: 44, handling: 61, stability: 52, accuracy: 57,
        fire_rate_rpm: 880, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 610, ammo_caliber: '5.56x45mm NATO',
        tier: 'S', recommended_role: 'Aggressive Pusher', pick_priority: 6,
        why_take_first: 'One of the fastest-killing ARs inside 25 meters in Warfare.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'K416 CQB Striker',
        playstyle: 'Building Clear',
        budget_tier: 'Max-Tier',
        share_code: 'K416 Assault Rifle-Operations-6F96VTC00K416OPS03',
        attachments: { Muzzle: 'Advanced Multi-Caliber Suppressor', Barrel: 'K416 A8 Long Barrel', Foregrip: 'Angled Hand Stop', Magazine: '45-Round Extended Mag', Stock: '416 Light Stock', Optic: 'Mini Red Dot' },
        notes: 'High ammo burn—bring extra 5.56 stacks into raids.'
      },
      warfare: {
        build_name: 'K416 High-RPM Rusher',
        playstyle: 'Point Capture',
        budget_tier: 'Meta',
        share_code: 'K416 Assault Rifle-Warfare-6F96VTC00K416WAR03',
        attachments: { Muzzle: 'Bastion Horizontal Compensator', Barrel: 'K416 A8 Long Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '45-Round Extended Mag', Stock: '416 Light Stock', Optic: 'Panoramic Red Dot' },
        notes: 'Excels on urban flags and corridor pushes.'
      }
    }
  },
  {
    slug: 'sg-552',
    name: 'SG 552',
    category: 'Assault Rifle',
    ammo_caliber: '5.56x45mm NATO',
    fire_mode: 'Auto / Semi / Burst',
    capacity: 30,
    muzzle_velocity: 660,
    season_added: 'Launch',
    is_featured: 1,
    short_description: 'High-RPM precision rifle combining 906 RPM fire rate with 40m effective range.',
    stats: {
      operations: {
        damage: 20, damage_display: '20', range_m: 40, control: 47, handling: 61, stability: 53, accuracy: 53,
        fire_rate_rpm: 906, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 660, ammo_caliber: '5.56x45mm NATO',
        tier: 'S', recommended_role: 'Fast-Firing Angle Holder', pick_priority: 7,
        why_take_first: '40m range with 906 RPM lets you out-gun slower rifles on open sightlines.',
        estimated_cost_alloy: 210000
      },
      warfare: {
        damage: 19, damage_display: '19', range_m: 40, control: 46, handling: 61, stability: 52, accuracy: 53,
        fire_rate_rpm: 906, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 660, ammo_caliber: '5.56x45mm NATO',
        tier: 'S+', recommended_role: 'Long-Lane Laser Beam', pick_priority: 4,
        why_take_first: 'Insanely accurate high-RPM beam for holding objectives across large Warfare maps.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'SG 552 Recon Support',
        playstyle: 'Mid-Long Precision',
        budget_tier: 'Balanced',
        share_code: 'SG552 Assault Rifle-Operations-6G2EUTS0OPS04',
        attachments: { Muzzle: 'Practical Suppressor', Barrel: 'SG Long Precision Barrel', Foregrip: 'Phase Combat Foregrip', Magazine: '45-Round Extended Mag', Stock: 'Shadow Rail Stock', Optic: 'Recon 1.5/5x Scope' },
        notes: 'Use burst or short sprays beyond 50m to conserve ammo.'
      },
      warfare: {
        build_name: 'SG 552 Laser Build',
        playstyle: 'Angle Holder',
        budget_tier: 'Meta',
        share_code: 'SG552 Assault Rifle-Warfare-6G2EUTS0CA314K14ST7SS',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'SG Long Precision Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '45-Round Extended Mag', Stock: 'Skeleton Stock', Optic: 'VMX Sight' },
        notes: 'One of the easiest rifles to beam moving targets past 60m.'
      }
    }
  },
  {
    slug: 'm7',
    name: 'M7',
    category: 'Assault Rifle',
    ammo_caliber: '6.8x51mm',
    fire_mode: 'Auto / Semi',
    capacity: 20,
    muzzle_velocity: 710,
    season_added: 'Launch',
    is_featured: 1,
    short_description: 'Next-gen battle rifle firing heavy 6.8mm rounds with tremendous armor penetration and range.',
    stats: {
      operations: {
        damage: 27, damage_display: '27', range_m: 44, control: 36, handling: 55, stability: 59, accuracy: 48,
        fire_rate_rpm: 649, capacity: 20, fire_mode: 'Auto / Semi', muzzle_velocity: 710, ammo_caliber: '6.8x51mm',
        tier: 'S+', recommended_role: 'Armor-Piercing Battle Rifle', pick_priority: 3,
        why_take_first: 'Devastates Level 5–6 armor in Operations at distances where standard ARs fall off.',
        estimated_cost_alloy: 340000
      },
      warfare: {
        damage: 25, damage_display: '25', range_m: 40, control: 34, handling: 55, stability: 58, accuracy: 47,
        fire_rate_rpm: 649, capacity: 20, fire_mode: 'Auto / Semi', muzzle_velocity: 710, ammo_caliber: '6.8x51mm',
        tier: 'S', recommended_role: 'Mid-Long Stopping Power', pick_priority: 5,
        why_take_first: 'Punishing 6.8mm punch at range; manageable once recoil attachments are unlocked.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'M7 Heavy Armor Breaker',
        playstyle: 'High-Value Raid',
        budget_tier: 'Max-Tier',
        share_code: 'M7 Battle Rifle-Operations-6IC7A2C0M7OPS05',
        attachments: { Muzzle: '6.8 Tactical Suppressor', Barrel: 'Tidal Heavy Barrel', Foregrip: 'Secret Order Bevel Foregrip', Magazine: '30-Round Extended Mag', Stock: 'UR Spec Ops Stock', Optic: 'LPVO 1-4x' },
        notes: 'Worth the cost when running Space City or Brakkesh.'
      },
      warfare: {
        build_name: 'M7 Warfare Meta',
        playstyle: 'Mid-Long Dominance',
        budget_tier: 'Meta',
        share_code: 'M7 Battle Rifle-Warfare-6IC7A2C02L59625BAUDJA',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'Tidal Heavy Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '30-Round Extended Mag', Stock: 'UR Spec Ops Stock', Optic: 'Panoramic Red Dot' },
        notes: 'Control vertical bounce with steady pull-down for ruthless TTK.'
      }
    }
  },
  {
    slug: 'scar-h',
    name: 'SCAR-H',
    category: 'Assault Rifle',
    ammo_caliber: '7.62x51mm NATO',
    fire_mode: 'Auto / Semi',
    capacity: 20,
    muzzle_velocity: 685,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Hard-hitting 7.62 battle rifle built for disciplined mid-to-long engagements.',
    stats: {
      operations: {
        damage: 26, damage_display: '26', range_m: 42, control: 42, handling: 58, stability: 56, accuracy: 46,
        fire_rate_rpm: 585, capacity: 20, fire_mode: 'Auto / Semi', muzzle_velocity: 685, ammo_caliber: '7.62x51mm NATO',
        tier: 'S', recommended_role: 'Mid-Long Hard Hitter', pick_priority: 8,
        why_take_first: 'Slow fire rate makes recoil predictable and conserves expensive 7.62x51mm ammo.',
        estimated_cost_alloy: 230000
      },
      warfare: {
        damage: 25, damage_display: '25', range_m: 40, control: 40, handling: 58, stability: 55, accuracy: 45,
        fire_rate_rpm: 585, capacity: 20, fire_mode: 'Auto / Semi', muzzle_velocity: 685, ammo_caliber: '7.62x51mm NATO',
        tier: 'S', recommended_role: 'Lane Control Rifle', pick_priority: 9,
        why_take_first: 'Steady damage curve across 40m with easy tap-fire precision.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'SCAR-H Value Marksman AR',
        playstyle: 'Precision Extraction',
        budget_tier: 'Balanced',
        share_code: 'SCAR-H Battle Rifle-Operations-6H1SCAROPS06',
        attachments: { Muzzle: '7.62 Whisper Suppressor', Barrel: 'SCAR-H Beaver Long Barrel', Foregrip: 'Phase Combat Foregrip', Magazine: '30-Round Mag', Stock: 'PT-1 Heavy Stock', Optic: '2x Tactical Scope' },
        notes: 'Extremely efficient per-shot damage.'
      },
      warfare: {
        build_name: 'SCAR-H Steady Anchor',
        playstyle: 'Mid-Range Support',
        budget_tier: 'Meta',
        share_code: 'SCAR-H Battle Rifle-Warfare-6H1SCARWAR06',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'SCAR-H Beaver Long Barrel', Foregrip: 'Secret Order Bevel Foregrip', Magazine: '30-Round Mag', Stock: 'Core Stock', Optic: 'VMX Sight' },
        notes: 'Great alternative to M7 with friendlier vertical control.'
      }
    }
  },
  {
    slug: 'car-15',
    name: 'CAR-15',
    category: 'Assault Rifle',
    ammo_caliber: '5.56x45mm NATO',
    fire_mode: 'Auto / Semi',
    capacity: 30,
    muzzle_velocity: 605,
    season_added: 'Launch',
    is_featured: 1,
    short_description: 'Ultra-reliable budget carbine with stellar base control and low upgrade cost.',
    stats: {
      operations: {
        damage: 25, damage_display: '25', range_m: 30, control: 52, handling: 59, stability: 56, accuracy: 54,
        fire_rate_rpm: 632, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 605, ammo_caliber: '5.56x45mm NATO',
        tier: 'S', recommended_role: 'Best Budget First Raid Gun', pick_priority: 4,
        why_take_first: 'Low Tekniq Alloy cost and 52 base control—zero risk starter for new Operations players.',
        estimated_cost_alloy: 68000
      },
      warfare: {
        damage: 25, damage_display: '25', range_m: 30, control: 50, handling: 58, stability: 55, accuracy: 53,
        fire_rate_rpm: 632, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 605, ammo_caliber: '5.56x45mm NATO',
        tier: 'S+', recommended_role: 'Beginner-Friendly Laser', pick_priority: 7,
        why_take_first: 'Available early and beams reliably straight out of the box.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'Budget Zero-Risk CAR-15',
        playstyle: 'Loot & Extract',
        budget_tier: 'Budget',
        share_code: 'CAR-15 Assault Rifle-Operations-6BUDGETCAR15',
        attachments: { Muzzle: 'Practical Flash Hider', Barrel: 'Standard Carbine Barrel', Foregrip: 'Vertical Stubby Grip', Magazine: '30-Round Mag', Stock: 'Tactical Light Stock', Optic: 'Mini Red Dot' },
        notes: 'Sub-70k total cost makes it ideal for solo money runs.'
      },
      warfare: {
        build_name: 'CAR-15 Easy Beam',
        playstyle: 'All-Rounder',
        budget_tier: 'Balanced',
        share_code: 'CAR-15 Assault Rifle-Warfare-6WARCAR15BEAM',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'AR Gabriel Long Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '45-Round Extended Mag', Stock: '416 Light Stock', Optic: 'Panoramic Red Dot' },
        notes: 'Great training rifle before transitioning to M4A1 or CI-19.'
      }
    }
  },
  {
    slug: 'aug',
    name: 'AUG',
    category: 'Assault Rifle',
    ammo_caliber: '5.56x45mm NATO',
    fire_mode: 'Auto / Semi',
    capacity: 30,
    muzzle_velocity: 675,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Highest base recoil control in the assault rifle class (60), built like a laser pointer.',
    stats: {
      operations: {
        damage: 21, damage_display: '21', range_m: 40, control: 60, handling: 54, stability: 60, accuracy: 54,
        fire_rate_rpm: 679, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 675, ammo_caliber: '5.56x45mm NATO',
        tier: 'A', recommended_role: 'Steady Long-Range AR', pick_priority: 11,
        why_take_first: '60 base control means you barely need expensive recoil parts to land every shot.',
        estimated_cost_alloy: 135000
      },
      warfare: {
        damage: 20, damage_display: '20', range_m: 40, control: 60, handling: 54, stability: 59, accuracy: 53,
        fire_rate_rpm: 679, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 675, ammo_caliber: '5.56x45mm NATO',
        tier: 'S', recommended_role: 'Precision Angle Holder', pick_priority: 8,
        why_take_first: 'Easiest full-auto rifle past 50m without recoil fatigue.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'AUG Budget Laser',
        playstyle: 'Low-Cost Overwatch',
        budget_tier: 'Budget',
        share_code: 'AUG Assault Rifle-Operations-6AUGOPSBUILD',
        attachments: { Muzzle: 'Practical Suppressor', Barrel: 'Integrated AUG Barrel', Foregrip: 'Integral Grip', Magazine: '42-Round Mag', Stock: 'AUG Rubber Pad', Optic: 'Integrated 1.5x/3x' },
        notes: 'Huge savings on optic and grip slots.'
      },
      warfare: {
        build_name: 'AUG Precision Beam',
        playstyle: 'Long Sightline',
        budget_tier: 'Meta',
        share_code: 'AUG Assault Rifle-Warfare-6G2EURK0CA314K14ST7SS',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'AUG Long Precision Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '42-Round Mag', Stock: 'AUG Tactical Pad', Optic: 'VMX Sight' },
        notes: 'Verified zero-kick community Warfare code.'
      }
    }
  },
  {
    slug: 'k437',
    name: 'K437',
    category: 'Assault Rifle',
    ammo_caliber: '5.56x45mm / .300 BLK',
    fire_mode: 'Auto / Semi',
    capacity: 30,
    muzzle_velocity: 590,
    season_added: 'S4',
    is_featured: 0,
    short_description: 'Seasonal tactical carbine combining strong 24 damage with brisk 780 RPM fire rate.',
    stats: {
      operations: {
        damage: 25, damage_display: '25', range_m: 24, control: 46, handling: 57, stability: 54, accuracy: 50,
        fire_rate_rpm: 780, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 590, ammo_caliber: '.300 BLK',
        tier: 'S+', recommended_role: 'Mid-Close Meta Carbine', pick_priority: 5,
        why_take_first: 'Punchy damage meets 780 RPM for elite indoor and mid-range duels.',
        estimated_cost_alloy: 280000
      },
      warfare: {
        damage: 24, damage_display: '24', range_m: 20, control: 45, handling: 55, stability: 53, accuracy: 49,
        fire_rate_rpm: 780, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 590, ammo_caliber: '.300 BLK',
        tier: 'S+', recommended_role: 'Aggressive Flanker', pick_priority: 6,
        why_take_first: 'Seasonal meta standout that dominates contested Warfare points.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'K437 Silent Raider',
        playstyle: 'CQB Stealth',
        budget_tier: 'Meta',
        share_code: 'K437 Assault Rifle-Operations-6K437OPS09',
        attachments: { Muzzle: 'Integral Tactical Suppressor', Barrel: 'K437 Mid Barrel', Foregrip: 'Angled Hand Stop', Magazine: '45-Round Mag', Stock: 'Skeleton Stock', Optic: 'Mini Red Dot' },
        notes: 'Subsonic feel with great armor shred inside 25m.'
      },
      warfare: {
        build_name: 'K437 Point Sweeper',
        playstyle: 'Aggressive Entry',
        budget_tier: 'Meta',
        share_code: 'K437 Assault Rifle-Warfare-6K437WAR09',
        attachments: { Muzzle: 'Bastion Compensator', Barrel: 'K437 Extended Barrel', Foregrip: 'Secret Order Bevel Foregrip', Magazine: '45-Round Mag', Stock: '416 Light Stock', Optic: 'Panoramic Red Dot' },
        notes: 'Pairs well with D-Wolf or Vyron movement.'
      }
    }
  },
  {
    slug: 'akm',
    name: 'AKM',
    category: 'Assault Rifle',
    ammo_caliber: '7.62x39mm',
    fire_mode: 'Auto / Semi',
    capacity: 30,
    muzzle_velocity: 600,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Classic high-damage 7.62x39mm workhorse with stout recoil and strong armor damage.',
    stats: {
      operations: {
        damage: 27, damage_display: '27', range_m: 30, control: 40, handling: 55, stability: 56, accuracy: 54,
        fire_rate_rpm: 600, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 600, ammo_caliber: '7.62x39mm',
        tier: 'A', recommended_role: 'Hard-Hitting Value AR', pick_priority: 14,
        why_take_first: 'Abundant 7.62x39mm ammo on AI bots makes sustaining raids easy.',
        estimated_cost_alloy: 110000
      },
      warfare: {
        damage: 26, damage_display: '26', range_m: 30, control: 39, handling: 54, stability: 55, accuracy: 53,
        fire_rate_rpm: 600, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 600, ammo_caliber: '7.62x39mm',
        tier: 'B', recommended_role: 'Heavy Bruiser', pick_priority: 19,
        why_take_first: 'Solid damage per bullet but requires recoil control attachments.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'AKM Budget AP Runner',
        playstyle: 'Scavenging / Value',
        budget_tier: 'Budget',
        share_code: 'AKM Assault Rifle-Operations-6AKMOPS10',
        attachments: { Muzzle: 'AK Heavy Compensator', Barrel: 'AKM Combat Barrel', Foregrip: 'RK-1 Foregrip', Magazine: '40-Round Mag', Stock: 'PT-1 Stock', Optic: 'Cobra Red Dot' },
        notes: 'Use BP ammo for cost-effective Level 4 armor kills.'
      },
      warfare: {
        build_name: 'AKM Stabilized Build',
        playstyle: 'Mid-Range Punisher',
        budget_tier: 'Balanced',
        share_code: 'AKM Assault Rifle-Warfare-6AKMWAR10',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'AKM Heavy Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '40-Round Mag', Stock: 'PT-3 Stock', Optic: 'Panoramic Red Dot' },
        notes: 'Burst past 35 meters to stay on target.'
      }
    }
  },
  {
    slug: 'ak-12',
    name: 'AK-12',
    category: 'Assault Rifle',
    ammo_caliber: '5.45x39mm',
    fire_mode: 'Auto / Semi / Burst',
    capacity: 30,
    muzzle_velocity: 635,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Modernized AK with noticeably smoother recoil and quicker fire rate than the AKM.',
    stats: {
      operations: {
        damage: 22, damage_display: '22', range_m: 32, control: 49, handling: 58, stability: 56, accuracy: 54,
        fire_rate_rpm: 735, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 635, ammo_caliber: '5.45x39mm',
        tier: 'A', recommended_role: 'Reliable Mid-Range Rifle', pick_priority: 15,
        why_take_first: 'Great upgrade from AKM with tighter spray and cheap 5.45 ammo.',
        estimated_cost_alloy: 145000
      },
      warfare: {
        damage: 21, damage_display: '21', range_m: 30, control: 48, handling: 57, stability: 56, accuracy: 54,
        fire_rate_rpm: 735, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 635, ammo_caliber: '5.45x39mm',
        tier: 'A', recommended_role: 'Versatile Rifleman', pick_priority: 13,
        why_take_first: 'Smooth recoil curve ideal for players who prefer Russian platforms.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'AK-12 Steady Raid',
        playstyle: 'All-Rounder',
        budget_tier: 'Balanced',
        share_code: 'AK-12 Assault Rifle-Operations-6AK12OPS11',
        attachments: { Muzzle: '5.45 Suppressor', Barrel: 'AK-12 Standard Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '45-Round Mag', Stock: 'PT-3 Stock', Optic: 'Mini Red Dot' },
        notes: 'Balanced performance across Zero Dam and Layali Grove.'
      },
      warfare: {
        build_name: 'AK-12 Beam Config',
        playstyle: 'Frontline Support',
        budget_tier: 'Balanced',
        share_code: 'AK-12 Assault Rifle-Warfare-6AK12WAR11',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'AK-12 Heavy Barrel', Foregrip: 'Secret Order Bevel Foregrip', Magazine: '45-Round Mag', Stock: 'PT-3 Stock', Optic: 'VMX Sight' },
        notes: 'Strong consistency at medium range.'
      }
    }
  },
  {
    slug: 'qbz95-1',
    name: 'QBZ95-1',
    category: 'Assault Rifle',
    ammo_caliber: '5.8x42mm',
    fire_mode: 'Auto / Semi',
    capacity: 30,
    muzzle_velocity: 660,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Compact bullpup rifle offering 40m effective range and crisp 52 base control.',
    stats: {
      operations: {
        damage: 23, damage_display: '23', range_m: 40, control: 53, handling: 56, stability: 59, accuracy: 55,
        fire_rate_rpm: 679, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 660, ammo_caliber: '5.8x42mm',
        tier: 'A', recommended_role: 'Long-Range Bullpup', pick_priority: 16,
        why_take_first: 'Cheap to kit out with solid 5.8mm velocity.',
        estimated_cost_alloy: 120000
      },
      warfare: {
        damage: 22, damage_display: '22', range_m: 40, control: 52, handling: 55, stability: 58, accuracy: 54,
        fire_rate_rpm: 679, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 660, ammo_caliber: '5.8x42mm',
        tier: 'A', recommended_role: 'Mid-Long Precision', pick_priority: 14,
        why_take_first: 'Very forgiving horizontal stability in sustained bursts.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'QBZ95-1 Ranger',
        playstyle: 'Mid-Long Range',
        budget_tier: 'Budget',
        share_code: 'QBZ95-1 Assault Rifle-Operations-6QBZOPS12',
        attachments: { Muzzle: 'Practical Suppressor', Barrel: 'QBZ Long Barrel', Foregrip: 'Phase Combat Foregrip', Magazine: '45-Round Mag', Stock: 'Standard Bullpup Pad', Optic: '2x Scope' },
        notes: 'Affordable 5.8mm entry rifle.'
      },
      warfare: {
        build_name: 'QBZ95-1 Control Build',
        playstyle: 'Lane Anchor',
        budget_tier: 'Balanced',
        share_code: 'QBZ95-1 Assault Rifle-Warfare-6QBZWAR12',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'QBZ Long Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '45-Round Mag', Stock: 'Tactical Recoil Pad', Optic: 'VMX Sight' },
        notes: 'Great stepping stone to the CI-19.'
      }
    }
  },
  {
    slug: 'as-val',
    name: 'AS Val',
    category: 'Assault Rifle',
    ammo_caliber: '9x39mm',
    fire_mode: 'Auto / Semi',
    capacity: 20,
    muzzle_velocity: 410,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Integrally suppressed 972 RPM shredder built for silent close-quarters eliminations.',
    stats: {
      operations: {
        damage: 21, damage_display: '21', range_m: 20, control: 44, handling: 63, stability: 52, accuracy: 58,
        fire_rate_rpm: 972, capacity: 20, fire_mode: 'Auto / Semi', muzzle_velocity: 410, ammo_caliber: '9x39mm',
        tier: 'S', recommended_role: 'Stealth CQB Shredder', pick_priority: 9,
        why_take_first: 'Built-in silencer + 972 RPM deletes unsuspecting players before they react.',
        estimated_cost_alloy: 310000
      },
      warfare: {
        damage: 20, damage_display: '20', range_m: 20, control: 43, handling: 62, stability: 51, accuracy: 57,
        fire_rate_rpm: 972, capacity: 20, fire_mode: 'Auto / Semi', muzzle_velocity: 410, ammo_caliber: '9x39mm',
        tier: 'A', recommended_role: 'Flank Assassin', pick_priority: 15,
        why_take_first: 'Blistering close-range TTK, though small base mag demands careful positioning.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'AS Val Ghost Clearer',
        playstyle: 'Silent CQB',
        budget_tier: 'Max-Tier',
        share_code: 'ASVAL Assault Rifle-Operations-6ASVALOPS13',
        attachments: { Muzzle: 'Integrated Suppressor', Barrel: 'Integrated Heavy Barrel', Foregrip: 'Angled Hand Stop', Magazine: '30-Round Extended Mag', Stock: 'VSS Polymer Stock', Optic: 'Mini Red Dot' },
        notes: 'Requires 30-round mag for multi-enemy fights.'
      },
      warfare: {
        build_name: 'AS Val Flank SMG-Rifle',
        playstyle: 'Close Flanker',
        budget_tier: 'Meta',
        share_code: 'ASVAL Assault Rifle-Warfare-6ASVALWAR13',
        attachments: { Muzzle: 'Integrated Suppressor', Barrel: 'Integrated Heavy Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '30-Round Extended Mag', Stock: 'Skeleton Stock', Optic: 'Panoramic Red Dot' },
        notes: 'Play tight indoor lanes and reload between duels.'
      }
    }
  },
  {
    slug: 'mcx-lt',
    name: 'MCX LT',
    category: 'Assault Rifle',
    ammo_caliber: '.300 BLK',
    fire_mode: 'Auto / Semi',
    capacity: 30,
    muzzle_velocity: 615,
    season_added: 'S6',
    is_featured: 1,
    short_description: 'Recent seasonal powerhouse pairing 34 base damage with 750 RPM and crisp handling.',
    stats: {
      operations: {
        damage: 34, damage_display: '34', range_m: 32, control: 45, handling: 62, stability: 54, accuracy: 58,
        fire_rate_rpm: 750, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 615, ammo_caliber: '.300 BLK',
        tier: 'S+', recommended_role: 'High-Damage Flex Meta', pick_priority: 5,
        why_take_first: 'Exceptional damage-to-fire-rate ratio melts armored operators fast.',
        estimated_cost_alloy: 360000
      },
      warfare: {
        damage: 34, damage_display: '34', range_m: 30, control: 44, handling: 61, stability: 53, accuracy: 57,
        fire_rate_rpm: 750, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 615, ammo_caliber: '.300 BLK',
        tier: 'S+', recommended_role: 'All-Purpose Slayer', pick_priority: 3,
        why_take_first: 'One of the strongest seasonal weapons added to Delta Force.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'MCX LT Apex Raid',
        playstyle: 'Tier-5 Hunting',
        budget_tier: 'Max-Tier',
        share_code: 'MCX-LT Assault Rifle-Operations-6MCXOPS14',
        attachments: { Muzzle: 'Tactical Suppressor', Barrel: 'MCX Spear LT Barrel', Foregrip: 'Secret Order Bevel Foregrip', Magazine: '45-Round Mag', Stock: 'Folding Minimalist Stock', Optic: 'Panoramic Red Dot' },
        notes: 'High market demand—insure/protect carefully in raids.'
      },
      warfare: {
        build_name: 'MCX LT Meta Beam',
        playstyle: 'Aggressive Anchor',
        budget_tier: 'Meta',
        share_code: 'MCX-LT Assault Rifle-Warfare-6MCXWAR14',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'MCX Spear LT Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '45-Round Mag', Stock: 'Folding Minimalist Stock', Optic: 'VMX Sight' },
        notes: 'Shreds at both close and medium engagements.'
      }
    }
  },
  {
    slug: 'rm277',
    name: 'RM277',
    category: 'Assault Rifle',
    ammo_caliber: '6.8x51mm',
    fire_mode: 'Auto / Semi',
    capacity: 20,
    muzzle_velocity: 735,
    season_added: 'S7',
    is_featured: 0,
    short_description: 'Long-range 6.8mm bullpup battle rifle with massive 55m effective range.',
    stats: {
      operations: {
        damage: 29, damage_display: '29', range_m: 55, control: 49, handling: 51, stability: 60, accuracy: 45,
        fire_rate_rpm: 550, capacity: 20, fire_mode: 'Auto / Semi', muzzle_velocity: 735, ammo_caliber: '6.8x51mm',
        tier: 'S', recommended_role: 'Long-Range Battle Rifle', pick_priority: 10,
        why_take_first: '55m range bridges the gap between assault rifles and DMRs.',
        estimated_cost_alloy: 300000
      },
      warfare: {
        damage: 28, damage_display: '28', range_m: 55, control: 48, handling: 50, stability: 59, accuracy: 44,
        fire_rate_rpm: 550, capacity: 20, fire_mode: 'Auto / Semi', muzzle_velocity: 735, ammo_caliber: '6.8x51mm',
        tier: 'S+', recommended_role: 'Open-Map Marksman AR', pick_priority: 5,
        why_take_first: 'Dominates long sightlines on Cracked, Ascension, and Threshold.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'RM277 Overwatch',
        playstyle: 'Long-Range Extraction',
        budget_tier: 'Meta',
        share_code: 'RM277 Battle Rifle-Operations-6RM277OPS15',
        attachments: { Muzzle: '6.8 Suppressor', Barrel: 'Heavy Bullpup Barrel', Foregrip: 'Phase Combat Foregrip', Magazine: '25-Round Mag', Stock: 'Recoil Pad', Optic: 'LPVO 1-4x' },
        notes: 'High bullet velocity reduces leading targets.'
      },
      warfare: {
        build_name: 'RM277 Anchor',
        playstyle: 'Mid-Long Hold',
        budget_tier: 'Meta',
        share_code: 'RM277 Battle Rifle-Warfare-6RM277WAR15',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'Heavy Bullpup Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '30-Round Mag', Stock: 'Recoil Pad', Optic: '2x Tactical Scope' },
        notes: 'Punishes snipers and ARs alike across 55m.'
      }
    }
  },
  {
    slug: 'mdr',
    name: 'MDR',
    category: 'Assault Rifle',
    ammo_caliber: '5.56x45mm NATO',
    fire_mode: 'Auto / Semi',
    capacity: 30,
    muzzle_velocity: 625,
    season_added: 'S5',
    is_featured: 0,
    short_description: 'Compact modern bullpup offering balanced handling and consistent mid-range output.',
    stats: {
      operations: {
        damage: 25, damage_display: '25', range_m: 26, control: 41, handling: 59, stability: 49, accuracy: 55,
        fire_rate_rpm: 650, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 625, ammo_caliber: '5.56x45mm NATO',
        tier: 'A', recommended_role: 'Compact Flex Rifle', pick_priority: 18,
        why_take_first: 'Strong balance of damage and nimble movement in tight compounds.',
        estimated_cost_alloy: 175000
      },
      warfare: {
        damage: 25, damage_display: '25', range_m: 25, control: 40, handling: 58, stability: 48, accuracy: 54,
        fire_rate_rpm: 650, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 625, ammo_caliber: '5.56x45mm NATO',
        tier: 'A', recommended_role: 'Mobile Assault', pick_priority: 16,
        why_take_first: 'Smooth ADS feel for objective hopping.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'MDR Balanced Kit',
        playstyle: 'All-Rounder',
        budget_tier: 'Balanced',
        share_code: 'MDR Assault Rifle-Operations-6MDROPS16',
        attachments: { Muzzle: 'Practical Suppressor', Barrel: 'MDR 16-inch Barrel', Foregrip: 'Angled Hand Stop', Magazine: '40-Round Mag', Stock: 'Polymer Pad', Optic: 'Mini Red Dot' },
        notes: 'Solid mid-budget alternative to CI-19.'
      },
      warfare: {
        build_name: 'MDR Agile Build',
        playstyle: 'Aggressive Support',
        budget_tier: 'Balanced',
        share_code: 'MDR Assault Rifle-Warfare-6MDRWAR16',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'MDR 16-inch Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '45-Round Mag', Stock: 'Polymer Pad', Optic: 'Panoramic Red Dot' },
        notes: 'Great hip-fire transition inside buildings.'
      }
    }
  },

  // ======================== SMGs (7) ========================
  {
    slug: 'smg-45',
    name: 'SMG-45',
    category: 'SMG',
    ammo_caliber: '.45 ACP',
    fire_mode: 'Auto / Semi',
    capacity: 25,
    muzzle_velocity: 465,
    season_added: 'Launch',
    is_featured: 1,
    short_description: 'The king of SMG versatility. Reaches 23m effective range with 70 handling and low recoil.',
    stats: {
      operations: {
        damage: 27, damage_display: '27', range_m: 23, control: 53, handling: 70, stability: 43, accuracy: 66,
        fire_rate_rpm: 605, capacity: 25, fire_mode: 'Auto / Semi', muzzle_velocity: 465, ammo_caliber: '.45 ACP',
        tier: 'S+', recommended_role: 'Best All-Range SMG', pick_priority: 3,
        why_take_first: 'Feels like a compact AR with SMG speed; cheap .45 RIP/AP rounds shred legs or vests.',
        estimated_cost_alloy: 125000
      },
      warfare: {
        damage: 26, damage_display: '26', range_m: 23, control: 52, handling: 70, stability: 41, accuracy: 65,
        fire_rate_rpm: 605, capacity: 25, fire_mode: 'Auto / Semi', muzzle_velocity: 465, ammo_caliber: '.45 ACP',
        tier: 'S+', recommended_role: 'Close-to-Mid Pusher', pick_priority: 3,
        why_take_first: 'Top SMG in Warfare for winning duels from 5m out to 30m effortlessly.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'SMG-45 Value Leg-Meta',
        playstyle: 'Budget Squad Hunter',
        budget_tier: 'Budget',
        share_code: 'SMG-45 SMG-Operations-6G28UAS0OPS17',
        attachments: { Muzzle: 'Echo .45 Suppressor', Barrel: 'SMG-45 Fission Long Barrel', Foregrip: 'Phase Combat Foregrip', Magazine: '40-Round Extended Mag', Stock: 'UR Spec Ops Stock', Optic: 'Panoramic Red Dot' },
        notes: 'Extremely economical way to take down geared trios.'
      },
      warfare: {
        build_name: 'SMG-45 Zero-Recoil Meta',
        playstyle: 'Objective Slayer',
        budget_tier: 'Meta',
        share_code: 'SMG-45 Submachine Gun-Warfare-6G28UAS0CA314K14ST7SS',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'SMG-45 Fission Long Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '40-Round Extended Mag', Stock: 'UR Spec Ops Stock', Optic: 'Mini Red Dot' },
        notes: 'Verified meta community code—laser-flat spray.'
      }
    }
  },
  {
    slug: 'mp5',
    name: 'MP5',
    category: 'SMG',
    ammo_caliber: '9x19mm',
    fire_mode: 'Auto / Semi / Burst',
    capacity: 30,
    muzzle_velocity: 430,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Iconic balanced 9mm SMG with 820 RPM, crisp control, and laser hip-fire.',
    stats: {
      operations: {
        damage: 26, damage_display: '26', range_m: 15, control: 54, handling: 66, stability: 46, accuracy: 69,
        fire_rate_rpm: 820, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 430, ammo_caliber: '9x19mm',
        tier: 'S', recommended_role: 'Indoor Room Clearer', pick_priority: 12,
        why_take_first: 'Tightest hip-fire among early SMGs; very affordable to kit for Zero Dam Admin.',
        estimated_cost_alloy: 95000
      },
      warfare: {
        damage: 26, damage_display: '26', range_m: 15, control: 53, handling: 66, stability: 45, accuracy: 68,
        fire_rate_rpm: 820, capacity: 30, fire_mode: 'Auto / Semi', muzzle_velocity: 430, ammo_caliber: '9x19mm',
        tier: 'S', recommended_role: 'Fast CQB Flanker', pick_priority: 10,
        why_take_first: 'Reliable 820 RPM beam with virtually no horizontal drift.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'MP5 SD Silent Sweep',
        playstyle: 'Interior Stealth',
        budget_tier: 'Budget',
        share_code: 'MP5 SMG-Operations-6MP5OPS18',
        attachments: { Muzzle: 'Integral SD Suppressor', Barrel: 'MP5SD Barrel', Foregrip: 'Angled Hand Stop', Magazine: '40-Round Mag', Stock: 'Collapsible Stock', Optic: 'Mini Red Dot' },
        notes: 'Use 9x19mm AP6.3 for solid mid-raid armor pen.'
      },
      warfare: {
        build_name: 'MP5 Hip-Fire Laser',
        playstyle: 'Run & Gun',
        budget_tier: 'Meta',
        share_code: 'MP5 SMG-Warfare-6MP5WAR18',
        attachments: { Muzzle: 'Bastion Compensator', Barrel: 'MP5 Long Barrel', Foregrip: 'Laser + Stubby Grip', Magazine: '50-Round Drum', Stock: 'Retractable Stock', Optic: 'Panoramic Red Dot' },
        notes: 'Dominates tight hallways without even needing to ADS.'
      }
    }
  },
  {
    slug: 'p90',
    name: 'P90',
    category: 'SMG',
    ammo_caliber: '5.7x28mm',
    fire_mode: 'Auto / Semi',
    capacity: 50,
    muzzle_velocity: 540,
    season_added: 'Launch',
    is_featured: 0,
    short_description: '50-round top-mounted mag monster with high-velocity armor-piercing 5.7x28mm rounds.',
    stats: {
      operations: {
        damage: 23, damage_display: '23', range_m: 16, control: 49, handling: 57, stability: 46, accuracy: 61,
        fire_rate_rpm: 898, capacity: 50, fire_mode: 'Auto / Semi', muzzle_velocity: 540, ammo_caliber: '5.7x28mm',
        tier: 'S', recommended_role: 'High-Capacity Armor Shredder', pick_priority: 11,
        why_take_first: '50 rounds out of the box lets you wipe an entire trio without reloading.',
        estimated_cost_alloy: 240000
      },
      warfare: {
        damage: 22, damage_display: '22', range_m: 15, control: 48, handling: 56, stability: 45, accuracy: 60,
        fire_rate_rpm: 898, capacity: 50, fire_mode: 'Auto / Semi', muzzle_velocity: 540, ammo_caliber: '5.7x28mm',
        tier: 'S', recommended_role: 'Point-Clearing Bullet Hose', pick_priority: 11,
        why_take_first: 'Massive mag and 898 RPM dominate multi-kill smoke pushes.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'P90 Bunker Buster',
        playstyle: 'Multi-Target CQB',
        budget_tier: 'Meta',
        share_code: 'P90 SMG-Operations-6P90OPS19',
        attachments: { Muzzle: '5.7 Tactical Suppressor', Barrel: 'P90 Heavy Barrel', Foregrip: 'Integrated Handguard', Magazine: '50-Round Standard Mag', Stock: 'P90 Stabilizer Pad', Optic: 'Mini Red Dot' },
        notes: 'SS190 5.7mm rounds chew through Level 4 plates fast.'
      },
      warfare: {
        build_name: 'P90 Swarm Sweeper',
        playstyle: 'Smoke Entry',
        budget_tier: 'Meta',
        share_code: 'P90 SMG-Warfare-6P90WAR19',
        attachments: { Muzzle: 'Bastion Compensator', Barrel: 'P90 Heavy Barrel', Foregrip: 'DBAL-X2 Laser', Magazine: '50-Round Mag', Stock: 'P90 Pad', Optic: 'Panoramic Red Dot' },
        notes: 'Great synergy with Stinger smoke rushes.'
      }
    }
  },
  {
    slug: 'vector',
    name: 'Vector',
    category: 'SMG',
    ammo_caliber: '.45 ACP',
    fire_mode: 'Auto / Burst / Semi',
    capacity: 25,
    muzzle_velocity: 410,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Insane 1091 RPM bullet hose that melts anything standing inside 15 meters.',
    stats: {
      operations: {
        damage: 20, damage_display: '20', range_m: 15, control: 39, handling: 69, stability: 43, accuracy: 68,
        fire_rate_rpm: 1091, capacity: 25, fire_mode: 'Auto / Burst', muzzle_velocity: 410, ammo_caliber: '.45 ACP',
        tier: 'S', recommended_role: 'Fastest Close-Range TTK', pick_priority: 10,
        why_take_first: 'Nearly 1,100 RPM deletes geared players in a blink inside tight rooms.',
        estimated_cost_alloy: 255000
      },
      warfare: {
        damage: 20, damage_display: '20', range_m: 15, control: 38, handling: 69, stability: 42, accuracy: 68,
        fire_rate_rpm: 1091, capacity: 25, fire_mode: 'Auto / Burst', muzzle_velocity: 410, ammo_caliber: '.45 ACP',
        tier: 'S', recommended_role: 'CQB Buzzsaw', pick_priority: 9,
        why_take_first: 'Unbeatable close-quarters burst potential with extended drum.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'Vector Admin Melter',
        playstyle: 'Pure CQB',
        budget_tier: 'Max-Tier',
        share_code: 'VECTOR SMG-Operations-6VECOPS20',
        attachments: { Muzzle: 'Echo .45 Suppressor', Barrel: 'Vector Long Shroud', Foregrip: 'RK-0 Foregrip', Magazine: '50-Round Drum', Stock: '416 Light Stock', Optic: 'Mini Red Dot' },
        notes: 'Pack 200+ spare rounds—it eats ammo fast.'
      },
      warfare: {
        build_name: 'Vector Hip-Fire Shredder',
        playstyle: 'Aggressive CQB',
        budget_tier: 'Meta',
        share_code: 'VECTOR SMG-Warfare-6VECWAR20',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'Vector Long Shroud', Foregrip: 'DBAL Laser + Angled Grip', Magazine: '50-Round Drum', Stock: 'Skeleton Stock', Optic: 'Mini Red Dot' },
        notes: 'Unstoppable on tight indoor flags.'
      }
    }
  },
  {
    slug: 'sr-3m',
    name: 'SR-3M',
    category: 'SMG',
    ammo_caliber: '9x39mm',
    fire_mode: 'Auto / Semi',
    capacity: 20,
    muzzle_velocity: 450,
    season_added: 'S1',
    is_featured: 0,
    short_description: 'Compact 9x39mm powerhouse that bridges SMGs and assault rifles with hefty 27 damage.',
    stats: {
      operations: {
        damage: 28, damage_display: '28', range_m: 17, control: 46, handling: 68, stability: 44, accuracy: 69,
        fire_rate_rpm: 747, capacity: 20, fire_mode: 'Auto / Semi', muzzle_velocity: 450, ammo_caliber: '9x39mm',
        tier: 'S+', recommended_role: 'Armor-Piercing CQB Meta', pick_priority: 6,
        why_take_first: '28 damage with 68 handling and SMG hip-fire makes it a top Operations gun.',
        estimated_cost_alloy: 270000
      },
      warfare: {
        damage: 27, damage_display: '27', range_m: 15, control: 45, handling: 68, stability: 43, accuracy: 68,
        fire_rate_rpm: 747, capacity: 20, fire_mode: 'Auto / Semi', muzzle_velocity: 450, ammo_caliber: '9x39mm',
        tier: 'A', recommended_role: 'Close-Range Bruiser', pick_priority: 12,
        why_take_first: 'Hard-hitting compact SMG; add extended mag immediately.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'SR-3M Vault Hunter',
        playstyle: 'CQB Armor Pen',
        budget_tier: 'Meta',
        share_code: 'SR-3M SMG-Operations-6SR3MOPS21',
        attachments: { Muzzle: '9x39mm Suppressor', Barrel: 'SR-3M Tactical Barrel', Foregrip: 'Secret Order Bevel Foregrip', Magazine: '30-Round Mag', Stock: 'PT-3 Stock', Optic: 'Panoramic Red Dot' },
        notes: 'One of the best risk-reward CQB guns in Brakkesh.'
      },
      warfare: {
        build_name: 'SR-3M Compact Striker',
        playstyle: 'Aggressive Point Entry',
        budget_tier: 'Balanced',
        share_code: 'SR-3M SMG-Warfare-6SR3MWAR21',
        attachments: { Muzzle: 'Bastion Compensator', Barrel: 'SR-3M Tactical Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '30-Round Mag', Stock: 'Skeleton Stock', Optic: 'Mini Red Dot' },
        notes: 'Punchy alternative to MP5 inside 20m.'
      }
    }
  },
  {
    slug: 'uzi',
    name: 'UZI',
    category: 'SMG',
    ammo_caliber: '9x19mm',
    fire_mode: 'Auto / Semi',
    capacity: 32,
    muzzle_velocity: 400,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Ultra-cheap, nimble 9mm spray SMG that shines in early-season budget runs.',
    stats: {
      operations: {
        damage: 24, damage_display: '24', range_m: 15, control: 50, handling: 68, stability: 44, accuracy: 67,
        fire_rate_rpm: 780, capacity: 32, fire_mode: 'Auto / Semi', muzzle_velocity: 400, ammo_caliber: '9x19mm',
        tier: 'A', recommended_role: 'Ultra-Budget Runner', pick_priority: 17,
        why_take_first: 'Dirt-cheap starter SMG that earns quick cash runs with zero risk.',
        estimated_cost_alloy: 42000
      },
      warfare: {
        damage: 24, damage_display: '24', range_m: 15, control: 50, handling: 68, stability: 43, accuracy: 66,
        fire_rate_rpm: 780, capacity: 32, fire_mode: 'Auto / Semi', muzzle_velocity: 400, ammo_caliber: '9x19mm',
        tier: 'S', recommended_role: 'Agile Spray SMG', pick_priority: 12,
        why_take_first: 'Snappy 68 handling and great hip-fire consistency.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'UZI Zero-to-Hero',
        playstyle: 'Eco Loot Run',
        budget_tier: 'Budget',
        share_code: 'UZI SMG-Operations-6UZIOPS22',
        attachments: { Muzzle: '9mm Suppressor', Barrel: 'UZI Long Barrel', Foregrip: 'Hand Stop', Magazine: '45-Round Mag', Stock: 'Folding Stock', Optic: 'Mini Red Dot' },
        notes: 'Perfect eco kit when building your stash.'
      },
      warfare: {
        build_name: 'UZI Sprint Flanker',
        playstyle: 'Speed Flank',
        budget_tier: 'Balanced',
        share_code: 'UZI SMG-Warfare-6UZIWAR22',
        attachments: { Muzzle: 'Bastion Compensator', Barrel: 'UZI Long Barrel', Foregrip: 'DBAL Laser', Magazine: '45-Round Mag', Stock: 'Tactical Stock', Optic: 'Panoramic Red Dot' },
        notes: 'Fast movement speed while ADSing.'
      }
    }
  },
  {
    slug: 'bizon',
    name: 'Bizon',
    category: 'SMG',
    ammo_caliber: '9x19mm',
    fire_mode: 'Auto / Semi',
    capacity: 64,
    muzzle_velocity: 415,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Huge 64-round helical magazine lets you suppress corridors without stopping to reload.',
    stats: {
      operations: {
        damage: 25, damage_display: '25', range_m: 15, control: 44, handling: 62, stability: 50, accuracy: 64,
        fire_rate_rpm: 659, capacity: 64, fire_mode: 'Auto / Semi', muzzle_velocity: 415, ammo_caliber: '9x19mm',
        tier: 'B', recommended_role: 'High-Mag AI Sweeper', pick_priority: 24,
        why_take_first: '64 rounds means zero reload panic against AI waves.',
        estimated_cost_alloy: 60000
      },
      warfare: {
        damage: 25, damage_display: '25', range_m: 15, control: 43, handling: 62, stability: 49, accuracy: 63,
        fire_rate_rpm: 659, capacity: 64, fire_mode: 'Auto / Semi', muzzle_velocity: 415, ammo_caliber: '9x19mm',
        tier: 'B', recommended_role: 'Crowd Suppressor', pick_priority: 22,
        why_take_first: 'Fun multi-kill weapon when flanking occupied flags.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'Bizon Scav Clearer',
        playstyle: 'Bot Clearing',
        budget_tier: 'Budget',
        share_code: 'BIZON SMG-Operations-6BIZOPS23',
        attachments: { Muzzle: '9mm Suppressor', Barrel: 'Bizon Standard', Foregrip: 'None', Magazine: '64-Round Helical Mag', Stock: 'PT-1 Stock', Optic: 'Cobra Red Dot' },
        notes: 'Great for clearing NPC patrols quietly.'
      },
      warfare: {
        build_name: 'Bizon Flank Spray',
        playstyle: 'Multi-Kill',
        budget_tier: 'Balanced',
        share_code: 'BIZON SMG-Warfare-6BIZWAR23',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'Bizon Long Barrel', Foregrip: 'DBAL Laser', Magazine: '64-Round Helical Mag', Stock: 'PT-3 Stock', Optic: 'Panoramic Red Dot' },
        notes: 'Don’t stop shooting until the flag is clear.'
      }
    }
  },

  // ======================== LMGs (4) ========================
  {
    slug: 'm250',
    name: 'M250',
    category: 'LMG',
    ammo_caliber: '6.8x51mm',
    fire_mode: 'Auto / Semi',
    capacity: 125,
    muzzle_velocity: 720,
    season_added: 'S1',
    is_featured: 1,
    short_description: 'The undisputed LMG monster: 34 base damage, 125-round belt, and lethal 6.8mm armor pen.',
    stats: {
      operations: {
        damage: 34, damage_display: '34', range_m: 44, control: 42, handling: 39, stability: 52, accuracy: 55,
        fire_rate_rpm: 550, capacity: 125, fire_mode: 'Auto / Semi', muzzle_velocity: 720, ammo_caliber: '6.8x51mm',
        tier: 'S+', recommended_role: 'Heavy Squad Anchor', pick_priority: 7,
        why_take_first: '3-shots most geared enemies with 125 rounds in the belt.',
        estimated_cost_alloy: 390000
      },
      warfare: {
        damage: 34, damage_display: '34', range_m: 40, control: 40, handling: 38, stability: 50, accuracy: 55,
        fire_rate_rpm: 550, capacity: 125, fire_mode: 'Auto / Semi', muzzle_velocity: 720, ammo_caliber: '6.8x51mm',
        tier: 'S+', recommended_role: 'Lane Lockdown Meta', pick_priority: 4,
        why_take_first: 'Holds an entire Warfare choke point solo with relentless 6.8mm hits.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'M250 Boss Killer',
        playstyle: 'Heavy Suppression',
        budget_tier: 'Max-Tier',
        share_code: 'M250 LMG-Operations-6M250OPS24',
        attachments: { Muzzle: '6.8 Tactical Suppressor', Barrel: 'M250 Heavy Barrel', Foregrip: 'Bipod / RK-0 Foregrip', Magazine: '125-Round Belt', Stock: 'Heavy Recoil Stock', Optic: '2x Scope' },
        notes: 'Melts Operation bosses and full trios effortlessly.'
      },
      warfare: {
        build_name: 'M250 Fortress Build',
        playstyle: 'Defensive Anchor',
        budget_tier: 'Meta',
        share_code: 'M250 LMG-Warfare-6M250WAR24',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'M250 Heavy Barrel', Foregrip: 'Secret Order Bevel Foregrip', Magazine: '125-Round Belt', Stock: 'Heavy Recoil Stock', Optic: 'VMX Sight' },
        notes: 'Pre-aim choke points to offset heavy ADS handling.'
      }
    }
  },
  {
    slug: 'm249',
    name: 'M249',
    category: 'LMG',
    ammo_caliber: '5.56x45mm NATO',
    fire_mode: 'Auto',
    capacity: 100,
    muzzle_velocity: 640,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'High fire-rate 858 RPM squad automatic weapon for overwhelming suppressive fire.',
    stats: {
      operations: {
        damage: 21, damage_display: '21', range_m: 40, control: 45, handling: 48, stability: 56, accuracy: 49,
        fire_rate_rpm: 858, capacity: 100, fire_mode: 'Auto', muzzle_velocity: 640, ammo_caliber: '5.56x45mm NATO',
        tier: 'A', recommended_role: 'Suppressive Fire', pick_priority: 20,
        why_take_first: 'Easier to handle than M250 while laying down massive 5.56 volume.',
        estimated_cost_alloy: 185000
      },
      warfare: {
        damage: 20, damage_display: '20', range_m: 40, control: 44, handling: 47, stability: 55, accuracy: 48,
        fire_rate_rpm: 858, capacity: 100, fire_mode: 'Auto', muzzle_velocity: 640, ammo_caliber: '5.56x45mm NATO',
        tier: 'A', recommended_role: 'Choke Point Suppressor', pick_priority: 15,
        why_take_first: 'Great sustained RPM for defending narrow hallways.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'M249 Squad Support',
        playstyle: 'Cover Fire',
        budget_tier: 'Balanced',
        share_code: 'M249 LMG-Operations-6M249OPS25',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'M249 Long Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '100-Round Box', Stock: 'SAW Tactical Stock', Optic: 'Panoramic Red Dot' },
        notes: 'Good for locking down extraction elevators.'
      },
      warfare: {
        build_name: 'M249 Bullet Curtain',
        playstyle: 'Objective Defense',
        budget_tier: 'Meta',
        share_code: 'M249 LMG-Warfare-6M249WAR25',
        attachments: { Muzzle: 'Bastion Compensator', Barrel: 'M249 Long Barrel', Foregrip: 'Phase Combat Foregrip', Magazine: '150-Round Belt', Stock: 'SAW Tactical Stock', Optic: 'VMX Sight' },
        notes: 'Keep enemy pushes pinned behind cover.'
      }
    }
  },
  {
    slug: 'qjb-201',
    name: 'QJB 201',
    category: 'LMG',
    ammo_caliber: '5.8x42mm',
    fire_mode: 'Auto',
    capacity: 125,
    muzzle_velocity: 665,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Best-in-class LMG control (52) and handling (50) with a 125-round 5.8mm belt.',
    stats: {
      operations: {
        damage: 22, damage_display: '22', range_m: 40, control: 53, handling: 51, stability: 57, accuracy: 51,
        fire_rate_rpm: 785, capacity: 125, fire_mode: 'Auto', muzzle_velocity: 665, ammo_caliber: '5.8x42mm',
        tier: 'A', recommended_role: 'Mobile LMG', pick_priority: 19,
        why_take_first: 'Feels closer to a giant assault rifle than a heavy machine gun.',
        estimated_cost_alloy: 195000
      },
      warfare: {
        damage: 21, damage_display: '21', range_m: 40, control: 52, handling: 50, stability: 56, accuracy: 50,
        fire_rate_rpm: 785, capacity: 125, fire_mode: 'Auto', muzzle_velocity: 665, ammo_caliber: '5.8x42mm',
        tier: 'S', recommended_role: 'Run-and-Gun LMG', pick_priority: 13,
        why_take_first: 'Fastest ADS and smoothest recoil among all LMGs.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'QJB-201 Agile Support',
        playstyle: 'Flex LMG',
        budget_tier: 'Balanced',
        share_code: 'QJB201 LMG-Operations-6QJBOPS26',
        attachments: { Muzzle: 'Practical Suppressor', Barrel: 'QJB Long Barrel', Foregrip: 'Angled Hand Stop', Magazine: '125-Round Box', Stock: 'Light Recoil Stock', Optic: 'Panoramic Red Dot' },
        notes: 'Great option for players who want big mag capacity without sluggishness.'
      },
      warfare: {
        build_name: 'QJB-201 Laser Belt',
        playstyle: 'Aggressive Support',
        budget_tier: 'Meta',
        share_code: 'QJB201 LMG-Warfare-6QJBWAR26',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'QJB Long Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '125-Round Box', Stock: 'Tactical Stock', Optic: 'VMX Sight' },
        notes: 'Beam down lanes for 10+ seconds straight.'
      }
    }
  },
  {
    slug: 'pkm',
    name: 'PKM',
    category: 'LMG',
    ammo_caliber: '7.62x54mmR',
    fire_mode: 'Auto',
    capacity: 75,
    muzzle_velocity: 690,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Hard-hitting 7.62x54mmR general-purpose machine gun with massive stability (59).',
    stats: {
      operations: {
        damage: 26, damage_display: '26', range_m: 42, control: 37, handling: 43, stability: 60, accuracy: 46,
        fire_rate_rpm: 669, capacity: 75, fire_mode: 'Auto', muzzle_velocity: 690, ammo_caliber: '7.62x54mmR',
        tier: 'A', recommended_role: 'Heavy Armor Anchor', pick_priority: 21,
        why_take_first: 'Powerful rifle-caliber rounds shred armored squads when mounted.',
        estimated_cost_alloy: 170000
      },
      warfare: {
        damage: 25, damage_display: '25', range_m: 40, control: 36, handling: 42, stability: 59, accuracy: 45,
        fire_rate_rpm: 669, capacity: 75, fire_mode: 'Auto', muzzle_velocity: 690, ammo_caliber: '7.62x54mmR',
        tier: 'B', recommended_role: 'Mid-Long Suppression', pick_priority: 21,
        why_take_first: 'Hits hard at range; use short bursts to control vertical kick.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'PKM Heavy Anchor',
        playstyle: 'Area Denial',
        budget_tier: 'Balanced',
        share_code: 'PKM LMG-Operations-6PKMOPS27',
        attachments: { Muzzle: '7.62 Compensator', Barrel: 'PKM Heavy Barrel', Foregrip: 'RK-1 Foregrip', Magazine: '100-Round Belt', Stock: 'PT-2 Heavy Stock', Optic: '2x Scope' },
        notes: 'High-impact rounds when defending loot rooms.'
      },
      warfare: {
        build_name: 'PKM Trench Defense',
        playstyle: 'Defensive Hold',
        budget_tier: 'Balanced',
        share_code: 'PKM LMG-Warfare-6PKMWAR27',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'PKM Heavy Barrel', Foregrip: 'Bipod Grip', Magazine: '100-Round Belt', Stock: 'PT-2 Heavy Stock', Optic: 'VMX Sight' },
        notes: 'Deploy prone or behind waist-high cover for maximum beam.'
      }
    }
  },

  // ======================== SHOTGUNS (5) ========================
  {
    slug: 'm870',
    name: 'M870',
    category: 'Shotgun',
    ammo_caliber: '12 Gauge',
    fire_mode: 'Pump / Single',
    capacity: 6,
    muzzle_velocity: 380,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Devastating 30×8 pellet pump-action shotgun capable of one-shot kills inside 10m.',
    stats: {
      operations: {
        damage: 240, damage_display: '30×8', range_m: 10, control: 26, handling: 57, stability: 41, accuracy: 41,
        fire_rate_rpm: 74, capacity: 6, fire_mode: 'Pump', muzzle_velocity: 380, ammo_caliber: '12 Gauge',
        tier: 'A', recommended_role: 'Budget One-Tap CQB', pick_priority: 22,
        why_take_first: 'AP-20 slugs or Flechette make this a lethal ambush gun.',
        estimated_cost_alloy: 52000
      },
      warfare: {
        damage: 240, damage_display: '30×8', range_m: 10, control: 26, handling: 57, stability: 41, accuracy: 41,
        fire_rate_rpm: 74, capacity: 6, fire_mode: 'Pump', muzzle_velocity: 380, ammo_caliber: '12 Gauge',
        tier: 'B', recommended_role: 'Tight-Corner Ambusher', pick_priority: 24,
        why_take_first: 'High risk, high reward inside small interior flags.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'M870 AP-20 Ambush',
        playstyle: 'Corner Ambush',
        budget_tier: 'Budget',
        share_code: 'M870 Shotgun-Operations-6M870OPS28',
        attachments: { Muzzle: 'Improved Choke', Barrel: 'Long Tube Barrel', Foregrip: 'Angled Hand Stop', Magazine: '8-Round Tube', Stock: 'Raptor Pistol Grip', Optic: 'Mini Red Dot' },
        notes: 'Load AP-20 slugs for devastating armor cracks.'
      },
      warfare: {
        build_name: 'M870 Trench Sweeper',
        playstyle: 'Close Quarters',
        budget_tier: 'Balanced',
        share_code: 'M870 Shotgun-Warfare-6M870WAR28',
        attachments: { Muzzle: 'Tactical Choke', Barrel: 'Tactical Barrel', Foregrip: 'DBAL Laser', Magazine: '8-Round Tube', Stock: 'Skeleton Stock', Optic: 'Iron Sights' },
        notes: 'Peek corners and snap back into cover between pumps.'
      }
    }
  },
  {
    slug: 'm1014',
    name: 'M1014',
    category: 'Shotgun',
    ammo_caliber: '12 Gauge',
    fire_mode: 'Semi',
    capacity: 7,
    muzzle_velocity: 375,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Fast semi-auto combat shotgun built for rapid follow-up shots in room clearing.',
    stats: {
      operations: {
        damage: 160, damage_display: '20×8', range_m: 6, control: 29, handling: 54, stability: 46, accuracy: 53,
        fire_rate_rpm: 261, capacity: 7, fire_mode: 'Semi', muzzle_velocity: 375, ammo_caliber: '12 Gauge',
        tier: 'A', recommended_role: 'Rapid Room Clear', pick_priority: 23,
        why_take_first: 'Forgiving semi-auto fire rate deletes pushing teams in hallways.',
        estimated_cost_alloy: 115000
      },
      warfare: {
        damage: 160, damage_display: '20×8', range_m: 4, control: 28, handling: 53, stability: 45, accuracy: 52,
        fire_rate_rpm: 261, capacity: 7, fire_mode: 'Semi', muzzle_velocity: 375, ammo_caliber: '12 Gauge',
        tier: 'B', recommended_role: 'Interior Flag Clear', pick_priority: 25,
        why_take_first: 'Fun close-quarters breacher for tight smoke pushes.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'M1014 Flechette Breacher',
        playstyle: 'CQB Rush',
        budget_tier: 'Balanced',
        share_code: 'M1014 Shotgun-Operations-6M1014OPS29',
        attachments: { Muzzle: 'Shotgun Suppressor', Barrel: 'Breacher Barrel', Foregrip: 'Angled Grip', Magazine: '9-Round Tube', Stock: 'Collapsible Stock', Optic: 'Mini Red Dot' },
        notes: 'Rapid double-taps overwhelm armored opponents.'
      },
      warfare: {
        build_name: 'M1014 Spam Clear',
        playstyle: 'Point Breacher',
        budget_tier: 'Balanced',
        share_code: 'M1014 Shotgun-Warfare-6M1014WAR29',
        attachments: { Muzzle: 'Tactical Choke', Barrel: 'Breacher Barrel', Foregrip: 'DBAL Laser', Magazine: '9-Round Tube', Stock: 'Collapsible Stock', Optic: 'Panoramic Red Dot' },
        notes: 'Best paired with smoke grenades.'
      }
    }
  },
  {
    slug: 's12k',
    name: 'S12K',
    category: 'Shotgun',
    ammo_caliber: '12 Gauge',
    fire_mode: 'Semi',
    capacity: 5,
    muzzle_velocity: 370,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Magazine-fed semi-auto shotgun offering 300 RPM and fast reloads.',
    stats: {
      operations: {
        damage: 136, damage_display: '17×8', range_m: 6, control: 37, handling: 50, stability: 50, accuracy: 49,
        fire_rate_rpm: 300, capacity: 5, fire_mode: 'Semi', muzzle_velocity: 370, ammo_caliber: '12 Gauge',
        tier: 'A', recommended_role: 'Drum-Fed CQB Monster', pick_priority: 25,
        why_take_first: 'With a 10–20 round mag, clears entire rooms faster than any pump gun.',
        estimated_cost_alloy: 130000
      },
      warfare: {
        damage: 136, damage_display: '17×8', range_m: 4, control: 36, handling: 49, stability: 49, accuracy: 48,
        fire_rate_rpm: 300, capacity: 5, fire_mode: 'Semi', muzzle_velocity: 370, ammo_caliber: '12 Gauge',
        tier: 'A', recommended_role: 'Bunker Sweeper', pick_priority: 18,
        why_take_first: 'Extended mag lets you wipe stacked defenders on indoor flags.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'S12K Drum Sweeper',
        playstyle: 'Interior Lock',
        budget_tier: 'Balanced',
        share_code: 'S12K Shotgun-Operations-6S12KOPS30',
        attachments: { Muzzle: 'Silencer 12G', Barrel: 'S12K Tactical Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '10-Round Extended Mag', Stock: 'PT-3 Stock', Optic: 'Mini Red Dot' },
        notes: 'Huge reload speed advantage over tube shotguns.'
      },
      warfare: {
        build_name: 'S12K Chaos Drum',
        playstyle: 'Point Capture',
        budget_tier: 'Meta',
        share_code: 'S12K Shotgun-Warfare-6S12KWAR30',
        attachments: { Muzzle: 'Duckbill Choke', Barrel: 'S12K Tactical Barrel', Foregrip: 'DBAL Laser', Magazine: '20-Round Drum', Stock: 'PT-1 Stock', Optic: 'Panoramic Red Dot' },
        notes: 'Terrifying inside underground tunnels.'
      }
    }
  },
  {
    slug: '725-double-barrel',
    name: '725 Double-Barrel',
    category: 'Shotgun',
    ammo_caliber: '12 Gauge',
    fire_mode: 'Single / Double',
    capacity: 2,
    muzzle_velocity: 395,
    season_added: 'S2',
    is_featured: 0,
    short_description: 'Highest per-pellet shotgun damage in the game (34×8) with blistering 375 RPM follow-up.',
    stats: {
      operations: {
        damage: 272, damage_display: '34×8', range_m: 10, control: 26, handling: 51, stability: 49, accuracy: 48,
        fire_rate_rpm: 375, capacity: 2, fire_mode: 'Single', muzzle_velocity: 395, ammo_caliber: '12 Gauge',
        tier: 'B', recommended_role: 'High-Risk Burst Trap', pick_priority: 28,
        why_take_first: 'Instant 2-shell burst can drop even heavily armored targets at doorways.',
        estimated_cost_alloy: 65000
      },
      warfare: {
        damage: 272, damage_display: '34×8', range_m: 8, control: 25, handling: 50, stability: 48, accuracy: 47,
        fire_rate_rpm: 375, capacity: 2, fire_mode: 'Single', muzzle_velocity: 395, ammo_caliber: '12 Gauge',
        tier: 'C', recommended_role: 'Skill-Check Shotgun', pick_priority: 30,
        why_take_first: 'Punishing 2-shell limit, best for 1v1 ambush playstyles.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: '725 Doorway Deleter',
        playstyle: 'Ambush',
        budget_tier: 'Budget',
        share_code: '725 Shotgun-Operations-6725OPS31',
        attachments: { Muzzle: 'Improved Choke', Barrel: '725 Long Barrel', Foregrip: 'Handguard Grip', Magazine: '2-Shell Break', Stock: 'Sawed-Off Stock', Optic: 'Iron Sights' },
        notes: 'Must land both shots before ducking behind cover.'
      },
      warfare: {
        build_name: '725 Quick-Swap',
        playstyle: 'High-Skill CQB',
        budget_tier: 'Budget',
        share_code: '725 Shotgun-Warfare-6725WAR31',
        attachments: { Muzzle: 'Tactical Choke', Barrel: '725 Short Barrel', Foregrip: 'Laser Sight', Magazine: '2-Shell Break', Stock: 'Compact Grip', Optic: 'Iron Sights' },
        notes: 'Pair with G18 sidearm to finish survivors.'
      }
    }
  },
  {
    slug: 'fs-12',
    name: 'FS-12',
    category: 'Shotgun',
    ammo_caliber: '12 Gauge',
    fire_mode: 'Single / Pump',
    capacity: 6,
    muzzle_velocity: 385,
    season_added: 'S6',
    is_featured: 0,
    short_description: 'Modern seasonal dual-mode tactical shotgun with strong 10m range and tight spread.',
    stats: {
      operations: {
        damage: 144, damage_display: '18×8', range_m: 10, control: 31, handling: 53, stability: 48, accuracy: 52,
        fire_rate_rpm: 300, capacity: 6, fire_mode: 'Single / Pump', muzzle_velocity: 385, ammo_caliber: '12 Gauge',
        tier: 'A', recommended_role: 'Tactical CQB Shotgun', pick_priority: 22,
        why_take_first: 'Flexible firing mode balances speed and precision in close raids.',
        estimated_cost_alloy: 155000
      },
      warfare: {
        damage: 144, damage_display: '18×8', range_m: 10, control: 30, handling: 52, stability: 47, accuracy: 51,
        fire_rate_rpm: 300, capacity: 6, fire_mode: 'Single / Pump', muzzle_velocity: 385, ammo_caliber: '12 Gauge',
        tier: 'A', recommended_role: 'Versatile Breacher', pick_priority: 17,
        why_take_first: 'Longer effective range than M1014 and S12K.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'FS-12 Tactical Clear',
        playstyle: 'Interior Control',
        budget_tier: 'Balanced',
        share_code: 'FS-12 Shotgun-Operations-6FS12OPS32',
        attachments: { Muzzle: 'Tactical Choke', Barrel: 'FS-12 Heavy Barrel', Foregrip: 'Angled Hand Stop', Magazine: '8-Round Tube', Stock: 'Tactical Pad', Optic: 'Mini Red Dot' },
        notes: 'Strong option for Zero Dam close corridors.'
      },
      warfare: {
        build_name: 'FS-12 Mobile Breacher',
        playstyle: 'Fast Entry',
        budget_tier: 'Meta',
        share_code: 'FS-12 Shotgun-Warfare-6FS12WAR32',
        attachments: { Muzzle: 'Improved Choke', Barrel: 'FS-12 Long Barrel', Foregrip: 'DBAL Laser', Magazine: '8-Round Tube', Stock: 'Skeleton Stock', Optic: 'Panoramic Red Dot' },
        notes: 'Reliable 2-shot kills past normal shotgun range.'
      }
    }
  },

  // ======================== MARKSMAN RIFLES (6) ========================
  {
    slug: 'm14',
    name: 'M14',
    category: 'Marksman Rifle',
    ammo_caliber: '7.62x51mm NATO',
    fire_mode: 'Semi / Auto',
    capacity: 10,
    muzzle_velocity: 740,
    season_added: 'Launch',
    is_featured: 1,
    short_description: 'The rare DMR with a 727 RPM full-auto switch—acts like a brutal 7.62 battle rifle.',
    stats: {
      operations: {
        damage: 28, damage_display: '28', range_m: 30, control: 28, handling: 58, stability: 56, accuracy: 48,
        fire_rate_rpm: 727, capacity: 10, fire_mode: 'Semi / Auto', muzzle_velocity: 740, ammo_caliber: '7.62x51mm NATO',
        tier: 'S+', recommended_role: 'Close-Mid Shredder DMR', pick_priority: 8,
        why_take_first: 'With a 30-round mag, melts Level 5 armor faster than almost any assault rifle.',
        estimated_cost_alloy: 330000
      },
      warfare: {
        damage: 27, damage_display: '27', range_m: 27, control: 26, handling: 58, stability: 55, accuracy: 48,
        fire_rate_rpm: 727, capacity: 10, fire_mode: 'Semi / Auto', muzzle_velocity: 740, ammo_caliber: '7.62x51mm NATO',
        tier: 'S', recommended_role: 'High-RPM Battle DMR', pick_priority: 8,
        why_take_first: 'Unique full-auto DMR capable of winning at both close and medium range.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'M14 Full-Auto Meta',
        playstyle: 'Tier-5 Shredder',
        budget_tier: 'Max-Tier',
        share_code: 'M14 Marksman-Operations-6M14OPS33',
        attachments: { Muzzle: '7.62 Tactical Suppressor', Barrel: 'M14 Precision Barrel', Foregrip: 'Secret Order Bevel Foregrip', Magazine: '30-Round Drum/Mag', Stock: 'EBR Tactical Chassis', Optic: 'Panoramic Red Dot' },
        notes: 'A staple high-roller weapon in Space City.'
      },
      warfare: {
        build_name: 'M14 EBR Laser',
        playstyle: 'Mid-Range Slayer',
        budget_tier: 'Meta',
        share_code: 'M14 Marksman-Warfare-6M14WAR33',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'M14 Precision Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '30-Round Mag', Stock: 'EBR Chassis', Optic: 'VMX Sight' },
        notes: 'Tap fire past 40m; hold trigger inside 30m.'
      }
    }
  },
  {
    slug: 'svd',
    name: 'SVD',
    category: 'Marksman Rifle',
    ammo_caliber: '7.62x54mmR',
    fire_mode: 'Semi',
    capacity: 10,
    muzzle_velocity: 785,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Hard-hitting 40-damage semi-auto marksman rifle with top-tier 67 stability.',
    stats: {
      operations: {
        damage: 42, damage_display: '42', range_m: 70, control: 43, handling: 49, stability: 68, accuracy: 35,
        fire_rate_rpm: 300, capacity: 10, fire_mode: 'Semi', muzzle_velocity: 785, ammo_caliber: '7.62x54mmR',
        tier: 'S', recommended_role: 'Two-Tap Marksman', pick_priority: 13,
        why_take_first: '42 damage 7.62x54mmR two-taps most chests reliably at 70m.',
        estimated_cost_alloy: 195000
      },
      warfare: {
        damage: 40, damage_display: '40', range_m: 70, control: 42, handling: 48, stability: 67, accuracy: 34,
        fire_rate_rpm: 300, capacity: 10, fire_mode: 'Semi', muzzle_velocity: 785, ammo_caliber: '7.62x54mmR',
        tier: 'S', recommended_role: 'Long-Range Two-Tapper', pick_priority: 14,
        why_take_first: 'Punishes exposed squads across open Warfare hills.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'SVD Overwatcher',
        playstyle: 'Mid-Long Pickoffs',
        budget_tier: 'Balanced',
        share_code: 'SVD Marksman-Operations-6SVDOPS34',
        attachments: { Muzzle: '7.62x54 Suppressor', Barrel: 'SVD Long Barrel', Foregrip: 'Phase Combat Foregrip', Magazine: '20-Round Mag', Stock: 'Polymer Stock', Optic: '3-7x Variable Scope' },
        notes: 'High-value killer with SNB ammo.'
      },
      warfare: {
        build_name: 'SVD Counter-Sniper',
        playstyle: 'Overwatch',
        budget_tier: 'Meta',
        share_code: 'SVD Marksman-Warfare-6SVDWAR34',
        attachments: { Muzzle: 'Sandstorm Compensator', Barrel: 'SVD Long Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '20-Round Mag', Stock: 'Tactical Stock', Optic: '4x Tactical Scope' },
        notes: 'Faster follow-up shots than bolt actions.'
      }
    }
  },
  {
    slug: 'sr-25',
    name: 'SR-25',
    category: 'Marksman Rifle',
    ammo_caliber: '7.62x51mm NATO',
    fire_mode: 'Semi',
    capacity: 10,
    muzzle_velocity: 770,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Snappy NATO DMR with 90m range, 56 control, and 56 handling.',
    stats: {
      operations: {
        damage: 36, damage_display: '36', range_m: 90, control: 56, handling: 56, stability: 60, accuracy: 40,
        fire_rate_rpm: 364, capacity: 10, fire_mode: 'Semi', muzzle_velocity: 770, ammo_caliber: '7.62x51mm NATO',
        tier: 'S', recommended_role: 'Fast Follow-Up DMR', pick_priority: 12,
        why_take_first: 'Fastest ADS and crispest recoil recovery among 7.62 DMRs.',
        estimated_cost_alloy: 215000
      },
      warfare: {
        damage: 35, damage_display: '35', range_m: 90, control: 56, handling: 56, stability: 59, accuracy: 40,
        fire_rate_rpm: 364, capacity: 10, fire_mode: 'Semi', muzzle_velocity: 770, ammo_caliber: '7.62x51mm NATO',
        tier: 'S', recommended_role: 'Mobile Marksman', pick_priority: 13,
        why_take_first: 'Effortless follow-up taps out to 90m.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'SR-25 Silent Precision',
        playstyle: 'Recon Support',
        budget_tier: 'Balanced',
        share_code: 'SR-25 Marksman-Operations-6SR25OPS35',
        attachments: { Muzzle: '7.62 Whisper Suppressor', Barrel: 'SR-25 20-inch Barrel', Foregrip: 'Phase Combat Foregrip', Magazine: '20-Round Mag', Stock: 'Precision Stock', Optic: 'LPVO 1-6x' },
        notes: 'Pairs seamlessly with Luna recon arrows.'
      },
      warfare: {
        build_name: 'SR-25 Rapid Tap',
        playstyle: 'Aggressive DMR',
        budget_tier: 'Meta',
        share_code: 'SR-25 Marksman-Warfare-6SR25WAR35',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'SR-25 20-inch Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '20-Round Mag', Stock: 'Light Stock', Optic: '3x Scope' },
        notes: 'Out-duels bolt-actions at 40–90m.'
      }
    }
  },
  {
    slug: 'mini-14',
    name: 'Mini-14',
    category: 'Marksman Rifle',
    ammo_caliber: '5.56x45mm NATO',
    fire_mode: 'Semi',
    capacity: 20,
    muzzle_velocity: 760,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Rapid-fire 590 RPM DMR with laser-like 60 control and 20-round base magazine.',
    stats: {
      operations: {
        damage: 25, damage_display: '25', range_m: 90, control: 61, handling: 53, stability: 64, accuracy: 38,
        fire_rate_rpm: 590, capacity: 20, fire_mode: 'Semi', muzzle_velocity: 760, ammo_caliber: '5.56x45mm NATO',
        tier: 'A', recommended_role: 'Budget Spam DMR', pick_priority: 18,
        why_take_first: 'Cheap 5.56 ammo and near-zero recoil for fast trigger fingers.',
        estimated_cost_alloy: 105000
      },
      warfare: {
        damage: 25, damage_display: '25', range_m: 90, control: 60, handling: 52, stability: 63, accuracy: 37,
        fire_rate_rpm: 590, capacity: 20, fire_mode: 'Semi', muzzle_velocity: 760, ammo_caliber: '5.56x45mm NATO',
        tier: 'A', recommended_role: 'Long-Range Laser DMR', pick_priority: 16,
        why_take_first: 'Virtually flat reticle recovery between shots.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'Mini-14 Budget Scout',
        playstyle: 'Safe Poke',
        budget_tier: 'Budget',
        share_code: 'MINI14 Marksman-Operations-6MINIOPS36',
        attachments: { Muzzle: 'Practical Suppressor', Barrel: 'Mini-14 Long Barrel', Foregrip: 'Phase Combat Foregrip', Magazine: '30-Round Mag', Stock: 'Polymer Stock', Optic: '2x Scope' },
        notes: 'Extremely low upkeep cost.'
      },
      warfare: {
        build_name: 'Mini-14 Rapid Laser',
        playstyle: 'Lane Poke',
        budget_tier: 'Balanced',
        share_code: 'MINI14 Marksman-Warfare-6MINIWAR36',
        attachments: { Muzzle: 'Sandstorm Vertical Compensator', Barrel: 'Mini-14 Long Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '30-Round Mag', Stock: 'Tactical Chassis', Optic: '3x Scope' },
        notes: 'Great counter-sniper flinch machine.'
      }
    }
  },
  {
    slug: 'vss',
    name: 'VSS',
    category: 'Marksman Rifle',
    ammo_caliber: '9x39mm',
    fire_mode: 'Semi / Auto',
    capacity: 15,
    muzzle_velocity: 430,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Integrally suppressed scout marksman rifle boasting 125m listed range and full-auto switch.',
    stats: {
      operations: {
        damage: 34, damage_display: '34', range_m: 125, control: 47, handling: 55, stability: 62, accuracy: 39,
        fire_rate_rpm: 480, capacity: 15, fire_mode: 'Semi / Auto', muzzle_velocity: 430, ammo_caliber: '9x39mm',
        tier: 'A', recommended_role: 'Silent Recon Marksman', pick_priority: 16,
        why_take_first: 'Whisper-quiet eliminations keep your squad hidden from third parties.',
        estimated_cost_alloy: 190000
      },
      warfare: {
        damage: 33, damage_display: '33', range_m: 125, control: 46, handling: 54, stability: 61, accuracy: 38,
        fire_rate_rpm: 480, capacity: 15, fire_mode: 'Semi / Auto', muzzle_velocity: 430, ammo_caliber: '9x39mm',
        tier: 'A', recommended_role: 'Stealth Flank DMR', pick_priority: 19,
        why_take_first: 'Great stealth option; lead targets past 70m due to subsonic velocity.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'VSS Silent Hunter',
        playstyle: 'Stealth Overwatch',
        budget_tier: 'Balanced',
        share_code: 'VSS Marksman-Operations-6VSSOPS37',
        attachments: { Muzzle: 'Integrated Suppressor', Barrel: 'Integrated Barrel', Foregrip: 'Clamp Rail Grip', Magazine: '25-Round Mag', Stock: 'Wood Precision Stock', Optic: 'PSO-1 4x' },
        notes: 'High stealth value in Layali Grove.'
      },
      warfare: {
        build_name: 'VSS Shadow DMR',
        playstyle: 'Flank Marksman',
        budget_tier: 'Balanced',
        share_code: 'VSS Marksman-Warfare-6VSSWAR37',
        attachments: { Muzzle: 'Integrated Suppressor', Barrel: 'Integrated Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '30-Round Mag', Stock: 'Polymer Stock', Optic: '2x Scope' },
        notes: 'Switch to Auto if pushed inside 20m.'
      }
    }
  },
  {
    slug: 'psg-1',
    name: 'PSG-1',
    category: 'Marksman Rifle',
    ammo_caliber: '7.62x51mm NATO',
    fire_mode: 'Semi',
    capacity: 10,
    muzzle_velocity: 790,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'High-precision heavy marksman rifle combining 60 control and 66 stability.',
    stats: {
      operations: {
        damage: 36, damage_display: '36', range_m: 90, control: 60, handling: 49, stability: 66, accuracy: 34,
        fire_rate_rpm: 300, capacity: 10, fire_mode: 'Semi', muzzle_velocity: 790, ammo_caliber: '7.62x51mm NATO',
        tier: 'A', recommended_role: 'Steady Long-Range DMR', pick_priority: 20,
        why_take_first: 'Laser-steady reticle between shots for clean head taps.',
        estimated_cost_alloy: 180000
      },
      warfare: {
        damage: 35, damage_display: '35', range_m: 90, control: 60, handling: 49, stability: 66, accuracy: 34,
        fire_rate_rpm: 300, capacity: 10, fire_mode: 'Semi', muzzle_velocity: 790, ammo_caliber: '7.62x51mm NATO',
        tier: 'A', recommended_role: 'Precision Overwatch', pick_priority: 18,
        why_take_first: 'High velocity makes leading long-range targets easy.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'PSG-1 Anchor DMR',
        playstyle: 'Precision Support',
        budget_tier: 'Balanced',
        share_code: 'PSG-1 Marksman-Operations-6PSGOPS38',
        attachments: { Muzzle: '7.62 Suppressor', Barrel: 'PSG Heavy Barrel', Foregrip: 'Phase Combat Foregrip', Magazine: '20-Round Mag', Stock: 'PSG Sniper Stock', Optic: '3-7x Scope' },
        notes: 'Very forgiving for mid-long engagements.'
      },
      warfare: {
        build_name: 'PSG-1 Stabilized',
        playstyle: 'Long Range',
        budget_tier: 'Balanced',
        share_code: 'PSG-1 Marksman-Warfare-6PSGWAR38',
        attachments: { Muzzle: 'Sandstorm Compensator', Barrel: 'PSG Heavy Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '20-Round Mag', Stock: 'PSG Sniper Stock', Optic: '4x Scope' },
        notes: 'Excels at suppressing enemy snipers.'
      }
    }
  },

  // ======================== SNIPER RIFLES (4) ========================
  {
    slug: 'awm',
    name: 'AWM',
    category: 'Sniper Rifle',
    ammo_caliber: '.338 Lapua Mag',
    fire_mode: 'Bolt-Action',
    capacity: 5,
    muzzle_velocity: 920,
    season_added: 'Launch',
    is_featured: 1,
    short_description: 'The apex predator bolt-action sniper. 100 base damage and .338 Lapua Mag armor devastation.',
    stats: {
      operations: {
        damage: 100, damage_display: '100', range_m: 100, control: 22, handling: 45, stability: 75, accuracy: 24,
        fire_rate_rpm: 35, capacity: 5, fire_mode: 'Bolt-Action', muzzle_velocity: 920, ammo_caliber: '.338 Lapua Mag',
        tier: 'S+', recommended_role: 'One-Shot Apex Sniper', pick_priority: 9,
        why_take_first: 'The only rifle that threatens instant one-tap kills against top-tier helmets.',
        estimated_cost_alloy: 520000
      },
      warfare: {
        damage: 100, damage_display: '100', range_m: 100, control: 20, handling: 44, stability: 74, accuracy: 23,
        fire_rate_rpm: 35, capacity: 5, fire_mode: 'Bolt-Action', muzzle_velocity: 920, ammo_caliber: '.338 Lapua Mag',
        tier: 'S', recommended_role: 'Long-Range One-Shot', pick_priority: 7,
        why_take_first: 'Unmatched muzzle velocity (920 m/s) and consistent one-shot chest/head kills.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'AWM Apex One-Tap',
        playstyle: 'Long-Range Pickoff',
        budget_tier: 'Max-Tier',
        share_code: 'AWM Sniper-Operations-6AWMOPS39',
        attachments: { Muzzle: '.338 Resonant Suppressor', Barrel: 'AWM Skyline Long Barrel', Foregrip: 'Phase Combat Foregrip', Magazine: '5-Round Mag', Stock: 'Precision Cheek Stock', Optic: '5-20x Sniper Scope' },
        notes: 'High risk, legendary payoff against geared squads.'
      },
      warfare: {
        build_name: 'AWM Counter-Sniper',
        playstyle: 'Overwatch',
        budget_tier: 'Meta',
        share_code: 'AWM Sniper-Warfare-6AWMWAR39',
        attachments: { Muzzle: '.338 Muzzle Brake', Barrel: 'AWM Skyline Long Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '5-Round Mag', Stock: 'Light Frame Stock', Optic: '6x Variable Scope' },
        notes: 'Minimal bullet drop makes 200m shots effortless.'
      }
    }
  },
  {
    slug: 'r93',
    name: 'R93',
    category: 'Sniper Rifle',
    ammo_caliber: '.308 Win',
    fire_mode: 'Bolt-Action',
    capacity: 10,
    muzzle_velocity: 860,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Fastest handling bolt-action (57) with 56 RPM and a generous 10-round magazine.',
    stats: {
      operations: {
        damage: 100, damage_display: '100', range_m: 80, control: 55, handling: 57, stability: 66, accuracy: 28,
        fire_rate_rpm: 56, capacity: 10, fire_mode: 'Bolt-Action', muzzle_velocity: 860, ammo_caliber: '.308 Win',
        tier: 'S', recommended_role: 'Aggressive Quick-Scoper', pick_priority: 14,
        why_take_first: 'Cheaper than AWM with much faster bolt cycling and ADS speed.',
        estimated_cost_alloy: 190000
      },
      warfare: {
        damage: 100, damage_display: '100', range_m: 80, control: 55, handling: 57, stability: 66, accuracy: 28,
        fire_rate_rpm: 56, capacity: 10, fire_mode: 'Bolt-Action', muzzle_velocity: 860, ammo_caliber: '.308 Win',
        tier: 'S', recommended_role: 'Mobile Sniper', pick_priority: 10,
        why_take_first: 'Best bolt-action for aggressive objective sniping.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'R93 Scout Build',
        playstyle: 'Mobile Sniper',
        budget_tier: 'Balanced',
        share_code: 'R93 Sniper-Operations-6R93OPS40',
        attachments: { Muzzle: '.308 Suppressor', Barrel: 'R93 Tactical Barrel', Foregrip: 'Angled Hand Stop', Magazine: '10-Round Mag', Stock: 'Carbon Stock', Optic: '3-7x Scope' },
        notes: 'Great balance of price, speed, and stopping power.'
      },
      warfare: {
        build_name: 'R93 Quick-Scope',
        playstyle: 'Aggressive Recon',
        budget_tier: 'Meta',
        share_code: 'R93 Sniper-Warfare-6R93WAR40',
        attachments: { Muzzle: 'Tactical Brake', Barrel: 'R93 Light Barrel', Foregrip: 'DBAL Laser', Magazine: '10-Round Mag', Stock: 'Carbon Stock', Optic: '4x Tactical Scope' },
        notes: 'Rapid cycling rewards chained headshots.'
      }
    }
  },
  {
    slug: 'sv-98',
    name: 'SV-98',
    category: 'Sniper Rifle',
    ammo_caliber: '7.62x54mmR',
    fire_mode: 'Bolt-Action',
    capacity: 7,
    muzzle_velocity: 840,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Dependable budget bolt-action with 74 stability and affordable 7.62x54mmR ammo.',
    stats: {
      operations: {
        damage: 78, damage_display: '78', range_m: 90, control: 55, handling: 49, stability: 74, accuracy: 26,
        fire_rate_rpm: 44, capacity: 7, fire_mode: 'Bolt-Action', muzzle_velocity: 840, ammo_caliber: '7.62x54mmR',
        tier: 'A', recommended_role: 'Budget Sniper Starter', pick_priority: 19,
        why_take_first: 'Lowest-cost bolt-action worth taking into Layali Grove.',
        estimated_cost_alloy: 110000
      },
      warfare: {
        damage: 76, damage_display: '76', range_m: 90, control: 55, handling: 49, stability: 74, accuracy: 26,
        fire_rate_rpm: 44, capacity: 7, fire_mode: 'Bolt-Action', muzzle_velocity: 840, ammo_caliber: '7.62x54mmR',
        tier: 'A', recommended_role: 'Starter Sniper', pick_priority: 20,
        why_take_first: 'Solid introductory bolt-action before unlocking R93 or AWM.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'SV-98 Eco Sniper',
        playstyle: 'Value Overwatch',
        budget_tier: 'Budget',
        share_code: 'SV-98 Sniper-Operations-6SV98OPS41',
        attachments: { Muzzle: '7.62x54 Suppressor', Barrel: 'SV-98 Long Barrel', Foregrip: 'Phase Combat Foregrip', Magazine: '7-Round Mag', Stock: 'Polymer Chassis', Optic: '3-7x Scope' },
        notes: 'High ROI when picking off snipers.'
      },
      warfare: {
        build_name: 'SV-98 Steady Bolt',
        playstyle: 'Long Range',
        budget_tier: 'Budget',
        share_code: 'SV-98 Sniper-Warfare-6SV98WAR41',
        attachments: { Muzzle: 'Compensator', Barrel: 'SV-98 Long Barrel', Foregrip: 'RK-0 Foregrip', Magazine: '10-Round Mag', Stock: 'Polymer Chassis', Optic: '6x Scope' },
        notes: 'Extremely low sway when holding breath.'
      }
    }
  },
  {
    slug: 'barrett-m82',
    name: 'Barrett M82',
    category: 'Sniper Rifle',
    ammo_caliber: '.50 BMG',
    fire_mode: 'Semi',
    capacity: 5,
    muzzle_velocity: 950,
    season_added: 'S7',
    is_featured: 0,
    short_description: 'Semi-auto .50 BMG anti-materiel cannon with 100 damage and 950 m/s muzzle velocity.',
    stats: {
      operations: {
        damage: 100, damage_display: '100', range_m: 100, control: 12, handling: 22, stability: 66, accuracy: 16,
        fire_rate_rpm: 100, capacity: 5, fire_mode: 'Semi', muzzle_velocity: 950, ammo_caliber: '.50 BMG',
        tier: 'S', recommended_role: 'Heavy Anti-Materiel', pick_priority: 15,
        why_take_first: 'Semi-auto follow-up shots with devastating .50 BMG punch.',
        estimated_cost_alloy: 600000
      },
      warfare: {
        damage: 100, damage_display: '100', range_m: 100, control: 10, handling: 20, stability: 66, accuracy: 15,
        fire_rate_rpm: 100, capacity: 5, fire_mode: 'Semi', muzzle_velocity: 950, ammo_caliber: '.50 BMG',
        tier: 'S', recommended_role: 'Vehicle & Sniper Killer', pick_priority: 12,
        why_take_first: 'Crushing long-range presence that even pressures light vehicles.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'M82 Thunderclap',
        playstyle: 'Extreme Range',
        budget_tier: 'Max-Tier',
        share_code: 'M82 Sniper-Operations-6M82OPS42',
        attachments: { Muzzle: '.50 Arrowhead Brake', Barrel: 'M82 29-inch Barrel', Foregrip: 'Heavy Bipod', Magazine: '5-Round Mag', Stock: 'Recoil Pad', Optic: '5-20x Scope' },
        notes: 'Extremely heavy—pair with a light SMG sidearm.'
      },
      warfare: {
        build_name: 'M82 Anti-Materiel',
        playstyle: 'Static Overwatch',
        budget_tier: 'Meta',
        share_code: 'M82 Sniper-Warfare-6M82WAR42',
        attachments: { Muzzle: '.50 Arrowhead Brake', Barrel: 'M82 29-inch Barrel', Foregrip: 'Heavy Bipod', Magazine: '10-Round Mag', Stock: 'Recoil Pad', Optic: '8x Scope' },
        notes: 'Fastest muzzle velocity in Delta Force.'
      }
    }
  },

  // ======================== PISTOLS (4) ========================
  {
    slug: 'g18',
    name: 'G18',
    category: 'Pistol',
    ammo_caliber: '9x19mm',
    fire_mode: 'Auto / Semi',
    capacity: 17,
    muzzle_velocity: 360,
    season_added: 'Launch',
    is_featured: 1,
    short_description: 'Full-auto 1172 RPM pocket SMG—the undisputed best emergency sidearm in both modes.',
    stats: {
      operations: {
        damage: 23, damage_display: '23', range_m: 10, control: 31, handling: 63, stability: 44, accuracy: 68,
        fire_rate_rpm: 1172, capacity: 17, fire_mode: 'Auto / Semi', muzzle_velocity: 360, ammo_caliber: '9x19mm',
        tier: 'S+', recommended_role: 'Best Backup Sidearm', pick_priority: 10,
        why_take_first: 'Saves sniper/DMR players whenever pushed inside 10m.',
        estimated_cost_alloy: 48000
      },
      warfare: {
        damage: 22, damage_display: '22', range_m: 10, control: 30, handling: 62, stability: 43, accuracy: 67,
        fire_rate_rpm: 1172, capacity: 17, fire_mode: 'Auto / Semi', muzzle_velocity: 360, ammo_caliber: '9x19mm',
        tier: 'S+', recommended_role: 'Emergency Pocket SMG', pick_priority: 8,
        why_take_first: 'Always equip as your secondary when running Snipers or LMGs.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'G18 Sniper Backup',
        playstyle: 'Emergency CQB',
        budget_tier: 'Budget',
        share_code: 'G18 Pistol-Operations-6G18OPS43',
        attachments: { Muzzle: '9mm Suppressor', Barrel: 'G18 Extended Barrel', Foregrip: 'None', Magazine: '33-Round Extended Mag', Stock: 'Folding Stock', Optic: 'Mini Red Dot' },
        notes: 'A mini Vector in your pistol slot.'
      },
      warfare: {
        build_name: 'G18 Auto-Ripper',
        playstyle: 'Last Resort',
        budget_tier: 'Meta',
        share_code: 'G18 Pistol-Warfare-6G18WAR43',
        attachments: { Muzzle: 'Micro Compensator', Barrel: 'G18 Extended Barrel', Foregrip: 'Laser Sight', Magazine: '33-Round Extended Mag', Stock: 'Folding Stock', Optic: 'Mini Red Dot' },
        notes: 'Hip-fire spray wins panic close fights.'
      }
    }
  },
  {
    slug: 'desert-eagle',
    name: 'Desert Eagle',
    category: 'Pistol',
    ammo_caliber: '.50 AE',
    fire_mode: 'Semi',
    capacity: 7,
    muzzle_velocity: 440,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Heavy .50 AE hand cannon delivering 50 damage per shot out to 20m.',
    stats: {
      operations: {
        damage: 50, damage_display: '50', range_m: 20, control: 40, handling: 66, stability: 39, accuracy: 71,
        fire_rate_rpm: 207, capacity: 7, fire_mode: 'Semi', muzzle_velocity: 440, ammo_caliber: '.50 AE',
        tier: 'A', recommended_role: 'High-Damage Sidearm', pick_priority: 26,
        why_take_first: 'Rewards crisp headshots with punishing stopping power.',
        estimated_cost_alloy: 62000
      },
      warfare: {
        damage: 50, damage_display: '50', range_m: 20, control: 40, handling: 66, stability: 39, accuracy: 71,
        fire_rate_rpm: 207, capacity: 7, fire_mode: 'Semi', muzzle_velocity: 440, ammo_caliber: '.50 AE',
        tier: 'A', recommended_role: 'Skill Finisher', pick_priority: 23,
        why_take_first: 'Clean two-shot body finisher after cracking armor.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'Deagle Hand Cannon',
        playstyle: 'Precision Backup',
        budget_tier: 'Balanced',
        share_code: 'DEAGLE Pistol-Operations-6DEAGOPS44',
        attachments: { Muzzle: '.50 AE Compensator', Barrel: 'Extended Barrel', Foregrip: 'None', Magazine: '9-Round Mag', Stock: 'None', Optic: 'Mini Red Dot' },
        notes: 'Fun high-impact secondary.'
      },
      warfare: {
        build_name: 'Deagle Pocket Sniper',
        playstyle: 'Finisher',
        budget_tier: 'Balanced',
        share_code: 'DEAGLE Pistol-Warfare-6DEAGWAR44',
        attachments: { Muzzle: '.50 AE Compensator', Barrel: 'Extended Barrel', Foregrip: 'Laser', Magazine: '9-Round Mag', Stock: 'None', Optic: 'Mini Red Dot' },
        notes: 'Satisfying one-tap headshot potential.'
      }
    }
  },
  {
    slug: '357-revolver',
    name: '.357 Revolver',
    category: 'Pistol',
    ammo_caliber: '.357 Magnum',
    fire_mode: 'Double-Action',
    capacity: 6,
    muzzle_velocity: 460,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Massive 52 damage and 35m effective range—the longest-reaching sidearm in the game.',
    stats: {
      operations: {
        damage: 54, damage_display: '54', range_m: 35, control: 34, handling: 62, stability: 43, accuracy: 65,
        fire_rate_rpm: 182, capacity: 6, fire_mode: 'Semi', muzzle_velocity: 460, ammo_caliber: '.357 Magnum',
        tier: 'A', recommended_role: 'Pocket Marksman', pick_priority: 27,
        why_take_first: '35m range lets shotgun runners answer mid-range pokes.',
        estimated_cost_alloy: 55000
      },
      warfare: {
        damage: 52, damage_display: '52', range_m: 35, control: 34, handling: 62, stability: 43, accuracy: 65,
        fire_rate_rpm: 182, capacity: 6, fire_mode: 'Semi', muzzle_velocity: 460, ammo_caliber: '.357 Magnum',
        tier: 'B', recommended_role: 'Mid-Range Finisher', pick_priority: 26,
        why_take_first: 'High damage range curve for a secondary.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: '.357 Pocket DMR',
        playstyle: 'Range Backup',
        budget_tier: 'Budget',
        share_code: '357 Pistol-Operations-6357OPS45',
        attachments: { Muzzle: 'None', Barrel: '8-inch Heavy Barrel', Foregrip: 'None', Magazine: '6-Round Cylinder', Stock: 'None', Optic: '2x Pistol Scope' },
        notes: 'Great partner for an M870 or S12K.'
      },
      warfare: {
        build_name: '.357 Magnum Sniper',
        playstyle: 'Style Finisher',
        budget_tier: 'Budget',
        share_code: '357 Pistol-Warfare-6357WAR45',
        attachments: { Muzzle: 'None', Barrel: '8-inch Heavy Barrel', Foregrip: 'None', Magazine: '6-Round Cylinder', Stock: 'None', Optic: 'Mini Red Dot' },
        notes: 'High satisfaction headshot sidearm.'
      }
    }
  },
  {
    slug: 'qsz-92g',
    name: 'QSZ-92G',
    category: 'Pistol',
    ammo_caliber: '9x19mm',
    fire_mode: 'Semi',
    capacity: 15,
    muzzle_velocity: 370,
    season_added: 'Launch',
    is_featured: 0,
    short_description: 'Ultra-accurate 77 hip-fire tactical sidearm with great recoil control (55).',
    stats: {
      operations: {
        damage: 34, damage_display: '34', range_m: 15, control: 55, handling: 64, stability: 41, accuracy: 77,
        fire_rate_rpm: 375, capacity: 15, fire_mode: 'Semi', muzzle_velocity: 370, ammo_caliber: '9x19mm',
        tier: 'B', recommended_role: 'Eco Sidearm', pick_priority: 29,
        why_take_first: 'Reliable, quiet bot-clearing sidearm for cheap runs.',
        estimated_cost_alloy: 18000
      },
      warfare: {
        damage: 34, damage_display: '34', range_m: 15, control: 55, handling: 64, stability: 41, accuracy: 77,
        fire_rate_rpm: 375, capacity: 15, fire_mode: 'Semi', muzzle_velocity: 370, ammo_caliber: '9x19mm',
        tier: 'B', recommended_role: 'Starter Sidearm', pick_priority: 27,
        why_take_first: 'Best base accuracy and control before unlocking G18.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'QSZ Silent Bot Clearer',
        playstyle: 'Stealth Eco',
        budget_tier: 'Budget',
        share_code: 'QSZ92G Pistol-Operations-6QSZOPS46',
        attachments: { Muzzle: '9mm Suppressor', Barrel: 'Standard Barrel', Foregrip: 'None', Magazine: '15-Round Mag', Stock: 'None', Optic: 'Mini Red Dot' },
        notes: 'Dirt-cheap backup to silently drop scavs.'
      },
      warfare: {
        build_name: 'QSZ Crisp Semi',
        playstyle: 'Reliable Backup',
        budget_tier: 'Budget',
        share_code: 'QSZ92G Pistol-Warfare-6QSZWAR46',
        attachments: { Muzzle: 'Micro Compensator', Barrel: 'Standard Barrel', Foregrip: 'Laser Sight', Magazine: '20-Round Mag', Stock: 'None', Optic: 'Mini Red Dot' },
        notes: 'Laser hip-fire accuracy.'
      }
    }
  },

  // ======================== SPECIAL (1) ========================
  {
    slug: 'compound-bow',
    name: 'Compound Bow',
    category: 'Special',
    ammo_caliber: 'Tactical Arrow',
    fire_mode: 'Single / Draw',
    capacity: 1,
    muzzle_velocity: 260,
    season_added: 'S5',
    is_featured: 1,
    short_description: 'Silent high-skill tactical weapon packing 112 base damage and specialized arrow tips.',
    stats: {
      operations: {
        damage: 112, damage_display: '112', range_m: 30, control: 32, handling: 66, stability: 55, accuracy: 57,
        fire_rate_rpm: 182, capacity: 1, fire_mode: 'Single', muzzle_velocity: 260, ammo_caliber: 'Tactical Arrow',
        tier: 'A', recommended_role: 'Stealth Assassin / Special', pick_priority: 17,
        why_take_first: 'Completely silent 112-damage strikes clear AI and unexpecting raiders cleanly.',
        estimated_cost_alloy: 140000
      },
      warfare: {
        damage: 112, damage_display: '112', range_m: 30, control: 32, handling: 66, stability: 55, accuracy: 57,
        fire_rate_rpm: 182, capacity: 1, fire_mode: 'Single', muzzle_velocity: 260, ammo_caliber: 'Tactical Arrow',
        tier: 'A', recommended_role: 'High-Skill Flanker', pick_priority: 21,
        why_take_first: 'Satisfying silent one-tap kills at close-to-mid range.',
        estimated_cost_alloy: 0
      }
    },
    loadouts: {
      operations: {
        build_name: 'Silent Stalker Bow',
        playstyle: 'Zero-Noise Stealth',
        budget_tier: 'Balanced',
        share_code: 'BOW Special-Operations-6BOWOPS47',
        attachments: { Muzzle: 'N/A', Barrel: 'Carbon Limbs', Foregrip: 'Tactical Stabilizer', Magazine: 'Broadhead Quiver', Stock: 'Quick-Draw Rest', Optic: 'Pin Reflex Sight' },
        notes: 'Use Broadhead arrows for armor damage or silently clearing patrols.'
      },
      warfare: {
        build_name: 'Rapid-Draw Skirmisher',
        playstyle: 'Flank Highlight',
        budget_tier: 'Meta',
        share_code: 'BOW Special-Warfare-6BOWWAR47',
        attachments: { Muzzle: 'N/A', Barrel: 'High-Tension Limbs', Foregrip: 'Compact Stabilizer', Magazine: 'Shock/Broadhead Quiver', Stock: 'Speed Rest', Optic: 'Reflex Sight' },
        notes: 'Pair with G18 for instant swaps if you miss a shot.'
      }
    }
  }
];

const operators = [
  { slug: 'd-wolf', name: 'D-Wolf', real_name: 'Kai Silva', class: 'Assault', division: 'G.T.I. North America', season_added: 'Launch', tactical_gear: 'Motorized Exoskeleton & Triple Blaster', best_categories: 'Assault Rifle, SMG' },
  { slug: 'vyron', name: 'Vyron', real_name: 'Wang Yuhao', class: 'Assault', division: 'G.T.I. Asia', season_added: 'Launch', tactical_gear: 'Dynamic Propulsion & Magnetic Bomb', best_categories: 'SMG, Shotgun' },
  { slug: 'nox', name: 'Nox', real_name: 'Hélie de Montbel', class: 'Assault', division: 'Independent', season_added: 'S3', tactical_gear: 'Silent Assault & Tactical Flash', best_categories: 'SMG, Assault Rifle' },
  { slug: 'tempest', name: 'Tempest', real_name: 'Claire Ann Byers', class: 'Assault', division: 'Haavk Security', season_added: 'S5', tactical_gear: 'Auxiliary Spine & Evasion Anchor', best_categories: 'Assault Rifle, SMG' },
  { slug: 'martelo', name: 'Martelo', real_name: 'Veronica Cardozo', class: 'Assault', division: 'G.T.I. South America', season_added: 'S8', tactical_gear: 'Breaching Charge & Kinetic Shield', best_categories: 'Shotgun, Assault Rifle' },
  { slug: 'stinger', name: 'Stinger', real_name: 'Roy Smee', class: 'Support', division: 'G.T.I. Europe', season_added: 'Launch', tactical_gear: 'Stim Pistol & Smokescreen Hive', best_categories: 'SMG, Assault Rifle' },
  { slug: 'toxik', name: 'Toxik', real_name: 'Zoya Pomchenkova', class: 'Support', division: 'G.T.I. Europe', season_added: 'S1', tactical_gear: 'Dragonfly Swarm & Adrenaline Buff', best_categories: 'Assault Rifle, LMG' },
  { slug: 'vlinder', name: 'Vlinder', real_name: 'Lina Van der Meer', class: 'Support', division: 'G.T.I. Europe', season_added: 'S8', tactical_gear: 'Drone-Assisted Medical Pod', best_categories: 'SMG, Assault Rifle' },
  { slug: 'shepherd', name: 'Shepherd', real_name: 'Terry Musa', class: 'Engineer', division: 'G.T.I. Africa', season_added: 'Launch', tactical_gear: 'Sonic Paralysis Trap & Frag Grenade', best_categories: 'LMG, Assault Rifle' },
  { slug: 'uluru', name: 'Uluru', real_name: 'David Fletcher', class: 'Engineer', division: 'G.T.I. Oceania', season_added: 'S1', tactical_gear: 'Loitering Munition & Quickset Cover', best_categories: 'LMG, Marksman Rifle' },
  { slug: 'sineva', name: 'Sineva', real_name: 'Alexei Petrov', class: 'Engineer', division: 'G.T.I. Europe', season_added: 'S2', tactical_gear: 'Ballistic Shield & Razor Wire', best_categories: 'Shotgun, SMG' },
  { slug: 'gizmo', name: 'Gizmo', real_name: 'Marco Vance', class: 'Engineer', division: 'G.T.I. North America', season_added: 'S6', tactical_gear: 'Auto-Turret Drone & Repair Tool', best_categories: 'LMG, Assault Rifle' },
  { slug: 'luna', name: 'Luna', real_name: 'Luna Kim', class: 'Recon', division: 'G.T.I. Asia', season_added: 'Launch', tactical_gear: 'Recon Arrow & Volt Arrow', best_categories: 'Sniper Rifle, Marksman Rifle' },
  { slug: 'hackclaw', name: 'Hackclaw', real_name: 'Mai Xiaowen', class: 'Recon', division: 'G.T.I. Asia', season_added: 'Launch', tactical_gear: 'Signal Decoder & Flash Drone', best_categories: 'SMG, Special' },
  { slug: 'raptor', name: 'Raptor', real_name: 'Soren Lindqvist', class: 'Recon', division: 'G.T.I. Europe', season_added: 'S4', tactical_gear: 'Thermal Tracker & EMP Dart', best_categories: 'Marksman Rifle, Sniper Rifle' }
];

const seasons = [
  { code: 'Launch', name: 'Genesis / Launch', release_year: 'Late 2024', highlight_weapons: 'M4A1, K416, M7, SCAR-H, SMG-45, AWM, G18', summary: 'Core arsenal establishing both Havoc Warfare and Hazard Operations.' },
  { code: 'S1', name: 'Starfall', release_year: 'Early 2025', highlight_weapons: 'CI-19, SR-3M, M250', summary: 'Introduced three meta-defining powerhouses across AR, SMG, and LMG roles.' },
  { code: 'S2', name: 'Eclipse Vigil', release_year: 'Mid 2025', highlight_weapons: '725 Double-Barrel', summary: 'Expanded close-quarters extraction tools and tactical shield play.' },
  { code: 'S4', name: 'Breakthrough', release_year: 'Late 2025', highlight_weapons: 'K437', summary: 'Added the versatile K437 carbine to shake up aggressive mid-range loadouts.' },
  { code: 'S5', name: 'Break', release_year: 'Early 2026', highlight_weapons: 'MDR, Compound Bow', summary: 'Brought silent tactical archery and compact bullpup flexibility alongside Tempest.' },
  { code: 'S6', name: 'War Ablaze', release_year: 'Mid 2026', highlight_weapons: 'MCX LT, FS-12', summary: 'Introduced high-damage .300 BLK MCX LT and dual-mode FS-12 shotgun.' },
  { code: 'S7', name: 'Ahsarah', release_year: 'Late 2026', highlight_weapons: 'RM277, Barrett M82', summary: 'Delivered long-range 6.8mm bullpup power and .50 BMG anti-materiel sniping.' },
  { code: 'S8', name: 'Morphosis', release_year: 'Late 2026', highlight_weapons: 'Balance Overhaul', summary: 'Introduced Vlinder & Martelo plus fine-tuned Operations/Warfare recoil balance.' }
];

const items = [
  { name: '5.56x45mm M855A1 (Lv.4)', item_type: 'Ammo', quality: 4, avg_price_alloy: 1280, description: 'Gold-standard Operations AP round for M4A1, K416, AUG, and SG 552.' },
  { name: '5.8x42mm DBP87 (Lv.4)', item_type: 'Ammo', quality: 4, avg_price_alloy: 1450, description: 'High-penetration round recommended for CI-19 and QJB 201 raids.' },
  { name: '6.8x51mm Hybrid (Lv.5)', item_type: 'Ammo', quality: 5, avg_price_alloy: 3650, description: 'Premium armor-shredding caliber for M7, RM277, and M250.' },
  { name: '9x39mm SP-6 (Lv.4)', item_type: 'Ammo', quality: 4, avg_price_alloy: 1620, description: 'Devastating suppressed round for AS Val, SR-3M, and VSS.' },
  { name: '.338 Lapua Mag AP (Lv.6)', item_type: 'Ammo', quality: 6, avg_price_alloy: 14200, description: 'Red-tier AWM round capable of punching through top helmets.' },
  { name: 'Sandstorm Vertical Compensator', item_type: 'Attachment', quality: 5, avg_price_alloy: 68000, description: 'Meta muzzle choice for reducing vertical kick on ARs and SMGs.' },
  { name: 'Secret Order Bevel Foregrip', item_type: 'Attachment', quality: 5, avg_price_alloy: 74000, description: 'Top-tier stability & recoil control grip across competitive builds.' },
  { name: '12 Gauge AP-20 Slug (Lv.3)', item_type: 'Ammo', quality: 3, avg_price_alloy: 890, description: 'High-impact slug turning M870 and FS-12 into close-range cannons.' }
];

module.exports = { weapons, operators, seasons, items };
