// AdigunElectroCAD @ 37add1103ff1146a39bd0e8f99eb82c0db34da5c · src/catalog/physicalComponentCatalog.ts
export const physicalMotors = [
  {
    "id": "bodine.34r-wx.1025",
    "name": "Bodine 34R-WX single-phase gearmotor 1025",
    "category": "Motors",
    "referencePrefix": "M",
    "symbolId": "motor-bodine-psc",
    "description": "115 V single-phase reversible permanent-split-capacitor gearmotor with three motor leads and frame earth.",
    "terminals": [
      {
        "id": "red",
        "label": "RD",
        "kind": "power",
        "direction": "bidirectional",
        "position": {
          "x": -47,
          "y": -16
        }
      },
      {
        "id": "black",
        "label": "BK",
        "kind": "power",
        "direction": "bidirectional",
        "position": {
          "x": -47,
          "y": 0
        }
      },
      {
        "id": "blue",
        "label": "BU",
        "kind": "power",
        "direction": "bidirectional",
        "position": {
          "x": -47,
          "y": 16
        }
      },
      {
        "id": "pe",
        "label": "PE",
        "kind": "protective-earth",
        "direction": "bidirectional",
        "position": {
          "x": 47,
          "y": 0
        }
      }
    ],
    "propertiesSchema": {
      "ratedVoltageV": 115,
      "frequencyHz": 60,
      "ratedCurrentA": 1.7,
      "ratedOutputSpeedRpm": 31,
      "gearRatio": 55,
      "capacitorPartNumber": "49401112"
    },
    "simulationModelId": "none",
    "simulationSupport": "symbol-only",
    "documentation": "Diagram 07410072 identifies red and black as the reversing leads, blue as the common lead and green/yellow as frame earth. The listed run capacitor is external. This profile supports drafting.",
    "standardsReferences": [
      "https://www.bodine-electric.com/products/ac-parallel-shaft-gearmotors/34r-wx-series-parallel-shaft-ac-gearmotor/1025/",
      "https://www.bodine-electric.com/core/files/bodineelectric/cart/471d2e4d7a1d95709d0d19236bc88033.pdf"
    ],
    "manufacturerRecord": {
      "manufacturer": "Bodine Electric",
      "series": "34R-WX",
      "orderCode": "1025",
      "sourceUrl": "https://www.bodine-electric.com/core/files/bodineelectric/cart/471d2e4d7a1d95709d0d19236bc88033.pdf",
      "terminalMap": "verified",
      "documentRevision": "Diagram 07410072"
    }
  },
  {
    "id": "bodine.24a.0044",
    "name": "Bodine 24A PMDC motor 0044",
    "category": "Motors",
    "referencePrefix": "M",
    "symbolId": "motor-bodine-pmdc",
    "description": "24 V permanent-magnet brushed DC motor with two reversible armature leads and frame earth.",
    "terminals": [
      {
        "id": "white",
        "label": "WH",
        "kind": "power",
        "direction": "bidirectional",
        "position": {
          "x": -47,
          "y": -12
        }
      },
      {
        "id": "black",
        "label": "BK",
        "kind": "power",
        "direction": "bidirectional",
        "position": {
          "x": -47,
          "y": 12
        }
      },
      {
        "id": "pe",
        "label": "PE",
        "kind": "protective-earth",
        "direction": "bidirectional",
        "position": {
          "x": 47,
          "y": 0
        }
      }
    ],
    "propertiesSchema": {
      "ratedVoltageV": 24,
      "ratedCurrentA": 2.6,
      "ratedSpeedRpm": 2500,
      "windingResistanceOhm": 2,
      "windingInductanceMh": 6.7
    },
    "simulationModelId": "none",
    "simulationSupport": "symbol-only",
    "documentation": "Diagram 07410101 identifies the white and black reversible leads and the green or green/yellow frame earth. The two armature leads use color labels because polarity depends on the intended direction. This profile supports drafting.",
    "standardsReferences": [
      "https://www.bodine-electric.com/products/dc-motors/24a-series-permanent-magnet-dc-motor/0044/",
      "https://www.bodine-electric.com/core/files/bodineelectric/resources/dctechnicalinformation.pdf"
    ],
    "manufacturerRecord": {
      "manufacturer": "Bodine Electric",
      "series": "24A PMDC",
      "orderCode": "0044",
      "sourceUrl": "https://www.bodine-electric.com/core/files/bodineelectric/resources/dctechnicalinformation.pdf",
      "terminalMap": "verified",
      "documentRevision": "Catalog S-16, diagram 07410101"
    }
  },
  {
    "id": "automationdirect.sureservo2.sv2l-207n",
    "name": "AutomationDirect SureServo2 SV2L-207N",
    "category": "Motors",
    "referencePrefix": "M",
    "symbolId": "motor-sureservo2-absolute",
    "description": "750 W brushless AC servo motor with an absolute encoder and no holding brake.",
    "terminals": [
      {
        "id": "u",
        "label": "1 U",
        "kind": "power",
        "direction": "input",
        "position": {
          "x": -47,
          "y": -27
        }
      },
      {
        "id": "v",
        "label": "2 V",
        "kind": "power",
        "direction": "input",
        "position": {
          "x": -47,
          "y": -9
        }
      },
      {
        "id": "w",
        "label": "3 W",
        "kind": "power",
        "direction": "input",
        "position": {
          "x": -47,
          "y": 9
        }
      },
      {
        "id": "pe",
        "label": "4 FG",
        "kind": "protective-earth",
        "direction": "bidirectional",
        "position": {
          "x": -47,
          "y": 27
        }
      },
      {
        "id": "enc-1",
        "label": "1 T+",
        "kind": "control",
        "direction": "bidirectional",
        "position": {
          "x": 47,
          "y": -39
        }
      },
      {
        "id": "enc-2",
        "label": "2 BAT+",
        "kind": "control",
        "direction": "input",
        "position": {
          "x": 47,
          "y": -26
        }
      },
      {
        "id": "enc-4",
        "label": "4 T−",
        "kind": "control",
        "direction": "bidirectional",
        "position": {
          "x": 47,
          "y": -13
        }
      },
      {
        "id": "enc-5",
        "label": "5 BAT−",
        "kind": "control",
        "direction": "input",
        "position": {
          "x": 47,
          "y": 0
        }
      },
      {
        "id": "enc-7",
        "label": "7 +5V",
        "kind": "control",
        "direction": "input",
        "position": {
          "x": 47,
          "y": 13
        }
      },
      {
        "id": "enc-8",
        "label": "8 GND",
        "kind": "control",
        "direction": "bidirectional",
        "position": {
          "x": 47,
          "y": 26
        }
      },
      {
        "id": "enc-9",
        "label": "9 SH",
        "kind": "shield",
        "direction": "bidirectional",
        "position": {
          "x": 47,
          "y": 39
        }
      }
    ],
    "propertiesSchema": {
      "ratedPowerW": 750,
      "encoderBits": 24
    },
    "simulationModelId": "none",
    "simulationSupport": "symbol-only",
    "documentation": "Left: power connector positions per SV2C-PA-CON. Right: connected pins of the absolute encoder motor-side quick connector. Positions 3 and 6 are reserved. Drive commutation and encoder protocol are outside the drafting model.",
    "standardsReferences": [
      "https://cdn.automationdirect.com/static/manuals/sureservo2/ch3.pdf",
      "https://cdn.automationdirect.com/static/specs/ss2motors.pdf"
    ],
    "manufacturerRecord": {
      "manufacturer": "AutomationDirect",
      "series": "SureServo2",
      "orderCode": "SV2L-207N",
      "sourceUrl": "https://cdn.automationdirect.com/static/manuals/sureservo2/ch3.pdf",
      "terminalMap": "verified",
      "documentRevision": "1st Ed, Rev A"
    }
  }
];
