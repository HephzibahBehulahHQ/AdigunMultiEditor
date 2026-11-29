// AdigunElectroCAD @ 37add1103ff1146a39bd0e8f99eb82c0db34da5c
export const switchgear = [];

// src/catalog/numberedBreakerPoles.ts
const gridBreakerPolePitch = 40;
const gridBreakerLeadReach = 40;


function numberedBreakerPoleOffset(poles        , index        , pitch = 24) {
  return (index - (poles - 1) / 2) * pitch;
}

function numberedBreakerPoles(poles        ) {
  const branches = Array.from({ length: poles }, (_, index) => ["l" + (index + 1) + "-in", "l" + (index + 1) + "-out"]);
  const terminals = branches.flatMap(([line, load], index)                       => {
    const x = numberedBreakerPoleOffset(poles, index);
    return [
      { id: line, label: String(index * 2 + 1), kind: "power", direction: "bidirectional", position: { x, y: -27, vertical: true } },
      { id: load, label: String(index * 2 + 2), kind: "power", direction: "bidirectional", position: { x, y: 27, vertical: true } },
    ];
  });
  return { branches, terminals };
}

// src/catalog/abbS200Catalog.ts
switchgear.push(...(() => {
  const catalogue = "https://library.e.abb.com/public/ac7ba9f0b2fe4959848cfa4f6e8a7e2e/A_ELSB_Catalogue_2024_1st_Edition%202%20_MCB.pdf?x-sign=GAskBmCQdaHJauAVoVBxsNYV0NOiSrEkkQgM8DiqnKF1A71eM0d5Rhc9Up8TNzG5";
  const pCatalogue = "https://library.e.abb.com/public/e1feaf53e4b99c8ac1257e36003719a4/Modular%20DIN%20Comps%20MCB%20RCB%20Meters%20Surge%209AKK106354A1400.pdf?x-sign=7pHa0hBqL5wZ0m38PLj8xj8AceR%2BpVM%2BKDDEEa6MIZD0pFUEhqjZ1gswRe6LSwkI";
  const neutralCatalogue = "https://library.e.abb.com/public/16137f14159c4d06b7465ee04e2fad92/ABB_Teil2_Kap01_Sicherungsautomaten_Stand_10-2024_72dpi.pdf?x-sign=OIml46OuukGsvkDV2xEFlWui1esiWQP001ErDiFIsfGnOLjUPohwyUJ1pd1qAHGj";
  const bCurrents = [6, 10, 13, 16, 20, 25, 32, 40, 50, 63];
  const cdCurrents = [0.5, 1, 1.6, 2, 3, 4, 6, 8, 10, 13, 16, 20, 25, 32, 40, 50, 63];
  const orderRows = [
    { curve: "B", suffix: "5", currents: bCurrents },
    { curve: "C", suffix: "4", currents: cdCurrents },
    { curve: "D", suffix: "1", currents: cdCurrents },
  ];


  const industrialCurrentCodes = new Map                ([
    [0.5, "015"],
    [1, "021"],
    [1.6, "025"],
    [2, "027"],
    [3, "031"],
    [4, "033"],
    [6, "037"],
    [8, "040"],
    [10, "042"],
    [13, "044"],
    [16, "046"],
    [20, "048"],
    [25, "051"],
    [32, "053"],
    [40, "055"],
    [50, "057"],
    [63, "060"],
  ]);
  const industrialOrderRows = [
    { curve: "K", suffix: "7", currents: [...industrialCurrentCodes.keys()] },
    { curve: "Z", suffix: "8", currents: [...industrialCurrentCodes.keys()].filter(current => current !== 13) },
  ];

  const pIndustrialCatalogue = "https://library.e.abb.com/public/a10050f5f2b14d769844b45d1d3c5bf1/APPENDIX_ELSB_Cat_2022_2nd_edition_2022.pdf?x-sign=6SYsrZ9i%2Fy9NgEaXTDBsDvpOkuGFwRw%2FJRUnrx2TdCqajCBA6bwfU%2FMIB%2BvWlcB%2B";
  const pOnlyCurrentCodes = new Map([[0.2, "008"], [0.3, "011"], [0.75, "018"]]);
  const pIndustrialOrderRows = [
    { curve: "K", suffix: "7", currents: [...pOnlyCurrentCodes.keys(), ...industrialCurrentCodes.keys()] },
    industrialOrderRows[1],
  ];

  function createAbbS200Catalog(series                            , switchedNeutral = false)                                  {
    const prefix = { S200: "2CDS25", S200M: "2CDS27", S200P: "2CDS28" }[series];
    const sourceUrl = switchedNeutral ? neutralCatalogue : series === "S200P" ? pCatalogue : catalogue;
    const availableRows = series === "S200P" ? [...orderRows, ...pIndustrialOrderRows] : switchedNeutral ? orderRows.filter(row => row.curve !== "D") : [...orderRows, ...industrialOrderRows];
    return (switchedNeutral ? [1, 3] : [1, 2, 3, 4]).flatMap(protectedPoles => {
      const poles = protectedPoles + Number(switchedNeutral);
      const { branches, terminals } = numberedBreakerPoles(poles);
      const neutralTerminals = switchedNeutral ? branches.at(-1)  : [];
      const labeledTerminals = terminals.map(terminal => neutralTerminals.includes(terminal.id) ? { ...terminal, label: terminal.label + "N" } : terminal);
      return availableRows.flatMap(({ curve, suffix, currents }) => currents.filter(ratedCurrentA => series !== "S200P" || switchedNeutral || curve !== "C" || ratedCurrentA !== 13).map((ratedCurrentA)                                => {
        const industrialCurve = curve === "K" || curve === "Z";
        const partSource = series === "S200P" && (industrialCurve || switchedNeutral) ? pIndustrialCatalogue : sourceUrl;
        const ratingCode = industrialCurve ? (industrialCurrentCodes.get(ratedCurrentA) ?? pOnlyCurrentCodes.get(ratedCurrentA) ) : ratedCurrentA === 0.5 ? "098" : ratedCurrentA === 1.6 ? "097" : String(ratedCurrentA).padStart(3, "0");
        const orderCode = prefix + protectedPoles + (switchedNeutral ? "103R" : "001R") + ratingCode + suffix;
        const model = "S20" + protectedPoles + series.slice(4) + "-" + curve + ratedCurrentA + (switchedNeutral ? "NA" : "");
        const icnKa = series === "S200P" ? (ratedCurrentA <= 25 ? 25 : 15) : series === "S200M" ? 10 : 6;
        return {
          id: "abb." + orderCode.toLowerCase(),
          name: "ABB " + model + " · " + orderCode,
          category: "Protection Devices", referencePrefix: "Q", symbolId: "breaker-acti9-" + poles + (switchedNeutral ? "pn" : "p"),
          description: "ABB System pro M compact " + series + " miniature circuit breaker, " + protectedPoles + (switchedNeutral ? "P with switched neutral." : "P."),
          terminals: labeledTerminals,
          manufacturerRecord: {
            manufacturer: "ABB", series, orderCode, sourceUrl: partSource, terminalMap: "verified",
            documentRevision: partSource === pIndustrialCatalogue ? "ABB ELSB 2022 second edition, appendix S200P " + curve + " ordering index" : switchedNeutral ? "ABB Niederspannungsprodukte Teil 2 (10/2024), B/C mit abschaltbarem Neutralleiter NA" : (series === "S200P" ? "ABB System pro M compact 9AKK106354A1400, " : "ABB Electrical Installation Solutions for Buildings 2024, ") + series + " " + curve + " ordering details and diagrams",
            topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles, ...(switchedNeutral ? { neutralTerminals } : {}) },
          },
          propertiesSchema: { ratedCurrentA, curve, ...(industrialCurve ? {} : { icnKa }), ...(switchedNeutral ? { switchedNeutral } : {}), closed: true },
          simulationModelId: "catalog-circuit-breaker", simulationSupport: "connectivity",
          documentation: "The Closed setting controls the linked contacts. Simulation covers manual switching continuity." + (industrialCurve ? " Refer to ABB for IEC/EN 60947-2 breaking capacity at the intended voltage." : " The published Icn is the IEC/EN 60898-1 rating."),
          standardsReferences: [industrialCurve ? "IEC/EN 60947-2" : "IEC/EN 60898-1", partSource, ...(partSource === pIndustrialCatalogue ? [pCatalogue] : [])],
        };
      }));
    });
  }

  const abbS200mCatalog = createAbbS200Catalog("S200M");
  const abbS200Catalog = createAbbS200Catalog("S200");

  const abbS200pCatalog = createAbbS200Catalog("S200P");

  const abbS200NeutralCatalog = [...createAbbS200Catalog("S200", true), ...createAbbS200Catalog("S200M", true), ...createAbbS200Catalog("S200P", true)];


  const ucCatalogue = "https://library.e.abb.com/public/aeeea37834b7488ebd6796ebe35044d7/1SXU400144L0201_SystemProMCompactMCBS200MUC0915.pdf?x-sign=o6JGutA1UjOrQfzeFY9Pk4Sc4LqPt4kOlFl%2BbOpRk9w%2B2EetsQeOA0geBykuhteO";

  const ucIndustrialOrders = [
    { curve: "K", ratedCurrentA: 0.2, code: "0087" },
    { curve: "K", ratedCurrentA: 0.3, code: "0117" },
    { curve: "K", ratedCurrentA: 0.5, code: "0157" },
    { curve: "K", ratedCurrentA: 0.75, code: "0187" },
    { curve: "K", ratedCurrentA: 1, code: "0217" },
    { curve: "K", ratedCurrentA: 1.6, code: "0257" },
    { curve: "K", ratedCurrentA: 2, code: "0277" },
    { curve: "K", ratedCurrentA: 3, code: "0317" },
    { curve: "K", ratedCurrentA: 4, code: "0337" },
    { curve: "K", ratedCurrentA: 5, code: "0357" },
    { curve: "K", ratedCurrentA: 6, code: "0377" },
    { curve: "K", ratedCurrentA: 8, code: "0407" },
    { curve: "K", ratedCurrentA: 10, code: "0427" },
    { curve: "K", ratedCurrentA: 13, code: "0447" },
    { curve: "K", ratedCurrentA: 15, code: "0457" },
    { curve: "K", ratedCurrentA: 16, code: "0467" },
    { curve: "K", ratedCurrentA: 20, code: "0487" },
    { curve: "K", ratedCurrentA: 25, code: "0517" },
    { curve: "K", ratedCurrentA: 30, code: "0527" },
    { curve: "K", ratedCurrentA: 32, code: "0537" },
    { curve: "K", ratedCurrentA: 35, code: "0547" },
    { curve: "K", ratedCurrentA: 40, code: "0557" },
    { curve: "K", ratedCurrentA: 50, code: "0577" },
    { curve: "K", ratedCurrentA: 60, code: "0587" },
    { curve: "K", ratedCurrentA: 63, code: "0607" },
    { curve: "Z", ratedCurrentA: 0.5, code: "0158" },
    { curve: "Z", ratedCurrentA: 1, code: "0218" },
    { curve: "Z", ratedCurrentA: 1.6, code: "0258" },
    { curve: "Z", ratedCurrentA: 2, code: "0278" },
    { curve: "Z", ratedCurrentA: 3, code: "0318" },
    { curve: "Z", ratedCurrentA: 4, code: "0338" },
    { curve: "Z", ratedCurrentA: 5, code: "0358" },
    { curve: "Z", ratedCurrentA: 6, code: "0378" },
    { curve: "Z", ratedCurrentA: 8, code: "0408" },
    { curve: "Z", ratedCurrentA: 10, code: "0428" },
    { curve: "Z", ratedCurrentA: 15, code: "0458" },
    { curve: "Z", ratedCurrentA: 16, code: "0468" },
    { curve: "Z", ratedCurrentA: 20, code: "0488" },
    { curve: "Z", ratedCurrentA: 25, code: "0518" },
    { curve: "Z", ratedCurrentA: 30, code: "0528" },
    { curve: "Z", ratedCurrentA: 32, code: "0538" },
    { curve: "Z", ratedCurrentA: 35, code: "0548" },
    { curve: "Z", ratedCurrentA: 40, code: "0558" },
    { curve: "Z", ratedCurrentA: 50, code: "0578" },
    { curve: "Z", ratedCurrentA: 60, code: "0588" },
    { curve: "Z", ratedCurrentA: 63, code: "0608" },
  ];

  const ucOrders = [
    ...orderRows.filter(row => row.curve !== "D").flatMap(({ curve, suffix, currents }) => currents.map(ratedCurrentA => {
      const ratingCode = ratedCurrentA === 0.5 ? "098" : ratedCurrentA === 1.6 ? "097" : String(ratedCurrentA).padStart(3, "0");
      return { curve, ratedCurrentA, code: ratingCode + suffix };
    })),
    ...ucIndustrialOrders,
  ];

  const abbS200mUcCatalog                                  = [1, 2, 3, 4].flatMap(poles => {
    const { branches, terminals } = numberedBreakerPoles(poles);
    return ucOrders.map(({ curve, ratedCurrentA, code })                                => {
      const industrialCurve = curve === "K" || curve === "Z";
      const orderCode = "2CDS27" + poles + "061R" + code;
      const model = "S20" + poles + "MUC-" + curve + ratedCurrentA;
      const dcVoltageRating = poles === 1 ? "220 VDC" : "440 VDC with two poles in series";
      return {
        id: "abb." + orderCode.toLowerCase(),
        name: "ABB " + model + " · " + orderCode,
        category: "Protection Devices", referencePrefix: "Q", symbolId: "breaker-acti9-" + poles + "p",
        description: "ABB S200 M UC miniature circuit breaker with polarized DC operation.",
        terminals,
        manufacturerRecord: {
          manufacturer: "ABB", series: "S200M UC", orderCode, sourceUrl: ucCatalogue, terminalMap: "verified",
          documentRevision: "ABB 1SXU400144L0201, B/C/K/Z ordering details, technical ratings and DC connection diagrams",
          topology: { type: "mechanically-linked-breaker", closed: branches, open: [], polaritySensitive: true },
        },
        propertiesSchema: {
          ratedCurrentA, curve,
          ...(industrialCurve ? {
            acVoltageRating: poles === 1 ? "253 VAC" : "440 VAC",
            dcVoltageRating,
            icuAcKa: ratedCurrentA <= 40 ? 10 : 6,
            icuDcKa: 10,
          } : {
            acVoltageRating: poles === 1 ? "230 VAC" : "400 VAC",
            ...(poles === 3 ? {} : { dcVoltageRating }),
            icnKa: 10,
          }),
          polaritySensitive: true, closed: true,
        },
        simulationModelId: "catalog-circuit-breaker", simulationSupport: "connectivity",
        documentation: "For DC wiring, follow ABB’s polarity and series connection diagrams. ABB identifies terminal 1 as negative and terminal 3 as positive for top-fed configurations. The simulation models manual contact continuity. It omits polarity validation and trip behavior.",
        standardsReferences: industrialCurve ? ["IEC/EN 60947-2", ucCatalogue] : ["IEC/EN 60898-2", "IEC/EN 60947-2", ucCatalogue],
      };
    });
  });

  const s200sDatasheet = "https://library.e.abb.com/public/29e02788a76841f7823cd829b81dd35a/2CDC002137D0201.pdf";
  const s200sCurves = [
    { curve: "B", suffix: "5", currents: [6, 10, 13, 16, 20] },
    { curve: "C", suffix: "4", currents: [6, 8, 10, 13, 16, 20] },
  ];

  const abbS200sCatalog                                  = [1, 3].flatMap(poles => {
    const { branches, terminals } = numberedBreakerPoles(poles);
    const physicalTerminals = terminals.map((terminal, index) => ({
      ...terminal,
      label: (index % 2 === 0 ? "Line " : "Load ") + (Math.floor(index / 2) + 1),
    }));
    return s200sCurves.flatMap(({ curve, suffix, currents }) => currents.map((ratedCurrentA)                                => {
      const code = String(ratedCurrentA).padStart(3, "0") + suffix;
      const orderCode = "2CDS25" + poles + "002R" + code;
      return {
        id: "abb." + orderCode.toLowerCase(),
        name: "ABB S20" + poles + "S-" + curve + ratedCurrentA + " · " + orderCode,
        category: "Protection Devices",
        referencePrefix: "Q",
        symbolId: "breaker-acti9-" + poles + "p",
        description: "ABB S200S miniature circuit breaker with screwless load terminals.",
        terminals: physicalTerminals,
        manufacturerRecord: {
          manufacturer: "ABB", series: "S200S", orderCode, sourceUrl: s200sDatasheet, terminalMap: "verified",
          documentRevision: "ABB 2CDC002137D0201, S200S order data and screwless load-terminal construction",
          topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles: poles },
        },
        propertiesSchema: { ratedCurrentA, curve, acVoltageRating: poles === 1 ? "230 VAC" : "400 VAC", icnKa: 6, closed: true },
        simulationModelId: "catalog-circuit-breaker",
        simulationSupport: "connectivity",
        documentation: "CAD terminal labels identify line and screwless load positions. Simulation covers manual linked switching continuity.",
        standardsReferences: ["IEC/EN 60898-1", s200sDatasheet],
      };
    }));
  });

  const mrOrdering = "https://library.e.abb.com/public/ac7ba9f0b2fe4959848cfa4f6e8a7e2e/A_ELSB_Catalogue_2024_1st_Edition%202%20_MCB.pdf";
  const mrTechnical = "https://library.e.abb.com/public/9791331f63944ac992dac38b32953157/1SXP403007B0202.pdf";
  const mrOrders = [
    { ratedCurrentA: 0.2, code: "0087" },
    { ratedCurrentA: 0.3, code: "0117" },
    { ratedCurrentA: 0.5, code: "0157" },
    { ratedCurrentA: 0.75, code: "0187" },
    { ratedCurrentA: 1, code: "0217" },
    { ratedCurrentA: 1.6, code: "0257" },
    { ratedCurrentA: 2, code: "0277" },
    { ratedCurrentA: 3, code: "0317" },
    { ratedCurrentA: 4, code: "0337" },
    { ratedCurrentA: 5, code: "0357" },
    { ratedCurrentA: 6, code: "0377" },
    { ratedCurrentA: 8, code: "0407" },
    { ratedCurrentA: 10, code: "0427" },
    { ratedCurrentA: 13, code: "0447" },
    { ratedCurrentA: 15, code: "0457" },
    { ratedCurrentA: 16, code: "0467" },
    { ratedCurrentA: 20, code: "0487" },
    { ratedCurrentA: 25, code: "0517" },
    { ratedCurrentA: 30, code: "0527" },
    { ratedCurrentA: 32, code: "0537" },
    { ratedCurrentA: 35, code: "0547" },
    { ratedCurrentA: 40, code: "0557" },
    { ratedCurrentA: 50, code: "0577" },
    { ratedCurrentA: 60, code: "0587" },
    { ratedCurrentA: 63, code: "0607" },
  ];

  const abbS200mrCatalog                                  = [1, 2, 3, 4].flatMap(poles => {
    const { branches, terminals } = numberedBreakerPoles(poles);
    const physicalTerminals = terminals.map((terminal, index) => ({
      ...terminal,
      label: (index % 2 === 0 ? "Upper " : "Lower ") + (Math.floor(index / 2) + 1),
    }));
    return mrOrders.map(({ ratedCurrentA, code })                                => {
      const orderCode = "2CDS27" + poles + "437R" + code;
      return {
        id: "abb." + orderCode.toLowerCase(),
        name: "ABB S20" + poles + "MR-K" + ratedCurrentA + " · " + orderCode,
        category: "Protection Devices",
        referencePrefix: "Q",
        symbolId: "breaker-acti9-" + poles + "p",
        description: "ABB S200MR K-curve supplementary protector with ring-tongue terminals.",
        terminals: physicalTerminals,
        manufacturerRecord: {
          manufacturer: "ABB", series: "S200MR", orderCode, sourceUrl: mrOrdering, terminalMap: "verified",
          documentRevision: "ABB 9AKK107991A8329 2024 ordering table and 1SXP403007B0202 ring-tongue technical data",
          topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles: poles },
        },
        propertiesSchema: { ratedCurrentA, curve: "K", terminalStyle: "ring tongue", closed: true },
        simulationModelId: "catalog-circuit-breaker",
        simulationSupport: "connectivity",
        documentation: "CAD labels identify physical upper and lower ring terminals. Simulation covers linked manual switching continuity. Refer to ABB for applicable ratings and installation conditions.",
        standardsReferences: ["IEC/EN 60947-2", "UL 1077", mrOrdering, mrTechnical],
      };
    });
  });
  return [...abbS200mCatalog, ...abbS200Catalog, ...abbS200pCatalog, ...abbS200NeutralCatalog, ...abbS200mUcCatalog, ...abbS200sCatalog, ...abbS200mrCatalog];
})());

