// AdigunElectroCAD @ 37add1103ff1146a39bd0e8f99eb82c0db34da5c
// src/catalog/omronEncoderCatalog.ts
export const { encoderGridTerminalPosition, omronEncoderCatalog } = (() => {
  const diagram = "https://www.ia.omron.com/data_pdf/cat/e6b2-c_ds_e_6_3_csm491.pdf";
  const index = "https://www.ia.omron.com/product/family/487/index_pro_51.html";
  const terminals                       = [
    { id: "vcc", label: "+V", kind: "control", direction: "input", leadColor: "brown", position: { x: -47, y: -22 } },
    { id: "zero", label: "0V", kind: "control", direction: "input", leadColor: "blue", position: { x: -47, y: 0 } },
    { id: "shield", label: "SH", kind: "shield", direction: "bidirectional", position: { x: -47, y: 22 } },
    { id: "phase-a", label: "A", kind: "control", direction: "output", leadColor: "black", position: { x: 47, y: -22 } },
    { id: "phase-b", label: "B", kind: "control", direction: "output", leadColor: "white", position: { x: 47, y: 0 } },
    { id: "phase-z", label: "Z", kind: "control", direction: "output", leadColor: "orange", position: { x: 47, y: 22 } },
  ];

  const standardResolutions = [10, 20, 30, 40, 50, 60, 100, 200, 300, 360, 400, 500, 600];
  const differentialTerminals                       = [
    ...terminals.filter(terminal => !terminal.id.startsWith("phase-")),
    ...terminals.filter(terminal => terminal.id.startsWith("phase-")).flatMap((terminal, index) => [
      { ...terminal, label: terminal.label + "+", position: { x: 47, y: -35 + index * 28 } },
      { ...terminal, id: terminal.id + "-inverted", label: terminal.label + "−", leadColor: terminal.leadColor + "/red", position: { x: 47, y: -21 + index * 28 } },
    ]),
  ];

  function encoderGridTerminalPosition(differential         , terminalId        ) {
    const index = (differential ? differentialTerminals : terminals).findIndex(pin => pin.id === terminalId);
    if (index < 0) return undefined;
    if (index < 3) return { x: -60, y: (index - 1) * 20 };
    return { x: 60, y: (index - (differential ? 6 : 4)) * 20 };
  }

  const families = [
    {
      model: "CWZ6C", type: "npn-open-collector", resolutions: [...standardResolutions, 720, 800, 1000, 1024, 1200, 1500, 1800, 2000],
      ratings: { supplyMinV: 4.75, supplyMaxV: 27.6, maxResponseHz: 100000, maxSinkCurrentMa: 35 },
      outputCircuit: { sinkReference: "zero" },
    },
    {
      model: "CWZ5B", type: "pnp-open-collector", resolutions: [100, 200, 360, 500, 600, 1000, 2000],
      ratings: { supplyMinV: 10.8, supplyMaxV: 27.6, maxResponseHz: 50000, maxSourceCurrentMa: 35 },
      outputCircuit: { sourceReference: "vcc" },
    },
    {
      model: "CWZ3E", type: "npn-voltage-output", resolutions: [...standardResolutions, 1000, 1200, 1500, 1800, 2000],
      ratings: { supplyMinV: 4.75, supplyMaxV: 13.2, maxResponseHz: 100000, maxSinkCurrentMa: 20, outputResistanceOhm: 2000 },
      outputCircuit: { sinkReference: "zero", internalPullUpOhm: 2000 },
    },
    {
      model: "CWZ1X", type: "rs-422a-line-driver", resolutions: [...standardResolutions, 1000, 1024, 1200, 1500, 1800, 2000],
      ratings: { supplyMinV: 4.75, supplyMaxV: 5.25, maxResponseHz: 100000, maxOutputCurrentMa: 20 },
      outputCircuit: { pairedChannels: [["phase-a", "phase-a-inverted"], ["phase-b", "phase-b-inverted"], ["phase-z", "phase-z-inverted"]] },
    },
  ]         ;

  const confirmedTwoMetreResolutions = [10, 20, 30, 100, 200, 300, 360, 1000, 1200, 1800, 2000];

  function encoderPart(family                         , pulsesPerRevolution        , cableLengthM        )                                {
    const { model, type, ratings, outputCircuit } = family;
    const differential = model === "CWZ1X";
    const leadSet = differential ? differentialTerminals : terminals;
    const orderCode = "E6B2-" + model + " " + pulsesPerRevolution + "P/R " + cableLengthM + "M";
    return {
      id: "omron.e6b2-" + model.toLowerCase() + "." + pulsesPerRevolution + "p-" + cableLengthM + "m",
      name: "Omron " + orderCode, category: "Advanced Sensors & Instrumentation", referencePrefix: "B",
      symbolId: differential ? "sensor-encoder-differential" : "sensor-encoder-abc", terminals: leadSet,
      description: "Incremental rotary encoder with A/B quadrature, Z index and " + cableLengthM + " m cable.",
      manufacturerRecord: {
        manufacturer: "Omron", series: "E6B2-C", orderCode, sourceUrl: diagram, terminalMap: "verified",
        documentRevision: "E6B2-C DS E 6_3, pp. 1–3; 2M variants confirmed in online Item Index",
        topology: { type, ...outputCircuit, shield: "separate drain" },
      },
      propertiesSchema: { pulsesPerRevolution, shaftSpeedRpm: 0, cableLengthM, maxShaftSpeedRpm: 6000, ...ratings },
      simulationModelId: "sensor-encoder-frequency", simulationSupport: "numerical",
      documentation: "Ideal shaft-speed-to-frequency model. A and B report P/R × revolutions per second. Z reports one event per revolution. Complementary leads have the same rate as their paired channel. Waveform phase, differential voltage, output loading and excitation continuity are outside the model.",
      standardsReferences: [diagram, index, "https://www.ia.omron.com/products/family/487/specification.html"],
    };
  }

  const omronEncoderCatalog                                  = [
    ...confirmedTwoMetreResolutions.map(resolution => encoderPart(families[0], resolution, 2)),
    ...families.flatMap(family => family.resolutions.map(resolution => encoderPart(family, resolution, .5))),
  ];
  return { encoderGridTerminalPosition, omronEncoderCatalog };
})();

