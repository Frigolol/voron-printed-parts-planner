# Voron 0.2 questions and rules

⭐ = default answer. Source: VoronDesign/Voron-0, V0.2r1. All parts are functional, so there is no "functional or all" question.

## 1. Machine

**Q1 — Kit source?** LDO · Formbot · ⭐ Self-sourced
- LDO and Formbot: to be defined, same parts as Self-sourced for now.

**Q2 — Bed frame?** ⭐ Standard · Kirigami (bent metal)
- Standard: `Front_Bed_Mount`, `Rear_Bed_Mount_Left`, `Rear_Bed_Mount_Right`, `Drag_Chain_Spacer`, `T8_Nut_Block`
- Kirigami: `stealth_nut_block`, `stealth_chain_mount`, `stealth_wire_guide` instead

## 2. Toolhead

Mini Stealthburner with direct drive only.

**Q3 — Hotend?** ⭐ Revo Voron · Dragon · Dragonfly BMO · Dragonfly BMS 7 · Creality Spider · Creality Spider Pro · Bambu X1C · Drop Effect XG · Formbot · TZ-E3 · MicroSwiss All Metal

**Q4 — Hotend mount?** ⭐ Fan Saver · Standard
- Not asked when only one exists: Creality Spider and TZ-E3 (Fan Saver), Creality Spider Pro and MicroSwiss (Standard).

## 3. Electronics

**Q5 — Main controller?** ⭐ SKR Pico · SKR Mini E3 V3 · SKR 3 · SKR 3 EZ · Manta M4P · Fly Gemini V2

**Q6 — Host computer?** *(not with Manta M4P)* ⭐ Raspberry Pi · None
- SKR Pico and Raspberry Pi use the same mount: 1 for each.

## 4. Filament and display

**Q7 — Filament runout sensor?** ⭐ Yes (`Foot_Rear_Right_FRS`) · No (`Foot_Rear_Right_Plain`)

**Q8 — Display?** ⭐ Yes (5 display parts) · No (`Headless_Skirt_Insert`)

## Without a question

- Always printed: `VHB_DIN_Mount` ×2, tools `Swiss_Army_Jig` and `MGN7_Rail_Guide` ×2, and every other part.
- Never printed: the other tools, Bowden parts, ADXL mounts, multibody files.
