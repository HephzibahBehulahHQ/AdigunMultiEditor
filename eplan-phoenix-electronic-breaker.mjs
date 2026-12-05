// Phoenix Contact device definition from the Eplan compact editor catalog.
export const phoenixElectronicBreaker = {
  "schemaVersion": 1,
  "id": "phoenix-contact-2908262",
  "manufacturer": "Phoenix Contact",
  "manufacturerPartNumber": "2908262",
  "model": "PTCB E1 24DC/1-8A NO",
  "name": "Adjustable electronic DC circuit breaker",
  "family": "electronic-circuit-breaker",
  "referencePrefix": "F",
  "category": "Electrical · Verified auxiliary protection",
  "panelFootprint": {
    "widthMm": 6.2,
    "heightMm": 105.8,
    "depthMm": 55.6,
    "source": "https://www.mouser.com/datasheet/3/507/10/phoenix_contact_2908262_en.pdf",
    "edition": "2025-11-13",
    "page": 4,
    "note": "Manufacturer front envelope; 55.6 mm depth includes the 7.5 mm DIN rail. No rail or clearance approval is inferred."
  },
  "symbol": {
    "id": "protection.ptcb.2908262.v1",
    "view": "schematic",
    "unit": "mm",
    "width": 220,
    "height": 180,
    "pins": [
      {
        "id": "input-1.1",
        "localNumber": "1.1",
        "name": "IN+ terminal",
        "x": -110,
        "y": -55,
        "electricalType": "passive",
        "connectionType": "push-in"
      },
      {
        "id": "bridge-1.2",
        "localNumber": "1.2",
        "name": "IN+ bridge shaft",
        "x": -110,
        "y": -20,
        "electricalType": "passive",
        "connectionType": "plug-in bridge"
      },
      {
        "id": "negative-3.1",
        "localNumber": "3.1",
        "name": "IN− self supply only",
        "x": -110,
        "y": 35,
        "electricalType": "passive",
        "connectionType": "push-in"
      },
      {
        "id": "negative-3.2",
        "localNumber": "3.2",
        "name": "IN− self supply only",
        "x": -110,
        "y": 70,
        "electricalType": "passive",
        "connectionType": "push-in"
      },
      {
        "id": "output-2.1",
        "localNumber": "2.1",
        "name": "Protected OUT+ terminal",
        "x": 110,
        "y": -55,
        "electricalType": "passive",
        "connectionType": "push-in"
      },
      {
        "id": "bridge-2.2",
        "localNumber": "2.2",
        "name": "Protected OUT+ bridge shaft",
        "x": 110,
        "y": -20,
        "electricalType": "passive",
        "connectionType": "plug-in bridge"
      },
      {
        "id": "signal-13",
        "localNumber": "13",
        "name": "Remote indication NO",
        "x": 110,
        "y": 35,
        "electricalType": "passive",
        "connectionType": "push-in"
      },
      {
        "id": "signal-14",
        "localNumber": "14",
        "name": "Remote indication NO",
        "x": 110,
        "y": 70,
        "electricalType": "passive",
        "connectionType": "push-in"
      }
    ],
    "internalConnections": [
      [
        "input-1.1",
        "bridge-1.2"
      ],
      [
        "output-2.1",
        "bridge-2.2"
      ],
      [
        "negative-3.1",
        "negative-3.2"
      ]
    ],
    "numberingNote": "Manufacturer connection assignments retained, including separate input/output bridge shafts. IN− powers electronics only; never route load return through it. Protected input/output and NO signal are not permanently bridged; switching/tripping is not simulated."
  },
  "specifications": {
    "operatingVoltage": {
      "minimum": 18,
      "maximum": 30,
      "unit": "V DC"
    },
    "ratedVoltage": {
      "value": 24,
      "unit": "V DC"
    },
    "channelSettings": {
      "value": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8
      ],
      "unit": "A"
    },
    "factorySetting": {
      "value": 4,
      "unit": "A"
    },
    "quiescentCurrentTypical": {
      "value": 12,
      "unit": "mA"
    },
    "signalContact": {
      "value": "NO, 0–30 V DC, 100 mA"
    },
    "isolation": {
      "value": "No electrical isolation"
    },
    "dimensions": {
      "width": {
        "value": 6.2,
        "unit": "mm"
      },
      "height": {
        "value": 105.8,
        "unit": "mm"
      },
      "depthIncludingRail": {
        "value": 55.6,
        "unit": "mm"
      }
    }
  },
  "instanceProperties": {
    "channelCurrentA": {
      "type": "number",
      "default": 4,
      "minimum": 1,
      "maximum": 8,
      "integer": true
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
      "default": "Set channel current on the physical device. Verify source reserve and load return routing.",
      "maximumLength": 160
    }
  },
  "sources": [
    {
      "publisher": "Phoenix Contact",
      "title": "PTCB E1 24DC/1-8A NO · 2908262",
      "url": "https://www.phoenixcontact.com/en-us/products/device-circuit-breakers-ptcb-e1-24dc1-8a-no-2908262",
      "documentRevision": "Current manufacturer product data",
      "revisionNote": "Identity, adjustable integer settings, factory 4 A, voltage range and IN− self-supply-only restriction.",
      "retrievedAt": "2026-11-15"
    },
    {
      "publisher": "Phoenix Contact",
      "title": "PTCB device circuit breaker application note",
      "url": "https://assets.phoenixcontact.com/file/ebbfcb23-6830-4184-bc8d-c99191d07722/media/original?Application_Note-ptcb_108344_en_02.pdf=",
      "documentRevision": "108344_en_02 · 13 pages",
      "revisionNote": "Visually checked pages 4–5, 8, 10–11: connection/bridge assignments, operating settings, trip curve and dimensions. Actual protection coordination requires project verification.",
      "retrievedAt": "2026-11-15"
    }
  ]
};
