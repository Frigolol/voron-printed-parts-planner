# Voron 0.2 questions and rules

⭐ = default answer. Source: VoronDesign/Voron-0, V0.2r1. All parts are functional, so there is no "functional or all" question.

## 1. Machine

**Q1 — Kit source?** LDO · Formbot · ⭐ Self-sourced
- LDO and Formbot: see "LDO kit" and "Formbot kit" below.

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

## LDO kit

Source: LDO printed parts guide (V0.2-S1 Rev. A) and the LDOVoron0 repository, V0.2R1.

- **Set by the kit:** Kirigami bed, Revo Voron with the Fan Saver mount, SKR Pico, filament runout sensor.
- **Still asked:** host computer (one more choice: Raspberry Pi Zero 2W with LDO USB expander) and display (⭐ No, sold separately).
- **Removed, supplied in metal:** `M2_Nut_Adapter_Rotated` x5, `Thumb_Nut` x3
- **Removed, not needed with the Picobilical board:** `Strain_Relief_Body`, `Strain_Relief_Spacer` x2
- **Added:** `frame_cover_plate`, `toolhead_spacer_v02`, `Kirigami_LDO_Breakout_Mount`, `Stealth_Bed_Main_Body`, `Stealth_Bed_Diffuser` (clear)
- **Added with the Raspberry Pi Zero 2W:** `RPi_Zero_USB_Expander_Mount`
- **Replaced:** `PSU_Cover` by `Mornsun_PSU_Cover`, `Foot_Rear_Left_Inlet` by the 1.2 mm inlet foot, `Spool_Holder` by the detachable spool holder (2 parts)
- **Not included:** low profile DIN mounts, name plate, No-drop nuts, slide-in nut support, Kirigami bed spacers, 5 mm chain spacer.

## Formbot kit

Source: Formbot product page and printed parts archive, V0.2 R1.

- **Set by the kit:** Kirigami bed, Fan Saver mount, SKR Pico, BTT Pi, filament runout sensor, display.
- **Still asked:** hotend, ⭐ TZ V6 or Dragon. Both use the Dragon mount.
- **Removed:** `Strain_Relief_Body`. `Strain_Relief_Spacer` x2 stays.
- **Added, all primary:** `V0.2_Toolhead_PCB_Mount`, `FramePCBCover`, `stealth_chain_mount_5mm_spacer`, `belt_chain_mount`, `BTT_Pi_Bracket` (instead of the Raspberry Pi mount)
- The BTT Pi bracket is stored in `parts/formbot-v02`, because Formbot only offers it in an archive.
- **Kept, although Formbot's archive does not contain them:** `M2_Nut_Adapter_Rotated` x5, `9mm_Spacer` x6, `Cable_Tie`, `Display_Diffuser`
