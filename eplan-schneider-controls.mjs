// Schneider device definitions from the Eplan compact editor catalog.
export const schneiderControls = [
  {
    "schemaVersion": 1,
    "id": "schneider-electric-xb5avb4",
    "manufacturer": "Schneider Electric",
    "manufacturerPartNumber": "XB5AVB4",
    "model": "Harmony XB5 XB5AVB4",
    "name": "Red 24 V pilot light",
    "family": "pilot-light",
    "referencePrefix": "H",
    "category": "Electrical · Verified indication",
    "symbol": {
      "id": "indication.xb5avb4.v1",
      "view": "schematic",
      "unit": "mm",
      "width": 120,
      "height": 100,
      "pins": [
        {
          "id": "terminal-x1",
          "localNumber": "X1",
          "name": "Pilot-light terminal X1",
          "x": -60,
          "y": 0,
          "electricalType": "passive",
          "connectionType": "screw clamp"
        },
        {
          "id": "terminal-x2",
          "localNumber": "X2",
          "name": "Pilot-light terminal X2",
          "x": 60,
          "y": 0,
          "electricalType": "passive",
          "connectionType": "screw clamp"
        }
      ],
      "internalConnections": [],
      "numberingNote": "X1/X2 follow the exact product datasheet. Lamp load is not a zero-ohm bridge. Coordinates are schematic; illumination and electrical load are not simulated. Drawing stroke colour does not change the manufacturer lens colour."
    },
    "specifications": {
      "ratedSupply": {
        "value": "24 V AC/DC, 50/60 Hz"
      },
      "dcSupplyRange": {
        "minimum": 19.2,
        "maximum": 30,
        "unit": "V DC"
      },
      "currentConsumption": {
        "value": 18,
        "unit": "mA"
      },
      "lensColour": {
        "value": "Red"
      },
      "signalling": {
        "value": "Steady; integral LED"
      },
      "nominalMountingDiameter": {
        "value": 22,
        "unit": "mm"
      },
      "dimensions": {
        "width": {
          "value": 30,
          "unit": "mm"
        },
        "height": {
          "value": 42,
          "unit": "mm"
        },
        "depth": {
          "value": 54,
          "unit": "mm"
        }
      }
    },
    "instanceProperties": {
      "legend": {
        "type": "string",
        "default": "",
        "maximumLength": 60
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
        "default": "Verify actual installation and indication function; no simulated illumination.",
        "maximumLength": 160
      }
    },
    "sources": [
      {
        "publisher": "Schneider Electric",
        "title": "XB5AVB4 product datasheet",
        "url": "https://www.mouser.com/datasheet/2/357/Schneider-Electric-1565323.pdf",
        "documentRevision": "Manufacturer datasheet hosted by Mouser; printed product pages 1–3 plus distributor page; undated",
        "revisionNote": "Exact identity, lens colour, X1/X2 terminals, 24 V AC/DC, 18 mA and nominal dimensions. Finished cut-out tolerances require the installation drawing.",
        "retrievedAt": "2026-11-15"
      }
    ]
  },
  {
    "schemaVersion": 1,
    "id": "schneider-zbe101",
    "manufacturer": "Schneider Electric",
    "manufacturerPartNumber": "ZBE101",
    "model": "Harmony ZBE101",
    "name": "Harmony XB4/XB5 normally-open screw-clamp contact block",
    "family": "contact-block",
    "referencePrefix": "S",
    "category": "Electrical · Verified operator contact blocks",
    "symbol": {
      "id": "contact-block.harmony-zbe101.v1",
      "view": "schematic",
      "unit": "mm",
      "width": 140,
      "height": 72,
      "artwork": [
        {
          "kind": "path",
          "d": "M-55 0H-10 M-10 0L9 -16 M10 0H55"
        }
      ],
      "pins": [
        {
          "id": "contact-3",
          "localNumber": "3",
          "name": "Normally-open contact terminal 3",
          "x": -55,
          "y": 0,
          "electricalType": "passive",
          "connectionType": "screw-clamp"
        },
        {
          "id": "contact-4",
          "localNumber": "4",
          "name": "Normally-open contact terminal 4",
          "x": 55,
          "y": 0,
          "electricalType": "passive",
          "connectionType": "screw-clamp"
        }
      ],
      "internalConnections": [],
      "numberingNote": "Terminal marks 3 and 4 follow the manufacturer FAQ. The normally-open contact creates no permanent conductive connection."
    },
    "specifications": {
      "contactComposition": {
        "value": "1 NO, slow-break"
      },
      "terminalConnection": {
        "value": "Screw clamp"
      },
      "compatibleProductRange": {
        "value": "Harmony XB4 / XB5"
      },
      "mounting": {
        "value": "Front-mounted add-on contact block"
      },
      "conventionalFreeAirThermalCurrent": {
        "value": 10,
        "unit": "A"
      },
      "ratedInsulationVoltage": {
        "value": 600,
        "unit": "V"
      },
      "ratedImpulseWithstandVoltage": {
        "value": 6,
        "unit": "kV"
      }
    },
    "panelFootprint": {
      "widthMm": 9.825,
      "heightMm": 32,
      "depthMm": 28.3,
      "source": "https://download.se.com/files?p_enDocType=CAD&p_File_Name=ZBE101_2D-front.dxf&p_Doc_Ref=ZBE101_NEW_2024",
      "edition": "ZBE101_NEW_2024",
      "note": "Envelope measured from the manufacturer DXF model-space extents in millimetres. Front view gives width and height; left and top views confirm depth. Mounting clearances and actuator geometry are separate."
    },
    "instanceProperties": {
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
        "publisher": "Schneider Electric",
        "title": "ZBE101 product data sheet",
        "url": "https://www.mouser.com/catalog/specsheets/Schneider_09-24-2025_ZBE101.pdf",
        "documentRevision": "24 September 2025 · pp. 1–2",
        "revisionNote": "Exact contact block, family compatibility, mounting, contact operation and electrical ratings.",
        "retrievedAt": "2026-11-23"
      },
      {
        "publisher": "Schneider Electric",
        "title": "ZBE10-series terminal markings",
        "url": "https://www.se.com/us/en/faqs/FA121755/",
        "revisionNote": "ZBE101 screw terminals are marked 3 and 4.",
        "retrievedAt": "2026-11-23"
      },
      {
        "publisher": "Schneider Electric",
        "title": "ZBE101 front CAD view",
        "url": "https://download.se.com/files?p_enDocType=CAD&p_File_Name=ZBE101_2D-front.dxf&p_Doc_Ref=ZBE101_NEW_2024",
        "documentRevision": "ZBE101_NEW_2024",
        "sha256": "9134a09fb2be0769970a284bd47e9dda46523b76337eb9d5616451a2c5fd1dfa",
        "retrievedAt": "2026-11-23"
      },
      {
        "publisher": "Schneider Electric",
        "title": "ZBE101 left CAD view",
        "url": "https://download.se.com/files?p_enDocType=CAD&p_File_Name=ZBE101_2D-left.dxf&p_Doc_Ref=ZBE101_NEW_2024",
        "documentRevision": "ZBE101_NEW_2024",
        "sha256": "6e52efacd8947a07f67f6ab8565dcfcf064363362ba9b221a26afc8a06ea1563",
        "retrievedAt": "2026-11-23"
      }
    ]
  }
];

