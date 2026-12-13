// adigunEplanAI @ 08de2baef08e1284926c29277797a1ce6fe83ec3; catalog.ts assignments and original eplan-symbols.js artwork.
// adigunEplanAI catalog.ts @ b28eb02ab9dd15625f929ef5dbc4e6089f4bdf94, source-reviewed terminal assignments.
export const eplanFeedThrough=[
  {id:'phoenix-3004362',order:'3004362',name:'UK 5 N',reviewedOn:'2026-11-02',
    source:'https://www.phoenixcontact.com/en-us/products/feed-through-terminal-block-uk-5-n-3004362',
    ratings:{nominalVoltageV:800,nominalCurrentA:32,ratedCrossSectionMm2:4,minimumCrossSectionMm2:.2,maximumCrossSectionMm2:6,connectionMethod:'screw',connections:2}},
  {id:'phoenix-3044076',order:'3044076',name:'UT 2,5',reviewedOn:'2026-11-03',
    source:'https://www.phoenixcontact.com/en-us/products/feed-through-terminal-block-ut-25-3044076',
    ratings:{nominalVoltageV:1000,nominalCurrentA:24,ratedCrossSectionMm2:2.5,minimumCrossSectionMm2:.14,maximumCrossSectionMm2:4,
      connectionMethod:'screw',connections:2,sectionRangeBasis:'Unprepared rigid or flexible conductors; ferrule ranges differ'},
    dimensionsMm:{width:5.2,height:47.7,depth:46.9},mountedDepthsMm:{'NS 35/7.5':47.5,'NS 35/15':55}}
];
export const eplanParts = [
  {"id":"wago-750-1405","name":"16-channel digital input; 24 VDC; 3 ms","manufacturer":"WAGO","model":"750-1405","category":"automation","datasheet":"https://wago.partcommunity.com/3d-cad-models/750-1405-16-channel-digital-input-module-dc-24-v-positive-switching-wago?info=wago%2Fpg15%2Fserie750%2F0750-1405_0999-0962.prj","ratings":{"channels":{"value":16.0},"fieldVoltageV":{"value":24.0},"inputFilterMs":{"value":3.0},"inputCharacteristic":{"value":"high-side switching"}},"symbol":{"id":"library-digital-input-sixteen","view":"schematic","unit":"mm","width":72,"height":136,"artwork":[{"kind":"line","from":{"x":-28,"y":-64},"to":{"x":28,"y":-64}},{"kind":"line","from":{"x":28,"y":-64},"to":{"x":28,"y":64}},{"kind":"line","from":{"x":28,"y":64},"to":{"x":-28,"y":64}},{"kind":"line","from":{"x":-28,"y":64},"to":{"x":-28,"y":-64}},{"kind":"line","from":{"x":-36,"y":-60},"to":{"x":-28,"y":-60}},{"kind":"line","from":{"x":-36,"y":60},"to":{"x":-28,"y":60}},{"kind":"line","from":{"x":-36,"y":-48},"to":{"x":-28,"y":-48}},{"kind":"line","from":{"x":-24,"y":-49.5},"to":{"x":-24,"y":-46.5}},{"kind":"line","from":{"x":-24,"y":-46.5},"to":{"x":-20,"y":-48}},{"kind":"line","from":{"x":-20,"y":-48},"to":{"x":-24,"y":-49.5}},{"kind":"line","from":{"x":-20,"y":-48},"to":{"x":-4,"y":-48}},{"kind":"line","from":{"x":-36,"y":-41.6},"to":{"x":-28,"y":-41.6}},{"kind":"line","from":{"x":-24,"y":-43.1},"to":{"x":-24,"y":-40.1}},{"kind":"line","from":{"x":-24,"y":-40.1},"to":{"x":-20,"y":-41.6}},{"kind":"line","from":{"x":-20,"y":-41.6},"to":{"x":-24,"y":-43.1}},{"kind":"line","from":{"x":-20,"y":-41.6},"to":{"x":-4,"y":-41.6}},{"kind":"line","from":{"x":-36,"y":-35.2},"to":{"x":-28,"y":-35.2}},{"kind":"line","from":{"x":-24,"y":-36.7},"to":{"x":-24,"y":-33.7}},{"kind":"line","from":{"x":-24,"y":-33.7},"to":{"x":-20,"y":-35.2}},{"kind":"line","from":{"x":-20,"y":-35.2},"to":{"x":-24,"y":-36.7}},{"kind":"line","from":{"x":-20,"y":-35.2},"to":{"x":-4,"y":-35.2}},{"kind":"line","from":{"x":-36,"y":-28.799999999999997},"to":{"x":-28,"y":-28.799999999999997}},{"kind":"line","from":{"x":-24,"y":-30.299999999999997},"to":{"x":-24,"y":-27.299999999999997}},{"kind":"line","from":{"x":-24,"y":-27.299999999999997},"to":{"x":-20,"y":-28.799999999999997}},{"kind":"line","from":{"x":-20,"y":-28.799999999999997},"to":{"x":-24,"y":-30.299999999999997}},{"kind":"line","from":{"x":-20,"y":-28.799999999999997},"to":{"x":-4,"y":-28.799999999999997}},{"kind":"line","from":{"x":-36,"y":-22.4},"to":{"x":-28,"y":-22.4}},{"kind":"line","from":{"x":-24,"y":-23.9},"to":{"x":-24,"y":-20.9}},{"kind":"line","from":{"x":-24,"y":-20.9},"to":{"x":-20,"y":-22.4}},{"kind":"line","from":{"x":-20,"y":-22.4},"to":{"x":-24,"y":-23.9}},{"kind":"line","from":{"x":-20,"y":-22.4},"to":{"x":-4,"y":-22.4}},{"kind":"line","from":{"x":-36,"y":-16},"to":{"x":-28,"y":-16}},{"kind":"line","from":{"x":-24,"y":-17.5},"to":{"x":-24,"y":-14.5}},{"kind":"line","from":{"x":-24,"y":-14.5},"to":{"x":-20,"y":-16}},{"kind":"line","from":{"x":-20,"y":-16},"to":{"x":-24,"y":-17.5}},{"kind":"line","from":{"x":-20,"y":-16},"to":{"x":-4,"y":-16}},{"kind":"line","from":{"x":-36,"y":-9.599999999999994},"to":{"x":-28,"y":-9.599999999999994}},{"kind":"line","from":{"x":-24,"y":-11.099999999999994},"to":{"x":-24,"y":-8.099999999999994}},{"kind":"line","from":{"x":-24,"y":-8.099999999999994},"to":{"x":-20,"y":-9.599999999999994}},{"kind":"line","from":{"x":-20,"y":-9.599999999999994},"to":{"x":-24,"y":-11.099999999999994}},{"kind":"line","from":{"x":-20,"y":-9.599999999999994},"to":{"x":-4,"y":-9.599999999999994}},{"kind":"line","from":{"x":-36,"y":-3.1999999999999957},"to":{"x":-28,"y":-3.1999999999999957}},{"kind":"line","from":{"x":-24,"y":-4.699999999999996},"to":{"x":-24,"y":-1.6999999999999957}},{"kind":"line","from":{"x":-24,"y":-1.6999999999999957},"to":{"x":-20,"y":-3.1999999999999957}},{"kind":"line","from":{"x":-20,"y":-3.1999999999999957},"to":{"x":-24,"y":-4.699999999999996}},{"kind":"line","from":{"x":-20,"y":-3.1999999999999957},"to":{"x":-4,"y":-3.1999999999999957}},{"kind":"line","from":{"x":-36,"y":3.200000000000003},"to":{"x":-28,"y":3.200000000000003}},{"kind":"line","from":{"x":-24,"y":1.7000000000000028},"to":{"x":-24,"y":4.700000000000003}},{"kind":"line","from":{"x":-24,"y":4.700000000000003},"to":{"x":-20,"y":3.200000000000003}},{"kind":"line","from":{"x":-20,"y":3.200000000000003},"to":{"x":-24,"y":1.7000000000000028}},{"kind":"line","from":{"x":-20,"y":3.200000000000003},"to":{"x":-4,"y":3.200000000000003}},{"kind":"line","from":{"x":-36,"y":9.600000000000001},"to":{"x":-28,"y":9.600000000000001}},{"kind":"line","from":{"x":-24,"y":8.100000000000001},"to":{"x":-24,"y":11.100000000000001}},{"kind":"line","from":{"x":-24,"y":11.100000000000001},"to":{"x":-20,"y":9.600000000000001}},{"kind":"line","from":{"x":-20,"y":9.600000000000001},"to":{"x":-24,"y":8.100000000000001}},{"kind":"line","from":{"x":-20,"y":9.600000000000001},"to":{"x":-4,"y":9.600000000000001}},{"kind":"line","from":{"x":-36,"y":16},"to":{"x":-28,"y":16}},{"kind":"line","from":{"x":-24,"y":14.5},"to":{"x":-24,"y":17.5}},{"kind":"line","from":{"x":-24,"y":17.5},"to":{"x":-20,"y":16}},{"kind":"line","from":{"x":-20,"y":16},"to":{"x":-24,"y":14.5}},{"kind":"line","from":{"x":-20,"y":16},"to":{"x":-4,"y":16}},{"kind":"line","from":{"x":-36,"y":22.400000000000006},"to":{"x":-28,"y":22.400000000000006}},{"kind":"line","from":{"x":-24,"y":20.900000000000006},"to":{"x":-24,"y":23.900000000000006}},{"kind":"line","from":{"x":-24,"y":23.900000000000006},"to":{"x":-20,"y":22.400000000000006}},{"kind":"line","from":{"x":-20,"y":22.400000000000006},"to":{"x":-24,"y":20.900000000000006}},{"kind":"line","from":{"x":-20,"y":22.400000000000006},"to":{"x":-4,"y":22.400000000000006}},{"kind":"line","from":{"x":-36,"y":28.80000000000001},"to":{"x":-28,"y":28.80000000000001}},{"kind":"line","from":{"x":-24,"y":27.30000000000001},"to":{"x":-24,"y":30.30000000000001}},{"kind":"line","from":{"x":-24,"y":30.30000000000001},"to":{"x":-20,"y":28.80000000000001}},{"kind":"line","from":{"x":-20,"y":28.80000000000001},"to":{"x":-24,"y":27.30000000000001}},{"kind":"line","from":{"x":-20,"y":28.80000000000001},"to":{"x":-4,"y":28.80000000000001}},{"kind":"line","from":{"x":-36,"y":35.2},"to":{"x":-28,"y":35.2}},{"kind":"line","from":{"x":-24,"y":33.7},"to":{"x":-24,"y":36.7}},{"kind":"line","from":{"x":-24,"y":36.7},"to":{"x":-20,"y":35.2}},{"kind":"line","from":{"x":-20,"y":35.2},"to":{"x":-24,"y":33.7}},{"kind":"line","from":{"x":-20,"y":35.2},"to":{"x":-4,"y":35.2}},{"kind":"line","from":{"x":-36,"y":41.60000000000001},"to":{"x":-28,"y":41.60000000000001}},{"kind":"line","from":{"x":-24,"y":40.10000000000001},"to":{"x":-24,"y":43.10000000000001}},{"kind":"line","from":{"x":-24,"y":43.10000000000001},"to":{"x":-20,"y":41.60000000000001}},{"kind":"line","from":{"x":-20,"y":41.60000000000001},"to":{"x":-24,"y":40.10000000000001}},{"kind":"line","from":{"x":-20,"y":41.60000000000001},"to":{"x":-4,"y":41.60000000000001}},{"kind":"line","from":{"x":-36,"y":48},"to":{"x":-28,"y":48}},{"kind":"line","from":{"x":-24,"y":46.5},"to":{"x":-24,"y":49.5}},{"kind":"line","from":{"x":-24,"y":49.5},"to":{"x":-20,"y":48}},{"kind":"line","from":{"x":-20,"y":48},"to":{"x":-24,"y":46.5}},{"kind":"line","from":{"x":-20,"y":48},"to":{"x":-4,"y":48}}],"pins":[{"id":"supply","localNumber":"supply","name":"supply","x":-36,"y":-60,"electricalType":"control","connectionType":"schematic"},{"id":"common","localNumber":"common","name":"common","x":-36,"y":60,"electricalType":"control","connectionType":"schematic"},{"id":"IN0","localNumber":"IN0","name":"IN0","x":-36,"y":-48,"electricalType":"signal","connectionType":"schematic"},{"id":"IN1","localNumber":"IN1","name":"IN1","x":-36,"y":-41.6,"electricalType":"signal","connectionType":"schematic"},{"id":"IN2","localNumber":"IN2","name":"IN2","x":-36,"y":-35.2,"electricalType":"signal","connectionType":"schematic"},{"id":"IN3","localNumber":"IN3","name":"IN3","x":-36,"y":-28.799999999999997,"electricalType":"signal","connectionType":"schematic"},{"id":"IN4","localNumber":"IN4","name":"IN4","x":-36,"y":-22.4,"electricalType":"signal","connectionType":"schematic"},{"id":"IN5","localNumber":"IN5","name":"IN5","x":-36,"y":-16,"electricalType":"signal","connectionType":"schematic"},{"id":"IN6","localNumber":"IN6","name":"IN6","x":-36,"y":-9.599999999999994,"electricalType":"signal","connectionType":"schematic"},{"id":"IN7","localNumber":"IN7","name":"IN7","x":-36,"y":-3.1999999999999957,"electricalType":"signal","connectionType":"schematic"},{"id":"IN8","localNumber":"IN8","name":"IN8","x":-36,"y":3.200000000000003,"electricalType":"signal","connectionType":"schematic"},{"id":"IN9","localNumber":"IN9","name":"IN9","x":-36,"y":9.600000000000001,"electricalType":"signal","connectionType":"schematic"},{"id":"IN10","localNumber":"IN10","name":"IN10","x":-36,"y":16,"electricalType":"signal","connectionType":"schematic"},{"id":"IN11","localNumber":"IN11","name":"IN11","x":-36,"y":22.400000000000006,"electricalType":"signal","connectionType":"schematic"},{"id":"IN12","localNumber":"IN12","name":"IN12","x":-36,"y":28.80000000000001,"electricalType":"signal","connectionType":"schematic"},{"id":"IN13","localNumber":"IN13","name":"IN13","x":-36,"y":35.2,"electricalType":"signal","connectionType":"schematic"},{"id":"IN14","localNumber":"IN14","name":"IN14","x":-36,"y":41.60000000000001,"electricalType":"signal","connectionType":"schematic"},{"id":"IN15","localNumber":"IN15","name":"IN15","x":-36,"y":48,"electricalType":"signal","connectionType":"schematic"}],"internalConnections":[],"numberingNote":"Original Eplan schematic pin identities; no manufacturer terminal assignment or internal conductive path is inferred."},"fields":{"comment":{"type":"string","default":"","maximumLength":160}}},
  {"id":"wago-750-8217-625-000","name":"PFC200 G2 controller; 2 Ethernet; RS-232/485; 4G; extended temperature","manufacturer":"WAGO","model":"750-8217/625-000","category":"automation","datasheet":"https://wago.partcommunity.com/3d-cad-models/?info=wago%2Fpg15%2Fserie750%2F0750-8217_0625_0999-0962.prj","ratings":{},"symbol":{"id":"library-modular-controller-interface","view":"schematic","unit":"mm","width":64,"height":72,"artwork":[{"kind":"line","from":{"x":-24,"y":-32},"to":{"x":24,"y":-32}},{"kind":"line","from":{"x":24,"y":-32},"to":{"x":24,"y":32}},{"kind":"line","from":{"x":24,"y":32},"to":{"x":-24,"y":32}},{"kind":"line","from":{"x":-24,"y":32},"to":{"x":-24,"y":-32}},{"kind":"line","from":{"x":-10,"y":-12},"to":{"x":10,"y":-12}},{"kind":"line","from":{"x":10,"y":-12},"to":{"x":10,"y":8}},{"kind":"line","from":{"x":10,"y":8},"to":{"x":-10,"y":8}},{"kind":"line","from":{"x":-10,"y":8},"to":{"x":-10,"y":-12}},{"kind":"line","from":{"x":-32,"y":-28},"to":{"x":-24,"y":-28}},{"kind":"line","from":{"x":-32,"y":28},"to":{"x":-24,"y":28}},{"kind":"circle","center":{"x":0,"y":22},"radiusMm":6},{"kind":"line","from":{"x":0,"y":22},"to":{"x":0,"y":18}},{"kind":"line","from":{"x":0,"y":22},"to":{"x":4,"y":24}}],"pins":[{"id":"supply","localNumber":"supply","name":"supply","x":-32,"y":-28,"electricalType":"control","connectionType":"schematic"},{"id":"common","localNumber":"common","name":"common","x":-32,"y":28,"electricalType":"control","connectionType":"schematic"}],"internalConnections":[],"numberingNote":"Original Eplan schematic pin identities; no manufacturer terminal assignment or internal conductive path is inferred."},"fields":{"comment":{"type":"string","default":"","maximumLength":160}}},
  {"id":"wago-750-530","name":"8-channel digital output; 24 VDC; 0.5 A per channel","manufacturer":"WAGO","model":"750-530","category":"automation","datasheet":"https://wago.partcommunity.com/3d-cad-models/?info=wago%2Fpg15%2Fserie750%2F0750-0530_0999-0962.prj","ratings":{"channels":{"value":8.0},"fieldVoltageV":{"value":24.0},"outputCurrentPerChannelA":{"value":0.5}},"symbol":{"id":"library-digital-output-eight","view":"schematic","unit":"mm","width":72,"height":100,"artwork":[{"kind":"line","from":{"x":-28,"y":-46},"to":{"x":28,"y":-46}},{"kind":"line","from":{"x":28,"y":-46},"to":{"x":28,"y":46}},{"kind":"line","from":{"x":28,"y":46},"to":{"x":-28,"y":46}},{"kind":"line","from":{"x":-28,"y":46},"to":{"x":-28,"y":-46}},{"kind":"line","from":{"x":-36,"y":-42},"to":{"x":-28,"y":-42}},{"kind":"line","from":{"x":-36,"y":42},"to":{"x":-28,"y":42}},{"kind":"line","from":{"x":4,"y":-28},"to":{"x":14,"y":-28}},{"kind":"line","from":{"x":14,"y":-30},"to":{"x":14,"y":-26}},{"kind":"line","from":{"x":14,"y":-26},"to":{"x":19,"y":-28}},{"kind":"line","from":{"x":19,"y":-28},"to":{"x":14,"y":-30}},{"kind":"line","from":{"x":19,"y":-28},"to":{"x":28,"y":-28}},{"kind":"line","from":{"x":4,"y":-20},"to":{"x":14,"y":-20}},{"kind":"line","from":{"x":14,"y":-22},"to":{"x":14,"y":-18}},{"kind":"line","from":{"x":14,"y":-18},"to":{"x":19,"y":-20}},{"kind":"line","from":{"x":19,"y":-20},"to":{"x":14,"y":-22}},{"kind":"line","from":{"x":19,"y":-20},"to":{"x":28,"y":-20}},{"kind":"line","from":{"x":4,"y":-12},"to":{"x":14,"y":-12}},{"kind":"line","from":{"x":14,"y":-14},"to":{"x":14,"y":-10}},{"kind":"line","from":{"x":14,"y":-10},"to":{"x":19,"y":-12}},{"kind":"line","from":{"x":19,"y":-12},"to":{"x":14,"y":-14}},{"kind":"line","from":{"x":19,"y":-12},"to":{"x":28,"y":-12}},{"kind":"line","from":{"x":4,"y":-4},"to":{"x":14,"y":-4}},{"kind":"line","from":{"x":14,"y":-6},"to":{"x":14,"y":-2}},{"kind":"line","from":{"x":14,"y":-2},"to":{"x":19,"y":-4}},{"kind":"line","from":{"x":19,"y":-4},"to":{"x":14,"y":-6}},{"kind":"line","from":{"x":19,"y":-4},"to":{"x":28,"y":-4}},{"kind":"line","from":{"x":4,"y":4},"to":{"x":14,"y":4}},{"kind":"line","from":{"x":14,"y":2},"to":{"x":14,"y":6}},{"kind":"line","from":{"x":14,"y":6},"to":{"x":19,"y":4}},{"kind":"line","from":{"x":19,"y":4},"to":{"x":14,"y":2}},{"kind":"line","from":{"x":19,"y":4},"to":{"x":28,"y":4}},{"kind":"line","from":{"x":4,"y":12},"to":{"x":14,"y":12}},{"kind":"line","from":{"x":14,"y":10},"to":{"x":14,"y":14}},{"kind":"line","from":{"x":14,"y":14},"to":{"x":19,"y":12}},{"kind":"line","from":{"x":19,"y":12},"to":{"x":14,"y":10}},{"kind":"line","from":{"x":19,"y":12},"to":{"x":28,"y":12}},{"kind":"line","from":{"x":4,"y":20},"to":{"x":14,"y":20}},{"kind":"line","from":{"x":14,"y":18},"to":{"x":14,"y":22}},{"kind":"line","from":{"x":14,"y":22},"to":{"x":19,"y":20}},{"kind":"line","from":{"x":19,"y":20},"to":{"x":14,"y":18}},{"kind":"line","from":{"x":19,"y":20},"to":{"x":28,"y":20}},{"kind":"line","from":{"x":4,"y":28},"to":{"x":14,"y":28}},{"kind":"line","from":{"x":14,"y":26},"to":{"x":14,"y":30}},{"kind":"line","from":{"x":14,"y":30},"to":{"x":19,"y":28}},{"kind":"line","from":{"x":19,"y":28},"to":{"x":14,"y":26}},{"kind":"line","from":{"x":19,"y":28},"to":{"x":28,"y":28}}],"pins":[{"id":"supply","localNumber":"supply","name":"supply","x":-36,"y":-42,"electricalType":"control","connectionType":"schematic"},{"id":"common","localNumber":"common","name":"common","x":-36,"y":42,"electricalType":"control","connectionType":"schematic"},{"id":"OUT0","localNumber":"OUT0","name":"OUT0","x":36,"y":-28,"electricalType":"signal","connectionType":"schematic"},{"id":"OUT1","localNumber":"OUT1","name":"OUT1","x":36,"y":-20,"electricalType":"signal","connectionType":"schematic"},{"id":"OUT2","localNumber":"OUT2","name":"OUT2","x":36,"y":-12,"electricalType":"signal","connectionType":"schematic"},{"id":"OUT3","localNumber":"OUT3","name":"OUT3","x":36,"y":-4,"electricalType":"signal","connectionType":"schematic"},{"id":"OUT4","localNumber":"OUT4","name":"OUT4","x":36,"y":4,"electricalType":"signal","connectionType":"schematic"},{"id":"OUT5","localNumber":"OUT5","name":"OUT5","x":36,"y":12,"electricalType":"signal","connectionType":"schematic"},{"id":"OUT6","localNumber":"OUT6","name":"OUT6","x":36,"y":20,"electricalType":"signal","connectionType":"schematic"},{"id":"OUT7","localNumber":"OUT7","name":"OUT7","x":36,"y":28,"electricalType":"signal","connectionType":"schematic"}],"internalConnections":[],"numberingNote":"Original Eplan schematic pin identities; no manufacturer terminal assignment or internal conductive path is inferred."},"fields":{"comment":{"type":"string","default":"","maximumLength":160}}},
  {"id":"siemens-p1j122728","name":"SIPROTEC 7SJ82 overcurrent protection; standard variant","manufacturer":"Siemens","model":"P1J122728","category":"protection","datasheet":"https://mall.industry.siemens.com/mall/en/de/Catalog/Product/P1J122728","ratings":{"binaryInputs":{"value":11.0},"binaryOutputs":{"value":9.0},"currentInputs":{"value":4.0},"voltageInputs":{"value":4.0},"auxiliarySupplyMinV":{"value":24.0},"auxiliarySupplyMaxV":{"value":48.0},"auxiliarySupplyType":{"value":"DC"}},"symbol":{"id":"library-protection-relay-three-phase-trip","view":"schematic","unit":"mm","width":56,"height":76,"artwork":[{"kind":"line","from":{"x":-20,"y":-38},"to":{"x":20,"y":-38}},{"kind":"line","from":{"x":20,"y":-38},"to":{"x":20,"y":38}},{"kind":"line","from":{"x":20,"y":38},"to":{"x":-20,"y":38}},{"kind":"line","from":{"x":-20,"y":38},"to":{"x":-20,"y":-38}},{"kind":"line","from":{"x":-28,"y":-34},"to":{"x":-20,"y":-34}},{"kind":"line","from":{"x":-28,"y":34},"to":{"x":-20,"y":34}},{"kind":"line","from":{"x":-28,"y":-30},"to":{"x":-20,"y":-30}},{"kind":"line","from":{"x":-20,"y":-30},"to":{"x":-14,"y":-30}},{"kind":"line","from":{"x":-28,"y":-22},"to":{"x":-20,"y":-22}},{"kind":"line","from":{"x":-20,"y":-22},"to":{"x":-14,"y":-22}},{"kind":"line","from":{"x":-28,"y":-14},"to":{"x":-20,"y":-14}},{"kind":"line","from":{"x":-20,"y":-14},"to":{"x":-14,"y":-14}},{"kind":"line","from":{"x":-28,"y":-6},"to":{"x":-20,"y":-6}},{"kind":"line","from":{"x":-20,"y":-6},"to":{"x":-14,"y":-6}},{"kind":"line","from":{"x":-28,"y":2},"to":{"x":-20,"y":2}},{"kind":"line","from":{"x":-20,"y":2},"to":{"x":-14,"y":2}},{"kind":"line","from":{"x":-28,"y":10},"to":{"x":-20,"y":10}},{"kind":"line","from":{"x":-20,"y":10},"to":{"x":-14,"y":10}},{"kind":"line","from":{"x":-28,"y":18},"to":{"x":-20,"y":18}},{"kind":"line","from":{"x":-20,"y":18},"to":{"x":-14,"y":18}},{"kind":"line","from":{"x":-28,"y":26},"to":{"x":-20,"y":26}},{"kind":"line","from":{"x":-20,"y":26},"to":{"x":-14,"y":26}},{"kind":"circle","center":{"x":-8,"y":-10},"radiusMm":7},{"kind":"line","from":{"x":-8,"y":-13},"to":{"x":-8,"y":-7}},{"kind":"line","from":{"x":-1,"y":-10},"to":{"x":5,"y":-10}},{"kind":"line","from":{"x":-2,"y":-3},"to":{"x":2,"y":0}},{"kind":"line","from":{"x":2,"y":0},"to":{"x":-2,"y":3}},{"kind":"line","from":{"x":8,"y":0},"to":{"x":28,"y":0}},{"kind":"line","from":{"x":8,"y":0},"to":{"x":12,"y":-12}},{"kind":"circle","center":{"x":8,"y":0},"radiusMm":0.7},{"kind":"circle","center":{"x":13,"y":-14},"radiusMm":0.7},{"kind":"circle","center":{"x":13,"y":14},"radiusMm":0.7},{"kind":"line","from":{"x":13,"y":-14},"to":{"x":28,"y":-14}},{"kind":"line","from":{"x":13,"y":14},"to":{"x":28,"y":14}}],"pins":[{"id":"supply","localNumber":"supply","name":"supply","x":-28,"y":-34,"electricalType":"control","connectionType":"schematic"},{"id":"common","localNumber":"common","name":"common","x":-28,"y":34,"electricalType":"control","connectionType":"schematic"},{"id":"I_A_plus","localNumber":"I_A_plus","name":"I_A_plus","x":-28,"y":-30,"electricalType":"signal","connectionType":"schematic"},{"id":"I_A_minus","localNumber":"I_A_minus","name":"I_A_minus","x":-28,"y":-22,"electricalType":"signal","connectionType":"schematic"},{"id":"I_B_plus","localNumber":"I_B_plus","name":"I_B_plus","x":-28,"y":-14,"electricalType":"signal","connectionType":"schematic"},{"id":"I_B_minus","localNumber":"I_B_minus","name":"I_B_minus","x":-28,"y":-6,"electricalType":"signal","connectionType":"schematic"},{"id":"I_C_plus","localNumber":"I_C_plus","name":"I_C_plus","x":-28,"y":2,"electricalType":"signal","connectionType":"schematic"},{"id":"I_C_minus","localNumber":"I_C_minus","name":"I_C_minus","x":-28,"y":10,"electricalType":"signal","connectionType":"schematic"},{"id":"I_4_plus","localNumber":"I_4_plus","name":"I_4_plus","x":-28,"y":18,"electricalType":"signal","connectionType":"schematic"},{"id":"I_4_minus","localNumber":"I_4_minus","name":"I_4_minus","x":-28,"y":26,"electricalType":"signal","connectionType":"schematic"},{"id":"trip_common","localNumber":"trip_common","name":"trip_common","x":28,"y":0,"electricalType":"control","connectionType":"schematic"},{"id":"trip_NC","localNumber":"trip_NC","name":"trip_NC","x":28,"y":-14,"electricalType":"control","connectionType":"schematic"},{"id":"trip_NO","localNumber":"trip_NO","name":"trip_NO","x":28,"y":14,"electricalType":"control","connectionType":"schematic"}],"internalConnections":[],"numberingNote":"Original Eplan schematic pin identities; no manufacturer terminal assignment or internal conductive path is inferred."},"fields":{"comment":{"type":"string","default":"","maximumLength":160}}},
];