// src/catalog/abbS200mtCatalog.ts
switchgear.push(...(() => {
  const datasheet = "https://library.e.abb.com/public/5b68bd3ae4c34dd6841713412734e8ff/9AKK108467A8295_Rev_C_S200MT_DE_Datenblatt_0224_72dpi.pdf";
  const legacyCatalogue = "https://library.e.abb.com/public/2d3dddc251c8433786802098a6940a8d/9AKK107991A7821%20-%20Rev%20A_DIN-Rail_components_EN.pdf";
  const legacyCurrents = new Set([0.5, 1, 1.6, 2, 3, 4, 6, 8, 10, 13, 16, 20, 25, 32, 40, 50, 63]);
  const kOrders = [
    { ratedCurrentA: 0.2, code: "0087" },
    { ratedCurrentA: 0.3, code: "0117" },
    { ratedCurrentA: 0.5, code: "0157" },
    { ratedCurrentA: 0.75, code: "0187" },
    { ratedCurrentA: 1, code: "0217" },
    { ratedCurrentA: 1.6, code: "0257" },
    { ratedCurrentA: 2, code: "0277" },
    { ratedCurrentA: 3, code: "0317" },
    { ratedCurrentA: 4, code: "0337" },
    { ratedCurrentA: 5, code: "0357" },
    { ratedCurrentA: 6, code: "0377" },
    { ratedCurrentA: 8, code: "0407" },
    { ratedCurrentA: 10, code: "0427" },
    { ratedCurrentA: 13, code: "0447" },
    { ratedCurrentA: 15, code: "0457" },
    { ratedCurrentA: 16, code: "0467" },
    { ratedCurrentA: 20, code: "0487" },
    { ratedCurrentA: 25, code: "0517" },
    { ratedCurrentA: 30, code: "0527" },
    { ratedCurrentA: 32, code: "0537" },
    { ratedCurrentA: 35, code: "0547" },
    { ratedCurrentA: 40, code: "0557" },
    { ratedCurrentA: 50, code: "0577" },
    { ratedCurrentA: 60, code: "0587" },
    { ratedCurrentA: 63, code: "0607" },
  ];

  const cdCurrents = [0.5, 1, 1.6, 2, 3, 4, 5, 6, 8, 10, 13, 15, 16, 20, 25, 30, 32, 35, 40, 50, 60, 63];
  const bCurrents = [1, 2, 3, 4, 5, 6, 8, 10, 13, 15, 16, 20, 25, 30, 32, 35, 40, 50, 60, 63];
  const zCurrents = new Set([0.5, 1, 1.6, 2, 3, 4, 5, 6, 8, 10, 13, 15, 16, 20, 25, 30, 32, 35, 40, 50, 60, 63]);
  const orders = [
    ...bCurrents.map(ratedCurrentA => ({ ratedCurrentA, code: String(ratedCurrentA).padStart(3, "0") + "5", curve: "B" })),
    ...kOrders.filter(order => zCurrents.has(order.ratedCurrentA)).map(order => ({ ...order, code: order.code.slice(0, -1) + "8", curve: "Z" })),
    ...kOrders.map(order => ({ ...order, curve: "K" })),
    ...[{ curve: "C", suffix: "4" }, { curve: "D", suffix: "1" }].flatMap(({ curve, suffix }) => cdCurrents.map(ratedCurrentA => {
      const currentCode = ratedCurrentA === 0.5 ? "098" : ratedCurrentA === 1.6 ? "097" : String(ratedCurrentA).padStart(3, "0");
      return { ratedCurrentA, code: currentCode + suffix, curve };
    })),
  ];

  const abbS200mtCatalog                                  = [1, 2, 3, 4].flatMap(poles => {
    const { branches, terminals } = numberedBreakerPoles(poles);
    const physicalTerminals = terminals.map((terminal, index) => ({
      ...terminal,
      label: (index % 2 === 0 ? "Upper " : "Lower ") + (Math.floor(index / 2) + 1),
    }));
    const sourcedOrders = [
      ...orders.map(order => ({ ...order, legacy: false })),
      ...orders.filter(order => order.curve === "C" && legacyCurrents.has(order.ratedCurrentA)).map(order => ({ ...order, legacy: true })),
    ];
    return sourcedOrders.map(({ ratedCurrentA, code, curve, legacy })                                => {
      const orderCode = "2CDS27" + poles + (legacy ? "006R" : "445R") + code;
      return {
        id: "abb." + orderCode.toLowerCase(),
        name: "ABB S20" + poles + "MT-" + curve + ratedCurrentA + " · " + orderCode,
        category: "Protection Devices",
        referencePrefix: "Q",
        symbolId: "breaker-acti9-" + poles + "p",
        description: "ABB S200MT miniature circuit breaker for rolling stock applications.",
        terminals: physicalTerminals,
        manufacturerRecord: {
          manufacturer: "ABB", series: "S200MT", orderCode, sourceUrl: legacy ? legacyCatalogue : datasheet, terminalMap: "verified",
          documentRevision: legacy ? "ABB 9AKK107991A7821 Rev A, S200MT C ordering and terminal construction" : "ABB 9AKK108467A8295 Rev C, S200MT " + curve + " ordering tables and terminal construction",
          topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles: poles },
        },
        propertiesSchema: { ratedCurrentA, curve, closed: true },
        simulationModelId: "catalog-circuit-breaker",
        simulationSupport: "connectivity",
        documentation: "CAD labels identify the physical upper and lower positions of each pole. Simulation represents linked manual switching continuity.",
        standardsReferences: ["IEC/EN 60947-2", legacy ? legacyCatalogue : datasheet],
      };
    });
  });
  return [...abbS200mtCatalog];
})());

// src/catalog/abbS300Catalog.ts
switchgear.push(...(() => {
  const datasheet = "https://library.e.abb.com/public/8284132f802a4412b3407e84125e1a81/9AKK107992A4964_Rev_H_S300P_EN_Datasheet_0325_Web.pdf";
  const currents = [0.5, 1, 1.6, 2, 3, 4, 6, 8, 10, 13, 16, 20, 25, 32, 40, 50, 63];
  const curves = [{ curve: "C", suffix: "4" }, { curve: "D", suffix: "1" }];

  const wiring = "https://library.e.abb.com/public/8e06b6235b5746db95d6a53ab5e7e138/9AKK108466A0382_Rev_G_S300P_DE_Datenblatt_0325_72dpi.pdf";
  const kOrders = [
    { ratedCurrentA: 0.2, code: "0087" },
    { ratedCurrentA: 0.3, code: "0117" },
    { ratedCurrentA: 0.5, code: "0157" },
    { ratedCurrentA: 0.75, code: "0187" },
    { ratedCurrentA: 1, code: "0217" },
    { ratedCurrentA: 1.6, code: "0257" },
    { ratedCurrentA: 2, code: "0277" },
    { ratedCurrentA: 3, code: "0317" },
    { ratedCurrentA: 4, code: "0337" },
    { ratedCurrentA: 6, code: "0377" },
    { ratedCurrentA: 8, code: "0407" },
    { ratedCurrentA: 10, code: "0427" },
    { ratedCurrentA: 13, code: "0447" },
    { ratedCurrentA: 16, code: "0467" },
    { ratedCurrentA: 20, code: "0487" },
    { ratedCurrentA: 25, code: "0517" },
    { ratedCurrentA: 32, code: "0537" },
    { ratedCurrentA: 40, code: "0557" },
    { ratedCurrentA: 50, code: "0577" },
    { ratedCurrentA: 63, code: "0607" },
  ];
  const zCurrents = new Set([0.5, 1, 1.6, 2, 3, 4, 6, 8, 10, 16, 20, 25, 32, 40, 50, 63]);
  const industrialOrders = kOrders.flatMap(order => [
    { ...order, curve: "K" },
    ...(zCurrents.has(order.ratedCurrentA) ? [{ ...order, curve: "Z", code: order.code.slice(0, -1) + "8" }] : []),
  ]);
  const standardOrders = curves.flatMap(({ curve, suffix }) => currents.map(ratedCurrentA => {
    const currentCode = ratedCurrentA === 0.5 ? "098" : ratedCurrentA === 1.6 ? "097" : String(ratedCurrentA).padStart(3, "0");
    return { curve, ratedCurrentA, code: currentCode + suffix };
  }));
  const bOrders = [6, 8, 10, 13, 16, 20, 25, 32, 40, 50, 63].map(ratedCurrentA => ({
    curve: "B",
    ratedCurrentA,
    code: String(ratedCurrentA).padStart(3, "0") + "5",
  }));
  const poleConfigurations = [
    ...[1, 2, 3, 4].map(protectedPoles => ({ protectedPoles, switchedNeutral: false })),
    ...[1, 3].map(protectedPoles => ({ protectedPoles, switchedNeutral: true })),
  ];

  const abbS300pCatalog                                  = poleConfigurations.flatMap(({ protectedPoles, switchedNeutral }) => {
    const poles = protectedPoles + Number(switchedNeutral);
    const { branches, terminals } = numberedBreakerPoles(poles);
    const neutralTerminals = switchedNeutral ? branches.at(-1)  : [];
    const physicalTerminals = terminals.map(terminal =>
      neutralTerminals.includes(terminal.id) ? { ...terminal, label: terminal.label + "N" } : terminal,
    );
    const orders = [...bOrders, ...standardOrders, ...industrialOrders];
    return orders.map(({ curve, ratedCurrentA, code })                                => {
      const orderCode = "2CDS38" + protectedPoles + (switchedNeutral ? "103R" : "001R") + code;
      return {
        id: "abb." + orderCode.toLowerCase(),
        name: "ABB S30" + protectedPoles + "P-" + curve + ratedCurrentA + (switchedNeutral ? "NA" : "") + " · " + orderCode,
        category: "Protection Devices",
        referencePrefix: "Q",
        symbolId: "breaker-acti9-" + poles + (switchedNeutral ? "pn" : "p"),
        description: "ABB S300P miniature circuit breaker with bidirectional cylinder-lift terminals.",
        terminals: physicalTerminals,
        manufacturerRecord: {
          manufacturer: "ABB", series: "S300P", orderCode, sourceUrl: datasheet, terminalMap: "verified",
          documentRevision: "ABB 9AKK107992A4964 Rev H, S300P ordering tables, with terminal diagrams in 9AKK108466A0382 Rev G",
          topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles, ...(switchedNeutral ? { neutralTerminals } : {}) },
        },
        propertiesSchema: { ratedCurrentA, curve, ...(switchedNeutral ? { switchedNeutral } : {}), closed: true },
        simulationModelId: "catalog-circuit-breaker",
        simulationSupport: "connectivity",
        documentation: "Simulation covers manual contact continuity. Refer to the ABB voltage and breaking-capacity tables for rating selection.",
        standardsReferences: [...(curve === "K" || curve === "Z" ? [] : ["IEC/EN 60898-1"]), "IEC/EN 60947-2", datasheet, wiring],
      };
    });
  });
  return [...abbS300pCatalog];
})());