// Compact Eplan green Harmony indication view.
schneiderControls.push({
  "schemaVersion": 1,
  "id": "schneider-electric-xb5avb3",
  "manufacturer": "Schneider Electric",
  "manufacturerPartNumber": "XB5AVB3",
  "model": "Harmony XB5 XB5AVB3",
  "name": "Green 24 V pilot light",
  "family": "pilot-light",
  "referencePrefix": "H",
  "category": "Electrical · Verified indication",
  "symbol": {
    "id": "indication.xb5avb3.v1",
    "view": "schematic",
    "unit": "mm",
    "width": 120,
    "height": 100,
    "pins": [
      {
        "id": "terminal-x1",
        "localNumber": "X1",
        "name": "Pilot-light terminal X1",
        "x": -60,
        "y": 0,
        "electricalType": "passive",
        "connectionType": "screw clamp"
      },
      {
        "id": "terminal-x2",
        "localNumber": "X2",
        "name": "Pilot-light terminal X2",
        "x": 60,
        "y": 0,
        "electricalType": "passive",
        "connectionType": "screw clamp"
      }
    ],
    "internalConnections": [],
    "numberingNote": "X1/X2 follow the exact product datasheet. Lamp load is not a zero-ohm bridge. Coordinates are schematic; illumination and electrical load are not simulated. Drawing stroke colour does not change the manufacturer lens colour."
  },
  "specifications": {
    "ratedSupply": {
      "value": "24 V AC/DC, 50/60 Hz"
    },
    "dcSupplyRange": {
      "minimum": 19.2,
      "maximum": 30,
      "unit": "V DC"
    },
    "currentConsumption": {
      "value": 18,
      "unit": "mA"
    },
    "lensColour": {
      "value": "Green"
    },
    "signalling": {
      "value": "Steady; integral LED"
    },
    "nominalMountingDiameter": {
      "value": 22,
      "unit": "mm"
    },
    "dimensions": {
      "width": {
        "value": 30,
        "unit": "mm"
      },
      "height": {
        "value": 42,
        "unit": "mm"
      },
      "depth": {
        "value": 54,
        "unit": "mm"
      }
    }
  },
  "instanceProperties": {
    "legend": {
      "type": "string",
      "default": "",
      "maximumLength": 60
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
      "default": "Verify actual installation and indication function; no simulated illumination.",
      "maximumLength": 160
    }
  },
  "sources": [
    {
      "publisher": "Schneider Electric",
      "title": "XB5AVB3 product datasheet",
      "url": "https://cdn-reichelt.de/documents/datenblatt/C300/XB5AVB3_DB-EN.pdf",
      "documentRevision": "4 October 2022 · 5 pages; manufacturer document hosted by Reichelt",
      "revisionNote": "Exact identity, lens colour, X1/X2 terminals, 24 V AC/DC, 18 mA and nominal dimensions. Finished cut-out tolerances require the installation drawing.",
      "retrievedAt": "2026-11-15"
    }
  ]
});
