// AdigunElectroCAD @ 37add1103ff1146a39bd0e8f99eb82c0db34da5c · src/catalog/physicalComponentCatalog.ts
export const physicalMeasurements = [
  {
    "id": "sensor.window-current-transformer",
    "name": "Window current transformer · S1/S2",
    "category": "Advanced Sensors & Instrumentation",
    "referencePrefix": "TA",
    "symbolId": "sensor-ct-window",
    "description": "Window-type current transformer with an isolated secondary and two physical secondary terminals.",
    "terminals": [
      {
        "id": "signal",
        "label": "S1",
        "kind": "control",
        "direction": "output",
        "position": {
          "x": 47,
          "y": -16
        }
      },
      {
        "id": "return",
        "label": "S2",
        "kind": "control",
        "direction": "bidirectional",
        "position": {
          "x": 47,
          "y": 16
        }
      }
    ],
    "propertiesSchema": {
      "primaryA": 50,
      "ratedPrimaryA": 100
    },
    "simulationModelId": "sensor-current-transformer",
    "simulationSupport": "numerical",
    "documentation": "The primary conductor passes through the window. The simulator uses entered primary current and supplies an ideal secondary current value through S1. S2 is available for drafting. Burden, saturation and secondary continuity are outside the model.",
    "standardsReferences": [
      "IEC 61869-2",
      "https://download.se.com/files?filename=Catalog&p_Doc_Ref=PLSED309005EN_Web"
    ]
  },
  {
    "id": "sensor.pt100-two-lead",
    "name": "Pt100 RTD · two leads",
    "category": "Advanced Sensors & Instrumentation",
    "referencePrefix": "B",
    "symbolId": "sensor-pt100-two-lead",
    "description": "Passive platinum resistance element with two physical connections.",
    "terminals": [
      {
        "id": "common",
        "label": "WH",
        "kind": "control",
        "direction": "bidirectional",
        "leadColor": "white",
        "position": {
          "x": -47,
          "y": 0
        }
      },
      {
        "id": "signal",
        "label": "RD",
        "kind": "control",
        "direction": "output",
        "leadColor": "red",
        "position": {
          "x": 47,
          "y": 0
        }
      }
    ],
    "propertiesSchema": {
      "temperatureC": 20
    },
    "simulationModelId": "sensor-pt100",
    "simulationSupport": "numerical",
    "documentation": "The signal connection carries ideal element resistance in ohms. The second lead is available for drafting. The model excludes measuring current and lead resistance.",
    "standardsReferences": [
      "IEC 60751",
      "https://shop.wika.com/media/Operating-instructions/Operating-instructions/Temperature/Resistance-thermometers/oi_tr10_4_en_us.pdf"
    ]
  },
  {
    "id": "sensor.thermocouple-type-k",
    "name": "Type K thermocouple · two leads",
    "category": "Advanced Sensors & Instrumentation",
    "referencePrefix": "B",
    "symbolId": "sensor-thermocouple-two-lead",
    "description": "Passive two-lead Type K probe. The simulation reports differential open-circuit EMF.",
    "terminals": [
      {
        "id": "common",
        "label": "K−",
        "kind": "control",
        "direction": "bidirectional"
      },
      {
        "id": "signal",
        "label": "K+",
        "kind": "control",
        "direction": "output"
      }
    ],
    "propertiesSchema": {
      "temperatureC": 20,
      "referenceJunctionC": 0
    },
    "simulationModelId": "sensor-thermocouple",
    "simulationSupport": "numerical",
    "documentation": "The signal connection carries differential K+/K− EMF in the simulator. K− is a physical drafting terminal. Loop continuity, lead impedance and instrument input loading are outside this model.",
    "standardsReferences": [
      "IEC 60584",
      "https://srdata.nist.gov/its90/main/"
    ]
  },
  {
    "id": "omron.e2e-x5mb1d12-m1",
    "name": "Omron E2E-X5MB1D12-M1 proximity sensor",
    "category": "Sensors",
    "referencePrefix": "B",
    "symbolId": "sensor-omron-e2e-m12",
    "description": "M12 inductive proximity sensor with normally open PNP output.",
    "terminals": [
      {
        "id": "supply",
        "label": "1 +V",
        "kind": "control",
        "direction": "input"
      },
      {
        "id": "common",
        "label": "3 0V",
        "kind": "control",
        "direction": "bidirectional"
      },
      {
        "id": "signal",
        "label": "4 OUT",
        "kind": "control",
        "direction": "output"
      }
    ],
    "propertiesSchema": {
      "detected": false,
      "outputType": "PNP",
      "sensingDistanceMm": 5,
      "minSupplyVoltageV": 10,
      "maxSupplyVoltageV": 30
    },
    "simulationModelId": "catalog-proximity-sensor",
    "simulationSupport": "control-logic",
    "documentation": "Pin 2 is unused in the documented normally open pinout. The ideal detection model reports the configured object state. Supply interruption and IO-Link protocol are outside this model.",
    "standardsReferences": [
      "https://www.fa.omron.co.jp/product/item/E2E-X5MB1D12-M1/en/pdf/",
      "https://www.ia.omron.com/data_pdf/cat/e2e_d121-e1_3_5_csm1067251.pdf?id=3791"
    ],
    "manufacturerRecord": {
      "manufacturer": "Omron",
      "series": "E2E NEXT",
      "orderCode": "E2E-X5MB1D12-M1",
      "sourceUrl": "https://www.ia.omron.com/data_pdf/cat/e2e_d121-e1_3_5_csm1067251.pdf?id=3791",
      "terminalMap": "verified",
      "documentRevision": "D121-E1-3-5"
    }
  },
  {
    "id": "sensor.load-cell-four-wire",
    "name": "Load cell · four-wire bridge",
    "category": "Advanced Sensors & Instrumentation",
    "referencePrefix": "B",
    "symbolId": "sensor-load-cell-four-wire",
    "description": "Strain-gauge bridge with separate excitation and differential signal terminals.",
    "terminals": [
      {
        "id": "exc-plus",
        "label": "EXC+",
        "kind": "control",
        "direction": "input",
        "position": {
          "x": -47,
          "y": -24
        }
      },
      {
        "id": "exc-minus",
        "label": "EXC−",
        "kind": "control",
        "direction": "input",
        "position": {
          "x": -47,
          "y": 24
        }
      },
      {
        "id": "signal",
        "label": "SIG+",
        "kind": "control",
        "direction": "output",
        "position": {
          "x": 47,
          "y": 0
        }
      },
      {
        "id": "signal-minus",
        "label": "SIG−",
        "kind": "control",
        "direction": "output",
        "position": {
          "x": -47,
          "y": 0
        }
      }
    ],
    "propertiesSchema": {
      "forceN": 500,
      "capacityN": 1000,
      "excitationV": 5,
      "sensitivityMvPerV": 2
    },
    "simulationModelId": "sensor-load-cell",
    "simulationSupport": "numerical",
    "documentation": "The ideal bridge model uses configured excitation and reports the differential result on SIG+. The remaining three terminals are available for drafting.",
    "standardsReferences": [
      "https://cloud.hbkworld.com/en/knowledge/resource-center/articles/force-glossary"
    ]
  }
];