// src/catalog/abbS800Catalog.ts
switchgear.push(...(() => {
  const catalogue = "https://library.e.abb.com/public/69d2fecb91064374b58fb8d7a769aece/2019%20v2-%20CatalogueS800.pdf";
  const lowCurrents = [0.5, 1, 1.6, 2, 2.5, 3, 4, 5];
  const standardCurrents = [6, 8, 10, 13, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125];
  const highCurrentCodes = new Map([[100, 82], [125, 84]]);
  const kCurrentCodes = new Map([
    [6, 6], [8, 40], [10, 42], [13, 44], [16, 46], [20, 48], [25, 51],
    [32, 53], [40, 55], [50, 57], [63, 59], [80, 62], [100, 63], [125, 64],
  ]);
  const curveOrders = [
    { curve: "B", code: "5", firstLowCurrentReference: 19841, poleStride: 24 },
    { curve: "C", code: "4", firstLowCurrentReference: 19849, poleStride: 24 },
    { curve: "D", code: "1", firstLowCurrentReference: 19857, poleStride: 24 },
    { curve: "K", code: "7", firstLowCurrentReference: 19937, poleStride: 8 },
  ];

  function createAbbS800Catalog(series                                       )                                  {
    const highPerformance = series === "S800S";
    const { prefix, icuKa, minimumCurrentA } = {
      S800S: { prefix: "2CCS86", icuKa: 50, minimumCurrentA: 6 },
      S800N: { prefix: "2CCS89", icuKa: 36, minimumCurrentA: 6 },
      S800C: { prefix: "2CCS88", icuKa: 25, minimumCurrentA: 10 },
      S800B: { prefix: "2CCS81", icuKa: 16, minimumCurrentA: 32 },
    }[series];
    const terminalStyle = series === "S800B" ? "locked cage" : "interchangeable cage";
    const availableCurves = curveOrders.filter(({ curve }) => series !== "S800N" || curve !== "K");
    const availableStandardCurrents = standardCurrents.filter(current => current >= minimumCurrentA);
    return [1, 2, 3, 4].flatMap(poles => {
      const { branches, terminals } = numberedBreakerPoles(poles);
      return availableCurves.flatMap(({ curve, code, firstLowCurrentReference, poleStride }) => {
        // ABB uses sequential 2CCF references for the eight low-current variants.
        const firstReference = firstLowCurrentReference + (poles - 1) * poleStride;
        const orders = [
          ...(highPerformance ? lowCurrents : []).map((ratedCurrentA, index) => ({
            ratedCurrentA,
            orderCode: "2CCF" + String(firstReference + index).padStart(6, "0") + "R0001",
          })),
          ...availableStandardCurrents.map(ratedCurrentA => ({
            ratedCurrentA,
            orderCode: prefix + poles + "001R" + String((curve === "K" ? kCurrentCodes : highCurrentCodes).get(ratedCurrentA) ?? ratedCurrentA).padStart(3, "0") + code,
          })),
        ];
        return orders.map(({ ratedCurrentA, orderCode })                                => ({
          id: "abb." + orderCode.toLowerCase(),
          name: "ABB S80" + poles + series.slice(-1) + "-" + curve + ratedCurrentA + " · " + orderCode,
          category: "Protection Devices",
          referencePrefix: "Q",
          symbolId: "breaker-acti9-" + poles + "p",
          description: "ABB " + series + " high-performance circuit breaker with " + terminalStyle + " terminals.",
          terminals,
          manufacturerRecord: {
            manufacturer: "ABB", series, orderCode, sourceUrl: catalogue, terminalMap: "verified",
            documentRevision: "ABB S800 High Performance MCBs 2019 v2, " + series + " " + curve + " ordering tables and wiring diagrams",
            topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles: poles },
          },
          propertiesSchema: { ratedCurrentA, curve, icuKa, closed: true },
          simulationModelId: "catalog-circuit-breaker",
          simulationSupport: "connectivity",
          documentation: "The Closed setting controls linked pole continuity. Trip behavior and voltage-dependent breaking capacity are outside the simulation scope.",
          standardsReferences: ["IEC/EN 60947-2", catalogue],
        }));
      });
    });
  }

  const abbS800sCatalog = createAbbS800Catalog("S800S");
  const abbS800nCatalog = createAbbS800Catalog("S800N");
  const abbS800cCatalog = createAbbS800Catalog("S800C");
  const abbS800bCatalog = createAbbS800Catalog("S800B");

  const hvTechnicalCatalogue = "https://library.e.abb.com/public/59e584dd24424db88c9f54a85a4d6dfe/High%20Performance%20Circuit%20Breaker%20S800HV%20final.pdf";
  const hvLowCurrentReferences = [
    [20049, 20050, 30021, 30022, 30030, 30023, 30024, 30031],
    [30025, 30026, 30032, 30027, 30028, 30033, 20063, 20064],
    [20065, 20066, 20067, 20068, 20069, 20070, 20071, 20072],
  ];

  const abbS800hvCatalog                                  = hvLowCurrentReferences.flatMap((references, poleIndex) => {
    const poles = poleIndex + 1;
    const { branches, terminals } = numberedBreakerPoles(poles);
    const physicalTerminals = terminals.map((terminal, index) => ({
      ...terminal,
      label: (index % 2 === 0 ? "Upper " : "Lower ") + (Math.floor(index / 2) + 1),
    }));
    const orders = [
      ...lowCurrents.map((ratedCurrentA, index) => ({ ratedCurrentA, curve: "K", reference: references[index] })),
      ...standardCurrents.map((ratedCurrentA, index) => ({ ratedCurrentA, curve: "K", reference: 19005 + poleIndex * 14 + index })),
      ...(poles === 3 ? [
        { ratedCurrentA: 10, curve: "C", reference: 19650 },
        { ratedCurrentA: 32, curve: "C", reference: 19651 },
      ] : []),
    ];
    return orders.map(({ ratedCurrentA, curve, reference })                                => {
      const orderCode = "2CCF" + String(reference).padStart(6, "0") + "R0001";
      const icuKa = ratedCurrentA < 6 ? 1.5 : ratedCurrentA <= 63 ? 4 : 3;
      return {
        id: "abb." + orderCode.toLowerCase(),
        name: "ABB S80" + poles + "HV-" + curve + ratedCurrentA + " · " + orderCode,
        category: "Protection Devices",
        referencePrefix: "Q",
        symbolId: "breaker-acti9-" + poles + "p",
        description: "ABB S800HV high-voltage miniature AC circuit breaker with cage terminals.",
        terminals: physicalTerminals,
        manufacturerRecord: {
          manufacturer: "ABB", series: "S800HV", orderCode, sourceUrl: catalogue, terminalMap: "verified",
          documentRevision: "ABB S800 High Performance MCBs 2019 v2 and S800HV technical information 2CCC457096D0201",
          topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles: poles },
        },
        propertiesSchema: { ratedCurrentA, curve, icuKa, closed: true },
        simulationModelId: "catalog-circuit-breaker",
        simulationSupport: "connectivity",
        documentation: "Terminal labels identify physical top and bottom cage positions. Icu is the ABB IEC/EN 60947-2 rating for the 580/1000 VAC system. Simulation represents manual contact continuity.",
        standardsReferences: ["IEC/EN 60947-2", catalogue, hvTechnicalCatalogue],
      };
    });
  });

  const ulCurrentOrders = [
    { ratedCurrentA: 10, kCode: "0427", zCode: "0105" },
    { ratedCurrentA: 15, kCode: "0457", zCode: "0155" },
    { ratedCurrentA: 20, kCode: "0487", zCode: "0205" },
    { ratedCurrentA: 25, kCode: "0517", zCode: "0255" },
    { ratedCurrentA: 30, kCode: "0527", zCode: "0305" },
    { ratedCurrentA: 40, kCode: "0557", zCode: "0405" },
    { ratedCurrentA: 50, kCode: "0577", zCode: "0505" },
    { ratedCurrentA: 60, kCode: "0587", zCode: "0605" },
    { ratedCurrentA: 70, kCode: "0707", zCode: "0705" },
    { ratedCurrentA: 80, kCode: "0627", zCode: "0805" },
    { ratedCurrentA: 90, kCode: "0907", zCode: "0905" },
    { ratedCurrentA: 100, kCode: "0637", zCode: "0825" },
  ];

  const abbS800uCatalog                                  = [1, 2, 3, 4].flatMap(poles => {
    const { branches, terminals } = numberedBreakerPoles(poles);
    const prefix = poles === 1 ? "2CCS881" : "2CCS86" + poles;
    const acVoltageRating = poles === 1 ? "240 VAC" : "415 VAC";
    const icuKa = poles === 1 ? 30 : 50;
    return ulCurrentOrders.flatMap(({ ratedCurrentA, kCode, zCode }) => [
      { curve: "K", code: kCode }, { curve: "Z", code: zCode },
    ].map(({ curve, code })                                => {
      const orderCode = prefix + "017R" + code;
      return {
        id: "abb." + orderCode.toLowerCase(),
        name: "ABB S80" + poles + "U-" + curve + ratedCurrentA + " · " + orderCode,
        category: "Protection Devices",
        referencePrefix: "Q",
        symbolId: "breaker-acti9-" + poles + "p",
        description: "ABB S800U circuit breaker with interchangeable cage terminals.",
        terminals,
        manufacturerRecord: {
          manufacturer: "ABB", series: "S800U", orderCode, sourceUrl: catalogue, terminalMap: "verified",
          documentRevision: "ABB S800 High Performance MCBs 2019 v2, S800U K/Z ordering tables and connection diagrams",
          topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles: poles },
        },
        propertiesSchema: { ratedCurrentA, curve, acVoltageRating, icuKa, closed: true },
        simulationModelId: "catalog-circuit-breaker",
        simulationSupport: "connectivity",
        documentation: "Icu and the associated voltage are the IEC/EN 60947-2 values. Refer to ABB for the UL 489 ratings. Simulation represents manual contact continuity.",
        standardsReferences: ["IEC/EN 60947-2", "UL 489", catalogue],
      };
    }));
  });

  const s800pCatalogue = "https://library.e.abb.com/public/655482c5815b4199b154b211cb40a792/Brochure%20S800P%20-%20rev.B%202023.pdf";
  const s800pOrdering = "https://cataloghi.it.abb.com/view/586642090/";

  const abbS800pCatalog                                  = [1, 2, 3, 4].flatMap(poles => {
    const { branches, terminals } = numberedBreakerPoles(poles);
    return ["B", "C", "D", "K"].flatMap((curve, curveIndex) => [80, 100, 125].flatMap((ratedCurrentA, currentIndex) => {
      const orderVariants = [
        { reference: 214 + curveIndex * 12 + (poles - 1) * 3 + currentIndex, terminalStyle: "cage", modelSuffix: "" },
        { reference: 262 + currentIndex * 16 + (poles - 1) * 4 + curveIndex, terminalStyle: "ring lug", modelSuffix: "-R" },
      ];
      return orderVariants.map(({ reference, terminalStyle, modelSuffix })                                => {
        const orderCode = "2CCG001" + reference + "R0001";
        const model = "S80" + poles + "P-" + curve + ratedCurrentA + modelSuffix;
        return {
          id: "abb." + orderCode.toLowerCase(),
          name: "ABB " + model + " · " + orderCode,
          category: "Protection Devices",
          referencePrefix: "Q",
          symbolId: "breaker-acti9-" + poles + "p",
          description: "ABB S800P miniature circuit breaker with " + terminalStyle + " terminals.",
          terminals,
          manufacturerRecord: {
            manufacturer: "ABB", series: "S800P", orderCode, sourceUrl: s800pOrdering, terminalMap: "verified",
            documentRevision: "ABB S800P brochure rev. B 2023, ordering tables, technical data and numbered contact diagrams",
            topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles: poles },
          },
          propertiesSchema: { ratedCurrentA, curve, terminalStyle, acVoltageRating: "240/415 VAC", icuKa: 50, closed: true },
          simulationModelId: "catalog-circuit-breaker",
          simulationSupport: "connectivity",
          documentation: "Icu is the IEC/EN 60947-2 AC rating at 240/415 VAC. Refer to ABB for ratings at other voltages and DC wiring arrangements. Simulation represents manual contact continuity.",
          standardsReferences: ["IEC/EN 60947-2", s800pCatalogue, s800pOrdering],
        };
      });
    }));
  });

  const ucLowCurrents = [...lowCurrents, 6, 8];
  const ucHighCurrents = standardCurrents.slice(2);
  const ucOrders = [
    { curve: "UCB", lowReferences: [
      [19969, 19970, 19971, 19972, 19973, 19974, 19975, 19976, 19977, 19978],
      [19989, 19990, 19991, 19992, 19993, 19994, 19995, 19996, 19997, 19998],
      [30040, 30041, 30056, 30042, 30043, 30057, 30044, 30045, 30058, 20018],
      [20029, 20030, 20031, 20032, 20033, 20034, 20035, 30046, 30047, 30059],
    ], highCodes: ["1105", "1135", "1165", "1205", "1255", "1325", "1405", "1505", "1635", "1805", "1825", "1845"] },
    { curve: "UCK", lowReferences: [
      [19979, 19980, 19981, 19982, 19983, 19984, 19985, 19986, 19987, 19988],
      [19999, 30034, 30035, 30053, 30036, 30037, 30054, 30038, 30039, 30055],
      [20019, 20020, 20021, 20022, 20023, 20024, 20025, 20026, 20027, 20028],
      [30048, 30049, 30060, 30050, 30051, 30061, 30052, 30020, 30029, 20048],
    ], highCodes: ["1427", "1447", "1467", "1487", "1517", "1537", "1557", "1577", "1597", "1627", "1637", "1647"] },
  ];

  const abbS800sUcCatalog                                  = [1, 2, 3, 4].flatMap(poles => {
    const { branches, terminals } = numberedBreakerPoles(poles);
    return ucOrders.flatMap(({ curve, lowReferences, highCodes }) => {
      const orders = [
        ...ucLowCurrents.map((ratedCurrentA, index) => ({
          ratedCurrentA,
          orderCode: "2CCF" + String(lowReferences[poles - 1][index]).padStart(6, "0") + "R0001",
        })),
        ...ucHighCurrents.map((ratedCurrentA, index) => ({
          ratedCurrentA,
          orderCode: "2CCS86" + poles + "001R" + highCodes[index],
        })),
      ];
      return orders.map(({ ratedCurrentA, orderCode })                                => {
        const ratedDcVoltageV = poles < 4 ? poles * 250 : ratedCurrentA < 10 ? undefined : ratedCurrentA <= 50 ? 1000 : 750;
        return {
          id: "abb." + orderCode.toLowerCase(),
          name: "ABB S80" + poles + "S-" + curve + ratedCurrentA + " · " + orderCode,
          category: "Protection Devices",
          referencePrefix: "Q",
          symbolId: "breaker-acti9-" + poles + "p",
          description: "ABB S800S-UC breaker with interchangeable cage terminals.",
          terminals,
          manufacturerRecord: {
            manufacturer: "ABB", series: "S800S-UC", orderCode, sourceUrl: catalogue, terminalMap: "verified",
            documentRevision: "ABB S800 High Performance MCBs 2019 v2, UCB/UCK ordering tables, DC ratings and terminal diagrams",
            topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles: poles },
          },
          propertiesSchema: { ratedCurrentA, curve, ...(ratedDcVoltageV === undefined ? {} : { ratedDcVoltageV, icuDcKa: 50 }), closed: true },
          simulationModelId: "catalog-circuit-breaker",
          simulationSupport: "connectivity",
          documentation: "The DC rating applies to the manufacturer’s specified pole connection and operating conditions. Refer to ABB for the wiring diagrams. Simulation represents manual contact continuity.",
          standardsReferences: ["IEC/EN 60947-2", catalogue],
        };
      });
    });
  });

  const pvSpOrders = [
    { poles: 2, ratedDcVoltageV: 800, references: [19596, 19643, 19644, 19597, 19598, 19599, 19600, 19601, 19602, 19603, 19604, 19605, 19606, 19607, 19608] },
    { poles: 3, ratedDcVoltageV: 1200, references: [19609, 19645, 19646, 19610, 19611, 19612, 19613, 19614, 19615, 19616, 19617, 19618, 19619, 19620, 19621] },
    { poles: 4, ratedDcVoltageV: 1500, references: [19586, 19647, 19648, 19622, 19623, 19624, 19625, 19626, 19627, 19628, 19629, 19630, 19631, 19632, 19633] },
  ];
  const pvSpCurrents = [5, ...standardCurrents];

  const abbS800pvSpCatalog                                  = pvSpOrders.flatMap(({ poles, ratedDcVoltageV, references }) => {
    const { branches, terminals } = numberedBreakerPoles(poles);
    return references.map((reference, index)                                => {
      const ratedCurrentA = pvSpCurrents[index];
      const orderCode = "2CCF" + String(reference).padStart(6, "0") + "R0001";
      return {
        id: "abb." + orderCode.toLowerCase(),
        name: "ABB S80" + poles + "PV-SP" + ratedCurrentA + " · " + orderCode,
        category: "Protection Devices",
        referencePrefix: "Q",
        symbolId: "breaker-acti9-" + poles + "p",
        description: "ABB S800PV-SP photovoltaic string protection breaker with interchangeable cage terminals.",
        terminals,
        manufacturerRecord: {
          manufacturer: "ABB", series: "S800PV-SP", orderCode, sourceUrl: catalogue, terminalMap: "verified",
          documentRevision: "ABB S800 High Performance MCBs 2019 v2, photovoltaic string protection ordering tables and connection diagrams",
          topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles: poles },
        },
        propertiesSchema: { ratedCurrentA, curve: "PV-SP", ratedDcVoltageV, icuDcKa: 5, closed: true },
        simulationModelId: "catalog-circuit-breaker",
        simulationSupport: "connectivity",
        documentation: "Use ABB’s application diagrams for external pole wiring at the rated DC voltage. Simulation represents manual continuity through each mechanically linked pole.",
        standardsReferences: ["IEC/EN 60947-2", catalogue],
      };
    });
  });

  const pvSdOrders = [
    { poles: 2, ratedDcVoltageV: 800, references: [19635, 19634, 19636] },
    { poles: 3, ratedDcVoltageV: 1200, references: [19637, 19638, 19639] },
    { poles: 4, ratedDcVoltageV: 1500, references: [19640, 19641, 19642] },
  ];

  const abbS800pvSdCatalog                                  = pvSdOrders.flatMap(({ poles, ratedDcVoltageV, references }) => {
    const { branches, terminals } = numberedBreakerPoles(poles);
    return [32, 63, 125].map((ratedCurrentA, index)                                => {
      const orderCode = "2CCF" + String(references[index]).padStart(6, "0") + "R0001";
      return {
        id: "abb." + orderCode.toLowerCase(),
        name: "ABB S80" + poles + "PV-SD" + ratedCurrentA + " · " + orderCode,
        category: "Protection Devices",
        referencePrefix: "Q",
        symbolId: "switch-disconnector-" + poles + "p",
        description: "ABB S800PV-SD photovoltaic switch-disconnector with interchangeable cage terminals.",
        terminals,
        manufacturerRecord: {
          manufacturer: "ABB", series: "S800PV-SD", orderCode, sourceUrl: catalogue, terminalMap: "verified",
          documentRevision: "ABB S800 High Performance MCBs 2019 v2, photovoltaic disconnector ordering table and connection diagrams",
          topology: { type: "mechanically-linked-disconnector", closed: branches, open: [] },
        },
        propertiesSchema: { ratedCurrentA, ratedDcVoltageV, icwKa: 1.5, closed: true },
        simulationModelId: "catalog-circuit-breaker",
        simulationSupport: "connectivity",
        documentation: "The DC ratings apply with the pole wiring specified by ABB. Icw is short-term withstand current. Simulation represents manual switching continuity.",
        standardsReferences: ["IEC/EN 60947-3", catalogue],
      };
    });
  });

  const pvMhWiring = "https://library.e.abb.com/public/2719b214ed154565bf4a1a66fc27ba6c/1SDC007351B0201%20TC%20SOLAR%20LV%20MV%202017_LR.pdf";

  const abbS802pvMhCatalog                                  = [
    { ratedCurrentA: 32, orderCode: "2CCP247204R0001" },
    { ratedCurrentA: 63, orderCode: "2CCP247205R0001" },
    { ratedCurrentA: 100, orderCode: "2CCP247212R0001" },
  ].map(({ ratedCurrentA, orderCode })                                => {
    const { branches, terminals } = numberedBreakerPoles(2);
    return {
      id: "abb." + orderCode.toLowerCase(),
      name: "ABB S802PV-M" + ratedCurrentA + "-H · " + orderCode,
      category: "Protection Devices",
      referencePrefix: "Q",
      symbolId: "switch-disconnector-2p",
      description: "ABB S802PV-M-H polarized photovoltaic switch-disconnector with interchangeable cage terminals.",
      terminals,
      manufacturerRecord: {
        manufacturer: "ABB", series: "S802PV-M-H", orderCode, sourceUrl: catalogue, terminalMap: "verified",
        documentRevision: "ABB S800 High Performance MCBs 2019 v2, photovoltaic disconnector ordering table and connection diagrams",
        topology: { type: "mechanically-linked-disconnector", closed: branches, open: [], polaritySensitive: true },
      },
      propertiesSchema: { ratedCurrentA, ratedDcVoltageV: 1000, icwKa: 1.5, polaritySensitive: true, closed: true },
      simulationModelId: "catalog-circuit-breaker",
      simulationSupport: "connectivity",
      documentation: "Permanent magnets make the unit polarity-sensitive. Follow the supply and load orientation in the ABB wiring diagrams. Simulation models manual switching continuity.",
      standardsReferences: ["IEC/EN 60947-3", catalogue, pvMhWiring],
    };
  });


  const uczWiring = "https://library.e.abb.com/public/ee5caf1579dc4000bf30cc4b45fcaecc/1SXU400208C0201_ABB%20MCB%20CT_DGT.pdf";
  const uczPoles = numberedBreakerPoles(4);
  const uczTerminals = uczPoles.terminals.map((terminal, index) => ({
    ...terminal,
    label: (index % 2 === 0 ? "Upper " : "Lower ") + (Math.floor(index / 2) + 1),
  }));

  const abbS804uUczCatalog                                  = [10, 15, 20, 25, 30, 40, 50, 60, 70, 80].map((ratedCurrentA, index) => {
    const orderCode = "2CCS248" + (356 + index) + "R0001";
    return {
      id: "abb." + orderCode.toLowerCase(),
      name: "ABB S804U-UCZ" + ratedCurrentA + " · " + orderCode,
      category: "Protection Devices",
      referencePrefix: "Q",
      symbolId: "breaker-acti9-4p",
      description: "ABB S804U-UCZ four-pole DC circuit breaker.",
      terminals: uczTerminals,
      manufacturerRecord: {
        manufacturer: "ABB", series: "S804U-UCZ", orderCode, sourceUrl: catalogue, terminalMap: "verified",
        documentRevision: "ABB S800 High Performance MCBs 2019 v2 ordering table and ABB 1SXU400208C0201 tested wiring diagrams",
        topology: { type: "mechanically-linked-breaker", closed: uczPoles.branches, open: [], protectedPoles: 4 },
      },
      propertiesSchema: { ratedCurrentA, curve: "UCZ", ratedDcVoltageV: 600, dcInterruptingRatingKa: 10, closed: true },
      simulationModelId: "catalog-circuit-breaker",
      simulationSupport: "connectivity",
      documentation: "The UL 489 rating applies to the listed external jumper configurations. Simulated continuity is limited to the four linked pole contacts. Draw any external jumpers explicitly.",
      standardsReferences: ["UL 489", catalogue, uczWiring],
    };
  });
  return [...abbS800sCatalog, ...abbS800nCatalog, ...abbS800cCatalog, ...abbS800bCatalog, ...abbS800hvCatalog, ...abbS800uCatalog, ...abbS800pCatalog, ...abbS800sUcCatalog, ...abbS800pvSpCatalog, ...abbS800pvSdCatalog, ...abbS802pvMhCatalog, ...abbS804uUczCatalog];
})());

