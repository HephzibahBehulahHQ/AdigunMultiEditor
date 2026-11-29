// AdigunElectroCAD @ 37add1103ff1146a39bd0e8f99eb82c0db34da5c · src/catalog/physicalComponentCatalog.ts
export const hydraulicDevices = [
  {
    "id": "hydraulic.pump-ported",
    "name": "Hydraulic pump · fixed displacement",
    "category": "Pneumatics & Hydraulics",
    "referencePrefix": "HP",
    "symbolId": "hydraulic-pump-ported",
    "description": "Fixed-displacement pump with suction and pressure ports.",
    "terminals": [
      {
        "id": "suction",
        "label": "S",
        "kind": "hydraulic",
        "direction": "input",
        "position": {
          "x": -47,
          "y": 0
        }
      },
      {
        "id": "pressure",
        "label": "P",
        "kind": "hydraulic",
        "direction": "output",
        "position": {
          "x": 47,
          "y": 0
        }
      }
    ],
    "propertiesSchema": {
      "displacementCcPerRev": 10,
      "rpm": 1000
    },
    "simulationModelId": "hydraulic-pump",
    "simulationSupport": "numerical",
    "documentation": "Reports ideal flow from displacement and speed. Hydraulic connections are drafted independently of this calculation.",
    "standardsReferences": [
      "ISO 4413",
      "https://apps.boschrexroth.com/products/compact-hydraulics/CH-Catalog/pdf/RE18306-01_Gruppo%2005_nlo.pdf"
    ]
  },
  {
    "id": "hydraulic.cylinder-ported",
    "name": "Hydraulic cylinder · double acting",
    "category": "Pneumatics & Hydraulics",
    "referencePrefix": "HC",
    "symbolId": "hydraulic-cylinder-ported",
    "description": "Single-rod cylinder with cap-end and rod-end chamber ports.",
    "terminals": [
      {
        "id": "cap",
        "label": "A",
        "kind": "hydraulic",
        "direction": "bidirectional",
        "position": {
          "x": -22,
          "y": -34,
          "vertical": true
        }
      },
      {
        "id": "rod",
        "label": "B",
        "kind": "hydraulic",
        "direction": "bidirectional",
        "position": {
          "x": 14,
          "y": -34,
          "vertical": true
        }
      }
    ],
    "propertiesSchema": {
      "pressureBar": 100,
      "boreDiameterMm": 50
    },
    "simulationModelId": "hydraulic-cylinder",
    "simulationSupport": "numerical",
    "documentation": "Reports ideal extension force from configured cap-end pressure and bore. The ports support hydraulic drafting.",
    "standardsReferences": [
      "ISO 4413",
      "https://apps.boschrexroth.com/products/compact-hydraulics/CH-Catalog/pdf/RE18306-01_Gruppo%2005_nlo.pdf"
    ]
  },
  {
    "id": "hydraulic.relief-valve-ported",
    "name": "Hydraulic pressure relief valve",
    "category": "Pneumatics & Hydraulics",
    "referencePrefix": "RV",
    "symbolId": "hydraulic-relief-ported",
    "description": "Spring-loaded relief valve with pressure inlet and tank return.",
    "terminals": [
      {
        "id": "pressure",
        "label": "P",
        "kind": "hydraulic",
        "direction": "input",
        "position": {
          "x": -47,
          "y": 0
        }
      },
      {
        "id": "tank",
        "label": "T",
        "kind": "hydraulic",
        "direction": "output",
        "position": {
          "x": 47,
          "y": 0
        }
      }
    ],
    "propertiesSchema": {
      "pressureBar": 100,
      "settingBar": 180
    },
    "simulationModelId": "hydraulic-relief-valve",
    "simulationSupport": "control-logic",
    "documentation": "Compares configured inlet pressure with the relief setting. The ports support hydraulic drafting.",
    "standardsReferences": [
      "ISO 4413",
      "https://apps.boschrexroth.com/products/compact-hydraulics/CH-Catalog/pdf/MHDBZ04_RE18318-71.pdf"
    ]
  }
];
