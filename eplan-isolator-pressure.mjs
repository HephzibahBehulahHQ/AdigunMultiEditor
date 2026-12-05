// Device definitions from the Eplan compact editor catalog.
export const isolatorPressure = [
  {
    "schemaVersion": 1,
    "id": "siemens-3ld2244-1tl51",
    "manufacturer": "Siemens",
    "manufacturerPartNumber": "3LD2244-1TL51",
    "model": "SENTRON 3LD2244-1TL51",
    "name": "Four-pole main switch disconnector with neutral",
    "family": "switch-disconnector",
    "referencePrefix": "Q",
    "category": "Electrical · Verified switch disconnector",
    "symbol": {
      "id": "switch.3ld2244.4pole.v1",
      "view": "schematic",
      "unit": "mm",
      "width": 240,
      "height": 140,
      "pins": [
        {
          "id": "line-l1",
          "localNumber": "1L1",
          "name": "Pole 1 incoming",
          "x": -75,
          "y": -55,
          "electricalType": "passive",
          "connectionType": "box-terminal"
        },
        {
          "id": "load-t1",
          "localNumber": "2T1",
          "name": "Pole 1 outgoing",
          "x": -75,
          "y": 55,
          "electricalType": "passive",
          "connectionType": "box-terminal"
        },
        {
          "id": "line-l2",
          "localNumber": "3L2",
          "name": "Pole 2 incoming",
          "x": -25,
          "y": -55,
          "electricalType": "passive",
          "connectionType": "box-terminal"
        },
        {
          "id": "load-t2",
          "localNumber": "4T2",
          "name": "Pole 2 outgoing",
          "x": -25,
          "y": 55,
          "electricalType": "passive",
          "connectionType": "box-terminal"
        },
        {
          "id": "line-l3",
          "localNumber": "5L3",
          "name": "Pole 3 incoming",
          "x": 25,
          "y": -55,
          "electricalType": "passive",
          "connectionType": "box-terminal"
        },
        {
          "id": "load-t3",
          "localNumber": "6T3",
          "name": "Pole 3 outgoing",
          "x": 25,
          "y": 55,
          "electricalType": "passive",
          "connectionType": "box-terminal"
        },
        {
          "id": "line-n",
          "localNumber": "N",
          "name": "Neutral incoming",
          "x": 75,
          "y": -55,
          "electricalType": "passive",
          "connectionType": "box-terminal"
        },
        {
          "id": "load-n",
          "localNumber": "N",
          "name": "Neutral outgoing",
          "x": 75,
          "y": 55,
          "electricalType": "passive",
          "connectionType": "box-terminal"
        }
      ],
      "internalConnections": [],
      "numberingNote": "Manufacturer diagram: 1L1–2T1, 3L2–4T2, 5L3–6T3, N–N. Neutral endpoints have distinct model IDs but identical manufacturer labels. No PE pole. Contact timing and switch state are not simulated; early-make/late-break timing remains unverified."
    },
    "specifications": {
      "uninterruptedCurrent": {
        "value": 32,
        "unit": "A"
      },
      "poleCount": {
        "value": 4
      },
      "mountingMethod": {
        "value": "Floor mounting with door coupling; 22.5 mm central handle mounting"
      },
      "handleColour": {
        "value": "Black"
      },
      "selectionNote": {
        "value": "Main isolation candidate, not an emergency-stop system or overcurrent protective device. Verify utilization category, upstream protection, neutral contact timing and assembly dimensions before installation."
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
        "default": "Common isolation candidate; neutral timing and protection require verification.",
        "maximumLength": 160
      }
    },
    "sources": [
      {
        "publisher": "Siemens",
        "title": "3LD2244-1TL51 data sheet and terminal diagram",
        "url": "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=3LD22441TL51",
        "documentRevision": "2026-11-10, pages 1 and 5",
        "revisionNote": "Exact identity, four poles, 32 A Iu, floor mounting with door coupling and manufacturer terminal labels. Schematic coordinates are not physical mounting dimensions.",
        "retrievedAt": "2026-11-15"
      }
    ]
  },
  {
    "schemaVersion": 1,
    "id": "telemecanique-xmlb004a2s11",
    "manufacturer": "Telemecanique Sensors",
    "manufacturerPartNumber": "XMLB004A2S11",
    "model": "XMLB004A2S11",
    "name": "Mechanical pressure switch · adjustable 4 bar",
    "family": "pressure-switch",
    "referencePrefix": "B",
    "category": "Electrical · Verified pressure switch",
    "symbol": {
      "id": "pressure.xmlb004a2s11.4-terminal.v1",
      "view": "schematic",
      "unit": "mm",
      "width": 180,
      "height": 100,
      "representation": {
        "text": "P",
        "symbolType": "Manufacturer terminal interface; contact actuation not simulated"
      },
      "pins": [
        {
          "id": "terminal-13",
          "localNumber": "13",
          "name": "Terminal 13",
          "x": -45,
          "y": -50,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "terminal-14",
          "localNumber": "14",
          "name": "Terminal 14",
          "x": -45,
          "y": 50,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "terminal-11",
          "localNumber": "11",
          "name": "Terminal 11",
          "x": 45,
          "y": -50,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "terminal-12",
          "localNumber": "12",
          "name": "Terminal 12",
          "x": 45,
          "y": 50,
          "electricalType": "passive",
          "connectionType": "screw"
        }
      ],
      "internalConnections": [],
      "numberingNote": "Manufacturer diagram shows four terminals: 13/14 left, 11/12 right. This terminal-interface symbol does not infer common links, pressure-dependent continuity or contact state. Coordinates are schematic, not physical. Class I enclosure bonding must be engineered separately; no unidentified earth terminal is invented."
    },
    "specifications": {
      "pressureRating": {
        "value": 4,
        "unit": "bar"
      },
      "risingSwitchPoint": {
        "minimum": 0.25,
        "maximum": 4,
        "unit": "bar"
      },
      "fallingSwitchPoint": {
        "minimum": 0.05,
        "maximum": 3.75,
        "unit": "bar"
      },
      "contactComposition": {
        "value": "1 C/O; four-terminal block"
      },
      "fluidConnection": {
        "value": "G 1/4 female"
      },
      "controlledFluids": {
        "value": "Air, fresh water, hydraulic oil; 0–70 °C"
      },
      "ingressProtection": {
        "value": "IP66"
      },
      "electricalProtectionClass": {
        "value": "Class I"
      },
      "ratedAC15At120V": {
        "value": 3,
        "unit": "A"
      },
      "ratedAC15At240V": {
        "value": 1.5,
        "unit": "A"
      },
      "ratedDC13At250V": {
        "value": 0.1,
        "unit": "A"
      },
      "ratingLimitation": {
        "value": "No 24 V DC utilisation rating inferred from the published 250 V DC value."
      },
      "dimensions": {
        "width": {
          "value": 35,
          "unit": "mm"
        },
        "height": {
          "value": 158,
          "unit": "mm"
        },
        "depth": {
          "value": 77.5,
          "unit": "mm"
        }
      },
      "selectionLimitation": {
        "value": "Threshold differential, pressure direction, contact continuity, load compatibility and enclosure bonding must be verified for the application."
      }
    },
    "instanceProperties": {
      "processPoint": {
        "type": "string",
        "default": "",
        "maximumLength": 60
      },
      "risingPressureBar": {
        "type": "number",
        "default": null,
        "minimum": 0.25,
        "maximum": 4,
        "step": "any"
      },
      "fallingPressureBar": {
        "type": "number",
        "default": null,
        "minimum": 0.05,
        "maximum": 3.75,
        "step": "any"
      },
      "thresholdDesignNote": {
        "type": "string",
        "default": "Unselected: verify rising/falling setpoints and differential against the manufacturer curves.",
        "maximumLength": 160
      },
      "marking": {
        "type": "string",
        "default": "",
        "maximumLength": 40
      },
      "position": {
        "type": "string",
        "default": "",
        "maximumLength": 24
      },
      "comment": {
        "type": "string",
        "default": "Terminal interface only; pressure switching is not simulated.",
        "maximumLength": 160
      }
    },
    "sources": [
      {
        "publisher": "Telemecanique Sensors",
        "title": "XMLB004A2S11 product data sheet",
        "url": "https://downloads.telemecaniquesensors.com/dam/datasheets/en/XMLB004A2S11_EN.pdf",
        "documentRevision": "2024-07-30, pages 1–6; operating curves on page 6",
        "revisionNote": "Product identity, pressure ranges, published utilisation ratings, four-terminal block, Class I and body dimensions. Ratings are not an application approval.",
        "retrievedAt": "2026-11-15"
      },
      {
        "publisher": "Telemecanique Sensors",
        "title": "XMLB004A2S11 terminal model",
        "url": "https://telemecaniquesensors.com/sites/default/files/bsl/epds/contents/194552-bc94onykhv/G-SE-0043466.1.gif",
        "documentRevision": "Manufacturer product wiring image, inspected 2026-11-15",
        "revisionNote": "Terminal labels 13/14 and 11/12 visually verified. No three-terminal generic changeover mapping substituted.",
        "retrievedAt": "2026-11-15"
      }
    ]
  }
];