// src/catalog/eatonFazCatalog.ts
switchgear.push(...(() => {
  const catalogue = "https://www.eaton.com/content/dam/eaton/products/electrical-circuit-protection/industrial-miniature-circuit-breakers/Industrial-breakers-catalog-ca08100005e.pdf";
  const orderRows = [
    { curve: "B", currents: [1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 13, 15, 16, 20, 25, 30, 32, 40, 50, 63] },
    { curve: "C", currents: [0.5, 1, 1.6, 2, 3, 4, 5, 6, 7, 8, 10, 13, 15, 16, 20, 25, 30, 32, 40, 50, 63] },
    { curve: "D", currents: [0.5, 1, 2, 3, 4, 5, 6, 7, 8, 10, 13, 15, 16, 20, 25, 30, 32, 40, 50, 63] },
  ]         ;

  const kAndZCurrents = [0.5, 1, 1.6, 2, 3, 4, 6, 8, 10, 13, 16, 20, 25, 32];
  const additionalOrderRows = [
    { curve: "K", currents: [...kAndZCurrents, 40, 50, 63], maxPoles: 4 },
    { curve: "Z", currents: kAndZCurrents, maxPoles: 4 },
    { curve: "Z", currents: [40, 50, 63], maxPoles: 2 },
    { curve: "S", currents: [1, 2, 3, 4, 6, 10, 16, 20, 25, 32, 40], maxPoles: 2 },
  ]         ;

  const eatonFazCatalog                                  = [1, 2, 3, 4].flatMap(poles => {
    const { branches, terminals } = numberedBreakerPoles(poles);
    const availableRows = [...orderRows, ...additionalOrderRows.filter(row => poles <= row.maxPoles)];
    return availableRows.flatMap(({ curve, currents }) => currents.map((ratedCurrentA)                                => {
      const singlePackage = poles === 1 && (curve === "B" || curve === "C" || curve === "D");
      const orderCode = "FAZ-" + curve + ratedCurrentA + "/" + poles + (singlePackage ? "-SP" : "");
      return {
        id: "eaton." + orderCode.toLowerCase().replace("/", "-"),
        name: "Eaton " + orderCode + " · FAZ Supplementary Protector",
        category: "Protection Devices", referencePrefix: "Q", symbolId: "breaker-acti9-" + poles + "p",
        description: "FAZ DIN-rail supplementary protector (" + poles + "P, " + curve + " curve, " + ratedCurrentA + " A).",
        terminals,
        manufacturerRecord: {
          manufacturer: "Eaton", series: "FAZ UL 1077", orderCode, sourceUrl: catalogue, terminalMap: "verified",
          documentRevision: "CA08100005E, vol. 4 tab 1, section 1.3, UL 1077 product selection",
          topology: { type: "mechanically-linked-breaker", closed: branches, open: [], auxiliaryInstalled: false },
        },
        propertiesSchema: { ratedCurrentA, curve, closed: true },
        simulationModelId: "catalog-circuit-breaker", simulationSupport: "connectivity",
        documentation: "The Closed setting controls the linked poles. Overcurrent tripping and protection coordination are outside the simulation scope. Eaton lists these models as UL 1077 supplementary protectors.",
        standardsReferences: ["UL 1077", catalogue],
      };
    }));
  });


  const branchCircuitRows = [
    { curve: "B", voltage: "wye", interruptingRatingKa: 10, currents: [1, 1.5, 2, 3, 4, 5, 6, 7, 8, 10, 13, 30, 32] },
    { curve: "B", voltage: "wye", interruptingRatingKa: 14, currents: [15, 16, 20, 25] },
    { curve: "B", voltage: "240", interruptingRatingKa: 10, currents: [35, 40, 50, 63] },
    { curve: "C", voltage: "wye", interruptingRatingKa: 10, currents: [0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 10, 30, 32] },
    { curve: "C", voltage: "wye", interruptingRatingKa: 14, currents: [15, 16, 20, 25] },
    { curve: "C", voltage: "240", interruptingRatingKa: 10, currents: [35, 40, 50, 63] },
    { curve: "D", voltage: "wye", interruptingRatingKa: 10, currents: [0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 10, 25, 30, 32] },
    { curve: "D", voltage: "wye", interruptingRatingKa: 14, currents: [13, 15, 16, 20] },
    { curve: "D", voltage: "240", interruptingRatingKa: 10, currents: [35, 40] },
    { curve: "C", voltage: "wye", interruptingRatingKa: 14, currents: [13] },
    { curve: "B", voltage: "240", interruptingRatingKa: 10, currents: [1, 1.5, 2, 3, 4, 5, 6, 7, 8, 10, 13, 15, 16, 20, 25, 30, 32], series240V: true },
    { curve: "C", voltage: "240", interruptingRatingKa: 10, currents: [0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 10, 13, 15, 16, 20, 25, 30, 32], series240V: true },
    { curve: "D", voltage: "240", interruptingRatingKa: 10, currents: [0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 10, 13, 15, 16, 20, 25, 30, 32], series240V: true },
    { curve: "B", voltage: "wye", interruptingRatingKa: 10, currents: [1, 1.5, 2, 3, 4, 5, 6, 7, 8, 10, 13, 30, 32], ringTongueSeries: true, singlePolePackage: false },
    { curve: "B", voltage: "wye", interruptingRatingKa: 14, currents: [15, 16, 20, 25], ringTongueSeries: true, singlePolePackage: false },
    { curve: "B", voltage: "240", interruptingRatingKa: 10, currents: [35, 40, 50, 63], ringTongueSeries: true, singlePolePackage: false },
    { curve: "C", voltage: "wye", interruptingRatingKa: 14, currents: [13, 15, 16, 20, 25], ringTongueSeries: true, singlePolePackage: true },
    { curve: "C", voltage: "wye", interruptingRatingKa: 10, currents: [0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 10, 30, 32], ringTongueSeries: true, singlePolePackage: true },
    { curve: "C", voltage: "240", interruptingRatingKa: 10, currents: [40], ringTongueSeries: true, singlePolePackage: true },
    { curve: "D", voltage: "wye", interruptingRatingKa: 14, currents: [13, 15, 16, 20], ringTongueSeries: true, singlePolePackage: true },
    { curve: "D", voltage: "wye", interruptingRatingKa: 10, currents: [0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 10, 25, 30, 32], ringTongueSeries: true, singlePolePackage: true },
    { curve: "C", voltage: "240", interruptingRatingKa: 10, currents: [35, 50, 63], ringTongueSeries: true, singlePolePackage: false },
    { curve: "D", voltage: "240", interruptingRatingKa: 10, currents: [35], ringTongueSeries: true, singlePolePackage: false },
    { curve: "D", voltage: "240", interruptingRatingKa: 10, currents: [40], ringTongueSeries: true, singlePolePackage: true, singlePoleOnly: true },
  ]         ;

  const eatonFazNaCatalog                                  = [1, 2, 3, 4].flatMap(poles => {
    const { branches, terminals } = numberedBreakerPoles(poles);
    return branchCircuitRows.flatMap(row => {
      if ("singlePoleOnly" in row && poles !== 1) return [];
      const suffixes = "ringTongueSeries" in row ? ["-RT"] : "series240V" in row ? ["-NA-L", "-RT-L"] : ["-NA"];
      return suffixes.flatMap(suffix => row.currents.map((ratedCurrentA)                                => {
        const { curve, voltage, interruptingRatingKa } = row;
        const model = "FAZ" + suffix;
        const ringTongue = suffix.startsWith("-RT");
        const singlePolePackage = "singlePolePackage" in row ? row.singlePolePackage : !ringTongue;
        const orderCode = "FAZ-" + curve + ratedCurrentA + "/" + poles + suffix + (poles === 1 && singlePolePackage ? "-SP" : "");
        const voltageRating = voltage === "240" ? "240 VAC" : poles === 1 ? "277 VAC" : "480Y/277 VAC";
        // Eaton lists the four-pole C13 separately at 10 kA.
        const partInterruptingRatingKa = model === "FAZ-NA" && curve === "C" && ratedCurrentA === 13 && poles === 4 ? 10 : interruptingRatingKa;
        return {
          id: "eaton." + orderCode.toLowerCase().replace("/", "-"),
          name: "Eaton " + orderCode + " · " + model + " Branch Breaker",
          category: "Protection Devices", referencePrefix: "Q", symbolId: "breaker-acti9-" + poles + "p",
          description: "DIN-rail UL 489 branch-circuit breaker with " + (ringTongue ? "ring-tongue" : "screw") + " terminals.",
          terminals,
          manufacturerRecord: {
            manufacturer: "Eaton", series: model + " UL 489", orderCode, sourceUrl: catalogue, terminalMap: "verified",
            documentRevision: "CA08100005E (July 2026), vol. 4 tab 1, section 1.2, " + model + " B/C/D selection",
            topology: { type: "mechanically-linked-breaker", closed: branches, open: [], auxiliaryInstalled: false },
          },
          propertiesSchema: { ratedCurrentA, curve, voltageRating, interruptingRatingKa: partInterruptingRatingKa, terminalStyle: ringTongue ? "Ring tongue" : "Screw", closed: true },
          simulationModelId: "catalog-circuit-breaker", simulationSupport: "connectivity",
          documentation: "The Closed setting controls the linked poles. Overcurrent tripping and protection coordination are outside the simulation scope. Published UL 489 interrupting ratings apply at the listed AC voltage.",
          standardsReferences: ["UL 489", catalogue],
        };
      }));
    });
  });


  const dcCatalogue = "https://www.eaton.com/content/dam/eaton/products/electrical-circuit-protection/circuit-breakers/faz-na-dc-xeffect-miniature-circuit-breaker/eaton-xeffect-faz-na-dc-mcb-catalog-ca003033en-en-us.pdf";
  const dcCurrents = [2, 3, 4, 5, 6, 7, 8, 10, 13, 15, 16, 20, 25, 30, 32, 35, 40];
  const dcTerminalLabels = ["1 (+)", "2 (−)", "3 (−)", "4 (+)"];

  const eatonFazNaDcCatalog                                  = [1, 2].flatMap(poles => {
    const { branches, terminals } = numberedBreakerPoles(poles);
    const polarizedTerminals = terminals.map((terminal, index) => ({ ...terminal, label: dcTerminalLabels[index] }));
    const voltageRating = poles === 1 ? "125 VDC" : "250 VDC with poles in series";
    return dcCurrents.map(ratedCurrentA => {
      const orderCode = "FAZ-C" + ratedCurrentA + "/" + poles + "-NA-DC" + (poles === 1 ? "-SP" : "");
      return {
        id: "eaton." + orderCode.toLowerCase().replace("/", "-"),
        name: "Eaton " + orderCode + " · FAZ-NA-DC Branch Breaker",
        category: "Protection Devices", referencePrefix: "Q", symbolId: "breaker-acti9-" + poles + "p",
        description: "Polarized C-curve UL 489 DC branch-circuit breaker with lift screw terminals.",
        terminals: polarizedTerminals,
        manufacturerRecord: {
          manufacturer: "Eaton", series: "FAZ-NA-DC UL 489", orderCode, sourceUrl: catalogue, terminalMap: "verified",
          documentRevision: "CA08100005E (July 2026), FAZ-NA-DC order table; CA003033EN, p. 3, polarity diagrams",
          topology: { type: "polarized-mechanically-linked-breaker", closed: branches, open: [], polaritySensitive: true },
        },
        propertiesSchema: { ratedCurrentA, curve: "C", voltageRating, interruptingRatingKa: 10, terminalStyle: "Lift screw", closed: true },
        simulationModelId: "catalog-circuit-breaker", simulationSupport: "connectivity",
        documentation: "Manual switching opens or closes each pole. Follow Eaton’s polarity diagram. The two-pole 250 VDC rating requires external series wiring. Simulation covers contact connectivity and leaves polarity validation and overcurrent tripping outside scope.",
        standardsReferences: ["UL 489", catalogue, dcCatalogue],
      };
    });
  });

  const rtDcCatalogue = "https://www.eaton.com/content/dam/eaton/products/electrical-circuit-protection/circuit-breakers/faz-na-faz-rt-xeffect-miniature-circuit-breaker/eaton-xeffect-faz-rt-dc-mcb-catalog-CA003037en-en-us.pdf";

  const eatonFazRtDcCatalog                                  = [1, 2].flatMap(poles => {
    const { branches, terminals } = numberedBreakerPoles(poles);
    const polarizedTerminals = terminals.map((terminal, index) => ({ ...terminal, label: dcTerminalLabels[index] }));
    return [...dcCurrents, 50].map(ratedCurrentA => {
      const orderCode = "FAZ-C" + ratedCurrentA + "/" + poles + "-RT-DC";
      const voltagePerPoleV = ratedCurrentA === 2 ? 220 : 250;
      return {
        id: "eaton." + orderCode.toLowerCase().replace("/", "-"),
        name: "Eaton " + orderCode + " · FAZ-RT-DC",
        category: "Protection Devices", referencePrefix: "Q", symbolId: "breaker-acti9-" + poles + "p",
        description: "Polarized IEC C-curve DC breaker with ring-tongue terminals.",
        terminals: polarizedTerminals,
        manufacturerRecord: {
          manufacturer: "Eaton", series: "FAZ-RT-DC", orderCode, sourceUrl: rtDcCatalogue, terminalMap: "verified",
          documentRevision: "CA003037EN, order selection and technical data with connection diagrams",
          topology: { type: "polarized-mechanically-linked-breaker", closed: branches, open: [], polaritySensitive: true },
        },
        propertiesSchema: { ratedCurrentA, curve: "C", voltagePerPoleV, breakingCapacityKa: 10, terminalStyle: "Ring tongue", closed: true },
        simulationModelId: "catalog-circuit-breaker", simulationSupport: "connectivity",
        documentation: "The DC voltage rating is per pole under IEC/EN 60947-2. Follow the manufacturer polarity diagram. Simulation models manual switching of the contacts. Polarity validation and overcurrent tripping are outside scope.",
        standardsReferences: ["IEC/EN 60947-2", rtDcCatalogue],
      };
    });
  });


  const switchedNeutralRows = [
    { curve: "B", currents: [1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 13, 15, 16, 20, 25, 30, 32, 40, 50, 63] },
    { curve: "C", currents: [0.5, 1, 1.6, 2, 3, 4, 5, 6, 7, 8, 10, 13, 15, 16, 20, 25, 30, 32, 40, 50, 63] },
    { curve: "D", currents: [0.5, 1, 2, 3, 4, 5, 6, 7, 8, 10, 13, 15, 16, 20, 25, 30, 32, 40, 50, 63] },
    { curve: "K", currents: [0.5, 1, 1.6, 2, 3, 4, 6, 8, 10, 13, 16, 20, 25, 32, 40, 50, 63] },
  ]         ;

  const eatonFazNeutralCatalog                                  = [1, 3].flatMap(protectedPoles => {
    const { branches, terminals } = numberedBreakerPoles(protectedPoles + 1);
    const neutralTerminals = branches.at(-1) ;
    const labeledTerminals = terminals.map(terminal =>
      neutralTerminals.includes(terminal.id) ? { ...terminal, label: "N" } : terminal,
    );
    return switchedNeutralRows.flatMap(({ curve, currents }) => currents.map((ratedCurrentA)                                => {
      const orderCode = "FAZ-" + curve + ratedCurrentA + "/" + protectedPoles + "N";
      return {
        id: "eaton." + orderCode.toLowerCase().replace("/", "-"),
        name: "Eaton " + orderCode + " · FAZ Switched Neutral",
        category: "Protection Devices", referencePrefix: "Q", symbolId: "breaker-acti9-" + (protectedPoles + 1) + "pn",
        description: "FAZ supplementary protector with " + protectedPoles + " protected phase pole(s) and a concurrently switched neutral.",
        terminals: labeledTerminals,
        manufacturerRecord: {
          manufacturer: "Eaton", series: "FAZ UL 1077", orderCode, sourceUrl: catalogue, terminalMap: "verified",
          documentRevision: "CA08100005E, vol. 4 tab 1, section 1.3, 1N/3N B/C/D/K product selection",
          topology: { type: "mechanically-linked-breaker-with-neutral", closed: branches, open: [], protectedPoles, neutralTerminals },
        },
        propertiesSchema: { ratedCurrentA, curve, protectedPoles, switchedNeutral: true, closed: true },
        simulationModelId: "catalog-circuit-breaker", simulationSupport: "connectivity",
        documentation: "The Closed setting switches each protected pole and the electrically separate neutral simultaneously. Simulation covers manual continuity. Overcurrent tripping and contact timing are outside scope.",
        standardsReferences: ["UL 1077", catalogue, "https://www.eaton.com/gb/en-gb/skuPage.278674.html"],
      };
    }));
  });
  return [...eatonFazCatalog, ...eatonFazNaCatalog, ...eatonFazNaDcCatalog, ...eatonFazRtDcCatalog, ...eatonFazNeutralCatalog];
})());