// Compact schematic definitions from adigunEplanAI cad-engine.js at b28eb02ab9dd15625f929ef5dbc4e6089f4bdf94.
export const eplanAlternateViews=[
  {
    "id": "phoenix-contact-3212147-rail-view",
    "manufacturer": "Phoenix Contact",
    "manufacturerPartNumber": "3212147",
    "model": "PT 16 N-PE",
    "name": "PT 16 N-PE · explicit grounding-foot schematic view",
    "referencePrefix": "X",
    "symbol": {
      "id": "terminal.phoenix.pt16npe.rail-view.v1",
      "view": "schematic",
      "unit": "mm",
      "width": 70,
      "height": 80,
      "pins": [
        {
          "id": "connection-1",
          "localNumber": "1",
          "name": "PE connection 1 · model-local index",
          "x": -35,
          "y": 0,
          "electricalType": "passive",
          "connectionType": "push-in"
        },
        {
          "id": "connection-2",
          "localNumber": "2",
          "name": "PE connection 2 · model-local index",
          "x": 35,
          "y": 0,
          "electricalType": "passive",
          "connectionType": "push-in"
        },
        {
          "id": "rail-foot",
          "localNumber": "RAIL",
          "name": "Grounding foot · mounting interface, not a wire terminal",
          "x": 0,
          "y": 40,
          "electricalType": "passive",
          "connectionType": "grounding-foot"
        }
      ],
      "internalConnections": [
        [
          "connection-1",
          "connection-2"
        ],
        [
          "connection-1",
          "rail-foot"
        ]
      ],
      "numberingNote": "Two manufacturer wire connections plus an explicitly modeled conductive grounding foot. 1/2 and RAIL are model-local labels, not manufacturer numbering. RAIL is a mounting interface, not a third conductor clamp. Rail continuity and current capacity require installation verification; unrelated terminals are not automatically bonded."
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
    "specifications": {
      "ratedCrossSection": {
        "value": 16,
        "unit": "mm²"
      },
      "rigidConductorRange": {
        "minimum": 0.5,
        "maximum": 25,
        "unit": "mm²"
      },
      "flexibleConductorRange": {
        "minimum": 0.5,
        "maximum": 25,
        "unit": "mm²"
      },
      "connectionCount": {
        "value": 2,
        "unit": "connections"
      },
      "connectionMethod": {
        "value": "Push-in"
      },
      "productStandard": {
        "value": "IEC 60947-7-2"
      },
      "groundingFoot": {
        "value": true
      },
      "mountingRails": {
        "value": [
          "NS 35/7.5",
          "NS 35/15"
        ]
      },
      "color": {
        "value": "Green-yellow"
      }
    },
    "sources": [
      {
        "publisher": "Phoenix Contact",
        "title": "PT 16 N-PE · Protective conductor terminal block · Item 3212147",
        "url": "https://www.phoenixcontact.com/en-nl/products/ground-terminal-pt-16-n-pe-3212147",
        "documentRevision": "Live manufacturer product data · retrieved 2026-11-12",
        "revisionNote": "Manufacturer specifies two push-in connections, 16 mm² rated cross-section, 0.5–25 mm² conductor range, IEC 60947-7-2, green-yellow color and a grounding foot. It does not number the connection points.",
        "retrievedAt": "2026-11-12"
      },
      {
        "publisher": "Phoenix Contact",
        "title": "PT 16 N-PE connection data — grounding foot and rail capacity",
        "url": "https://www.phoenixcontact.com/en-nl/products/ground-terminal-pt-16-n-pe-3212147",
        "documentRevision": "Live product data reviewed 2026-11-15",
        "revisionNote": "Grounding foot: Yes; two push-in connections; manufacturer instructs observing DIN-rail current capacity. Explicit rail-foot schematic endpoint is a model representation, not an additional wire terminal.",
        "retrievedAt": "2026-11-15"
      }
    ]
  },
  {
    "id": "siemens-5sy4110-7",
    "manufacturer": "Siemens",
    "manufacturerPartNumber": "5SY4110-7",
    "model": "SENTRON 5SY4110-7",
    "name": "Single-pole miniature circuit breaker · C10",
    "referencePrefix": "F",
    "symbol": {
      "id": "breaker.5sy4110-7.v1",
      "view": "schematic",
      "unit": "mm",
      "width": 100,
      "height": 100,
      "pins": [
        {
          "id": "terminal-top",
          "localNumber": "TOP",
          "name": "Top terminal · model-local designation",
          "x": -50,
          "y": 0,
          "electricalType": "passive",
          "connectionType": "screw"
        },
        {
          "id": "terminal-bottom",
          "localNumber": "BOTTOM",
          "name": "Bottom terminal · model-local designation",
          "x": 50,
          "y": 0,
          "electricalType": "passive",
          "connectionType": "screw"
        }
      ],
      "internalConnections": [],
      "numberingNote": "Source verifies combined top and bottom terminals. TOP/BOTTOM are model-local physical-side identifiers, not claimed manufacturer terminal numbers. Coordinates are schematic; tripping is not simulated."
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
        "default": "Verify fault level, cable protection and ambient derating.",
        "maximumLength": 160
      }
    },
    "specifications": {
      "ratedCurrent": {
        "value": 10,
        "unit": "A"
      },
      "trippingCharacteristic": {
        "value": "C"
      },
      "poleCount": {
        "value": 1
      },
      "ratedVoltage": {
        "value": "230/400 V AC"
      },
      "breakingCapacityEN60898": {
        "value": 10,
        "unit": "kA"
      },
      "neutralSwitching": {
        "value": false
      }
    },
    "sources": [
      {
        "publisher": "Siemens",
        "title": "5SY4110-7 manufacturer data sheet",
        "url": "https://cdn-reichelt.de/documents/datenblatt/D710/LS_4110_7_DB_EN.pdf",
        "documentRevision": "12.05.2015 · 5 pages; Siemens document hosted by Reichelt",
        "revisionNote": "Exact C10 single-pole identity, EN 60898 breaking capacity and top/bottom terminal construction. TOP/BOTTOM labels are explicitly model-local.",
        "retrievedAt": "2026-11-15"
      }
    ]
  },
  {
    "id": "sew-eurodrive-drn132m4-delta-board",
    "manufacturer": "SEW-EURODRIVE",
    "manufacturerPartNumber": "DRN132M4",
    "model": "DRN132M4",
    "name": "DRN132M4 · delta terminal-board schematic view",
    "referencePrefix": "M",
    "symbol": {
      "id": "motor.drn132m4.delta-board.v1",
      "view": "schematic",
      "unit": "mm",
      "width": 210,
      "height": 120,
      "representation": {
        "standard": "IEC",
        "text": "M 3~",
        "symbolType": "three-phase induction motor"
      },
      "pins": [
        {
          "id": "winding-u1",
          "localNumber": "U1",
          "name": "Winding U line end",
          "x": -50,
          "y": -30,
          "electricalType": "passive",
          "connectionType": "terminal-block"
        },
        {
          "id": "winding-v1",
          "localNumber": "V1",
          "name": "Winding V line end",
          "x": 0,
          "y": -30,
          "electricalType": "passive",
          "connectionType": "terminal-block"
        },
        {
          "id": "winding-w1",
          "localNumber": "W1",
          "name": "Winding W line end",
          "x": 50,
          "y": -30,
          "electricalType": "passive",
          "connectionType": "terminal-block"
        },
        {
          "id": "winding-u2",
          "localNumber": "U2",
          "name": "Winding U star end",
          "x": 0,
          "y": 30,
          "electricalType": "passive",
          "connectionType": "terminal-block"
        },
        {
          "id": "winding-v2",
          "localNumber": "V2",
          "name": "Winding V star end",
          "x": 50,
          "y": 30,
          "electricalType": "passive",
          "connectionType": "terminal-block"
        },
        {
          "id": "winding-w2",
          "localNumber": "W2",
          "name": "Winding W star end",
          "x": -50,
          "y": 30,
          "electricalType": "passive",
          "connectionType": "terminal-block"
        },
        {
          "id": "protective-earth",
          "localNumber": "PE",
          "name": "Protective earth connection",
          "x": 100,
          "y": 0,
          "electricalType": "passive",
          "connectionType": "protective-earth"
        }
      ],
      "internalConnections": [],
      "numberingNote": "Alternative schematic view of the same DRN132M4 motor, not a different order code. U1–W2, V1–U2 and W1–V2 delta bridges must be explicitly wired; no internal shorts are inferred. Diagram positions are schematic, not a verified physical footprint."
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
    "specifications": {
      "frame": {
        "value": "132M"
      },
      "ratedOutputPower": {
        "value": 7.5,
        "unit": "kW"
      },
      "ratedLineCurrentAt400V50Hz": {
        "value": 15.2,
        "unit": "A"
      },
      "ratedVoltage": {
        "value": "400 V Δ / 690 V Y"
      },
      "ratedFrequency": {
        "value": 50,
        "unit": "Hz"
      },
      "ratedSpeed": {
        "value": 1468,
        "unit": "rpm"
      },
      "ratedTorque": {
        "value": 49,
        "unit": "Nm"
      },
      "powerFactor": {
        "value": 0.78
      },
      "phaseCount": {
        "value": 3
      },
      "mountingMethod": {
        "value": "IEC frame 132M; mounting variant not specified"
      },
      "connectionMethod": {
        "value": "Six-terminal motor board; bolted winding connections"
      },
      "supplyConnectionAt400V": {
        "value": "Delta; starting method and supply suitability remain project-specific"
      }
    },
    "sources": [
      {
        "publisher": "SEW-EURODRIVE",
        "title": "DRN.. motor data table · 400 V / 50 Hz / 4-pole",
        "url": "https://download.sew-eurodrive.com/download/pdf/30590116.pdf",
        "documentRevision": "Manufacturer document 30590116/EN, 03/2023.",
        "revisionNote": "Motor table records DRN132M4, 7.5 kW, 15.2 A, 1468 rpm, 49 Nm and power factor 0.78 at 400 V / 50 Hz.",
        "retrievedAt": "2026-11-12"
      },
      {
        "publisher": "SEW-EURODRIVE",
        "title": "DRN.. AC motors · standard-voltage table",
        "url": "https://download.sew-eurodrive.com/download/pdf/30590116.pdf",
        "documentRevision": "Manufacturer document 30590116/EN, 03/2023.",
        "revisionNote": "Standard voltage table assigns 400 V Δ / 690 V Y at 50 Hz to DRN132M–DRN315 (7.5–200 kW).",
        "retrievedAt": "2026-11-12"
      },
      {
        "publisher": "SEW-EURODRIVE",
        "title": "AC Motors DR..71–315, DRN63–315 · Operating Instructions",
        "url": "https://download.sew-eurodrive.com/download/pdf/25957074.pdf",
        "documentRevision": "Manufacturer operating instructions 25957074/EN, 06/2019.",
        "revisionNote": "Wiring diagrams identify the six winding ends U1/V1/W1, U2/V2/W2 and PE.",
        "retrievedAt": "2026-11-12"
      }
    ]
  }
];

// Compact Eplan cable definitions with source-specific terminal IDs and route fields.
export const eplanCableViews=[
  {"id":"lapp-1119504","manufacturer":"LAPP","manufacturerPartNumber":"1119504","model":"ÖLFLEX CLASSIC 110 4G4","name":"Four-core flexible power/control cable","referencePrefix":"W","symbol":{"id":"cable.4g4.endpoints.v1","view":"schematic","unit":"mm","width":180,"height":130,"pins":[{"id":"a-1","localNumber":"A:1","name":"End A · core 1","x":-90,"y":-36,"electricalType":"passive","connectionType":"cable-core"},{"id":"b-1","localNumber":"B:1","name":"End B · core 1","x":90,"y":-36,"electricalType":"passive","connectionType":"cable-core"},{"id":"a-2","localNumber":"A:2","name":"End A · core 2","x":-90,"y":-12,"electricalType":"passive","connectionType":"cable-core"},{"id":"b-2","localNumber":"B:2","name":"End B · core 2","x":90,"y":-12,"electricalType":"passive","connectionType":"cable-core"},{"id":"a-3","localNumber":"A:3","name":"End A · core 3","x":-90,"y":12,"electricalType":"passive","connectionType":"cable-core"},{"id":"b-3","localNumber":"B:3","name":"End B · core 3","x":90,"y":12,"electricalType":"passive","connectionType":"cable-core"},{"id":"a-PE","localNumber":"A:PE","name":"End A · core PE","x":-90,"y":36,"electricalType":"passive","connectionType":"cable-core"},{"id":"b-PE","localNumber":"B:PE","name":"End B · core PE","x":90,"y":36,"electricalType":"passive","connectionType":"cable-core"}],"internalConnections":[["a-1","b-1"],["a-2","b-2"],["a-3","b-3"],["a-PE","b-PE"]],"numberingNote":"A/B identify model-local cable ends, not manufacturer terminals. Three numbered working cores and one protective conductor are represented. Symbol coordinates are schematic, not physical cable routing."},"instanceProperties":{"route":{"type":"string","default":"","maximumLength":160},"lengthAssumption":{"type":"string","default":"Not assigned; physical route and length must be established","maximumLength":160},"comment":{"type":"string","default":"Cable sizing, termination compatibility and installation conditions require verification.","maximumLength":160}},"specifications":{"coreCount":{"value":4},"crossSection":{"value":4,"unit":"mm²"},"ratedVoltage":{"value":"300/500","unit":"V U0/U"},"protectiveEarth":{"value":true},"coreIdentification":{"value":"Numbered cores; includes protective earth"},"sheath":{"value":"PVC"},"application":{"value":"Fixed installation or occasional movement without tensile strain; dry or damp spaces"}},"sources":[{"publisher":"LAPP","title":"ÖLFLEX CLASSIC 110 4G4 · article 1119504","url":"https://www.lapp.com/en/be/oelflex-classic-110/p/1119504","documentRevision":null,"revisionNote":"Live product page. No installation-specific ampacity or physical route is claimed.","retrievedAt":"2026-11-15"}]},
  {"id":"lapp-1120360","manufacturer":"LAPP","manufacturerPartNumber":"1120360","model":"ÖLFLEX CLASSIC 110 BLACK 0,6/1 kV 4G4","name":"ÖLFLEX CLASSIC 110 BLACK 0,6/1 kV 4G4","referencePrefix":"W","symbol":{"id":"cable.lapp.1120360.endpoints.v1","view":"schematic","unit":"mm","width":180,"height":130,"pins":[{"id":"a-1","localNumber":"A:1","name":"End A · core 1","x":-90,"y":-36,"electricalType":"passive","connectionType":"cable-core"},{"id":"b-1","localNumber":"B:1","name":"End B · core 1","x":90,"y":-36,"electricalType":"passive","connectionType":"cable-core"},{"id":"a-2","localNumber":"A:2","name":"End A · core 2","x":-90,"y":-12,"electricalType":"passive","connectionType":"cable-core"},{"id":"b-2","localNumber":"B:2","name":"End B · core 2","x":90,"y":-12,"electricalType":"passive","connectionType":"cable-core"},{"id":"a-3","localNumber":"A:3","name":"End A · core 3","x":-90,"y":12,"electricalType":"passive","connectionType":"cable-core"},{"id":"b-3","localNumber":"B:3","name":"End B · core 3","x":90,"y":12,"electricalType":"passive","connectionType":"cable-core"},{"id":"a-PE","localNumber":"A:PE","name":"End A · core PE","x":-90,"y":36,"electricalType":"passive","connectionType":"cable-core"},{"id":"b-PE","localNumber":"B:PE","name":"End B · core PE","x":90,"y":36,"electricalType":"passive","connectionType":"cable-core"}],"internalConnections":[["a-1","b-1"],["a-2","b-2"],["a-3","b-3"],["a-PE","b-PE"]],"numberingNote":"A/B identify model-local ends. Numbered working cores and green/yellow PE each have a separate end-to-end conductive path."},"instanceProperties":{"route":{"type":"string","default":"","maximumLength":160},"lengthAssumption":{"type":"string","default":"Not assigned; physical route and length must be established","maximumLength":160},"comment":{"type":"string","default":"Cable sizing, termination compatibility and installation conditions require verification.","maximumLength":160}},"specifications":{"coreCount":{"value":4},"crossSection":{"value":4,"unit":"mm²"},"ratedVoltage":{"value":"600/1000","unit":"V U0/U"},"protectiveEarth":{"value":true},"coreIdentification":{"value":"Numbered cores; includes protective earth"},"sheath":{"value":"PVC"},"application":{"value":"Fixed installation or occasional movement within manufacturer conditions"},"outerDiameter":{"value":13.8,"unit":"mm"},"fixedBendRadius":{"value":55.2,"unit":"mm"}},"sources":[{"publisher":"LAPP","title":"ÖLFLEX CLASSIC 110 BLACK 0,6/1 kV 4G4 · article 1120360","url":"https://www.lapp.com/en_US/us/oelflex-classic-110-black-0-6/1-kv/p/1120360","documentRevision":null,"revisionNote":"Manufacturer article identity, core numbering and conductor size.","retrievedAt":"2026-11-21"},{"publisher":"LAPP","title":"ÖLFLEX CLASSIC 110 BLACK family article table","url":"https://vn.lapp.com/en/products/1120361","documentRevision":null,"revisionNote":"Nominal jacket diameters for the exact article numbers.","retrievedAt":"2026-11-21"},{"publisher":"LAPP","title":"ÖLFLEX CLASSIC 110 BLACK family datasheet","url":"https://imager.lapp.com/e/lapp/2XGk_cm3ZjNqCvMXEttr9w~~/DB1120232EN.pdf","documentRevision":"DB1120232EN v11","revisionNote":"Fixed minimum bend radius is four times outer diameter.","retrievedAt":"2026-11-21"}]},
  {"id":"lapp-1120307","manufacturer":"LAPP","manufacturerPartNumber":"1120307","model":"ÖLFLEX CLASSIC 110 BLACK 0,6/1 kV 3G1.5","name":"ÖLFLEX CLASSIC 110 BLACK 0,6/1 kV 3G1.5","referencePrefix":"W","symbol":{"id":"cable.lapp.1120307.endpoints.v1","view":"schematic","unit":"mm","width":180,"height":130,"pins":[{"id":"a-1","localNumber":"A:1","name":"End A · core 1","x":-90,"y":-24,"electricalType":"passive","connectionType":"cable-core"},{"id":"b-1","localNumber":"B:1","name":"End B · core 1","x":90,"y":-24,"electricalType":"passive","connectionType":"cable-core"},{"id":"a-2","localNumber":"A:2","name":"End A · core 2","x":-90,"y":0,"electricalType":"passive","connectionType":"cable-core"},{"id":"b-2","localNumber":"B:2","name":"End B · core 2","x":90,"y":0,"electricalType":"passive","connectionType":"cable-core"},{"id":"a-PE","localNumber":"A:PE","name":"End A · core PE","x":-90,"y":24,"electricalType":"passive","connectionType":"cable-core"},{"id":"b-PE","localNumber":"B:PE","name":"End B · core PE","x":90,"y":24,"electricalType":"passive","connectionType":"cable-core"}],"internalConnections":[["a-1","b-1"],["a-2","b-2"],["a-PE","b-PE"]],"numberingNote":"A/B identify model-local ends. Numbered working cores and green/yellow PE each have a separate end-to-end conductive path."},"instanceProperties":{"route":{"type":"string","default":"","maximumLength":160},"lengthAssumption":{"type":"string","default":"Not assigned; physical route and length must be established","maximumLength":160},"comment":{"type":"string","default":"Cable sizing, termination compatibility and installation conditions require verification.","maximumLength":160}},"specifications":{"coreCount":{"value":3},"crossSection":{"value":1.5,"unit":"mm²"},"ratedVoltage":{"value":"600/1000","unit":"V U0/U"},"protectiveEarth":{"value":true},"coreIdentification":{"value":"Numbered cores; includes protective earth"},"sheath":{"value":"PVC"},"application":{"value":"Fixed installation or occasional movement within manufacturer conditions"},"outerDiameter":{"value":10.1,"unit":"mm"},"fixedBendRadius":{"value":40.4,"unit":"mm"}},"sources":[{"publisher":"LAPP","title":"ÖLFLEX CLASSIC 110 BLACK 0,6/1 kV 3G1.5 · article 1120307","url":"https://www.lapp.com/en_US/us/oelflex-classic-110-black-0-6/1-kv/p/1120307","documentRevision":null,"revisionNote":"Manufacturer article identity, core numbering and conductor size.","retrievedAt":"2026-11-21"},{"publisher":"LAPP","title":"ÖLFLEX CLASSIC 110 BLACK family article table","url":"https://vn.lapp.com/en/products/1120361","documentRevision":null,"revisionNote":"Nominal jacket diameters for the exact article numbers.","retrievedAt":"2026-11-21"},{"publisher":"LAPP","title":"ÖLFLEX CLASSIC 110 BLACK family datasheet","url":"https://imager.lapp.com/e/lapp/2XGk_cm3ZjNqCvMXEttr9w~~/DB1120232EN.pdf","documentRevision":"DB1120232EN v11","revisionNote":"Fixed minimum bend radius is four times outer diameter.","retrievedAt":"2026-11-21"}]}
];

// Compact Eplan feed-through views with their native terminal IDs.
export const eplanCompactTerminations=[
  {"id":"phoenix-contact-3004362","manufacturer":"Phoenix Contact","manufacturerPartNumber":"3004362","model":"UK 5 N","name":"UK 5 N screw feed-through terminal block","referencePrefix":"X","symbol":{"id":"terminal.phoenix.3004362.v1","view":"schematic","unit":"mm","width":70,"height":26,"pins":[{"id":"connection-1","localNumber":"1","name":"Connection 1","x":-35,"y":0,"electricalType":"passive","connectionType":"screw"},{"id":"connection-2","localNumber":"2","name":"Connection 2","x":35,"y":0,"electricalType":"passive","connectionType":"screw"}],"internalConnections":[["connection-1","connection-2"]],"numberingNote":"Terminal numbers 1 and 2 are stable model-local connection IDs. The manufacturer page specifies two connections but does not assign these numbers."},"instanceProperties":{"terminalStrip":{"type":"string","default":"","maximumLength":40},"position":{"type":"string","default":"","maximumLength":24},"marking":{"type":"string","default":"","maximumLength":40},"comment":{"type":"string","default":"","maximumLength":160}},"specifications":{"nominalVoltage":{"value":800,"unit":"V"},"nominalCurrent":{"value":32,"unit":"A"},"ratedCrossSection":{"value":4,"unit":"mm²"},"rigidConductorRange":{"minimum":0.2,"maximum":6,"unit":"mm²"},"flexibleConductorRange":{"minimum":0.2,"maximum":4,"unit":"mm²"},"connectionCount":{"value":2,"unit":"connections"},"connectionMethod":{"value":"Screw connection"},"productStandard":{"value":"IEC 60947-7-1"},"mountingRails":{"value":["NS 35/7.5","NS 35/15","NS 32"]},"dimensions":{"width":{"value":6.2,"unit":"mm"},"height":{"value":42.5,"unit":"mm"},"depthOnNS35_7_5":{"value":47,"unit":"mm"},"depthOnNS35_15":{"value":54.5,"unit":"mm"}},"color":{"value":"Gray (RAL 7042)"}},"sources":[{"publisher":"Phoenix Contact","title":"UK 5 N · Feed-through terminal block · 3004362","url":"https://www.phoenixcontact.com/en-us/products/feed-through-terminal-block-uk-5-n-3004362","documentRevision":"Live manufacturer product record","revisionNote":"Two screw connections at one potential. Connection IDs 1 and 2 are model-local, not manufacturer terminal numbers. Ratings are nominal IEC data; approvals and conductor preparation have separate limits. Symbol coordinates are schematic, not physical.","retrievedAt":"2026-11-14"}]},
  {"id":"phoenix-contact-3044076","manufacturer":"Phoenix Contact","manufacturerPartNumber":"3044076","model":"UT 2,5","name":"UT 2,5 screw feed-through terminal block","referencePrefix":"X","symbol":{"id":"terminal.phoenix.3044076.v1","view":"schematic","unit":"mm","width":70,"height":26,"pins":[{"id":"connection-1","localNumber":"1","name":"Connection 1","x":-35,"y":0,"electricalType":"passive","connectionType":"screw"},{"id":"connection-2","localNumber":"2","name":"Connection 2","x":35,"y":0,"electricalType":"passive","connectionType":"screw"}],"internalConnections":[["connection-1","connection-2"]],"numberingNote":"Terminal numbers 1 and 2 are stable model-local connection IDs. The manufacturer page specifies two connections but does not assign these numbers."},"instanceProperties":{"terminalStrip":{"type":"string","default":"","maximumLength":40},"position":{"type":"string","default":"","maximumLength":24},"marking":{"type":"string","default":"","maximumLength":40},"comment":{"type":"string","default":"","maximumLength":160}},"specifications":{"nominalVoltage":{"value":1000,"unit":"V"},"nominalCurrent":{"value":24,"unit":"A"},"ratedCrossSection":{"value":2.5,"unit":"mm²"},"rigidConductorRange":{"minimum":0.14,"maximum":4,"unit":"mm²"},"flexibleConductorRange":{"minimum":0.14,"maximum":4,"unit":"mm²"},"connectionCount":{"value":2,"unit":"connections"},"connectionMethod":{"value":"Screw connection"},"productStandard":{"value":"IEC 60947-7-1"},"mountingRails":{"value":["NS 35/7.5","NS 35/15"]},"dimensions":{"width":{"value":5.2,"unit":"mm"},"height":{"value":47.7,"unit":"mm"},"depthOnNS35_7_5":{"value":47.5,"unit":"mm"},"depthOnNS35_15":{"value":55,"unit":"mm"}},"color":{"value":"Gray (RAL 7042)"}},"sources":[{"publisher":"Phoenix Contact","title":"UT 2,5 · Feed-through terminal block · 3044076","url":"https://www.phoenixcontact.com/en-us/products/feed-through-terminal-block-ut-25-3044076","documentRevision":"Live manufacturer product record","revisionNote":"Two screw connections at one potential. Connection IDs 1 and 2 are model-local, not manufacturer terminal numbers. Ratings are nominal IEC data; approvals and conductor preparation have separate limits. Symbol coordinates are schematic, not physical.","retrievedAt":"2026-11-14"}]}
];
