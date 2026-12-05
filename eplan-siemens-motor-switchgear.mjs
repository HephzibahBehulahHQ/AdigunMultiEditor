// Motor switchgear definitions from the Eplan compact editor catalog.
export const motorSwitchgear = [
  {
    "schemaVersion": 1,
    "id": "siemens-3rt2027-2kb40",
    "manufacturer": "Siemens",
    "manufacturerPartNumber": "3RT2027-2KB40",
    "model": "SIRIUS 3RT2027-2KB40",
    "name": "Three-pole power contactor · 32 A / 24 V DC coil",
    "family": "contactor",
    "referencePrefix": "KM",
    "category": "Electrical · Verified Siemens motor-control contactor",
    "symbol": {
      "id": "contactor.siemens-3rt2.3rt2027-2kb40.v1",
      "view": "schematic",
      "unit": "mm",
      "width": 280,
      "height": 130,
      "pins": [
        {
          "id": "coil-a1",
          "localNumber": "A1",
          "name": "DC coil terminal A1",
          "x": -120,
          "y": -25,
          "electricalType": "passive",
          "connectionType": "screw-clamp"
        },
        {
          "id": "coil-a2",
          "localNumber": "A2",
          "name": "DC coil terminal A2",
          "x": -120,
          "y": 25,
          "electricalType": "passive",
          "connectionType": "screw-clamp"
        },
        {
          "id": "power-l1",
          "localNumber": "1/L1",
          "name": "Main pole 1 line terminal",
          "x": -50,
          "y": -55,
          "electricalType": "passive",
          "connectionType": "screw-clamp"
        },
        {
          "id": "power-t1",
          "localNumber": "2/T1",
          "name": "Main pole 1 load terminal",
          "x": -50,
          "y": 55,
          "electricalType": "passive",
          "connectionType": "screw-clamp"
        },
        {
          "id": "power-l2",
          "localNumber": "3/L2",
          "name": "Main pole 2 line terminal",
          "x": 0,
          "y": -55,
          "electricalType": "passive",
          "connectionType": "screw-clamp"
        },
        {
          "id": "power-t2",
          "localNumber": "4/T2",
          "name": "Main pole 2 load terminal",
          "x": 0,
          "y": 55,
          "electricalType": "passive",
          "connectionType": "screw-clamp"
        },
        {
          "id": "power-l3",
          "localNumber": "5/L3",
          "name": "Main pole 3 line terminal",
          "x": 50,
          "y": -55,
          "electricalType": "passive",
          "connectionType": "screw-clamp"
        },
        {
          "id": "power-t3",
          "localNumber": "6/T3",
          "name": "Main pole 3 load terminal",
          "x": 50,
          "y": 55,
          "electricalType": "passive",
          "connectionType": "screw-clamp"
        },
        {
          "id": "aux-13",
          "localNumber": "13",
          "name": "Auxiliary normally-open contact terminal",
          "x": 100,
          "y": -55,
          "electricalType": "passive",
          "connectionType": "screw-clamp"
        },
        {
          "id": "aux-14",
          "localNumber": "14",
          "name": "Auxiliary normally-open contact terminal",
          "x": 100,
          "y": 55,
          "electricalType": "passive",
          "connectionType": "screw-clamp"
        },
        {
          "id": "aux-21",
          "localNumber": "21",
          "name": "Auxiliary normally-closed contact terminal",
          "x": 145,
          "y": -55,
          "electricalType": "passive",
          "connectionType": "screw-clamp"
        },
        {
          "id": "aux-22",
          "localNumber": "22",
          "name": "Auxiliary normally-closed contact terminal",
          "x": 145,
          "y": 55,
          "electricalType": "passive",
          "connectionType": "screw-clamp"
        }
      ],
      "internalConnections": [],
      "numberingNote": "Model-specific Siemens terminal drawing, data sheet page 8: A1+/A2−, 1/L1–6/T3, 13/14 NO and 21/22 NC. Coordinates are schematic connection points, not a mounting footprint. Contact state is not simulated."
    },
    "electricalFunctions": {
      "contactor": {
        "coil": {
          "pins": [
            "coil-a1",
            "coil-a2"
          ],
          "nominalVoltage": {
            "value": 24,
            "unit": "V DC"
          },
          "polarity": {
            "positive": "A1",
            "negative": "A2"
          },
          "suppression": "Plug-in varistor per Siemens product data sheet"
        },
        "mainPoles": [
          {
            "line": "power-l1",
            "load": "power-t1",
            "normalState": "open"
          },
          {
            "line": "power-l2",
            "load": "power-t2",
            "normalState": "open"
          },
          {
            "line": "power-l3",
            "load": "power-t3",
            "normalState": "open"
          }
        ],
        "auxiliaryContacts": [
          {
            "first": "aux-13",
            "second": "aux-14",
            "normalState": "open",
            "type": "mechanically-linked NO"
          },
          {
            "first": "aux-21",
            "second": "aux-22",
            "normalState": "closed",
            "type": "mechanically-linked NC"
          }
        ],
        "simulationNote": "Main poles, auxiliary contacts, coil actuation and interlocking are not simulated. Only explicitly wired external terminals are joined in the static net model."
      }
    },
    "specifications": {
      "mainPoleCount": {
        "value": 3
      },
      "nominalCoilVoltage": {
        "value": 24,
        "unit": "V DC"
      },
      "ac3RatedCurrent": {
        "value": 32,
        "unit": "A"
      },
      "ratedOperationalCurrentAC3At400V": {
        "value": 32,
        "unit": "A"
      },
      "ratedMotorPowerAt400V": {
        "value": 15,
        "unit": "kW"
      },
      "auxiliaryContactComposition": {
        "value": "1 NO + 1 NC"
      },
      "frameSize": {
        "value": "S0"
      },
      "connectionMethod": {
        "value": "Spring-loaded terminal"
      },
      "coilSuppression": {
        "value": "Plugged-in varistor"
      },
      "coilClosingPower": {
        "value": 4.5,
        "unit": "W"
      },
      "coilHoldingPower": {
        "value": 4.5,
        "unit": "W"
      }
    },
    "instanceProperties": {
      "terminalStrip": {
        "type": "string",
        "default": "",
        "maximumLength": 40
      },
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
        "default": "",
        "maximumLength": 160
      }
    },
    "sources": [
      {
        "publisher": "Siemens",
        "title": "SIRIUS 3RT2027-2KB40 product data sheet",
        "url": "https://media.distributordatasolutions.com/siemenscomplete/2021q1/documents/140fbadef58253c91d9bfa905f73b01c016bbca8.pdf",
        "documentRevision": "Manufacturer data sheet, 2021-01-21, 9 pages; distributor-hosted copy.",
        "revisionNote": "Confirms 32 A AC-3 / 15 kW at 400 V, 24 V DC coil, 4.5 W closing/holding power, 1 NO + 1 NC, S0 spring terminals and varistor. Page 8 visually verifies polarity and terminal labels. Coordination and installation suitability require separate review.",
        "retrievedAt": "2026-11-15"
      }
    ],
    "panelFootprint": {
      "widthMm": 45,
      "heightMm": 102,
      "depthMm": 107,
      "source": "https://media.distributordatasolutions.com/siemenscomplete/2021q1/documents/140fbadef58253c91d9bfa905f73b01c016bbca8.pdf",
      "edition": "2021-01-21",
      "page": 5,
      "note": "Manufacturer body envelope from archived Siemens datasheet; no mounting holes or clearance envelope rendered. Verify the delivered revision before installation.",
      "clearancesMm": {
        "sideBySide": {
          "front": 10,
          "top": 10,
          "bottom": 10,
          "side": 0
        },
        "groundedParts": {
          "front": 10,
          "top": 10,
          "bottom": 10,
          "side": 6
        },
        "liveParts": {
          "front": 10,
          "top": 10,
          "bottom": 10,
          "side": 6
        }
      }
    }
  },
  {
    "schemaVersion": 1,
    "id": "siemens-3ru2126-4bb0",
    "manufacturer": "Siemens",
    "manufacturerPartNumber": "3RU2126-4BB0",
    "model": "SIRIUS 3RU2126-4BB0",
    "name": "Thermal overload relay · 14–20 A",
    "family": "motor-overload-relay",
    "referencePrefix": "Q",
    "category": "Electrical · Verified thermal overload relay",
    "symbol": {
      "id": "overload.siemens-3ru2.3ru2126-4bb0.v1",
      "view": "schematic",
      "unit": "mm",
      "width": 280,
      "height": 220,
      "representation": {
        "standard": "IEC-style functional representation",
        "text": "Q",
        "symbolType": "three-pole motor-protection circuit breaker; not manufacturer CAD geometry"
      },
      "pins": [
        {
          "id": "line-l1",
          "localNumber": "1/L1",
          "name": "Phase L1 line terminal",
          "x": -50,
          "y": -90,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "line-l2",
          "localNumber": "3/L2",
          "name": "Phase L2 line terminal",
          "x": 0,
          "y": -90,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "line-l3",
          "localNumber": "5/L3",
          "name": "Phase L3 line terminal",
          "x": 50,
          "y": -90,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "load-t1",
          "localNumber": "2/T1",
          "name": "Phase T1 load terminal",
          "x": -50,
          "y": 90,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "load-t2",
          "localNumber": "4/T2",
          "name": "Phase T2 load terminal",
          "x": 0,
          "y": 90,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "load-t3",
          "localNumber": "6/T3",
          "name": "Phase T3 load terminal",
          "x": 50,
          "y": 90,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "aux-95",
          "localNumber": "95",
          "name": "Normally-closed trip contact common",
          "x": 90,
          "y": -20,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "aux-96",
          "localNumber": "96",
          "name": "Normally-closed trip contact output",
          "x": 90,
          "y": -5,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "aux-97",
          "localNumber": "97",
          "name": "Normally-open trip contact common",
          "x": 90,
          "y": 15,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "aux-98",
          "localNumber": "98",
          "name": "Normally-open trip contact output",
          "x": 90,
          "y": 30,
          "electricalType": "passive",
          "connectionType": "screw"
        }
      ],
      "internalConnections": [],
      "numberingNote": "Main circuit terminals 1/L1, 3/L2, 5/L3 and 2/T1, 4/T2, 6/T3; auxiliary trip contact 95/96 (NC) and 97/98 (NO) follow Siemens SIRIUS 3RU2 wiring diagrams. The model does not infer internal conductive links or trip state."
    },
    "electricalFunctions": {
      "motorOverloadProtection": {
        "lineTerminals": [
          "line-l1",
          "line-l2",
          "line-l3"
        ],
        "loadTerminals": [
          "load-t1",
          "load-t2",
          "load-t3"
        ],
        "tripContacts": [
          {
            "pins": [
              "aux-95",
              "aux-96"
            ],
            "type": "NC"
          },
          {
            "pins": [
              "aux-97",
              "aux-98"
            ],
            "type": "NO"
          }
        ],
        "simulationNote": "Thermal response, reset, trip timing and motor protection are not simulated. The adjustable range alone does not establish application suitability or a selected setting."
      }
    },
    "specifications": {
      "productFamily": {
        "value": "SIRIUS 3RU2"
      },
      "frameSize": {
        "value": "S0"
      },
      "overloadTripClass": {
        "value": 10,
        "unit": "Class"
      },
      "adjustableOverloadRelease": {
        "minimum": 14,
        "maximum": 20,
        "unit": "A"
      },
      "mainPoleCount": {
        "value": 3
      },
      "ratedOperationalVoltage": {
        "minimum": 20,
        "maximum": 690,
        "unit": "V AC"
      },
      "connectionMethod": {
        "value": "Screw terminals"
      },
      "resetMode": {
        "value": "Manual / automatic selectable"
      },
      "referenceCode": {
        "value": "F"
      }
    },
    "instanceProperties": {
      "overloadSettingA": {
        "type": "number",
        "default": null,
        "minimum": 14,
        "maximum": 20,
        "step": "any"
      },
      "terminalStrip": {
        "type": "string",
        "default": "",
        "maximumLength": 40
      },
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
        "default": "",
        "maximumLength": 160
      }
    },
    "sources": [
      {
        "publisher": "Siemens",
        "title": "SIRIUS 3RU2126-4BB0 product data sheet",
        "url": "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=3RU2126-4BB0",
        "documentRevision": "Data sheet, 2026-01-27.",
        "revisionNote": "Confirms 14–20 A thermal overload range, Class 10, S0, screw terminals, contactor mounting and manual/automatic reset. Application coordination must be verified separately.",
        "retrievedAt": "2026-11-15"
      },
      {
        "publisher": "Siemens",
        "title": "SIRIUS 3RU / 3RB overload relays · Equipment Manual",
        "url": "https://support.industry.siemens.com/cs/attachments/60298164/manual_SIRIUS_overload_relay_3RU_3RB_en-US.pdf",
        "documentRevision": "Equipment Manual, 07/2024, A5E03656507420A/RS-AF/007.",
        "revisionNote": "Figure 13-3 identifies the S0 3RU2 main terminals and 95/96 and 97/98 auxiliary contacts.",
        "retrievedAt": "2026-11-12"
      }
    ]
  },
  {
    "schemaVersion": 1,
    "id": "siemens-3rv2321-4bc10",
    "manufacturer": "Siemens",
    "manufacturerPartNumber": "3RV2321-4BC10",
    "model": "SIRIUS 3RV2321-4BC10",
    "name": "Starter-combination magnetic circuit breaker · 20 A",
    "family": "magnetic-starter-breaker",
    "referencePrefix": "Q",
    "category": "Electrical · Verified magnetic-only starter breaker",
    "symbol": {
      "id": "breaker.sirius-3rv2.3rv2321-4bc10.v1",
      "view": "schematic",
      "unit": "mm",
      "width": 180,
      "height": 220,
      "representation": {
        "standard": "IEC-style functional representation",
        "text": "I>",
        "symbolType": "Three-pole magnetic-only starter circuit breaker; schematic coordinates, not a mounting footprint"
      },
      "pins": [
        {
          "id": "line-l1",
          "localNumber": "1/L1",
          "name": "Phase L1 line terminal",
          "x": -50,
          "y": -90,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "line-l2",
          "localNumber": "3/L2",
          "name": "Phase L2 line terminal",
          "x": 0,
          "y": -90,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "line-l3",
          "localNumber": "5/L3",
          "name": "Phase L3 line terminal",
          "x": 50,
          "y": -90,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "load-t1",
          "localNumber": "2/T1",
          "name": "Phase T1 load terminal",
          "x": -50,
          "y": 90,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "load-t2",
          "localNumber": "4/T2",
          "name": "Phase T2 load terminal",
          "x": 0,
          "y": 90,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "load-t3",
          "localNumber": "6/T3",
          "name": "Phase T3 load terminal",
          "x": 50,
          "y": 90,
          "electricalType": "passive",
          "connectionType": "screw"
        }
      ],
      "internalConnections": [],
      "numberingNote": "Siemens model-specific data sheet circuit diagram: 1/L1–2/T1, 3/L2–4/T2, 5/L3–6/T3. No thermal overload protection or built-in auxiliary contacts. No contact state is inferred."
    },
    "electricalFunctions": {
      "magneticShortCircuitProtection": {
        "lineTerminals": [
          "line-l1",
          "line-l2",
          "line-l3"
        ],
        "loadTerminals": [
          "load-t1",
          "load-t2",
          "load-t3"
        ],
        "simulationNote": "Magnetic short-circuit protection only. Requires separate overload protection and coordinated application selection. Switching, interruption and protection operation are not simulated."
      }
    },
    "specifications": {
      "productFamily": {
        "value": "SIRIUS 3RV2"
      },
      "frameSize": {
        "value": "S0"
      },
      "ratedOperationalCurrent": {
        "value": 20,
        "unit": "A"
      },
      "instantaneousShortCircuitRelease": {
        "value": 260,
        "unit": "A"
      },
      "thermalOverloadProtection": {
        "value": false
      },
      "mainPoleCount": {
        "value": 3
      },
      "icuAt400V": {
        "value": 55,
        "unit": "kA"
      },
      "icsAt400V": {
        "value": 25,
        "unit": "kA"
      },
      "connectionMethod": {
        "value": "Screw terminals"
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
        "default": "",
        "maximumLength": 160
      }
    },
    "sources": [
      {
        "publisher": "Siemens",
        "title": "3RV2321-4BC10 product data sheet",
        "url": "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=3RV2321-4BC10",
        "documentRevision": "Data sheet, 2026-11-12, 7 pages.",
        "revisionNote": "Confirms 20 A, 260 A magnetic release, no thermal overload protection, 55 kA Icu and 25 kA Ics at 400 V, S0 screw terminals; pages 6–7 identify all six main terminals. Ratings are not an installation fault-current assessment.",
        "retrievedAt": "2026-11-15"
      }
    ],
    "panelFootprint": {
      "widthMm": 45,
      "heightMm": 97,
      "depthMm": 97,
      "source": "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=3RV2321-4BC10",
      "edition": "2026-11-12",
      "page": 3,
      "note": "Body envelope only; mounting holes and clearance envelopes are not represented."
    }
  }
];