// src/catalog/eatonFaz6Catalog.ts
switchgear.push(...(() => {
  const sourceUrl = "https://www.eaton.com/content/dam/eaton/products/electrical-circuit-protection/circuit-breakers/arc-fault-detection-device/documentation/es/eaton-user-guide-pd-catalog-es-es.pdf";
  const terminalDiagrams = "https://www.eaton.com/content/dam/eaton/products/electrical-circuit-protection/circuit-breakers/faz6-xeffect-miniature-circuit-breaker/eaton-xeffect-faz6-mcb-catalog-ca003029de-de-de.pdf";
  // Rated current, pole designation, then Eaton article numbers for curves B, C and D.
  const orderRows = [
    [0.5, "1", null, null, 177392],
    [1, "1", 177373, 239030, 177393],
    [2, "1", 177376, 239031, 177484],
    [3, "1", 177378, 239032, 177486],
    [4, "1", 177380, 239033, 177488],
    [6, "1", 239001, 239034, 168061],
    [10, "1", 239006, 239035, 168062],
    [16, "1", 239016, 239037, 168063],
    [20, "1", 239023, 239038, 168064],
    [25, "1", 239024, 239039, 168065],
    [32, "1", 239025, 239040, 168066],
    [40, "1", 239026, 239041, 168067],
    [50, "1", 239027, 239042, 168068],
    [63, "1", 239028, 239043, 168069],
    [0.5, "1N", null, 239054, 177517],
    [1, "1N", 177494, 239055, 177518],
    [2, "1N", 177497, 239056, 177521],
    [3, "1N", 177499, 239057, 177523],
    [4, "1N", 177501, 239058, 177525],
    [6, "1N", 239044, 239059, 177527],
    [10, "1N", 239045, 239060, 177529],
    [16, "1N", 239047, 239066, 177533],
    [20, "1N", 239048, 239071, 177534],
    [25, "1N", 239049, 239076, 177535],
    [32, "1N", 239050, 239081, 177536],
    [40, "1N", 239051, 239082, 177537],
    [50, "1N", 239052, 239083, 177538],
    [63, "1N", 239053, 239084, 177539],
    [0.5, "2", null, 239095, 177563],
    [1, "2", 177540, 239096, 177564],
    [2, "2", 177543, 239097, 177567],
    [3, "2", 177545, 239098, 177569],
    [4, "2", 177547, 239099, 177571],
    [6, "2", 239085, 239100, 168070],
    [10, "2", 239086, 239101, 168071],
    [16, "2", 239088, 239103, 168072],
    [20, "2", 239089, 239104, 168073],
    [25, "2", 239090, 239105, 168074],
    [32, "2", 239091, 239106, 168075],
    [40, "2", 239092, 239107, 168076],
    [50, "2", 239093, 239108, 168077],
    [63, "2", 239094, 239109, null],
    [0.5, "3", null, 239120, 177408],
    [1, "3", 177577, 239121, 177409],
    [2, "3", 177580, 239122, 177436],
    [3, "3", 177582, 239127, 177438],
    [4, "3", 177584, 239132, 177440],
    [6, "3", 239110, 239139, 168079],
    [10, "3", 239111, 239144, 168080],
    [16, "3", 239113, 239148, 168081],
    [20, "3", 239114, 239149, 168082],
    [25, "3", 239115, 239150, 168083],
    [32, "3", 239116, 239151, 168084],
    [40, "3", 239117, 239152, 168085],
    [50, "3", 239118, 239153, 168086],
    [63, "3", 239119, 239154, 168087],
    [0.5, "3N", null, 239165, 177469],
    [1, "3N", 177446, 239166, 177470],
    [2, "3N", 177449, 239167, 177473],
    [3, "3N", 177451, 239168, 177475],
    [4, "3N", 177453, 239169, 177477],
    [6, "3N", 239155, 239170, 177479],
    [10, "3N", 239156, 239171, 177481],
    [16, "3N", 239158, 239173, 177413],
    [20, "3N", 239159, 239174, 177414],
    [25, "3N", 239160, 239175, 177415],
    [32, "3N", 239161, 239176, 177416],
    [40, "3N", 239162, 239177, 177417],
    [50, "3N", 239163, 239178, 177418],
    [63, "3N", 239164, 239179, 177419],
    [0.5, "4", null, 239190, 177599],
    [1, "4", 177420, 239191, 177600],
    [2, "4", 177423, 239192, 177603],
    [3, "4", 177425, 239193, 177605],
    [4, "4", 177427, 239194, 177607],
    [6, "4", 239180, 239199, 168088],
    [10, "4", 239181, 239204, 168089],
    [16, "4", 239183, 239216, 168090],
    [20, "4", 239184, 239219, 168091],
    [25, "4", 239185, 239220, 168092],
    [32, "4", 239186, 239221, 168093],
    [40, "4", 239187, 239222, 168094],
    [50, "4", 239188, 239223, 168095],
    [63, "4", 239189, 239224, null],
  ]         ;
  const additionalOrderRows = [
    [1.5, "1", 177374, 177384, 177394],
    [1.6, "1", 177375, 177385, 177483],
    [2.5, "1", 177377, 177386, 177485],
    [3.5, "1", 177379, 177387, 177487],
    [5, "1", 177381, 177388, 177489],
    [8, "1", 177382, 177389, 177490],
    [12, "1", 177395, 177390, 177491],
    [13, "1", 239011, 239036, 177492],
    [15, "1", 177396, 177391, 177493],
    [1.5, "1N", 177495, 177509, 177519],
    [1.6, "1N", 177496, 177510, 177520],
    [2.5, "1N", 177498, 177511, 177522],
    [3.5, "1N", 177500, 177512, 177524],
    [5, "1N", 177502, 177513, 177526],
    [8, "1N", 177503, 177514, 177528],
    [12, "1N", 177504, 177515, 177530],
    [13, "1N", 239046, 239061, 177531],
    [15, "1N", 177505, 177516, 177532],
    [1.5, "2", 177541, 177555, 177565],
    [1.6, "2", 177542, 177556, 177566],
    [2.5, "2", 177544, 177557, 177568],
    [3.5, "2", null, 177558, 177570],
    [5, "2", 177548, 177559, null],
    [8, "2", 177549, 177560, 177573],
    [12, "2", 177550, 177561, 177574],
    [13, "2", 239087, 239102, null],
    [15, "2", null, 177562, 177576],
    [1.5, "3", 177578, 177400, 177410],
    [1.6, "3", 177579, 177401, 177435],
    [2.5, "3", 177581, 177402, 177437],
    [3.5, "3", 177583, 177403, 177439],
    [5, "3", 177585, 177404, 177441],
    [8, "3", 177586, 177405, 177442],
    [12, "3", 177587, 177406, 177443],
    [13, "3", 239112, 239147, 177444],
    [15, "3", 177588, 177407, 177445],
    [1.5, "3N", 177447, 177461, 177471],
    [1.6, "3N", 177448, 177462, 177472],
    [2.5, "3N", 177450, 177463, 177474],
    [3.5, "3N", 177452, 177464, 177476],
    [5, "3N", 177454, 177465, 177478],
    [8, "3N", 177455, 177466, 177480],
    [12, "3N", 177456, 177467, 177482],
    [13, "3N", 239157, 239172, 177411],
    [15, "3N", 177457, 177468, 177412],
    [1.5, "4", 177421, 177591, 177601],
    [1.6, "4", 177422, 177592, 177602],
    [2.5, "4", 177424, 177593, 177604],
    [3.5, "4", 177426, 177594, 177606],
    [5, "4", 177428, 177595, 177608],
    [8, "4", 177429, 177596, 177609],
    [12, "4", 177430, 177597, 177610],
    [13, "4", 239182, 239211, 177611],
    [15, "4", 177431, 177598, 177612],
    [0.16, "1", null, 177397, null],
    [0.25, "1", null, 177398, null],
    [0.5, "1", null, 239029, null],
    [0.75, "1", null, 177383, null],
    [0.16, "1N", null, 177506, null],
    [0.25, "1N", null, 177507, null],
    [0.75, "1N", null, 177508, null],
    [0.16, "2", null, 177552, null],
    [0.25, "2", null, 177553, null],
    [0.75, "2", null, 177554, null],
    [0.16, "3", null, 177589, null],
    [0.25, "3", null, 177590, null],
    [0.75, "3", null, 177399, null],
    [0.16, "3N", null, 177458, null],
    [0.25, "3N", null, 177459, null],
    [0.75, "3N", null, 177460, null],
    [0.16, "4", null, 177432, null],
    [0.25, "4", null, 177433, null],
    [0.75, "4", null, 177434, null],
    [63, "2", null, null, 168078],
    [63, "4", null, null, 168096],
  ]         ;
  const correctedArticleNumbers = new Set([177577, 177423, 177525, 177527, 177569]);
  const curves = ["B", "C", "D"]         ;

  const eatonFaz6Catalog                                  = [...orderRows, ...additionalOrderRows].flatMap(([ratedCurrentA, designation, ...articles]) => {
    const switchedNeutral = designation.endsWith("N");
    const protectedPoles = Number(designation[0]);
    const poles = protectedPoles + Number(switchedNeutral);
    const { branches, terminals } = numberedBreakerPoles(poles);
    const neutralTerminals = switchedNeutral ? branches.at(-1)  : [];
    const labeledTerminals = terminals.map(terminal => neutralTerminals.includes(terminal.id) ? { ...terminal, label: "N" } : terminal);
    return articles.flatMap((article, index)                                  => {
      if (article === null) return [];
      const curve = curves[index];
      const germanArticle = correctedArticleNumbers.has(article) || additionalOrderRows.some((row) => row[0] === ratedCurrentA && row[1] === designation && row[index + 2] === article);
      const orderCode = "FAZ6-" + curve + ratedCurrentA + "/" + designation;
      const icnKa = 6;
      return [{
        id: "eaton." + orderCode.toLowerCase().replace("/", "-"),
        name: "Eaton " + orderCode + " · " + article,
        category: "Protection Devices", referencePrefix: "Q",
        symbolId: "breaker-acti9-" + poles + (switchedNeutral ? "pn" : "p"),
        description: "FAZ6 xEffect miniature circuit breaker, " + protectedPoles + (switchedNeutral ? "P+N" : "P") + ".",
        terminals: labeledTerminals,
        manufacturerRecord: {
          manufacturer: "Eaton", series: "FAZ6 xEffect", orderCode, sourceUrl: germanArticle ? terminalDiagrams : sourceUrl, terminalMap: "verified",
          documentRevision: germanArticle ? "CA003029DE, FAZ6 order and connection tables" : "Eaton Aparamenta Modular, FAZ6 B/C/D order table; Eaton FAZ6 connection diagrams, CA003029DE",
          topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles, neutralTerminals },
        },
        propertiesSchema: { ratedCurrentA, curve, articleNumber: String(article), icnKa, switchedNeutral, closed: true },
        simulationModelId: "catalog-circuit-breaker", simulationSupport: "connectivity",
        documentation: "Manual switching controls all contacts. The catalog Icn is the IEC/EN 60898-1 rating at 230/400 VAC as applicable. Trip timing and protection coordination are outside simulation scope.",
        standardsReferences: ["IEC/EN 60898-1", "IEC/EN 60947-2", sourceUrl, terminalDiagrams],
      }];
    });
  });
  return [...eatonFaz6Catalog];
})());

