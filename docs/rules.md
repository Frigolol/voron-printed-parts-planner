# Trident questions and rules

Every question of the app, its answers, and the parts that depend on it. ⭐ marks the default answer.

## 1. Machine

**Q1 — Which printer?** ⭐ Voron Trident *(V2.4 and V0.2 later)*

**Q2 — Which parts do you want?** ⭐ Functional parts only · All parts (functional + cosmetic)
- The `category` field of each part in the `catalog` folder says which is which.

**Q3 — Build size?** *(only with "All parts")* 250 · ⭐ 300 · 350
- No functional part depends on the size.

**Q4 — Kit source?** LDO · Formbot · ⭐ Self-sourced
- **LDO** sets these answers, so they are not asked: Stealthburner + Clockwork 2.5, Revo Voron, Leviathan (no Raspberry Pi bracket), Adam Tech inlet, 4 mm deck supports, cable chain with 2-hole parts only, microswitch endstops. The X carriage is Stock or Chariot, without Tap.
- Not printed with the LDO kit: `[a]_y_endstop_pod`.
- Supplied by LDO, so not printed: `pcb_din_clip_x3`, `Leviathan_2pc`, `z_endstop`, `wago_221-412_mount`, `[c]_stealthburner_LED_diffuser`, `[a]_hall_effect_bracket_diy`, `psu_stabilizer_50mm`, `rs25_psu_bracket`.
- Added for LDO: `usb_adapter_mount_partial_cover` from MotorDynamicsLab/Nitehawk-SB-V2, included with permission from LDO Motors (the repository has no license).
- The LDO kit has a BigTreeTech touchscreen: with "All parts", `mount` and `[a]_faceplate` from "BTT Pi TFT4.3 Mount" in MotorDynamicsLab/LDOVoronTrident replace the mini12864 parts (`[a]_mini12864_case_front_insert`, `[a]_mini12864_case_hinge`, `mini12864_case_front`, `mini12864_case_rear`, `[a]_btt_knob_light_shield`).
- Added for LDO with "All parts": `handlebar_spacer_x4` (4 pieces) from MotorDynamicsLab/LDOVoron2.
- Not included from the LDO repository: `power_inlet_1.2mm`, `ldo_z_cable_anchor`, `ldo_deck_wire_cover_right`, `bed_wago_mount`.
- **Formbot**: fixed answers, not asked: Stealthburner + Clockwork 2.5, Manta M8P, Filtered inlet, 3 mm deck supports, Formbot's own Cartographer X carriage (2 halves, from its 3MF file; no Stock, Tap, Chariot or Klicky). Hotend stays free. No Raspberry Pi question (Manta). Umbilical with Formbot's `Anchor v2` instead of `cable_anchor_umbilical`; 2-hole parts for the Z chain. X endstop on the carriage and Y endstop pod: `[a]_xy_right` + `[a]_y_endstop_pod`, no `[a]_xy_right_d2f`, `[a]_d2f_cover` or `[a]_y_bumper`. Not printed: `z_endstop` (the Cartographer replaces it), `rs25_psu_bracket` (no 5 V supply) and `wago_221-415_corner_mount` (the 3-in-6 distributor replaces it; `wago_221-412_mount` stays). Added: `cable support rod for CAN` and `3-6`, the power distributor mount (functional). Formbot's own `[a]_z_cover_right` replaces the official one. 5" HDMI screen (bracket + frame, accent, cosmetic) instead of the mini12864 parts and `[a]_btt_knob_light_shield`.

## 2. Toolhead

**Q5 — Toolhead?** ⭐ Stealthburner + Clockwork 2.5 · Downdraft

*With Stealthburner*

**Q6 — Hotend?** ⭐ Revo Voron · Revo Micro · Revo Six / V6 · Dragon · Rapido · Rapido V2 · BMO · BMS 6 · BMS 7 · Chube Compact · TZ V6 (uses the Dragon parts)

*With Downdraft (no Stealthburner or Clockwork 2.5 parts)*

**Q7 — Hotend?** ⭐ Revo Voron · Revo Voron Volcano · Dragon · Dragon Ace · Dragon Ace + MZE · Dragon UHF / Rapido UHF · Rapido HF / Dragon Volcano · Rapido X · Goliath / CHC XL · Chube Compact · TZ-V6 v2 · Tricorn Air Short · Tricorn Air Long
- The High, Middle or Low front mount is picked automatically from the official table.

**Q8 — Part cooling fans?** ⭐ Dual 4010 · Dual 5015
- 5015: `5015_2510_Fan_Spacer` and `5015_Fan_Spring_x2` are always printed.

**Q9 — Extruder?** ⭐ Orbiter v2 · G2SA · WWBMG · WWG2 · E3D Roto Vitamins · LGX Lite · Sherpa Mini · Other with Orbiter v2 mount
- `Alternative_Extruder_Spacer` for LGX Lite and Sherpa Mini.
- G2SA: 5 parts from JaredC01/Galileo2 (Orbiter 2 mount, ECAS body, one-piece knob).
- WWBMG: 3 parts from bythorsthunder/Voron_Mods (ECAS body), all primary. Always the backplate for a 10T motor, without a question.
- WWG2: `WWG2_Front_Body_ECAS_HS` from the Downdraft Extras, in accent, replaces the original `Front_Body`. Plus `Rear_Plate`, `Tension_Arm_with_Support` and `Knob_big` from tetsu97/WristWatch-G2-Extruder.
- Sherpa Mini: 4 parts, included with permission from Annex Engineering. Their license is added to the ZIP.
- E3D Roto Vitamins: bought assembled. `Roto_Vitamins_Cover` (Extras) always, `Roto_Vitamin_Front_Plate_4010` only with 4010 fans.
- Orbiter v2 and LGX Lite: bought assembled, no extruder parts to print.
- The PUG itself is not included, only the Downdraft mounts and clamps for it.

