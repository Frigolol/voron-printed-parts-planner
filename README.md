# Voron Printed Parts Planner

Answer a few questions about your Voron and download the printed parts you need, ready for PrusaSlicer.

**Open the app: https://frigolol.github.io/voron-printed-parts-planner/**

Nothing to install. It runs in your browser and works on Windows, macOS, Linux and phones.

## What you get

A ZIP file with:

- one 3MF per color (primary, accent, clear), with every part in the right quantity
- a PDF parts list with check boxes, to print
- an Excel checklist, to track what you have printed

Click any part in the list to see it in 3D before downloading.

In PrusaSlicer, open a 3MF and press **A** to arrange the parts on your plates. The 3MF files contain no print settings, so follow the settings recommended by Voron Design.

## Supported today

- **Printers:** Voron Trident 250, 300 and 350, Voron 0.2
- **Trident toolheads:** Stealthburner with Clockwork 2.5, Downdraft
- **Trident carriages:** Stock, Tap, Chariot, Cartographer (Formbot kit)
- **Kits:** LDO, Formbot, self-sourced

Planned: Voron 2.4 and mods.

This is an independent community tool, not an official Voron Design project. Compare the list with the official manual before you print, and please report mistakes.

## Report a mistake

[Open an issue](https://github.com/Frigolol/voron-printed-parts-planner/issues) and tell us your answers, plus the part that is missing, extra, or in the wrong color or quantity.

## Change the parts or the questions

All Voron knowledge is in the `catalog` folder. You do not need to touch the code.

- `catalog/trident.json` (Trident) and `catalog/v02.json` (Voron 0.2) hold the questions, their answers and the list of part files.
- The other files hold the parts of one source each:

```json
{"file": "STLs/Gantry/X_Axis/X_Carriage/x_carriage_frame_left.stl", "color": "primary", "qty": 1, "category": "functional", "when": {"carriage": "stock"}}
```

| Field | Meaning |
|---|---|
| `file` | Path of the STL in the source repository |
| `color` | `primary`, `accent` or `clear` |
| `qty` | How many to print |
| `category` | `functional`, `cosmetic` or `tool` |
| `when` | Answers that make the part needed. All must match. A list means any of these values. No `when` means always. |

Each source has a fixed `commit`, so a change in the original repository never changes the results by surprise. To update a source, change its `commit` and check the parts.

Every question and rule is described in [docs/rules.md](docs/rules.md) (Trident) and [docs/rules-v0.2.md](docs/rules-v0.2.md).

To try your changes, run `python -m http.server` in this folder and open http://localhost:8000.

## Credits

The STL files are not stored here. The app downloads them from their authors:

| Parts | Author | License |
|---|---|---|
| [Trident](https://github.com/VoronDesign/Voron-Trident), [Stealthburner](https://github.com/VoronDesign/Voron-Stealthburner), [Tap](https://github.com/VoronDesign/Voron-Tap), [Chariot](https://github.com/VoronDesign/voron-chariot), [Downdraft](https://github.com/VoronDesign/voron-downdraft), [controller mounts](https://github.com/VoronDesign/Voron-Parts), [V0 umbilical](https://github.com/VoronDesign/Voron-Hardware/tree/main/V0-Umbilical) | Voron Design | GPL-3.0 |
| [Galileo 2 Standalone](https://github.com/JaredC01/Galileo2) | JaredC01 | GPL-3.0 |
| [Wristwatch BMG](https://github.com/bythorsthunder/Voron_Mods) | bythorsthunder | GPL-3.0 |
| [WristWatch G2](https://github.com/tetsu97/WristWatch-G2-Extruder) | tetsu97 | GPL-3.0 |
| [Sherpa Mini](https://github.com/Annex-Engineering/Sherpa_Mini-Extruder) | Annex Engineering | [Annex license](https://github.com/Annex-Engineering/ANNEX-Engineering-License-Agreement), non-commercial, used with permission |
| [Klicky Probe](https://github.com/jlas1/Klicky-Probe) | jlas1 | GPL-3.0 |
| [LDO Voron Trident](https://github.com/MotorDynamicsLab/LDOVoronTrident), [LDO Voron 2](https://github.com/MotorDynamicsLab/LDOVoron2), [LDO Voron 0](https://github.com/MotorDynamicsLab/LDOVoron0) (LDO kits; its Stealth Bed is a remix of [Stealth Bed Front](https://github.com/MapleLeafMakers/Stealth_Bed_Front) by MapleLeafMakers) | LDO Motors | GPL-3.0 |
| [Formbot Voron Trident](https://github.com/FORMBOT/Voron-Trident) (Formbot kit) | Formbot | GPL-3.0 |
| [Kirigami bed](https://github.com/christophmuellerorg/voron_0_kirigami_bed) (Voron 0.2) | christophmuellerorg | GPL-3.0 |
| [Nitehawk-SB V2](https://github.com/MotorDynamicsLab/Nitehawk-SB-V2), [Picobilical](https://github.com/MotorDynamicsLab/LDO-Picobilical) (LDO kits) | LDO Motors | No public license, used with permission |
| [BTT Pi bracket](parts/formbot-v02) (Formbot kit, Voron 0.2) | Formbot | No public license, used with permission |

The code of this app is under [GPL-3.0](LICENSE).