// src/catalog/eatonFaztCatalog.ts
switchgear.push(...(() => {
  const sourceUrl = "https://www.eaton.com/content/dam/eaton/products/electrical-circuit-protection/circuit-breakers/arc-fault-detection-device/documentation/es/eaton-user-guide-pd-es-es.pdf";
  const terminalDiagrams = "https://www.eaton.com/content/dam/eaton/products/low-voltage-power-distribution-controls-systems/Eaton%20EA%20Low%20Voltage%20Final%20Distribution%20Catalogue.pdf";
  // Rated current, pole designation, then Eaton article numbers for curves B, C and D.
  const orderRows = [
    [1, "1", 240770, 240798, 240810],
    [2, "1", 240771, 240799, 240811],
    [3, "1", 240772, 240800, 240812],
    [4, "1", 240777, 240801, 240813],
    [6, "1", 240782, 240802, 240814],
    [10, "1", 240787, 240803, 240815],
    [16, "1", 240795, 240807, 240819],
    [20, "1", 240796, 240808, 142481],
    [25, "1", 240797, 240809, 142482],
    [32, "1", 141907, 141909, 142483],
    [40, "1", 141908, 142480, 142484],
    [1, "1N", 240994, 241022, 241048],
    [2, "1N", 240995, 241023, 241051],
    [3, "1N", 240996, 241024, 241052],
    [4, "1N", 240997, 241025, 241053],
    [6, "1N", 240998, 241026, 241054],
    [10, "1N", 240999, 241027, 241055],
    [16, "1N", 241009, 241034, 241059],
    [20, "1N", 241015, 241038, 142513],
    [25, "1N", 241019, 241044, 142514],
    [32, "1N", 142509, 142511, 142515],
    [40, "1N", 142510, 142512, 142516],
    [1, "2", 240820, 240832, 240864],
    [2, "2", 240821, 240833, 240865],
    [3, "2", 240822, 240838, 240866],
    [4, "2", 240823, 240843, 240867],
    [6, "2", 240824, 240850, 240868],
    [10, "2", 240825, 240855, 240869],
    [16, "2", 240829, 240861, 240873],
    [20, "2", 240830, 240862, 142489],
    [25, "2", 240831, 240863, 142490],
    [32, "2", 142485, 142487, 142491],
    [40, "2", 142486, 142488, 142492],
    [1, "3", 240874, 240886, 240898],
    [2, "3", 240875, 240887, 240899],
    [3, "3", 240876, 240888, 240900],
    [4, "3", 240877, 240889, 240901],
    [6, "3", 240878, 240890, 240902],
    [10, "3", 240879, 240891, 240903],
    [16, "3", 240883, 240895, 240915],
    [20, "3", 240884, 240896, 142497],
    [25, "3", 240885, 240897, 142498],
    [32, "3", 142493, 142495, 142499],
    [40, "3", 142494, 142496, 142500],
    [1, "3N", 241060, 241120, 241180],
    [2, "3N", 241065, 241125, 241181],
    [3, "3N", 241070, 241130, 241182],
    [4, "3N", 241075, 241135, 241183],
    [6, "3N", 241080, 241140, 241184],
    [10, "3N", 241085, 241145, 241185],
    [16, "3N", 241105, 241165, 241189],
    [20, "3N", 241110, 241170, 142521],
    [25, "3N", 241115, 241175, 142522],
    [32, "3N", 142517, 142519, 142523],
    [40, "3N", 142518, 142520, 142524],
    [1, "4", 240922, 240940, 240968],
    [2, "4", 240927, 240941, 240969],
    [3, "4", 240930, 240945, 240970],
    [4, "4", 240931, 240949, 240971],
    [6, "4", 240932, 240955, 240975],
    [10, "4", 240933, 240959, 240979],
    [16, "4", 240937, 240965, 240993],
    [20, "4", 240938, 240966, 142505],
    [25, "4", 240939, 240967, 142506],
    [32, "4", 142501, 142503, 142507],
    [40, "4", 142502, 142504, 142508],
  ]         ;
  const curves = ["B", "C", "D"]         ;

  const eatonFaztCatalog                                  = orderRows.flatMap(([ratedCurrentA, designation, ...articles]) => {
    const switchedNeutral = designation.endsWith("N");
    const protectedPoles = Number(designation[0]);
    const poles = protectedPoles + Number(switchedNeutral);
    const { branches, terminals } = numberedBreakerPoles(poles);
    const neutralTerminals = switchedNeutral ? branches.at(-1)  : [];
    const labeledTerminals = terminals.map(terminal => neutralTerminals.includes(terminal.id) ? { ...terminal, label: "N" } : terminal);
    return articles.map((article, index)                                => {
      const curve = curves[index];
      const orderCode = "FAZT-" + curve + ratedCurrentA + "/" + designation;
      const icnKa = ratedCurrentA >= (curve === "D" ? 20 : 32) ? 10 : 15;
      return {
        id: "eaton." + orderCode.toLowerCase().replace("/", "-"),
        name: "Eaton " + orderCode + " · " + article,
        category: "Protection Devices", referencePrefix: "Q",
        symbolId: "breaker-acti9-" + poles + (switchedNeutral ? "pn" : "p"),
        description: "FAZ-T xEffect miniature circuit breaker, " + protectedPoles + (switchedNeutral ? "P+N" : "P") + ".",
        terminals: labeledTerminals,
        manufacturerRecord: {
          manufacturer: "Eaton", series: "FAZ-T xEffect", orderCode, sourceUrl, terminalMap: "verified",
          documentRevision: "Eaton Aparamenta Modular, FAZ-T B/C/D order table; Eaton EA Final Distribution Catalogue, p. 59 wiring diagrams",
          topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles, neutralTerminals },
        },
        propertiesSchema: { ratedCurrentA, curve, articleNumber: String(article), icnKa, switchedNeutral, closed: true },
        simulationModelId: "catalog-circuit-breaker", simulationSupport: "connectivity",
        documentation: "Manual switching controls all contacts. The catalog Icn is the IEC/EN 60898-1 rating at 230/400 VAC as applicable. Trip timing and protection coordination are outside simulation scope.",
        standardsReferences: ["IEC/EN 60898-1", "IEC/EN 60947-2", sourceUrl, terminalDiagrams],
      };
    });
  });
  return [...eatonFaztCatalog];
})());

// src/catalog/schneiderBreakerCatalog.ts
switchgear.push(...(() => {
  const catalogue = "https://download.se.com/files?p_Doc_Ref=CA909006NL&p_File_Ext=.PDF";
  const acti9Catalogue = "https://download.se.com/files?p_Doc_Ref=Acti9_Catalogue_2017&p_File_Ext=.pdf";
  const originalCurrents = [1, 2, 3, 4, 6, 10, 16, 20, 25, 32, 40, 50, 63];
  const additionalCurrents = [0.5, 13];
  const fullCurrents = [...originalCurrents, ...additionalCurrents];
  const ic60nOriginal = { series: "Acti9 iC60N", icnKa: 6, sourceUrl: catalogue, documentRevision: "CA909006E v1.0 (2017-08-02), p. 9, C/D order table and terminal diagrams" };
  const ic60n = { ...ic60nOriginal, sourceUrl: acti9Catalogue, documentRevision: "Acti9 v2.0 (May 2017), iC60N catalogue numbers and terminal diagrams" };
  const ic60h = { series: "Acti9 iC60H", icnKa: 10, sourceUrl: acti9Catalogue, documentRevision: "Acti9 v2.0 (May 2017), p. 12, iC60H order table and terminal diagrams" };
  const ic60l = {
    series: "Acti9 iC60L", icnKa: undefined, sourceUrl: acti9Catalogue,
    documentRevision: "Acti9 v2.0 (May 2017), pp. 14–15, iC60L B/C/K/Z order table; terminal diagrams in Schneider H&D Ukraine 2024",
  };
  const k60n = {
    series: "Acti9 K60N Biconnect", icnKa: 6, sourceUrl: acti9Catalogue,
    documentRevision: "Acti9 v2.0 (May 2017), K60N Biconnect order table and terminal diagrams",
  };
  const ic60lCurrents = [...originalCurrents, 0.5];
  const k60h = {
    series: "Acti9 K60H Biconnect", icnKa: 10, sourceUrl: acti9Catalogue,
    documentRevision: "Acti9 v2.0 (May 2017), K60H Biconnect order table, terminal diagrams and Icn ratings",
  };
  const biconnectCurrents = [6, 10, 16, 20, 32, 40, 50, 63];
  const orderColumns = [
    { ...ic60nOriginal, curve: "C", prefix: "A9F74", currents: originalCurrents },
    { ...ic60nOriginal, curve: "D", prefix: "A9F75", currents: originalCurrents },
    { ...ic60n, curve: "B", prefix: "A9F73", currents: fullCurrents },
    { ...ic60n, curve: "C", prefix: "A9F74", currents: additionalCurrents },
    { ...ic60n, curve: "D", prefix: "A9F75", currents: additionalCurrents },
    { ...ic60h, curve: "B", prefix: "A9F83", currents: fullCurrents },
    { ...ic60h, curve: "C", prefix: "A9F84", currents: fullCurrents },
    { ...ic60h, curve: "D", prefix: "A9F85", currents: fullCurrents },
    { ...ic60l, curve: "B", prefix: "A9F93", currents: ic60lCurrents },
    { ...ic60l, curve: "C", prefix: "A9F94", currents: ic60lCurrents },
    { ...ic60l, curve: "K", prefix: "A9F95", currents: [...ic60lCurrents, 1.6] },
    { ...ic60l, curve: "Z", prefix: "A9F92", currents: [...ic60lCurrents, 1.6] },
    { ...k60n, curve: "B", prefix: "A9K01", currents: biconnectCurrents },
    { ...k60n, curve: "C", prefix: "A9K02", currents: biconnectCurrents },
    { ...k60h, curve: "B", prefix: "A9K11", currents: biconnectCurrents },
    { ...k60h, curve: "C", prefix: "A9K12", currents: biconnectCurrents },
  ]         ;

  const germanCatalogue = "https://download.se.com/files?p_Doc_Ref=ZXPRESI9ACTI9&p_File_name=ZXPRESI9ACTI9_062025_WEB.pdf";
  // Order table columns: iC60N B/C/D, then iC60H B/C/D. Empty cells have no listed order code.
  const germanOrderRows = [
    [1, 0.5, null, "A9F04170", null, null, "A9F07170", null],
    [1, 1, "A9F03101", "A9F04101", "A9F05101", null, "A9F07101", "A9F08101"],
    [1, 2, "A9F03102", "A9F04102", "A9F05102", null, "A9F07102", "A9F08102"],
    [1, 3, null, "A9F04103", null, null, "A9F07103", "A9F08103"],
    [1, 4, "A9F03104", "A9F04104", "A9F05104", null, "A9F07104", null],
    [1, 6, "A9F03106", "A9F04106", null, "A9F06106", "A9F07106", "A9F08106"],
    [1, 10, "A9F03110", "A9F04110", "A9F05110", "A9F06110", "A9F07110", "A9F08110"],
    [1, 13, "A9F03113", "A9F04113", null, "A9F06113", "A9F07113", null],
    [1, 16, "A9F03116", "A9F04116", "A9F05116", "A9F06116", "A9F07116", "A9F08116"],
    [1, 20, "A9F03120", "A9F04120", "A9F05120", "A9F06120", "A9F07120", null],
    [1, 25, "A9F03125", "A9F04125", "A9F05125", "A9F06125", "A9F07125", null],
    [1, 32, "A9F03132", "A9F04132", "A9F05132", "A9F06132", "A9F07132", "A9F08132"],
    [1, 40, "A9F03140", "A9F04140", null, "A9F06140", "A9F07140", null],
    [1, 50, "A9F03150", "A9F04150", null, null, "A9F07150", null],
    [1, 63, "A9F03163", "A9F04163", "A9F05163", null, "A9F07163", null],
    [2, 0.5, null, "A9F04270", "A9F05270", null, "A9F07270", null],
    [2, 1, null, "A9F04201", "A9F05201", null, "A9F07201", "A9F08201"],
    [2, 2, "A9F03202", "A9F04202", "A9F05202", null, "A9F07202", "A9F08202"],
    [2, 3, null, "A9F04203", "A9F05203", null, "A9F07203", "A9F08203"],
    [2, 4, "A9F03204", "A9F04204", "A9F05204", null, "A9F07204", "A9F08204"],
    [2, 6, "A9F03206", "A9F04206", "A9F05206", "A9F06206", "A9F07206", "A9F08206"],
    [2, 10, "A9F03210", "A9F04210", "A9F05210", "A9F06210", "A9F07210", "A9F08210"],
    [2, 13, "A9F03213", "A9F04213", "A9F05213", "A9F06213", "A9F07213", "A9F08213"],
    [2, 16, "A9F03216", "A9F04216", "A9F05216", "A9F06216", "A9F07216", "A9F08216"],
    [2, 20, "A9F03220", "A9F04220", "A9F05220", "A9F06220", "A9F07220", "A9F08220"],
    [2, 25, "A9F03225", "A9F04225", "A9F05225", "A9F06225", "A9F07225", null],
    [2, 32, "A9F03232", "A9F04232", null, "A9F06232", "A9F07232", "A9F08232"],
    [2, 40, "A9F03240", "A9F04240", "A9F05240", "A9F06240", "A9F07240", null],
    [2, 50, "A9F03250", "A9F04250", null, "A9F06250", "A9F07250", null],
    [2, 63, "A9F03263", "A9F04263", "A9F05263", "A9F06263", "A9F07263", null],
    [3, 0.5, null, "A9F04370", null, null, "A9F07370", null],
    [3, 1, null, "A9F04301", "A9F05301", null, "A9F07301", null],
    [3, 2, "A9F03302", "A9F04302", "A9F05302", null, "A9F07302", null],
    [3, 3, null, "A9F04303", null, null, "A9F07303", null],
    [3, 4, null, "A9F04304", null, null, "A9F07304", "A9F08304"],
    [3, 6, "A9F03306", "A9F04306", "A9F05306", "A9F06306", "A9F07306", "A9F08306"],
    [3, 10, "A9F03310", "A9F04310", "A9F05310", "A9F06310", "A9F07310", "A9F08310"],
    [3, 13, "A9F03313", "A9F04313", null, "A9F06313", "A9F07313", "A9F08313"],
    [3, 16, "A9F03316", "A9F04316", "A9F05316", "A9F06316", "A9F07316", "A9F08316"],
    [3, 20, "A9F03320", "A9F04320", "A9F05320", "A9F06320", "A9F07320", "A9F08320"],
    [3, 25, "A9F03325", "A9F04325", "A9F05325", "A9F06325", "A9F07325", "A9F08325"],
    [3, 32, "A9F03332", "A9F04332", "A9F05332", "A9F06332", "A9F07332", "A9F08332"],
    [3, 40, "A9F03340", "A9F04340", "A9F05340", "A9F06340", "A9F07340", "A9F08340"],
    [3, 50, "A9F03350", "A9F04350", "A9F05350", "A9F06350", "A9F07350", "A9F08350"],
    [3, 63, "A9F03363", "A9F04363", "A9F05363", "A9F06363", "A9F07363", "A9F08363"],
  ]         ;
  const germanColumns = [
    { ...ic60n, curve: "B" }, { ...ic60n, curve: "C" }, { ...ic60n, curve: "D" },
    { ...ic60h, curve: "B" }, { ...ic60h, curve: "C" }, { ...ic60h, curve: "D" },
  ]         ;

  const maCurrents = [[1.6, "72"], [2.5, "73"], [4, "04"], [6.3, "76"], [10, "10"], [12.5, "82"], [16, "16"], [25, "25"], [40, "40"]]         ;
  const c120nRows = [
    [1, 63, [40, 56, 78]], [1, 80, [41, 57, 79]], [1, 100, [42, 58, 80]], [1, 125, [43, 59, 81]],
    [2, 63, [44, 60, 82]], [2, 80, [45, 61, 83]], [2, 100, [46, 62, 84]], [2, 125, [47, 63, 85]],
    [3, 63, [48, 64, 86]], [3, 80, [49, 65, 87]], [3, 100, [50, 67, 88]], [3, 125, [51, 69, 89]],
    [4, 63, [52, 71, 90]], [4, 80, [53, 72, 91]], [4, 100, [54, 74, 92]], [4, 125, [55, 76, 93]],
  ]         ;
  const c120nFrenchVariants = [[80, 73], [100, 75], [125, 77]]         ;

  const c120hOrderStarts = [
    [18401, 18445, 18489],
    [18412, 18456, 18500],
    [18423, 18467, 18511],
    [18434, 18478, 18522],
  ]         ;
  const c120hCurrents = [63, 80, 100, 125]         ;
  const c120Curves = ["B", "C", "D"]         ;

  const schneiderBreakerCatalog                                  = [1, 2, 3, 4].flatMap(poles => {
    const { branches, terminals } = numberedBreakerPoles(poles);
    const internationalParts = orderColumns.flatMap(({ prefix, currents, ...column }) =>
      currents.map(ratedCurrentA => ({
        ...column, ratedCurrentA,
        orderCode: prefix + poles + (ratedCurrentA === 0.5 ? "70" : ratedCurrentA === 1.6 ? "72" : String(ratedCurrentA).padStart(2, "0")),
      })),
    );
    const germanParts = germanOrderRows.filter(([poleCount]) => poleCount === poles).flatMap(([, ratedCurrentA, ...codes]) =>
      codes.flatMap((orderCode, index) => orderCode === null ? [] : [{
        ...germanColumns[index], orderCode, ratedCurrentA,
        sourceUrl: germanCatalogue,
        documentRevision: "ZXPRESI9ACTI9 (June 2025), iC60 order table; terminal numbering in Acti9 v2.0 (May 2017)",
      }]),
    );
    const maParts = poles === 2 || poles === 3 ? maCurrents.map(([ratedCurrentA, suffix]) => ({
      ...ic60l, curve: "MA", ratedCurrentA, orderCode: "A9F90" + poles + suffix,
      documentRevision: "Acti9 v2.0 (May 2017), iC60L MA order table and terminal diagrams DB12830/DB12831",
    })) : [];
    const c120n = {
      series: "Acti9 C120N", icnKa: undefined, sourceUrl: acti9Catalogue,
      documentRevision: "Acti9 v2.0 (May 2017), C120N order tables and terminal diagrams",
    };
    const c120nParts = c120nRows.filter(([poleCount]) => poleCount === poles).flatMap(([, ratedCurrentA, codes]) =>
      codes.map((suffix, index) => ({ ...c120n, ratedCurrentA, curve: c120Curves[index], orderCode: "A9N183" + suffix })),
    );
    const frenchParts = poles === 4 ? c120nFrenchVariants.map(([ratedCurrentA, suffix]) => ({
      ...c120n, ratedCurrentA, curve: "C", orderCode: "A9N183" + suffix,
      documentRevision: c120n.documentRevision + " (France-only order code)",
    })) : [];
    const c120hParts = c120hOrderStarts[poles - 1].flatMap((firstCode, curveIndex) =>
      c120hCurrents.map((ratedCurrentA, currentIndex) => ({
        series: "Acti9 C120H", icnKa: 15, sourceUrl: acti9Catalogue,
        documentRevision: "Acti9 v2.0 (May 2017), C120H order table, terminal diagrams and Icn ratings",
        curve: c120Curves[curveIndex], ratedCurrentA, orderCode: "A9N" + (firstCode + currentIndex),
      })),
    );
    return [...internationalParts, ...germanParts, ...maParts, ...c120nParts, ...frenchParts, ...c120hParts].map(({ curve, orderCode, ratedCurrentA, series, icnKa, sourceUrl, documentRevision })                                => {
      return {
        id: "schneider.acti9." + orderCode.toLowerCase(), name: "Schneider Electric " + orderCode + " · " + series.replace("Acti9 ", "") + " " + poles + "P " + curve + ratedCurrentA,
        category: "Protection Devices", referencePrefix: "Q", symbolId: "breaker-acti9-" + poles + "p",
        description: series + " miniature breaker with " + poles + " mechanically linked, electrically separate switched poles.",
        terminals,
        manufacturerRecord: {
          manufacturer: "Schneider Electric", series, orderCode, sourceUrl, terminalMap: "verified",
          documentRevision,
          topology: { type: "mechanically-linked-breaker", closed: branches, open: [], auxiliaryInstalled: false },
        },
        propertiesSchema: { ratedCurrentA, curve, closed: true, ...(icnKa === undefined ? {} : { icnKa }) },
        simulationModelId: "catalog-circuit-breaker", simulationSupport: "connectivity",
        documentation: "The manual Closed setting switches all documented poles together. No instantaneous trip, time-current curve, fault-current interruption or protection coordination is simulated." + (icnKa === undefined ? " Refer to the manufacturer table for voltage-dependent breaking capacities and approvals." : " Icn is specified at 230 V phase-neutral or 400 V phase-phase as applicable under IEC/EN 60898-1."),
        standardsReferences: [...(icnKa === undefined ? [] : ["IEC/EN 60898-1"]), ...((series === k60n.series || series === k60h.series) ? [] : ["IEC/EN 60947-2"]), sourceUrl, ...(series === ic60l.series && curve !== "MA" ? ["https://download.se.com/files?p_Doc_Ref=UAM-HDOFFERCAT-HK&p_enDocType=Catalog"] : []), ...(sourceUrl === germanCatalogue ? [acti9Catalogue] : [])],
      };
    });
  });
  return [...schneiderBreakerCatalog];
})());