**Q10 — Logo LED?** ⭐ Neopixel · BARF · None
- The diffuser and the mask are always printed.

**Q11 — Nozzle LED?** 1 Neopixel · ⭐ 2 Neopixels · LED strip · None

## 3. Electronics

**Q12 — Main controller (MCU)?** *(mounts come from the Trident repository first; boards marked + come from Voron-Parts)*
- **BTT**: ⭐ Octopus · SKR · SKR Pro · GTR · Kraken+ · Manta E3 EZ+ · Manta M4P+ · Manta M5P+ · Manta M8P+ · SKR 3 EZ+ · SKR Mini E3+ · SKRat+
- **Fysetc**: Spider · S6 · Big Dipper
- **LDO**: Leviathan+
- **Duet3D**: Duet 2 / Duet 3 Mini 5 · Duet 3 6HC+ · Duet 3 3HC+
- **Makerbase**: MKS SKIPR+ · Monster8+
- **Mellow**: Fly Gemini V2+ · Fly Super8+
- **Other / none**

**Q13 — Host computer?** ⭐ Raspberry Pi · None / built into the MCU
- Hidden with the 4 Manta boards and the Leviathan: no Raspberry Pi bracket.

**Q14 — AC power inlet?** ⭐ Filtered · Adam Tech

**Q15 — Electronics deck supports?** ⭐ 3 mm · 4 mm

## 4. Carriage and probe

**Q16 — X carriage?** ⭐ Stock · Tap · Chariot

**Q17 — Tap sensor type?** *(Tap only, optional)* ⭐ OptoTap PCB · Wired optical sensor · Omron D2HW

**Q18 — Chariot probe mount?** *(Chariot only)* ⭐ Eddy current · Generic · Klicky · PINDA adapter

**Klicky Probe?** *(Stock carriage, optional)* ⭐ No · Yes
- Yes: `KlickyProbe_v2` and `Probe_Dock_v2.1` in accent, `KlickyProbe_AB_mount_v2` in primary. `probe_retainer_bracket` is not printed.
- Chariot with the Klicky probe mount: `KlickyProbe_v2` and `Probe_Dock_v2.1` are added, without the AB mount.
- Offered with both Stealthburner and Downdraft. Not offered with Tap. The magnet tools and KlickyNG are not included.

**Klicky dock mount?** *(with Klicky)* ⭐ Fixed · Variable · Side left · Side right

**Q19 — Chariot belt clip?** *(Chariot only, required)* Standard · With adhesion helper

## 5. Cable management

**Q20 — Toolhead cable management?** ⭐ Cable chain · Umbilical
- Cable chain: `cable_bridge` + `chain_anchor`
- Umbilical: `cable_anchor_umbilical` instead of both.

**Q21 — Cable chain type?** 2-hole · 3-hole · ⭐ I don't know
- "I don't know" puts both the 2-hole **and** 3-hole versions in the 3MF.
- Also asked with Umbilical, because `z_lower` and `z_rear_insert` exist in 2-hole and 3-hole versions.

*With Downdraft*

**Q22 — Toolhead board?** *(cable chain)* ⭐ 36 mm · Single Stealthburner / Afterburner · None

**Q23 — Toolhead board?** *(umbilical)* ⭐ 36 mm · Two-part Stealthburner (BTT) · Two-part Stealthburner (other)

**Q24 — Umbilical strain relief?** *(umbilical)* ⭐ Standard · PUG

**Q25 — PUG side?** *(PUG, extruders without their own mount, required)* Left · Right
- The board mount is picked from the extruder, the board and the cabling. Spacers are 4 mm (36 mm boards) or 10 mm (Stealthburner boards).

## 6. Endstops

**Q26 — XY endstops?** ⭐ Microswitch · Sensorless
- Microswitch: `[a]_xy_right_d2f` + `[a]_d2f_cover` + `[a]_y_endstop_pod`
- Sensorless: `[a]_xy_right`

## Without a question

**Always printed**
- Tools: MGN9 and MGN12 rail guides, 110 mm Y spacers, `ba_pulley_align_tool`, `ptfe_jig_35mm`, `z_alignment_tool_rear` (+ `MGN9_Assembly_Tool` with Tap)
- Spool holder
- Power supplies: `lrs_psu_bracket_x2`, `rs25_psu_bracket`, `psu_stabilizer_50mm`
- Clockwork 2.5 (with Stealthburner): `main_body_collet` and both `hall_effect_bracket` parts
- Every other functional part

**Printed only with "All parts" (cosmetic)**
- Skirts (they depend on the size), `skirt_logo`, `rear_skirt_keystone`, `keystone_blank_insert`, `side_fan_support`
- Panel clips and hinges, `wire_cover`
- Doors: hinges, handles, latches
- Rear PTFE plate: `ptfe_plate`, `ptfe_inlet_clamp`, `exhaust_grill`
- mini12864 screen and `btt_knob_light_shield`
- A/B fan grills and their retainers

**Never printed**
- `cover_logo`
- 10 mm and 140 mm drill guides, `SB_5015_Cutting_Tool_A/B`, `optotap_solder_jig`, `Printed_Cut_Guide`
- ADXL mounts and washers
- BTT MOT EXP expansion board mount
- Meanwell UHP-200 and UHP-350
- `fan_grill_open_optional_x2`, `main_body_ecas04`, `chain_anchor_..._SW` (Switchwire)
- Superseded and experimental parts, Afterburner
- Downdraft: the Extras folder (except the WWG2 and Roto Vitamins parts), the Bowden mount, `Blank_Mount`, PUG_Integrated `Generic_Left/Right`, the WWG2 with dual filament sensor
