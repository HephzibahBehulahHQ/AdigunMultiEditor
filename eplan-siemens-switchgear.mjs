// Siemens device definitions from the Eplan compact editor catalog.
export const siemensSwitchgear = [
  {
    "schemaVersion": 1,
    "id": "siemens-3ru2926-3aa01-electrical",
    "manufacturer": "Siemens",
    "manufacturerPartNumber": "3RU2926-3AA01",
    "model": "SIRIUS 3RU2926-3AA01",
    "name": "S0 overload support · three isolated electrical paths",
    "family": "terminal-support",
    "referencePrefix": "ACC",
    "category": "Electrical · Manufacturer-identified mounting support",
    "supportedComponentIds": [
      "siemens-3ru2126-4bb0"
    ],
    "symbol": {
      "id": "support.3ru2926.electrical.v1",
      "view": "schematic",
      "unit": "mm",
      "width": 190,
      "height": 110,
      "pins": [
        {
          "id": "line-l1",
          "localNumber": "1/L1",
          "name": "Manufacturer-labelled incoming screw terminal",
          "x": -85,
          "y": -24,
          "electricalType": "passive",
          "connectionType": "screw-terminal"
        },
        {
          "id": "mate-l1",
          "localNumber": "MATE L1",
          "name": "Model-local interface to relay input 1/L1",
          "x": 85,
          "y": -24,
          "electricalType": "passive",
          "connectionType": "assembly-interface"
        },
        {
          "id": "line-l2",
          "localNumber": "3/L2",
          "name": "Manufacturer-labelled incoming screw terminal",
          "x": -85,
          "y": 0,
          "electricalType": "passive",
          "connectionType": "screw-terminal"
        },
        {
          "id": "mate-l2",
          "localNumber": "MATE L2",
          "name": "Model-local interface to relay input 3/L2",
          "x": 85,
          "y": 0,
          "electricalType": "passive",
          "connectionType": "assembly-interface"
        },
        {
          "id": "line-l3",
          "localNumber": "5/L3",
          "name": "Manufacturer-labelled incoming screw terminal",
          "x": -85,
          "y": 24,
          "electricalType": "passive",
          "connectionType": "screw-terminal"
        },
        {
          "id": "mate-l3",
          "localNumber": "MATE L3",
          "name": "Model-local interface to relay input 5/L3",
          "x": 85,
          "y": 24,
          "electricalType": "passive",
          "connectionType": "assembly-interface"
        }
      ],
      "internalConnections": [
        [
          "line-l1",
          "mate-l1"
        ],
        [
          "line-l2",
          "mate-l2"
        ],
        [
          "line-l3",
          "mate-l3"
        ]
      ],
      "numberingNote": "Incoming 1/L1, 3/L2, 5/L3 are manufacturer labels. MATE L1/L2/L3 identify model-local relay mating interfaces, not extra manufacturer screw terminals. Three isolated conductive paths follow the source graphic. Coordinates are schematic. Assembly association alone does not create electrical connections."
    },
    "specifications": {
      "dimensions": {
        "width": {
          "value": 45,
          "unit": "mm"
        },
        "height": {
          "value": 97,
          "unit": "mm"
        },
        "depth": {
          "value": 87,
          "unit": "mm"
        }
      },
      "frameSize": {
        "value": "S0"
      },
      "mounting": {
        "value": "Screw or snap-on mounting on 35 mm DIN rail"
      },
      "mainConnection": {
        "value": "Three isolated screw-terminal paths; relay-side MATE IDs are model-local"
      },
      "supportedFamily": {
        "value": "3RU21 / 3RB30 / 3RB31 / 3RR2 S0"
      },
      "assemblyNote": {
        "value": "Explicitly connect each mating interface to its corresponding relay input. No automatic electrical link is implied by the mechanical association."
      }
    },
    "instanceProperties": {
      "location": {
        "type": "string",
        "default": "",
        "maximumLength": 80
      },
      "comment": {
        "type": "string",
        "default": "Verify assembly, electrical terminal mapping and delivered revision.",
        "maximumLength": 160
      }
    },
    "sources": [
      {
        "publisher": "Siemens",
        "title": "3RU2926-3AA01 product data sheet",
        "url": "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=3RU2926-3AA01",
        "documentRevision": "2025-10-29",
        "revisionNote": "Page 1/3; support body dimensions, not a complete assembly.",
        "retrievedAt": "2026-11-15"
      },
      {
        "publisher": "Siemens",
        "title": "3RU2926-3AA01 connection graphic, page 3/3",
        "url": "https://docs.rs-online.com/c473/0900766b814bb84d.pdf",
        "documentRevision": "2024-09-23",
        "revisionNote": "Manufacturer datasheet hosted by RS; connection graphic visually verified. Mating-side IDs are model-local.",
        "retrievedAt": "2026-11-15"
      }
    ]
  },
  {
    "schemaVersion": 1,
    "id": "siemens-3ld2203-0tk51",
    "manufacturer": "Siemens",
    "manufacturerPartNumber": "3LD2203-0TK51",
    "model": "SENTRON 3LD2203-0TK51",
    "name": "Three-pole lockable switch disconnector",
    "family": "switch-disconnector",
    "referencePrefix": "Q",
    "category": "Electrical · Verified switch disconnector",
    "symbol": {
      "id": "switch.3ld2203.3pole.v1",
      "view": "schematic",
      "unit": "mm",
      "width": 180,
      "height": 140,
      "pins": [
        {
          "id": "line-l1",
          "localNumber": "1L1",
          "name": "Pole 1 incoming",
          "x": -50,
          "y": -55,
          "electricalType": "passive",
          "connectionType": "box-terminal"
        },
        {
          "id": "load-t1",
          "localNumber": "2T1",
          "name": "Pole 1 outgoing",
          "x": -50,
          "y": 55,
          "electricalType": "passive",
          "connectionType": "box-terminal"
        },
        {
          "id": "line-l2",
          "localNumber": "3L2",
          "name": "Pole 2 incoming",
          "x": 0,
          "y": -55,
          "electricalType": "passive",
          "connectionType": "box-terminal"
        },
        {
          "id": "load-t2",
          "localNumber": "4T2",
          "name": "Pole 2 outgoing",
          "x": 0,
          "y": 55,
          "electricalType": "passive",
          "connectionType": "box-terminal"
        },
        {
          "id": "line-l3",
          "localNumber": "5L3",
          "name": "Pole 3 incoming",
          "x": 50,
          "y": -55,
          "electricalType": "passive",
          "connectionType": "box-terminal"
        },
        {
          "id": "load-t3",
          "localNumber": "6T3",
          "name": "Pole 3 outgoing",
          "x": 50,
          "y": 55,
          "electricalType": "passive",
          "connectionType": "box-terminal"
        }
      ],
      "internalConnections": [],
      "numberingNote": "Siemens terminal diagram: 1L1–2T1, 3L2–4T2, 5L3–6T3. No auxiliary contacts supplied. Schematic coordinates, not physical geometry; switch position is not simulated."
    },
    "panelFootprint": {
      "widthMm": 67,
      "heightMm": 83,
      "depthMm": 93,
      "source": "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=3LD2203-0TK51",
      "note": "Manufacturer overall envelope, rounded depth in the current datasheet. Front mounting has four fixings. Use the exact drilling template and check the installed auxiliary block separately."
    },
    "specifications": {
      "uninterruptedCurrent": {
        "value": 32,
        "unit": "A"
      },
      "ratedAC23CurrentAt400V": {
        "value": 22,
        "unit": "A"
      },
      "poleCount": {
        "value": 3
      },
      "offPositionLockable": {
        "value": true
      },
      "maximumPadlocks": {
        "value": 3
      },
      "padlockShackle": {
        "minimum": 4,
        "maximum": 8,
        "unit": "mm"
      },
      "frontProtection": {
        "value": "IP65 at front; not a complete field enclosure"
      },
      "mountingMethod": {
        "value": "Front mounting, four-hole handle fixing; not DIN rail"
      },
      "operatingTemperature": {
        "minimum": -25,
        "maximum": 55,
        "unit": "°C"
      },
      "dimensions": {
        "height": {
          "value": 83,
          "unit": "mm"
        },
        "width": {
          "value": 67,
          "unit": "mm"
        },
        "depth": {
          "value": 92.5,
          "unit": "mm"
        }
      },
      "selectionNote": {
        "value": "Field housing, lockout arrangement and upstream protection must be selected. Manufacturer headline lists 11.5 kW at 400 V while the 2024 table lists 12 kW; reconcile before using the power figure. No emergency-stop function or standalone fault interruption claimed."
      }
    },
    "instanceProperties": {
      "position": {
        "type": "string",
        "default": "",
        "maximumLength": 24
      },
      "marking": {
        "type": "string",
        "default": "",
        "maximumLength": 40
      },
      "comment": {
        "type": "string",
        "default": "Front-mounted part; enclosure and protection require engineering.",
        "maximumLength": 160
      }
    },
    "sources": [
      {
        "publisher": "Siemens",
        "title": "3LD2203-0TK51 Industry Mall product record",
        "url": "https://mall.industry.siemens.com/mall/en/it/Catalog/Product/3LD2203-0TK51",
        "documentRevision": "Manufacturer product record, reviewed 2026-11-15",
        "revisionNote": "Exact identity, three poles, 32 A Iu, black rotary handle and front mounting.",
        "retrievedAt": "2026-11-15"
      },
      {
        "publisher": "Siemens (manufacturer PDF hosted by RS)",
        "title": "3LD2203-0TK51 data sheet and terminal diagram",
        "url": "https://docs.rs-online.com/d8c0/A700000011902110.pdf",
        "documentRevision": "2024-08-16, pages 1–5, Chinese-language Siemens datasheet",
        "revisionNote": "22 A AC-23 at 400 V; OFF locking; no included auxiliary contacts; body dimensions; six terminal labels. Conditional fault withstand is not an independent breaking rating.",
        "retrievedAt": "2026-11-15"
      }
    ]
  }
];