// src/catalog/siemens5syCatalog.ts
switchgear.push(...(() => {
  const catalogue = "https://cache.industry.siemens.com/dl/files/638/109750638/att_1134477/v1/03_MiniatureCircuitBreakers_LV10_102022_EN_202303231210577774.pdf";
  // Current codes from the 5SY4 order tables, grouped by identical pole and curve availability.
  const orderRows5sy4 = [
    { poleCodes: [1, 2, 3], curve: "A", suffix: 5, currentCodes: "01 02 03 04 05 06 08 10 13 15 16 20 25 32 40 50 63" },
    { poleCodes: [1, 2, 3], curve: "B", suffix: 6, currentCodes: "01 02 03 04 06 08 10 13 15 16 20 25 32 40 50 63 80" },
    { poleCodes: [1, 2, 3], curve: "C", suffix: 7, currentCodes: "01 02 03 04 05 06 08 10 11 13 14 15 16 18 20 25 30 32 35 40 45 50 60 63 80" },
    { poleCodes: [1, 2, 3, 4, 5, 6], curve: "D", suffix: 8, currentCodes: "01 02 03 04 05 06 08 10 13 14 15 16 20 25 32 40 50 63" },
    { poleCodes: [4, 5, 6], curve: "A", suffix: 5, currentCodes: "01 02 03 04 06 08 10 13 15 16 20 25 32 40 50 63" },
    { poleCodes: [4], curve: "B", suffix: 6, currentCodes: "06 10 13 16 20 25 32 40 50 63 80" },
    { poleCodes: [4, 5, 6], curve: "C", suffix: 7, currentCodes: "01 02 03 04 05 06 08 10 13 14 15 16 20 25 32 40 50 63 80" },
    { poleCodes: [5], curve: "B", suffix: 6, currentCodes: "04 06 10 13 15 16 20 25 32 40 50 63" },
    { poleCodes: [6], curve: "B", suffix: 6, currentCodes: "04 06 10 13 16 20 25 32 40 50 63" },
  ];
  const orderRows5sy6 = [
    { poleCodes: [1], curve: "B", suffix: 6, currentCodes: "02 04 06 10 13 16 20 25 32 40 50 63" },
    { poleCodes: [1, 2, 3], curve: "C", suffix: 7, currentCodes: "01 02 03 04 05 06 08 10 11 13 14 15 16 18 20 25 30 32 40 50 63" },
    { poleCodes: [2, 3, 4, 5, 6], curve: "B", suffix: 6, currentCodes: "06 10 13 16 20 25 32 40 50 63" },
    { poleCodes: [4, 5, 6], curve: "C", suffix: 7, currentCodes: "01 02 03 04 05 06 08 10 13 14 15 16 20 25 32 40 50 63" },
  ];
  const orderRows5sy7 = [
    { poleCodes: [1, 2, 3, 4, 5, 6], curve: "B", suffix: 6, currentCodes: "06 10 13 16 20 25 32 40 50 63" },
    { poleCodes: [1, 2, 3, 4, 5, 6], curve: "C", suffix: 7, currentCodes: "01 02 03 04 05 06 08 10 13 14 15 16 20 25 32 40 50 63" },
    { poleCodes: [1, 2, 3, 4, 5, 6], curve: "D", suffix: 8, currentCodes: "01 02 03 04 05 06 08 10 13 14 15 16 20 25 32 40 50 63" },
  ];
  const orderRows5sy8 = [
    { poleCodes: [1, 2, 3, 4, 5, 6], curve: "C", suffix: 7, currentCodes: "01 02 03 04 05 06 08 10 13 14 15 16 20 25 32 40 50 63" },
    { poleCodes: [1, 2, 3, 4, 5, 6], curve: "D", suffix: 8, currentCodes: "01 02 03 04 05 06 08 10 13 14 15 16 20 25 32 40 50 63" },
  ];
  const orderRows5sy5 = [
    { poleCodes: [1, 2], curve: "B", suffix: 6, currentCodes: "02 04 06 08 10 13 16 20 25 32 40 50 63" },
    { poleCodes: [1, 2, 4], curve: "C", suffix: 7, currentCodes: "01 02 03 04 05 06 08 10 13 14 15 16 20 25 32 40 50 63" },
    { poleCodes: [4], curve: "B", suffix: 6, currentCodes: "06 10 13 16 20 25 32 40 50 63" },
  ];
  const dcPolarityLabels = ["1 (−)", "2 (+)", "3 (+)", "4 (−)", "5 (−)", "6 (+)", "7 (+)", "8 (−)"];
  const dcInstallationGuide = "https://cache.industry.siemens.com/dl/files/792/45302792/att_1130140/v1/MAN_L1V30917375-01_de_de-DE.pdf";
  const specialCurrentCodes                         = { "05": 0.5, "11": 5, "14": 0.3, "15": 1.6, "18": 15 };

  function createSiemens5syCatalog(family                                            , icnKa        , orderRows                      )                                  {
    return [1, 2, 3, 4, 5, 6].flatMap(poleCode => {
      const switchedNeutral = poleCode >= 5;
      const protectedPoles = poleCode === 5 ? 1 : poleCode === 6 ? 3 : poleCode;
      const poles = protectedPoles + Number(switchedNeutral);
      const { branches, terminals } = numberedBreakerPoles(poles);
      const neutralTerminals = switchedNeutral ? branches.at(-1)  : [];
      const polarized = family === "5SY5";
      const labeledTerminals = terminals.map((terminal, index) => {
        if (polarized) return { ...terminal, label: dcPolarityLabels[index] };
        return neutralTerminals.includes(terminal.id) ? { ...terminal, label: "N" } : terminal;
      });
      const voltageRating = poleCode === 1 ? "230/400 VAC" : poleCode === 5 ? "230 VAC" : "400 VAC";
      return orderRows.filter(row => row.poleCodes.includes(poleCode)).flatMap(({ curve, suffix, currentCodes }) =>
        currentCodes.split(" ").map((currentCode)                                => {
          const orderCode = family + poleCode + currentCode + "-" + suffix;
          const ratedCurrentA = specialCurrentCodes[currentCode] ?? Number(currentCode);
          return {
            id: "siemens." + orderCode.toLowerCase(),
            name: "Siemens " + orderCode + " · SENTRON " + family,
            category: "Protection Devices", referencePrefix: "Q", symbolId: "breaker-acti9-" + poles + (switchedNeutral ? "pn" : "p"),
            description: "SENTRON " + family + " miniature circuit breaker with " + protectedPoles + " protected pole(s)" + (switchedNeutral ? " and a switched neutral." : "."),
            terminals: labeledTerminals,
            manufacturerRecord: {
              manufacturer: "Siemens", series: "SENTRON " + family, orderCode, sourceUrl: catalogue, terminalMap: "verified",
              documentRevision: "Siemens LV 10 (10/2022), " + family + " selection tables and circuit diagrams",
              topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles, neutralTerminals },
            },
            propertiesSchema: { ratedCurrentA, curve, voltageRating, icnKa, switchedNeutral, ...(polarized ? { dcVoltageRating: String(poles * 220) + " VDC" + (poles > 1 ? " with poles in series" : ""), polaritySensitive: true } : {}), closed: true },
            simulationModelId: "catalog-circuit-breaker", simulationSupport: "connectivity",
            documentation: "Manual switching controls the linked contacts. The documented Icn rating applies under IEC/EN 60898-1. Overcurrent timing and protection coordination are outside simulation scope." + (polarized ? " Follow the Siemens polarity diagram for DC operation. The manual contact simulation omits polarity validation." : ""),
            standardsReferences: ["IEC/EN 60898-1", catalogue, ...(polarized ? [dcInstallationGuide] : [])],
          };
        }),
      );
    });
  }

  const siemens5sy4Catalog = createSiemens5syCatalog("5SY4", 10, orderRows5sy4);
  const siemens5sy6Catalog = createSiemens5syCatalog("5SY6", 6, orderRows5sy6);

  const siemens5sy7Catalog = createSiemens5syCatalog("5SY7", 15, orderRows5sy7);

  const siemens5sy8Catalog = createSiemens5syCatalog("5SY8", 25, orderRows5sy8);

  const siemens5sy5Catalog = createSiemens5syCatalog("5SY5", 10, orderRows5sy5);
  return [...siemens5sy4Catalog, ...siemens5sy6Catalog, ...siemens5sy7Catalog, ...siemens5sy8Catalog, ...siemens5sy5Catalog];
})());

