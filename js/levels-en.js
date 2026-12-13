// js/levels-en.js
// English – Level data & UI strings for Blackout Lab (synchronized with js/levels-de.js).
// Teachers only need to edit this file (and js/levels-de.js) to customize levels.
// Hashes and encryptedCode values can be generated offline via tools/hash.html.
//
// Security note: Client-side SHA-256 hashes only deter casual peeking at source code;
// they do not prevent determined brute-force attacks on small answer spaces.

(function (global) {
  "use strict";

  const CODE_6025_MASK = [
    [0, 1, 1, 1, 0, 0, 0, 1, 1, 0],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 1],
    [1, 1, 1, 0, 0, 0, 1, 0, 0, 1],
    [1, 0, 0, 1, 0, 0, 1, 0, 0, 1],
    [0, 1, 1, 0, 0, 0, 0, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 1, 0, 0, 0, 1, 1, 1, 1],
    [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
    [0, 1, 1, 0, 0, 0, 1, 1, 1, 0],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 0, 0, 1, 1, 1, 0]
  ];

  const NON_TWO_DIGITS = [0, 1, 3, 4, 5, 6, 7, 8, 9];

  global.BLACKOUT_CONFIG_EN = {
    lang: "en",
    storageKey: "blackoutLab_progress_en",
    ui: {
      houseLabel: "House",
      bonusTag: "Bonus",
      competencyLabel: "Learning Goal:",
      attemptsLabel: "Attempts",
      supportHelpTitle: "Helper Box (Support)",
      challengeTitle: "Transfer Question (Challenge)",
      hintButtonPrefix: "Show Hint",
      hintAllShown: "All 3 hints shown",
      hintStepPrefix: "Hint",
      checkButton: "Check Answer",
      nextHouseButton: "Next House",
      finishButton: "View Final Code",
      selectOptionError: "Please select an option.",
      selectChallengeError: "Please also answer the transfer question (Challenge).",
      invalidNumbersError: "Please enter valid numbers for both fields.",
      successMsg: "Correct! You mastered this house.",
      wrongBaseMsg: "That is not quite right yet. Try again.",
      wrongChallengeMsg: "The main puzzle is correct, but the transfer question is not quite right.",
      gridWrongTemplate: "Not quite yet: {wrong} wrong mark(s), {missing} missing 2(s).",
      codePrefix: "Remember this code: ",
      progressHintBase: "Unlock all six core houses to obtain the emergency code.",
      progressHintExtended: "Unlock all nine houses (including bonus levels) to obtain the complete emergency code.",
      resumeTemplate: "Saved progress found: House {id} ({title}). Would you like to resume there?",
      outroPinPrefix: "Your codes collected in this session form the emergency PIN: ",
      outroPinSuffixFull: ". With this PIN you can call the grid operator – power returns!",
      outroPinSuffixResume: ". Since you resumed midway, fill in earlier codes from your worksheet!",
      outroStatsTemplate: "⏱ Your total time: {time} · Total attempts: {attempts}",
      gridAriaLabel: "Number grid",
      gridScrollHint: "Tip: On narrow screens you can scroll the grid sideways; every cell is at least 44×44 px.",
      cellAriaTemplate: "Row {row}, Column {col}: digit {val}",
      stepAriaTemplate: "House {num}"
    },
    levels: [
      {
        id: 1,
        optional: false,
        title: "What still works?",
        icon: "🔍",
        competency: "Analyze the impact of a blackout on everyday infrastructure and justify grid-independent alternatives.",
        intro: "Click all items that can still work during a widespread power outage.",
        type: "multi-select",
        media: {
          diagram: "offgrid-devices",
          alt: "Schematic diagram comparing interrupted 230 V public grid against mechanical, battery, and solar devices",
          caption: "Key blackout check: Does a device depend on the public power grid or operate off-grid?"
        },
        supportHelp: "Ask yourself for each item: does it need a wall outlet, waterworks pumps, or a powered network—or does it work mechanically / with its own battery or solar cell?",
        hints: [
          "Hint 1 (broad): Focus on devices that do not depend on wall sockets.",
          "Hint 2 (specific): Tap water pumps, central heating pumps, and Wi-Fi routers stop without grid power—look for mechanical, battery, or solar items.",
          "Hint 3 (walkthrough): Exactly 6 items work: Bicycle, Hand-crank emergency phone, Solar lamp, Wood stove, Flashlight (battery), and Camping stove."
        ],
        explanation: "Mechanical items (bicycle, hand-crank phone, wood stove, camping stove) and self-powered devices (battery flashlight, solar lamp) work independently of the grid.",
        options: [
          { id: "bike", label: "Bicycle" },
          { id: "charger", label: "Charger (plugged into wall)" },
          { id: "tapwater", label: "Tap water supply" },
          { id: "atm", label: "ATM" },
          { id: "crank", label: "Hand-crank emergency phone" },
          { id: "solar-standalone", label: "Solar lamp" },
          { id: "woodstove", label: "Wood stove" },
          { id: "wifi", label: "Wi-Fi router" },
          { id: "flashlight", label: "Flashlight (battery)" },
          { id: "campstove", label: "Camping stove" },
          { id: "doorbell", label: "Electric doorbell" },
          { id: "heating", label: "Central heating" },
          { id: "lift", label: "Elevator" }
        ],
        solutionHash: "1597dd7cf8da652ae499e60e4f47a2bd2b2d16a5126341eac4c5be23c00ddf24",
        successCodeHash: "4523540f1504cd17100c4835e85b7eefd49911580f8efff0599a8f283be6b9e3",
        encryptedCode: "fd2c",
        challenge: {
          prompt: "Why does mobile internet usually fail quickly during a blackout even if your smartphone battery is full?",
          options: [
            { id: "mast", label: "Cell towers and network hubs need electricity themselves; their backup batteries often last only a few hours." },
            { id: "sim", label: "The SIM card turns itself off whenever Wi-Fi is unavailable." },
            { id: "sat", label: "Smartphones only work over cables in the dark." }
          ],
          solutionHash: "5dc740b48624dc0fcabf80df20dca09ba0a0aa4dcc2cab99bf2a1871093e2d4a"
        }
      },
      {
        id: 2,
        optional: false,
        title: "Battery & Powerbank",
        icon: "🔋",
        competency: "Calculate electrical energy (Wh) and runtime of devices using proportional reasoning.",
        intro: "Plan smartly: how long does your stored energy really last?",
        type: "text-quiz",
        media: {
          src: "../assets/images/scene_powerbank_charging_1797174427636.jpg",
          alt: "Technical isometric blueprint showing a portable powerbank connected to a smartphone and Wi-Fi router",
          caption: "Blackout energy budgeting: Powerbank (36 Wh), smartphone (6 Wh/charge), & router (12 Wh/h)"
        },
        supportHelp: "Formula guide: Full charges = Powerbank energy (Wh) ÷ Energy per charge (Wh). Minutes = (Powerbank energy ÷ Energy per hour) × 60.",
        hints: [
          "Hint 1 (broad): Divide total stored energy by the demand of each device.",
          "Hint 2 (specific): Watch the unit in Question 2: first divide to get hours, then multiply by 60 for minutes.",
          "Hint 3 (calculation): Standard: 36 Wh ÷ 6 Wh = 6 charges; 36 Wh ÷ 12 Wh/h = 3 h = 180 min. (Support: 24 Wh ÷ 6 = 4; 24 Wh ÷ 12 = 2 h = 120 min.)"
        ],
        explanation: "Calculation (Standard): 36 Wh ÷ 6 Wh = 6 smartphone charges. 36 Wh ÷ 12 Wh/h = 3 hours = 180 minutes of router operation.",
        questionParts: [
          [{ text: "A powerbank stores " }, { strong: "36 Wh" }, { text: " of energy." }],
          [
            { text: "A smartphone needs approx. " },
            { strong: "6 Wh" },
            { text: " for one full charge; a Wi-Fi router needs " },
            { strong: "12 Wh" },
            { text: " for one hour." }
          ],
          [{ text: "Question 1: How many full smartphone charges are possible at most?" }],
          [{ text: "Question 2: How many minutes could the Wi-Fi router run on its own?" }]
        ],
        fields: [
          { key: "q1", label: "Question 1 (full charges)", placeholder: "e.g. 6" },
          { key: "q2", label: "Question 2 (runtime in minutes)", placeholder: "e.g. 180" }
        ],
        solutionHash: "91f32c2b0468b6490e9bf5d8ab166e4a9c365abf849d27011088766401668d1e",
        successCodeHash: "f5ca38f748a1d6eaf726b8a42fb575c3c71f1864a8143301782de13da2d9202b",
        encryptedCode: "a268",
        supportOverride: {
          media: {
            src: "../assets/images/scene_powerbank_charging_1797174427636.jpg",
            alt: "Technical isometric blueprint showing a portable powerbank connected to a smartphone and Wi-Fi router",
            caption: "Support mode: Smaller powerbank (24 Wh), smartphone (6 Wh/charge), & router (12 Wh/h)"
          },
          questionParts: [
            [{ text: "Easier numbers (Support): A smaller powerbank stores " }, { strong: "24 Wh" }, { text: " of energy." }],
            [
              { text: "A smartphone needs " },
              { strong: "6 Wh" },
              { text: " for one full charge; a router needs " },
              { strong: "12 Wh" },
              { text: " per hour." }
            ],
            [{ text: "Question 1: How many full smartphone charges are possible (24 ÷ 6)?" }],
            [{ text: "Question 2: How many minutes does the router run ((24 ÷ 12) × 60)?" }]
          ],
          fields: [
            { key: "q1", label: "Question 1 (full charges)", placeholder: "e.g. 4" },
            { key: "q2", label: "Question 2 (runtime in minutes)", placeholder: "e.g. 120" }
          ],
          explanation: "Calculation (Support): 24 Wh ÷ 6 Wh = 4 smartphone charges. 24 Wh ÷ 12 Wh/h = 2 hours = 120 minutes of router operation.",
          solutionHash: "653610e8be2b6d7b5bae3ea346802a7c0a6a62f632dd2a81be3e084c2d85b84a",
          encryptedCode: "7b85"
        },
        challenge: {
          prompt: "Due to voltage conversion, a real powerbank loses about 15% of its energy. Roughly how long does the 12 W router run on the 36 Wh powerbank?",
          options: [
            { id: "shorter", label: "About 153 minutes (only 85% of 36 Wh = 30.6 Wh usable)" },
            { id: "longer", label: "About 210 minutes because voltage is stepped up" },
            { id: "same", label: "Still 180 minutes—conversion heat does not reduce energy" }
          ],
          solutionHash: "13602ce54433df2bee54be0836c90a0adc931b85abc047f786e1a6c39670adb8"
        }
      },
      {
        id: 3,
        optional: false,
        title: "Household Energy Demand",
        icon: "🏠",
        competency: "Compare household energy consumption sectors and recognize thermal energy savings potential.",
        intro: "Which area consumes the most energy in an everyday household?",
        type: "single-choice",
        media: {
          diagram: "household-shares",
          alt: "Cross-section diagram of a residential house showing lighting, electronics, kitchen, and heating/hot water zones",
          caption: "Four household energy sectors—which one accounts for the largest share?"
        },
        supportHelp: "Think about what takes more energy: glowing LED bulbs or heating an entire apartment and gallons of shower water.",
        hints: [
          "Hint 1 (broad): Think about systems that generate large amounts of heat.",
          "Hint 2 (specific): Over 70–80% of total residential energy goes into space heating and hot water.",
          "Hint 3 (walkthrough): Select Heating / Hot Water."
        ],
        explanation: "Space heating and hot water account for by far the largest share of household energy demand—much more than lighting, cooking, or electronics.",
        options: [
          { id: "light", label: "Lighting" },
          { id: "it", label: "Computers / Entertainment" },
          { id: "heat", label: "Heating / Hot Water" },
          { id: "kitchen", label: "Kitchen / Cooking" }
        ],
        solutionHash: "5a2a0ed9aa3ab7d82b53e8209b13bf598377870fd38f8e1063bfbe0c4d7d7f96",
        successCodeHash: "59e19706d51d39f66711c2653cd7eb1291c94d9b55eb14bda74ce4dc636d015a",
        encryptedCode: "7a58",
        challenge: {
          prompt: "Why do most modern gas or oil heating systems also stop working during an electrical blackout?",
          options: [
            { id: "pump", label: "Because circulation pumps, burner controls, and ignition require electricity" },
            { id: "pipe", label: "Because water pipes freeze immediately without electricity" },
            { id: "gas", label: "Because natural gas is only produced by wind turbines" }
          ],
          solutionHash: "0b203c464bb32a27e8621a5cfcfae0f86753a7d8881006de7d64090ad5785214"
        }
      },
      {
        id: 4,
        optional: false,
        title: "The 20 kg Stone",
        icon: "🪨",
        competency: "Calculate gravitational potential energy and compare mechanical energy density with batteries.",
        intro: "How much potential energy is stored in a 20 kg stone carried up to a 180 m high hill or tower (gravity g = 10 N/kg)?",
        type: "single-choice",
        media: {
          src: "../assets/images/scene_potential_energy_1797174430236.jpg",
          alt: "Physics blueprint showing a 20 kg stone block next to a 180 m tower with elevation arrow and pulley",
          caption: "Gravitational potential storage: m = 20 kg · h = 180 m · g = 10 N/kg (1 Wh = 3,600 J)"
        },
        supportHelp: "Intermediate step: E = m · g · h = 20 kg · 10 N/kg · 180 m = 36,000 Joules. Now divide by 3,600 to convert Joules (J) to Watt-hours (Wh)!",
        hints: [
          "Hint 1 (broad): First compute gravitational potential energy in Joules using mass, gravity, and height.",
          "Hint 2 (specific): E = m · g · h = 20 · 10 · 180 = 36,000 J. Remember 1 Wh = 3,600 J.",
          "Hint 3 (calculation): 36,000 J ÷ 3,600 J/Wh = 10 Wh (using g = 9.81 N/kg gives 35,316 J ≈ 9.81 Wh, still ≈ 10 Wh)."
        ],
        explanation: "Calculation: E = 20 kg · 10 N/kg · 180 m = 36,000 J. Since 1 Wh = 3,600 J, 36,000 J ÷ 3,600 J/Wh = 10 Wh (with g = 9.81 N/kg ≈ 9.81 Wh). Notice how much mass and height are needed for just 10 Wh!",
        options: [
          { id: "1wh", label: "≈ 1 Wh" },
          { id: "5wh", label: "≈ 5 Wh" },
          { id: "10wh", label: "≈ 10 Wh" },
          { id: "50wh", label: "≈ 50 Wh" }
        ],
        solutionHash: "554999637e8858b83318f0403eae404a442af3f799fa6d64a7ac22fda469ef3d",
        successCodeHash: "4a44dc15364204a80fe80e9039455cc1608281820fe2b24f1e5233ade6af1dd5",
        encryptedCode: "2305",
        challenge: {
          prompt: "How much energy does a pumped-storage hydro plant store if 1,000 kg of water (1 m³) is pumped up the same 180 m (g = 10 N/kg)?",
          options: [
            { id: "500wh", label: "500 Wh (0.5 kWh), since 1,000 kg is 50 times 20 kg" },
            { id: "100wh", label: "100 Wh (0.1 kWh) because water flows more easily" },
            { id: "5000wh", label: "5,000 Wh (5 kWh)" }
          ],
          solutionHash: "e0135d18b7df9429026e4aff67d5d4d5e453ca236c24131ea61e000e3db06ae6"
        }
      },
      {
        id: 5,
        optional: false,
        title: "Light It Up",
        icon: "💡",
        competency: "Distinguish series and parallel connections of voltage sources and wire modules purposefully.",
        intro: "You have two identical solar modules rated at 3 V each. Your emergency lamp requires 6 V to shine. How must you connect the two modules?",
        type: "single-choice",
        media: {
          src: "../assets/images/scene_solar_modules_1797174431833.jpg",
          alt: "Isometric diagram of two identical 3 V photovoltaic solar panels beside a 6 V emergency LED lantern",
          caption: "Two identical 3 V solar modules and a 6 V emergency lamp"
        },
        supportHelp: "Rule of thumb: Plus-to-Minus (series) adds voltages (3 V + 3 V). Plus-to-Plus (parallel) keeps voltage at 3 V.",
        hints: [
          "Hint 1 (broad): You need to increase the individual 3 V voltages up to 6 V.",
          "Hint 2 (specific): In a series circuit voltages add up (U = U₁ + U₂); in parallel voltage stays the same.",
          "Hint 3 (calculation): 3 V + 3 V = 6 V → Series connection supplies the required operating voltage."
        ],
        explanation: "In a series connection, the voltages add up: 3 V + 3 V = 6 V, so the 6 V lamp shines. A parallel connection would stay at 3 V, which is too low for the lamp.",
        options: [
          { id: "series", label: "Series connection (3 V + 3 V = 6 V)" },
          { id: "parallel", label: "Parallel connection (voltage stays 3 V)" }
        ],
        solutionHash: "9cda38ea3a2bd78cbaecd4b8bbd646abc14cee8d99c59860ac2a301f722b8be0",
        successCodeHash: "6b51d431df5d7f141cbececcf79edf3dd861c3b4069f0b11661a3eefacbba918",
        encryptedCode: "aae4",
        challenge: {
          prompt: "What happens to a series connection of two solar modules if one module falls into heavy shadow?",
          options: [
            { id: "bottleneck", label: "Total current drops sharply because the same current must flow through both modules" },
            { id: "double", label: "The sunny module automatically doubles its voltage" },
            { id: "nothing", label: "Power output remains completely unchanged" }
          ],
          solutionHash: "da24c3162ab86bd5f551286c64b5a14bca8b66d3bc0340641fa178a4cd619d1f"
        }
      },
      {
        id: 6,
        optional: false,
        title: "The Secret Number Code",
        icon: "🔐",
        competency: "Scan patterns systematically, verify errors, and encode digital information compactly.",
        intro: "Mark all cells containing the digit 2—together the marked cells form the four-digit emergency code. Every cell is clickable!",
        type: "number-grid",
        media: {
          diagram: "grid-cipher",
          alt: "Schematic 4-digit matrix scanner illustrating the four-digit emergency code pattern",
          caption: "All cells containing the digit '2' in the 11×10 grid draw the four-digit pattern"
        },
        supportHelp: "Scan row by row from left to right. Row 6 (the middle divider row) contains no 2s at all!",
        hints: [
          "Hint 1 (broad): Work methodically row by row so you do not miss any 2.",
          "Hint 2 (specific): Two digits appear side-by-side at the top (rows 1–5) and two at the bottom (rows 7–11). Row 6 is empty.",
          "Hint 3 (walkthrough): Check all 10 columns; the marked 2s draw 6 (top-left), 0 (top-right), 2 (bottom-left), 5 (bottom-right)."
        ],
        explanation: "Together, all marked 2s visibly spell out 6 – 0 – 2 – 5 in the grid: top-left 6, top-right 0, bottom-left 2, bottom-right 5.",
        generateGrid() {
          const rows = CODE_6025_MASK.map((maskRow, r) =>
            maskRow.map((bit, c) => {
              if (bit === 1) return 2;
              const idx = (r * 7 + c * 3 + 1) % NON_TWO_DIGITS.length;
              return NON_TWO_DIGITS[idx];
            })
          );
          return { rows };
        },
        solutionHash: "cf292eb83290566def1deeead021959cac2528b3fa86f16c9b5729c532f424d4",
        successCodeHash: "91010dd150a286fa443400dab3b4ce9b13c645cc8475c9f2cb3f606132023f56",
        encryptedCode: "d76df6a0",
        challenge: {
          prompt: "Why do emergency control centers rely on short numeric codes instead of video or long audio messages when bandwidth is scarce?",
          options: [
            { id: "bandwidth", label: "Short codes use minimal data, energy, and bandwidth and transmit reliably even under interference" },
            { id: "battery", label: "Typing digits draws zero power on a screen" },
            { id: "letters", label: "Letters physically stop working during power outages" }
          ],
          solutionHash: "2c7210c5b950d31204e6a8e9383ea5b5fc5372b8bf827a647a9d05aa005bc3d7"
        }
      },
      {
        id: 7,
        optional: true,
        title: "Backup Power & Emergency Radio",
        icon: "📻",
        competency: "Evaluate safe emergency power and information preparedness measures and spot indoor hazards.",
        intro: "Bonus House: Select the 4 safe and practical measures for emergency power and alerts at home.",
        type: "multi-select",
        media: {
          diagram: "emergency-radio",
          alt: "Technical diagram of a hand-crank emergency radio with broadcast waves and battery symbol",
          caption: "72-hour preparedness: Safe off-grid alerts and power without indoor exhaust hazards"
        },
        supportHelp: "Watch out for safety: combustion engines (gasoline) must NEVER run indoors, and standard VoIP routers do not work without grid power.",
        hints: [
          "Hint 1 (broad): Which devices deliver alerts and light off-grid without producing toxic exhaust indoors?",
          "Hint 2 (specific): Rule out hazardous DIY setups (indoor gas generator, un-fused car battery on a 230 V boiler) and grid-dependent VoIP routers.",
          "Hint 3 (walkthrough): The 4 correct choices are: Hand-crank/solar emergency radio, Charged powerbank, Spare batteries, and Bicycle dynamo with USB charger."
        ],
        explanation: "Safe 72-hour preparedness relies on a crank/solar radio (FM/DAB+), charged powerbanks, spare batteries, and mechanical generators like a bicycle dynamo. Running a gas generator indoors creates lethal carbon monoxide!",
        options: [
          { id: "crank-radio", label: "Hand-crank / solar emergency radio" },
          { id: "gas-indoor", label: "Gasoline generator inside the living room" },
          { id: "powerbank", label: "Keep a powerbank charged in advance" },
          { id: "voip-router", label: "Home VoIP internet router without backup power" },
          { id: "spare-batteries", label: "Keep matching spare batteries in stock" },
          { id: "car-battery-heater", label: "Wire an un-fused car battery straight to a 230 V boiler" },
          { id: "dynamo", label: "Bicycle dynamo with USB charging adapter" }
        ],
        solutionHash: "c0f9903ddaf624a0dbfc9c488bc56b33933427d7ba586ef9bfeea73bc9db4004",
        successCodeHash: "8722616204217eddb39e7df969e0698aed8e599ba62ed2de1ce49b03ade0fede",
        encryptedCode: "582d",
        challenge: {
          prompt: "What immediate hazard occurs when running a gasoline or diesel generator inside a closed room or basement?",
          options: [
            { id: "co", label: "Invisible, odorless carbon monoxide (CO) causes rapid, life-threatening poisoning" },
            { id: "freq", label: "Grid frequency rises above 500 Hz" },
            { id: "wifi", label: "All nearby Wi-Fi networks are permanently erased" }
          ],
          solutionHash: "c330ec504d82c24fcd10be978fa74b8a3185a8df719604a85443bb9ca279f5a2"
        }
      },
      {
        id: 8,
        optional: true,
        title: "Energy Units: Wh & kWh",
        icon: "⚡",
        competency: "Convert between energy units (Wh, kWh, J) and calculate how long a home battery can back up appliances.",
        intro: "Bonus House: Convert a home battery's stored energy and calculate the runtime of an emergency fridge.",
        type: "text-quiz",
        media: {
          diagram: "energy-units",
          alt: "Diagram illustrating conversion from kilowatt-hours (1 kWh = 1,000 Wh) and runtime of a 150 W refrigerator",
          caption: "Conversion: 1 kWh = 1,000 Wh · Runtime (h) = Energy (Wh) ÷ Power (W)"
        },
        supportHelp: "Formula guide: 1 kWh = 1,000 Wh. Runtime (h) = Energy (Wh) ÷ Power (W).",
        hints: [
          "Hint 1 (broad): First convert kilowatt-hours (kWh) to watt-hours (Wh) by multiplying by 1,000.",
          "Hint 2 (specific): Then divide watt-hours by power in watts (W) to obtain hours.",
          "Hint 3 (calculation): Standard: 3.6 kWh × 1,000 = 3,600 Wh; 3,600 Wh ÷ 150 W = 24 h. (Support: 2 kWh = 2,000 Wh; 2,000 ÷ 100 W = 20 h.)"
        ],
        explanation: "Calculation (Standard): 3.6 kWh = 3,600 Wh. A 150 W appliance runs for 3,600 Wh ÷ 150 W = 24 hours.",
        questionParts: [
          [{ text: "A home battery storage system still holds " }, { strong: "3.6 kWh" }, { text: " of usable energy." }],
          [{ text: "Question 1: How many " }, { strong: "Wh" }, { text: " (watt-hours) is that?" }],
          [{ text: "Question 2: How many " }, { strong: "hours" }, { text: " can an emergency fridge drawing " }, { strong: "150 W" }, { text: " on average run on it?" }]
        ],
        fields: [
          { key: "q1", label: "Question 1 (energy in Wh)", placeholder: "e.g. 3600" },
          { key: "q2", label: "Question 2 (runtime in hours)", placeholder: "e.g. 24" }
        ],
        solutionHash: "6d81624268f36c100154fa07d397a1867a2bb4b36e65408e7ef8b6f55709ee49",
        successCodeHash: "76a50887d8f1c2e9301755428990ad81479ee21c25b43215cf524541e0503269",
        encryptedCode: "22b4",
        supportOverride: {
          questionParts: [
            [{ text: "Easier numbers (Support): A home battery holds " }, { strong: "2 kWh" }, { text: " of energy." }],
            [{ text: "Question 1: How many " }, { strong: "Wh" }, { text: " is 2 kWh (2 × 1,000)?" }],
            [{ text: "Question 2: How many " }, { strong: "hours" }, { text: " can a fridge drawing " }, { strong: "100 W" }, { text: " run on it?" }]
          ],
          fields: [
            { key: "q1", label: "Question 1 (energy in Wh)", placeholder: "e.g. 2000" },
            { key: "q2", label: "Question 2 (runtime in hours)", placeholder: "e.g. 20" }
          ],
          explanation: "Calculation (Support): 2 kWh = 2,000 Wh. 2,000 Wh ÷ 100 W = 20 hours.",
          solutionHash: "922e84315ad1d5bdc38d5f51e2449a76638bb3e349c4d305ff789c100745872c",
          encryptedCode: "51d2"
        },
        challenge: {
          prompt: "How many Joules (J) equal the 3,600 Wh stored in the battery (1 Wh = 3,600 J)?",
          options: [
            { id: "12960000", label: "12,960,000 J (12.96 Megajoules)" },
            { id: "360000", label: "360,000 J (0.36 Megajoules)" },
            { id: "7200", label: "7,200 J" }
          ],
          solutionHash: "ef1070b34d834635a3baf957d9f0a8ddec764267ad147a9f5ed299e991a44af2"
        }
      },
      {
        id: 9,
        optional: true,
        title: "Grid Stability & Utility Storage",
        icon: "🌐",
        competency: "Explain the 50 Hz balance between generation and demand and the stabilizing role of grid-scale storage.",
        intro: "Bonus House: The European power grid must stay stable at 50 Hz. On a sunny noon, far more solar power is generated than consumed. What stabilizes the grid?",
        type: "single-choice",
        media: {
          src: "../assets/images/scene_grid_storage_1797174429175.jpg",
          alt: "Isometric grid illustration showing solar houses, wind turbine, pylons, utility battery storage, and pumped-hydro reservoir",
          caption: "50 Hz grid balance: Solar & wind generation, transmission, and utility-scale storage"
        },
        supportHelp: "Think: When there is surplus electricity in the grid, extra energy should be absorbed (stored) rather than adding even more coal power!",
        hints: [
          "Hint 1 (broad): The grid itself stores almost no energy—generation and consumption must match every second.",
          "Hint 2 (specific): Surplus generation means something must absorb the excess power and release it later.",
          "Hint 3 (walkthrough): Utility-scale storage (pumped hydro or battery storage) absorbs the noon surplus and keeps frequency at 50 Hz."
        ],
        explanation: "Generation and consumption must stay balanced every second to maintain 50 Hz. Grid-scale storage (pumped hydro, large batteries) absorbs midday surpluses and feeds power back during evening peaks.",
        options: [
          { id: "storage", label: "Absorb surplus power in utility storage (battery / pumped hydro) to keep generation and demand balanced at 50 Hz" },
          { id: "voltage", label: "Permanently double grid frequency to 100 Hz" },
          { id: "disconnect", label: "Immediately disconnect all households" },
          { id: "burn", label: "Ramp up all coal power plants as well" }
        ],
        solutionHash: "49a25f9feefaffecad0fcd30c50dc9331cff8b55ece53def6285c09e17e6f5d7",
        successCodeHash: "1a6562590ef19d1045d06c4055742d38288e9e6dcd71ccde5cee80f1d5a774eb",
        encryptedCode: "138c",
        challenge: {
          prompt: "What acts as a last-resort safeguard in the grid if too little power is generated and frequency drops well below 49.0 Hz?",
          options: [
            { id: "loadshed", label: "Controlled automatic load shedding of selected sub-grids to prevent a continent-wide blackout" },
            { id: "reverse", label: "Electric meters are switched into reverse" },
            { id: "ignore", label: "Frequency can safely drop all the way to 0 Hz with no effect" }
          ],
          solutionHash: "5fe0dea914cb4a25496a5dd907b4be9189c5b6bef58edec43baafe28138b807e"
        }
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
