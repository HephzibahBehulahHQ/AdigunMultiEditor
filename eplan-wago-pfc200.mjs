// AdigunEplanAI compact editor cad-engine.js, revision b28eb02ab9dd15625f929ef5dbc4e6089f4bdf94.
export const wagoPfc200 = {
  "id": "wago-750-8217-625-000:physical",
  "manufacturer": "WAGO",
  "model": "750-8217/625-000",
  "name": "PFC200 G2 controller",
  "category": "automation",
  "symbol": {
    "id": "wago-750-8217-625-000-schematic-v1",
    "view": "schematic",
    "unit": "mm",
    "width": 184,
    "height": 160,
    "pins": [
      {
        "id": "clamp-1",
        "localNumber": "1",
        "name": "System +24 V",
        "electricalType": "power",
        "connectionType": "CAGE CLAMP",
        "x": -84,
        "y": -52
      },
      {
        "id": "clamp-2",
        "localNumber": "2",
        "name": "Field +24 V",
        "electricalType": "power",
        "connectionType": "CAGE CLAMP",
        "x": -84,
        "y": -26
      },
      {
        "id": "clamp-3",
        "localNumber": "3",
        "name": "Field 0 V",
        "electricalType": "power",
        "connectionType": "CAGE CLAMP",
        "x": -84,
        "y": 0
      },
      {
        "id": "clamp-4",
        "localNumber": "4",
        "name": "Field ground",
        "electricalType": "passive",
        "connectionType": "CAGE CLAMP",
        "x": -84,
        "y": 26
      },
      {
        "id": "clamp-5",
        "localNumber": "5",
        "name": "System 0 V",
        "electricalType": "power",
        "connectionType": "CAGE CLAMP",
        "x": 84,
        "y": -52
      },
      {
        "id": "clamp-6",
        "localNumber": "6",
        "name": "Field +24 V",
        "electricalType": "power",
        "connectionType": "CAGE CLAMP",
        "x": 84,
        "y": -26
      },
      {
        "id": "clamp-7",
        "localNumber": "7",
        "name": "Field 0 V",
        "electricalType": "power",
        "connectionType": "CAGE CLAMP",
        "x": 84,
        "y": 0
      },
      {
        "id": "clamp-8",
        "localNumber": "8",
        "name": "Field ground",
        "electricalType": "passive",
        "connectionType": "CAGE CLAMP",
        "x": 84,
        "y": 26
      }
    ],
    "internalConnections": [
      [
        "clamp-2",
        "clamp-6"
      ],
      [
        "clamp-3",
        "clamp-7"
      ],
      [
        "clamp-4",
        "clamp-8"
      ]
    ],
    "artwork": [
      {
        "kind": "rect",
        "x": -60,
        "y": -68,
        "width": 120,
        "height": 136
      },
      {
        "kind": "line",
        "from": {
          "x": -84,
          "y": -52
        },
        "to": {
          "x": -60,
          "y": -52
        }
      },
      {
        "kind": "line",
        "from": {
          "x": -84,
          "y": -26
        },
        "to": {
          "x": -60,
          "y": -26
        }
      },
      {
        "kind": "line",
        "from": {
          "x": -84,
          "y": 0
        },
        "to": {
          "x": -60,
          "y": 0
        }
      },
      {
        "kind": "line",
        "from": {
          "x": -84,
          "y": 26
        },
        "to": {
          "x": -60,
          "y": 26
        }
      },
      {
        "kind": "line",
        "from": {
          "x": 84,
          "y": -52
        },
        "to": {
          "x": 60,
          "y": -52
        }
      },
      {
        "kind": "line",
        "from": {
          "x": 84,
          "y": -26
        },
        "to": {
          "x": 60,
          "y": -26
        }
      },
      {
        "kind": "line",
        "from": {
          "x": 84,
          "y": 0
        },
        "to": {
          "x": 60,
          "y": 0
        }
      },
      {
        "kind": "line",
        "from": {
          "x": 84,
          "y": 26
        },
        "to": {
          "x": 60,
          "y": 26
        }
      },
      {
        "kind": "text",
        "text": "PFC200",
        "x": 0,
        "y": -44,
        "size": 12
      },
      {
        "kind": "text",
        "text": "2 × RJ45",
        "x": 0,
        "y": -15,
        "size": 9
      },
      {
        "kind": "text",
        "text": "RS-232 / RS-485",
        "x": 0,
        "y": 9,
        "size": 9
      },
      {
        "kind": "text",
        "text": "4G · SMA",
        "x": 0,
        "y": 33,
        "size": 9
      }
    ],
    "numberingNote": "Eight numbered supply clamps follow the exact datasheet. Only the paired field clamps are commoned. Communication connectors are documented interfaces."
  },
  "ratings": {
    "systemSupply": {
      "value": 24,
      "unit": "V DC"
    },
    "fieldSupply": {
      "value": 24,
      "unit": "V DC"
    },
    "systemFieldIsolation": {
      "value": 500,
      "unit": "V"
    },
    "powerJumperCapacity": {
      "value": 10,
      "unit": "A"
    },
    "ethernetInterfaces": {
      "value": "2 × RJ45 Ethernet"
    },
    "serialInterface": {
      "value": "1 × 9-pin D-sub, RS-232 or RS-485"
    },
    "radioAntennaInterface": {
      "value": "1 × SMA socket"
    },
    "deviceConfigurationInterface": {
      "value": "1 × 4-pole male connector"
    },
    "mounting": {
      "value": "DIN-35 rail"
    }
  },
  "fields": {
    "comment": {
      "type": "string",
      "default": "",
      "maximumLength": 160
    }
  },
  "datasheet": "https://wago.priintcloud.com/datasheets/750-8217_625-000/en",
  "revision": "b28eb02ab9dd15625f929ef5dbc4e6089f4bdf94"
};