// src/catalog/siemens5slCatalog.ts
switchgear.push(...(() => {
  const catalogue = "https://cache.industry.siemens.com/dl/files/638/109750638/att_1134477/v1/03_MiniatureCircuitBreakers_LV10_102022_EN_202303231210577774.pdf";
  const terminalDiagrams = "https://cache.industry.siemens.com/dl/files/094/82454094/att_28639/v1/04_pi_5sl4miniaturecircuitbreakers_en_3125.pdf";
  const poleVariants = [
    { code: 1, protectedPoles: 1, switchedNeutral: false, voltageRating: "230/400 VAC" },
    { code: 2, protectedPoles: 2, switchedNeutral: false, voltageRating: "400 VAC" },
    { code: 3, protectedPoles: 3, switchedNeutral: false, voltageRating: "400 VAC" },
    { code: 4, protectedPoles: 4, switchedNeutral: false, voltageRating: "400 VAC" },
    { code: 5, protectedPoles: 1, switchedNeutral: true, voltageRating: "230 VAC" },
    { code: 6, protectedPoles: 3, switchedNeutral: true, voltageRating: "400 VAC" },
  ]         ;
  const standardCurrents = [1, 2, 3, 4, 6, 8, 10, 13, 16, 20, 25, 32, 40, 50, 63];
  const wholeAmpOrderRows = standardCurrents.map(ratedCurrentA => ({
    ratedCurrentA, code: String(ratedCurrentA).padStart(2, "0"), curves: ["B", "C", "D"]         ,
  }));
  const fractionalOrderRows = [
    { ratedCurrentA: 0.3, code: "14", curves: ["C", "D"] },
    { ratedCurrentA: 0.5, code: "05", curves: ["C", "D"] },
    { ratedCurrentA: 1.6, code: "15", curves: ["C", "D"] },
  ]         ;
  const curveCodes = { B: 6, C: 7, D: 8 }         ;

  const bCurve5sl6Currents = [6, 10, 13, 16, 20, 25, 32, 40, 50, 63];

  const sl3CodeTable                                                          = {
    1: { B: "06 10 13 16 20 25 32 40 50 63", C: "01 02 03 04 05 06 08 10 13 14 15 16 20 25 32 40 50 63", D: "" },
    2: { B: "06 10 13 16 20 25 32 40 50 63", C: "01 02 03 04 05 06 08 10 13 14 15 16 20 25 32 40 50 63", D: "" },
    3: { B: "06 10 16 20 25 32 40 50 63", C: "01 02 03 04 06 10 16 20 25 32 40 50 63", D: "" },
    4: { B: "", C: "01 02 03 04 06 10 13 16 20 25 32 40 50 63", D: "" },
    5: { B: "06 10 13 16 20 25 32 40 50 63", C: "01 02 03 04 05 06 08 10 13 14 15 16 20 25 32 40 50 63", D: "" },
    6: { B: "06 10 13 16 20 25 32 40 50 63", C: "01 02 03 04 06 08 10 13 16 20 25 32 40 50 63", D: "" },
  };

  function sentronBreakerCatalog(family                          , icnKa        , diagrams        )                                  {
    return poleVariants.flatMap(variant => {
      const { protectedPoles, switchedNeutral, voltageRating } = variant;
      const poles = protectedPoles + Number(switchedNeutral);
      const { branches, terminals } = numberedBreakerPoles(poles);
      const neutralTerminals = switchedNeutral ? branches.at(-1)  : [];
      const labeledTerminals = terminals.map(terminal => {
        if (!neutralTerminals.includes(terminal.id)) return terminal;
        const label = family === "5SL3" && protectedPoles === 1 ? (terminal.id.endsWith("-in") ? "1 N" : "2 N") : "N";
        return { ...terminal, label };
      });
      return [...wholeAmpOrderRows, ...fractionalOrderRows].flatMap(({ ratedCurrentA, code, curves }) =>
        curves.filter(curve => family === "5SL3" ? sl3CodeTable[variant.code][curve].split(" ").includes(code) : family === "5SL4" || curve === "C" || (curve === "B" && (
          bCurve5sl6Currents.includes(ratedCurrentA) || (variant.code === 1 && (ratedCurrentA === 2 || ratedCurrentA === 4))
        ))).map((curve)                                => {
          const orderCode = family + variant.code + code + "-" + curveCodes[curve];
          return {
            id: "siemens." + orderCode.toLowerCase(),
            name: "Siemens " + orderCode + " · SENTRON " + family,
            category: "Protection Devices", referencePrefix: "Q",
            symbolId: "breaker-acti9-" + poles + (switchedNeutral ? "pn" : "p"),
            description: "SENTRON miniature circuit breaker with " + protectedPoles + " protected pole(s)" + (switchedNeutral ? " and a switched neutral." : "."),
            terminals: labeledTerminals,
            manufacturerRecord: {
              manufacturer: "Siemens", series: "SENTRON " + family, orderCode, sourceUrl: catalogue, terminalMap: "verified",
              documentRevision: "Siemens LV 10 (10/2022), " + family + " selection and ordering tables and circuit-symbol diagrams",
              topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles, neutralTerminals },
            },
            propertiesSchema: { ratedCurrentA, curve, voltageRating, icnKa, switchedNeutral, closed: true },
            simulationModelId: "catalog-circuit-breaker", simulationSupport: "connectivity",
            documentation: "Manual switching opens and closes the mechanically linked contacts. The published IEC/EN 60898-1 Icn applies at the specified AC voltage. Overcurrent tripping and protection coordination are outside simulation scope.",
            standardsReferences: ["IEC/EN 60898-1", ...new Set([catalogue, diagrams])],
          };
        }),
      );
    });
  }

  const siemens5sl4Catalog = sentronBreakerCatalog("5SL4", 10, terminalDiagrams);
  const siemens5sl6Catalog = sentronBreakerCatalog("5SL6", 6, catalogue);

  const siemens5sl3Catalog = sentronBreakerCatalog("5SL3", 4.5, catalogue);
  return [...siemens5sl4Catalog, ...siemens5sl6Catalog, ...siemens5sl3Catalog];
})());

// src/catalog/abbSd200Catalog.ts
switchgear.push(...(() => {
  const catalogue = "https://library.e.abb.com/public/eae49ddf63fe4ee69ee9f8f5fa0f93dd/A_ELSB_Cat_2022_06_Command%20and%20signaling.pdf";

  const abbSd200Catalog                                  = [1, 2, 3, 4].flatMap(poles => {
    const { branches, terminals } = numberedBreakerPoles(poles);
    const physicalTerminals = terminals.map((terminal, index) => ({
      ...terminal,
      label: (index % 2 === 0 ? "Upper " : "Lower ") + (Math.floor(index / 2) + 1),
    }));
    return [16, 25, 32, 40, 50, 63].map((ratedCurrentA)                                => {
      const orderCode = "2CDD28" + poles + "101R" + String(ratedCurrentA).padStart(4, "0");
      return {
        id: "abb." + orderCode.toLowerCase(),
        name: "ABB SD20" + poles + "/" + ratedCurrentA + " · " + orderCode,
        category: "Protection Devices",
        referencePrefix: "Q",
        symbolId: "switch-disconnector-" + poles + "p",
        description: "ABB SD200 switch-disconnector with cylinder-lift terminals.",
        terminals: physicalTerminals,
        manufacturerRecord: {
          manufacturer: "ABB", series: "SD200", orderCode, sourceUrl: catalogue, terminalMap: "verified",
          documentRevision: "ABB Electrical Installation Solutions 2022, SD200 ordering and terminal construction",
          topology: { type: "mechanically-linked-disconnector", closed: branches, open: [] },
        },
        propertiesSchema: { ratedCurrentA, acVoltageRating: poles === 1 ? "253 VAC" : "440 VAC", closed: true },
        simulationModelId: "catalog-circuit-breaker",
        simulationSupport: "connectivity",
        documentation: "Each CAD anchor represents one upper or lower cylinder-lift terminal. The openings on each terminal share its electrical connection. Simulation models manual continuity.",
        standardsReferences: ["IEC/EN 60947-3", catalogue],
      };
    });
  });
  return [...abbSd200Catalog];
})());

// src/catalog/abbSh200Catalog.ts
switchgear.push(...(() => {
  const catalogue = "https://library.e.abb.com/public/77f52e04788f48178b16e42387d989fb/9AKK107991A9809_en_F_Compact%20Home%20Catalogue%202026%20%28PDF%29%20_EN_.pdf";
  const sh204c1Ordering = "https://library.e.abb.com/public/9fe844bb40a64592bbb20dd86c1d819f/Resheniya-dlya-electrosnabzheniya.pdf";
  const wiring = "https://library.e.abb.com/public/d751eb4df7cdb9d5c1256f5000348ca4/2CSC400003B0201.pdf";
  const configurations = [
    ...[1, 2, 3, 4].map(protectedPoles => ({ protectedPoles, switchedNeutral: false })),
    ...[1, 3].map(protectedPoles => ({ protectedPoles, switchedNeutral: true })),
  ];
  const cAndDCurrents = [0.5, 1, 1.6, 2, 3, 4, 6, 8, 10, 13, 16, 20, 25, 32, 40, 50, 63];
  const curves = [
    { curve: "B", suffix: "5", currents: [6, 10, 13, 16, 20, 25, 32, 40, 50, 63] },
    { curve: "C", suffix: "4", currents: cAndDCurrents },
  ];

  function createAbbSh200Catalog(series                                          )                                  {
    const { prefix, modelSuffix, icnKa } = {
      SH200: { prefix: "2CDS21", modelSuffix: "", icnKa: 6 },
      SH200L: { prefix: "2CDS24", modelSuffix: "L", icnKa: 4.5 },
      SH200T: { prefix: "2CDS23", modelSuffix: "T", icnKa: 3 },
      SH200M: { prefix: "2CDS27", modelSuffix: "M", icnKa: 10 },
    }[series];
    const allCurves = [...curves, { curve: "D", suffix: "1", currents: cAndDCurrents }];
    const availableCurves = series === "SH200M" ? allCurves.filter(({ curve }) => curve !== "B")
      : series === "SH200" ? allCurves : curves;
    const standardPoleCode = series === "SH200M" ? "011R" : "001R";
    const neutralPoleCode = series === "SH200M" ? "113R" : "103R";
    return configurations.flatMap(({ protectedPoles, switchedNeutral }) => {
      const poles = protectedPoles + Number(switchedNeutral);
      const { branches, terminals } = numberedBreakerPoles(poles);
      const neutralTerminals = switchedNeutral ? branches.at(-1)  : [];
      const physicalTerminals = terminals.map(terminal =>
        neutralTerminals.includes(terminal.id) ? { ...terminal, label: terminal.label + "N" } : terminal,
      );
      return availableCurves.flatMap(({ curve, suffix, currents }) => currents.map((ratedCurrentA)                                => {
        const currentCode = ratedCurrentA === 0.5 ? "098" : ratedCurrentA === 1.6 ? "097" : String(ratedCurrentA).padStart(3, "0");
        const orderCode = prefix + protectedPoles + (switchedNeutral ? neutralPoleCode : standardPoleCode) + currentCode + suffix;
        const model = "SH20" + protectedPoles + modelSuffix + "-" + curve + ratedCurrentA + (switchedNeutral ? "NA" : "");
        return {
          id: "abb." + orderCode.toLowerCase(),
          name: "ABB " + model + " · " + orderCode,
          category: "Protection Devices",
          referencePrefix: "Q",
          symbolId: "breaker-acti9-" + poles + (switchedNeutral ? "pn" : "p"),
          description: "ABB Compact Home " + series + " miniature circuit breaker.",
          terminals: physicalTerminals,
          manufacturerRecord: {
            manufacturer: "ABB", series, orderCode, sourceUrl: catalogue, terminalMap: "verified",
            documentRevision: "ABB Compact Home catalogue 9AKK107991A9809 Rev F, " + curve + " ordering table; 2CSC400003B0201 terminal diagrams",
            topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles, ...(switchedNeutral ? { neutralTerminals } : {}) },
          },
          propertiesSchema: { ratedCurrentA, curve, icnKa, ...(switchedNeutral ? { switchedNeutral } : {}), closed: true },
          simulationModelId: "catalog-circuit-breaker",
          simulationSupport: "connectivity",
          documentation: "The Closed setting controls linked contact continuity, including the switched neutral on NA variants. Protection trip curves are outside the simulation scope.",
          standardsReferences: ["IEC/EN 60898-1", catalogue, wiring, ...(model === "SH204-C1" ? [sh204c1Ordering] : [])],
        };
      }));  });
  }

  const abbSh200lCatalog = createAbbSh200Catalog("SH200L");
  const abbSh200Catalog = createAbbSh200Catalog("SH200");
  const abbSh200tCatalog = createAbbSh200Catalog("SH200T");
  const abbSh200mCatalog = createAbbSh200Catalog("SH200M");
  return [...abbSh200lCatalog, ...abbSh200Catalog, ...abbSh200tCatalog, ...abbSh200mCatalog];
})());

// src/catalog/abbSn201Catalog.ts
switchgear.push(...(() => {
  const catalogue = "https://library.e.abb.com/public/141f1171b4184f8796b341db8db8d3a7/2CSC402001B0201.pdf";
  const leftCatalogue = "https://library.e.abb.com/public/651c92f9a1dc4d51bd066b50ccdadb56/1TXH000221C0303_Lessentiel_tableautier.pdf";
  const orders = [
    { series: "SN201L", prefix: "2CSS245101", icnKa: 4.5, curve: "B", suffix: "5", currents: [2, 4, 6, 10, 16, 20, 25, 32, 40] },
    { series: "SN201L", prefix: "2CSS245101", icnKa: 4.5, curve: "C", suffix: "4", currents: [2, 4, 6, 10, 16, 20, 25, 32, 40] },
    { series: "SN201", prefix: "2CSS255101", icnKa: 6, curve: "B", suffix: "5", currents: [6, 10, 16, 20, 25, 32, 40] },
    { series: "SN201", prefix: "2CSS255101", icnKa: 6, curve: "C", suffix: "4", currents: [2, 4, 6, 10, 13, 16, 20, 25, 32, 40] },
    { series: "SN201", prefix: "2CSS255101", icnKa: 6, curve: "D", suffix: "1", currents: [6, 10, 16, 20, 25, 32, 40] },
    { series: "SN201M", prefix: "2CSS275101", icnKa: 10, curve: "B", suffix: "5", currents: [6, 10, 16, 20, 25, 32, 40] },
    { series: "SN201M", prefix: "2CSS275101", icnKa: 10, curve: "C", suffix: "4", currents: [2, 4, 6, 10, 16, 20, 25, 32, 40] },
  ];
  const leftOrders = [
    { series: "SN201L", prefix: "2CSS245102", icnKa: 4.5, curve: "C", suffix: "4", currents: [2, 6, 10, 16, 20, 25, 32] },
    { series: "SN201", prefix: "2CSS255102", icnKa: 6, curve: "C", suffix: "4", currents: [2, 6, 10, 16, 20, 25, 32] },
    { series: "SN201", prefix: "2CSS255102", icnKa: 6, curve: "D", suffix: "1", currents: [10, 16, 20, 25, 32, 40] },
  ];
  const { branches, terminals } = numberedBreakerPoles(2);

  const abbSn201Catalog                                  = [
    ...orders.map(order => ({ ...order, neutralSide: "right", sourceUrl: catalogue })),
    ...leftOrders.map(order => ({ ...order, neutralSide: "left", sourceUrl: leftCatalogue })),
  ].flatMap(({ series, prefix, icnKa, curve, suffix, currents, neutralSide, sourceUrl }) => {
    const neutralOnLeft = neutralSide === "left";
    const neutralTerminals = branches[neutralOnLeft ? 0 : 1];
    const physicalTerminals = terminals.map((terminal, index) => ({
      ...terminal,
      label: neutralTerminals.includes(terminal.id) ? "N" : String(index % 2 + 1),
    }));
    return currents.map((ratedCurrentA)                                => {
      const orderCode = prefix + "R" + String(ratedCurrentA).padStart(3, "0") + suffix;
      return {
        id: "abb." + orderCode.toLowerCase(),
        name: "ABB " + series + "-" + curve + ratedCurrentA + (neutralOnLeft ? "-L" : "") + " · " + orderCode,
        category: "Protection Devices",
        referencePrefix: "Q",
        symbolId: "breaker-acti9-2pn",
        description: "ABB compact one-module miniature circuit breaker with a protected line pole and switched neutral.",
        terminals: physicalTerminals,
        manufacturerRecord: {
          manufacturer: "ABB", series, orderCode, sourceUrl, terminalMap: "verified",
          documentRevision: neutralOnLeft ? "ABB 1TXH000221C0303, SN201 left-neutral order data" : "ABB 2CSC402001B0201, SN201 ordering tables and 1+N diagrams",
          topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles: 1, neutralTerminals },
        },
        propertiesSchema: { ratedCurrentA, curve, icnKa, switchedNeutral: true, neutralSide, closed: true },
        simulationModelId: "catalog-circuit-breaker",
        simulationSupport: "connectivity",
        documentation: "The neutral switches with the line pole. Simulation represents manual contact continuity.",
        standardsReferences: ["IEC/EN 60898-1", sourceUrl],
      };
    });
  });
  return [...abbSn201Catalog];
})());

// src/catalog/siemens5sp4Catalog.ts
switchgear.push(...(() => {
  const catalogue = "https://cache.industry.siemens.com/dl/files/638/109750638/att_1134477/v1/03_MiniatureCircuitBreakers_LV10_102022_EN_202303231210577774.pdf";
  const orderRows = [
    { ratedCurrentA: 80, code: "80", curves: ["B", "C", "D"] },
    { ratedCurrentA: 100, code: "91", curves: ["B", "C", "D"] },
    { ratedCurrentA: 125, code: "92", curves: ["B", "C"] },
  ]         ;
  const suffixes = { B: 6, C: 7, D: 8 };

  const siemens5sp4Catalog                                  = [1, 2, 3, 4].flatMap(poles => {
    const { branches, terminals } = numberedBreakerPoles(poles);
    return orderRows.flatMap(({ ratedCurrentA, code, curves }) => curves.map((curve)                                => {
      const orderCode = "5SP4" + poles + code + "-" + suffixes[curve];
      return {
        id: "siemens." + orderCode.toLowerCase(),
        name: "Siemens " + orderCode + " · SENTRON 5SP4",
        category: "Protection Devices", referencePrefix: "Q", symbolId: "breaker-acti9-" + poles + "p",
        description: "SENTRON 5SP4 high-current miniature breaker, " + poles + "P.",
        terminals,
        manufacturerRecord: {
          manufacturer: "Siemens", series: "SENTRON 5SP4", orderCode, sourceUrl: catalogue, terminalMap: "verified",
          documentRevision: "Siemens LV 10 (10/2022), 5SP4 selection tables and terminal diagrams",
          topology: { type: "mechanically-linked-breaker", closed: branches, open: [], protectedPoles: poles },
        },
        propertiesSchema: { ratedCurrentA, curve, voltageRating: poles === 1 ? "230/400 VAC" : "400 VAC", icnKa: 10, closed: true },
        simulationModelId: "catalog-circuit-breaker", simulationSupport: "connectivity",
        documentation: "The Closed setting controls the linked contacts. The catalog Icn is the IEC/EN 60898-1 rating. Simulation covers manual switching continuity.",
        standardsReferences: ["IEC/EN 60898-1", catalogue],
      };
    }));
  });
  return [...siemens5sp4Catalog];
})());