// src/catalog/hbkLoadCellCatalog.ts
export const { loadCellBridgeGridLeads, hbkLoadCellCatalog } = (() => {
  const dataSheet = "https://www.hbm.com/fileadmin/mediapool/hbmdoc/technical/B01010.pdf";
  const leads                       = [
    { id: "exc-plus", label: "EXC+", kind: "control", direction: "input", leadColor: "blue", position: { x: -47, y: -26 } },
    { id: "exc-minus", label: "EXC−", kind: "control", direction: "input", leadColor: "black", position: { x: -47, y: -8 } },
    { id: "sense-plus", label: "SEN+", kind: "control", direction: "output", leadColor: "green", position: { x: -47, y: 10 } },
    { id: "sense-minus", label: "SEN−", kind: "control", direction: "output", leadColor: "gray", position: { x: -47, y: 28 } },
    { id: "signal", label: "SIG+", kind: "control", direction: "output", leadColor: "white", position: { x: 47, y: -26 } },
    { id: "signal-minus", label: "SIG−", kind: "control", direction: "output", leadColor: "red", position: { x: 47, y: -8 } },
    { id: "shield", label: "SH", kind: "shield", direction: "bidirectional", position: { x: 47, y: 10 } },
  ];

  const loadCellBridgeGridLeads = leads.map(({ id, position }) => {
    const from = position ;
    return { id, from, to: { x: Math.sign(from.x) * 60, y: (from.y + 26) / 18 * 20 - 40 } };
  });

  const capacities = {
    D1: [5, 10, 20, 30, 50, 100, 200, 500, 1000],
    C3: [10, 20, 30, 50, 100, 200, 500, 1000],
    C4: [20, 30, 50, 100, 200, 500],
    C6: [20, 30, 50, 100, 200],
  }         ;


  const options = [
    { code: "6", lengthM: 6, jacket: "PVC" },
    { code: "12", lengthM: 12, jacket: "PVC" },
    { code: "DC3", lengthM: 3, jacket: "PUR drag-chain" },
  ]         ;

  function loadCell(design           , accuracyClass               , capacityKg        , orderCode        , option                         )                                {
    const series = "Z6" + design + " " + accuracyClass;
    const id = "hbk.z6" + design.toLowerCase() + accuracyClass.toLowerCase() + "." + capacityKg + "kg";
    const cableLengthM = option?.lengthM ?? 3;
    const cableJacket = option?.jacket ?? "PVC";
    return {
      id: option ? id + "." + (option.code === "DC3" ? "dc3" : option.lengthM + "m") : id,
      name: "HBK " + orderCode + " · " + capacityKg + " kg load cell",
      category: "Advanced Sensors & Instrumentation", referencePrefix: "B",
      symbolId: "sensor-load-cell-bridge",
      description: series + " bending-beam load cell with " + cableLengthM + " m " + cableJacket + " cable, sensing leads and housing shield." + (option ? " Manufacturer-defined build-to-order configuration." : ""),
      terminals: leads,
      manufacturerRecord: {
        manufacturer: "HBK", series, orderCode, sourceUrl: dataSheet,
        documentRevision: "B01010 11 E00 04 (2024-08-29), pp. 2–3 and 7–8",
        terminalMap: "verified",
        topology: {
          type: "wheatstone-bridge",
          nodes: [["exc-plus", "sense-plus"], ["exc-minus", "sense-minus"], ["signal"], ["signal-minus"], ["shield"]],
          resistiveBranches: [["exc-plus", "signal"], ["signal", "exc-minus"], ["exc-plus", "signal-minus"], ["signal-minus", "exc-minus"]],
          shieldBond: "housing",
        },
      },
      propertiesSchema: { capacityKg, capacityN: capacityKg * 9.80665, accuracyClass, cableLengthM, cableJacket, forceN: 0, sensitivityMvPerV: 2, excitationV: 5 },
      simulationModelId: "sensor-load-cell", simulationSupport: "numerical",
      documentation: "Ideal differential mV bridge output using configured excitation and force. SIG+ carries the differential result in simulation. Excitation supply wiring, sense feedback, SIG− continuity and shielding are represented for drafting only. Specify excitation within 0.5–12 V. Metrology class does not change the ideal simulation.",
      standardsReferences: ["OIML R60 " + accuracyClass, dataSheet],
    };
  }

  const hbkLoadCellCatalog                                  = [
    ...(["D1", "C3", "C4", "C6"]         ).flatMap(accuracy => capacities[accuracy].map(kg =>
      loadCell("F", accuracy, kg, "1-Z6F" + accuracy + "/" + (kg === 1000 ? "1T" : kg + "KG-1")),
    )),
    loadCell("G", "C3", 500, "1-Z6GC3/500KG"),
    ...(["D1", "C3"]         ).flatMap(accuracy => capacities[accuracy].flatMap(kg => options.map(option =>
      loadCell("F", accuracy, kg, "K-Z6-F-" + accuracy + "-" + kg + "-N-" + option.code + "-N", option),
    ))),
  ];
  return { loadCellBridgeGridLeads, hbkLoadCellCatalog };
})();