// src/simulation/pt100.ts
// Nominal Pt100 Callendar–Van Dusen curve; coefficients from NI's SCXI-1503 manual.
// https://docs-be.ni.com/bundle/374271a/raw/resource/enus/374271a.pdf
export function nominalPt100ResistanceOhm(temperatureC        )         {
  if (!Number.isFinite(temperatureC) || temperatureC < -200 || temperatureC > 850) throw new RangeError("PT100 temperature must be finite and within -200 to 850 °C.");
  const a = 3.9083e-3, b = -5.775e-7, c = -4.183e-12;
  return 100 * (1 + a * temperatureC + b * temperatureC ** 2 + (temperatureC < 0 ? c * (temperatureC - 100) * temperatureC ** 3 : 0));
}

// src/simulation/thermocouple.ts
// NIST ITS-90 Type K forward reference, degrees Celsius -> millivolts.
// https://its90.nist.gov/downloadFiles/type_k.tab.txt
const negative = [0, .394501280250e-1, .236223735980e-4, -.328589067840e-6, -.499048287770e-8, -.675090591730e-10, -.574103274280e-12, -.310888728940e-14, -.104516093650e-16, -.198892668780e-19, -.163226974860e-22];
const positive = [-.176004136860e-1, .389212049750e-1, .185587700320e-4, -.994575928740e-7, .318409457190e-9, -.560728448890e-12, .560750590590e-15, -.320207200030e-18, .971511471520e-22, -.121047212750e-25];

function referenceEmf(temperatureC        )         {
  if (!Number.isFinite(temperatureC) || temperatureC < -270 || temperatureC > 1372) throw new RangeError("Type K junction temperatures must be finite and within -270 to 1372 °C.");
  if (temperatureC === 0) return 0;
  const coefficients = temperatureC < 0 ? negative : positive;
  const polynomial = coefficients.reduceRight((sum, coefficient) => sum * temperatureC + coefficient, 0);
  return temperatureC < 0 ? polynomial : polynomial + .1185976 * Math.exp(-.1183432e-3 * (temperatureC - 126.9686) ** 2);
}

/** Terminal EMF relative to the specified reference junction, not an absolute-temperature reading. */
export function typeKThermocoupleMillivolt(temperatureC        , referenceJunctionC = 0)         {
  return referenceEmf(temperatureC) - referenceEmf(referenceJunctionC);
}
