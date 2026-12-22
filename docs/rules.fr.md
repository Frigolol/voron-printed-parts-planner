# Voron Print Planner — QCM Trident (v4)

Texte des questions en **anglais** (ce que verra l'utilisateur), notes en français.
⭐ = réponse par défaut

## 1. Machine

**Q1 — Which printer?** ⭐ Voron Trident *(V2.4 et V0.2 plus tard)*

**Q2 — Which parts do you want?** ⭐ Functional parts only · All parts (functional + cosmetic)
- Le classement est dans le champ `category` de chaque pièce du dossier `catalog`.

**Q3 — Build size?** *(seulement avec « All parts »)* 250 · ⭐ 300 · 350
- Aucune pièce fonctionnelle ne dépend de la taille.

**Q4 — Kit source?** LDO · Formbot · ⭐ Self-sourced
- Effet sur les pièces : à définir plus tard.

## 2. Toolhead

**Q5 — Toolhead?** ⭐ Stealthburner + Clockwork 2.5 · Downdraft

*Avec Stealthburner*

**Q6 — Hotend?** ⭐ Revo Voron · Revo Micro · Revo Six / V6 · Dragon · Rapido · Rapido V2 · BMO · BMS 6 · BMS 7 · Chube Compact

*Avec Downdraft (aucune pièce Stealthburner ni Clockwork 2.5)*

**Q7 — Hotend?** ⭐ Revo Voron · Revo Voron Volcano · Dragon · Dragon Ace · Dragon Ace + MZE · Dragon UHF / Rapido UHF · Rapido HF / Dragon Volcano · Rapido X · Goliath / CHC XL · Chube Compact · TZ-V6 v2 · Tricorn Air Short · Tricorn Air Long
- La façade High, Middle ou Low est choisie automatiquement selon le tableau officiel.

**Q8 — Part cooling fans?** ⭐ Dual 4010 · Dual 5015
- 5015 : `5015_2510_Fan_Spacer` et `5015_Fan_Spring_x2` toujours imprimés.

**Q9 — Extruder?** ⭐ Orbiter v2 · G2SA · WWBMG · WWG2 · E3D Roto Vitamins · LGX Lite · Sherpa Mini · Other with Orbiter v2 mount
- `Alternative_Extruder_Spacer` pour LGX Lite et Sherpa Mini.
- G2SA : 5 pièces du dépôt JaredC01/Galileo2 (montage Orbiter 2, corps ECAS, molette en une pièce).
- WWBMG : 3 pièces du dépôt bythorsthunder/Voron_Mods (corps ECAS), toutes en primary. Plaque arrière toujours pour moteur 10T, sans question.
- WWG2 : façade `WWG2_Front_Body_ECAS_HS` de Downdraft (Extras) en accent, à la place du `Front_Body` d'origine ; plus `Rear_Plate`, `Tension_Arm_with_Support` et `Knob_big` du dépôt tetsu97/WristWatch-G2-Extruder.
- Sherpa Mini : 4 pièces dans les 3MF, avec l'accord d'Annex Engineering (obtenu par l'utilisateur). Leur licence est jointe au ZIP.
- E3D Roto Vitamins : acheté assemblé. `Roto_Vitamins_Cover` (Extras) toujours, `Roto_Vitamin_Front_Plate_4010` seulement avec les ventilateurs 4010.
- Le PUG lui-même n'est pas imprimé : seulement les supports et brides de Downdraft.
- Orbiter v2 et LGX Lite : achetés assemblés, aucune pièce d'extrudeur à imprimer.

**Q10 — Logo LED?** ⭐ Neopixel · BARF · None
- Le diffuseur et le masque sont toujours imprimés.

**Q11 — Nozzle LED?** 1 Neopixel · ⭐ 2 Neopixels · LED strip · None

## 3. Electronics

**Q12 — Main controller (MCU)?** *(fichiers du dépôt Trident en priorité, complétés par Voron-Parts pour les cartes marquées +)*
- **BTT** : ⭐ Octopus · SKR · SKR Pro · GTR · Kraken+ · Manta E3 EZ+ · Manta M4P+ · Manta M5P+ · Manta M8P+ · SKR 3 EZ+ · SKR Mini E3+ · SKRat+
- **Fysetc** : Spider · S6 · Big Dipper
- **LDO** : Leviathan+
- **Duet3D** : Duet 2 / Duet 3 Mini 5 · Duet 3 6HC+ · Duet 3 3HC+
- **Makerbase** : MKS SKIPR+ · Monster8+
- **Mellow** : Fly Gemini V2+ · Fly Super8+
- **Other / none**

**Q13 — Host computer?** ⭐ Raspberry Pi · None / integrated in MCU
- Question masquée avec les 4 Manta et la Leviathan : pas de support Raspberry Pi.

**Q14 — AC power inlet?** ⭐ Filtered · Adam Tech

**Q15 — Electronics deck supports?** ⭐ 3 mm · 4 mm

## 4. Carriage & probe

**Q16 — X carriage?** ⭐ Stock Trident · Tap · Chariot

**Q17 — Tap sensor type?** *(si Tap, facultative)* ⭐ OptoTap PCB · Wired optical sensor · Omron D2HW

**Q18 — Chariot probe mount?** *(si Chariot, obligatoire)* Eddy current · Generic · Klicky · PINDA adapter

**Q19 — Chariot belt clip?** *(si Chariot, obligatoire)* Standard · With adhesion helper

## 5. Cable management

**Q20 — Toolhead cable management?** ⭐ Cable chain · Umbilical
- Cable chain : `cable_bridge` + `chain_anchor`
- Umbilical : `cable_anchor_umbilical` à la place des deux.

**Q21 — Cable chain type?** 2-hole · 3-hole · ⭐ I don't know
- « I don't know » : les versions 2-hole **et** 3-hole sont dans le 3MF.
- Posée aussi avec Umbilical, car `z_lower` et `z_rear_insert` existent en 2-hole et 3-hole.

*Avec Downdraft*

**Q22 — Toolhead board?** *(chaîne)* ⭐ 36 mm · Single Stealthburner / Afterburner · None

**Q23 — Toolhead board?** *(umbilical)* ⭐ 36 mm · Two-part Stealthburner (BTT) · Two-part Stealthburner (other)

**Q24 — Umbilical strain relief?** *(umbilical)* ⭐ Standard · PUG

**Q25 — PUG side?** *(PUG, extrudeur sans support dédié, obligatoire)* Left · Right
- Le support de carte est choisi selon l'extrudeur, la carte et le câblage. Entretoises 4 mm (36 mm) ou 10 mm (Stealthburner).

## 6. Endstops

**Q26 — XY endstops?** ⭐ Microswitch · Sensorless
- Microswitch : `[a]_xy_right_d2f` + `[a]_d2f_cover` + `[a]_y_endstop_pod`
- Sensorless : `[a]_xy_right`

## Sans question

**Toujours imprimé**
- Outils : guides de rails MGN9 et MGN12, cales Y 110 mm, `ba_pulley_align_tool`, `ptfe_jig_35mm`, `z_alignment_tool_rear` (+ `MGN9_Assembly_Tool` avec Tap)
- Porte-bobine
- Alimentation : `lrs_psu_bracket_x2`, `rs25_psu_bracket`, `psu_stabilizer_50mm`
- Clockwork 2.5 : `main_body_collet` et les deux `hall_effect_bracket`
- Toutes les autres pièces fonctionnelles

**Imprimé seulement avec « All parts » (esthétique)**
- Skirts (selon la taille), `skirt_logo`, `rear_skirt_keystone`, `keystone_blank_insert`, `side_fan_support`
- Clips et charnières de panneaux, `wire_cover`
- Portes : charnières, poignées, loquets
- Plaque PTFE arrière : `ptfe_plate`, `ptfe_inlet_clamp`, `exhaust_grill`
- Écran mini12864 et `btt_knob_light_shield`
- Grilles de ventilateur A/B et leurs retainers

**Jamais imprimé**
- `cover_logo`
- Guides de perçage 10 mm et 140 mm, `SB_5015_Cutting_Tool_A/B`, `optotap_solder_jig`, `Printed_Cut_Guide`
- Supports ADXL et rondelles
- Support de la carte d'extension BTT MOT EXP
- Meanwell UHP-200 et UHP-350
- `fan_grill_open_optional_x2`, `main_body_ecas04`, `chain_anchor_..._SW` (Switchwire)
- Pièces anciennes et expérimentales, Afterburner
- Downdraft : dossier Extras (sauf les pièces WWG2 et Roto Vitamins), montage Bowden, `Blank_Mount`, PUG_Integrated `Generic_Left/Right`, WWG2 à deux capteurs de filament
