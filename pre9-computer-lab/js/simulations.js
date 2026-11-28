(function (global) {
  'use strict';
  var Pre9Lab = global.Pre9Lab || (global.Pre9Lab = {});

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  var SIM_LIST = [
    {
      id: 'sim1-system-ipo',
      chapter: 'ch1',
      sectionRef: 'Sec 1.1 · Textbook pp. 1–4 · Fig 1.1',
      title: 'Computational System & IPO Explorer',
      objective: 'Explore how input, processing, storage, and output work together inside an external environment to turn raw data into useful information.'
    },
    {
      id: 'sim2-software-bridge',
      chapter: 'ch1',
      sectionRef: 'Sec 1.2 · Textbook pp. 4–5',
      title: 'System Software vs. Application Software Bridge',
      objective: 'See how Operating Systems, Device Drivers, and Utilities bridge Application Software and Hardware, then classify real programs.'
    },
    {
      id: 'sim3-von-neumann',
      chapter: 'ch1',
      sectionRef: 'Sec 1.3 · Textbook pp. 5–7 · Fig 1.2',
      title: 'Von Neumann CPU & Instruction Cycle',
      objective: 'Inspect the single Memory Unit, System Bus, CU/ALU/PC/IR, and trace Fetching → Decoding → Execution → Storing for 2 + 2.'
    },
    {
      id: 'sim4-number-systems',
      chapter: 'ch1',
      sectionRef: 'Sec 1.4 · Textbook pp. 8–12 · Figs 1.3–1.5',
      title: 'Number Systems & Repeated Division Lab',
      objective: 'Convert decimal numbers using repeated division (read bottom to top) and group binary bits into Octal (3-bit) and Hexadecimal (4-bit).'
    },
    {
      id: 'sim5-data-rep',
      chapter: 'ch1',
      sectionRef: 'Sec 1.5 · Textbook pp. 12–14',
      title: "8-Bit Register & 2's Complement Lab",
      objective: "Toggle 8 bits to compare unsigned Whole Numbers (0–255) and signed Integers (−128 to +127) using MSB and 2's complement."
    },
    {
      id: 'sim6-binary-arithmetic',
      chapter: 'ch1',
      sectionRef: 'Sec 1.6 · Textbook pp. 14–17',
      title: 'Binary Arithmetic Stepper',
      objective: "Step through textbook base-2 addition, 2's complement subtraction, left-shift multiplication, and binary division."
    },
    {
      id: 'sim7-text-storage',
      chapter: 'ch1',
      sectionRef: 'Sec 1.7 · Textbook pp. 17–21 · Table 1.3',
      title: 'ASCII, Unicode (Urdu) & 1024-Step Storage',
      objective: 'Compare Standard ASCII, UTF-8/16/32 on English and Urdu characters, compare HDD/SSD/Cloud, and convert byte units.'
    },
    {
      id: 'sim8-troubleshooting',
      chapter: 'ch2',
      sectionRef: 'Chapter 2 · Textbook Page 39 Only',
      title: 'Importance of Troubleshooting Analyzer',
      objective: 'Examine all six Page 39 benefits of troubleshooting and diagnose real-world school, home, and office scenarios.'
    }
  ];

  var DIAGRAMS = [
    {
      id: 'fig1-1',
      chapter: 'ch1',
      title: 'Fig 1.1: Computer System Hardware Components',
      pageRef: 'Textbook Page 2 · Section 1.1',
      isSimplifiedIllustration: false,
      description: 'Identify the four interconnected hardware blocks that take raw data in, process it, store it, and send useful information out.',
      wordBank: ['Input Device', 'System Unit', 'Output Devices', 'Mass Storage Device'],
      slots: [
        { num: 1, label: 'Input Device', hint: 'Sends raw data into the computer (e.g., Keyboard, Mouse).', explanation: 'Input Devices feed raw data from the user or environment into the System Unit.' },
        { num: 2, label: 'System Unit', hint: 'Central housing containing CPU and main memory that processes data.', explanation: 'The System Unit processes raw data and coordinates communication across components.' },
        { num: 3, label: 'Output Devices', hint: 'Presents processed results (e.g., Monitor, Printer).', explanation: 'Output Devices deliver useful, processed information back to the user.' },
        { num: 4, label: 'Mass Storage Device', hint: 'Holds programs and files permanently (e.g., HDD / SSD).', explanation: 'Mass Storage Devices retain data and software permanently even when power is off.' }
      ],
      identifyPrompts: [
        { targetNum: 2, prompt: 'Which numbered block houses the CPU and main memory to process raw data?', answer: 'System Unit' },
        { targetNum: 4, prompt: 'Which numbered block saves files permanently on HDD or SSD?', answer: 'Mass Storage Device' }
      ],
      functionMatches: [
        { func: 'Feeds raw quiz marks (78, 84, 90) into the system', answer: 'Input Device' },
        { func: 'Processes instructions and turns raw data into results', answer: 'System Unit' },
        { func: 'Displays or prints the final merit sheet', answer: 'Output Devices' },
        { func: 'Retains saved documents permanently across restarts', answer: 'Mass Storage Device' }
      ],
      realLifeExample: {
        scenario: 'A school clerk scans an admission form, the PC verifies fee calculations, saves the record for next year, and prints a receipt.',
        question: 'Which Fig 1.1 component prints the receipt for the parent?',
        options: ['Input Device', 'System Unit', 'Output Devices', 'Mass Storage Device'],
        answer: 'Output Devices',
        explanation: 'A printer is an Output Device presenting processed information (the receipt).'
      }
    },
    {
      id: 'fig1-2',
      chapter: 'ch1',
      title: 'Fig 1.2: Von Neumann Computer Architecture',
      pageRef: 'Textbook Page 6 · Section 1.3',
      isSimplifiedIllustration: false,
      description: 'Label the core blocks of the Von Neumann stored-program computer model where a single Memory Unit stores both instructions and data.',
      wordBank: ['Input Devices', 'Central Processing Unit (CPU)', 'Memory Unit', 'Output Devices', 'System Bus'],
      slots: [
        { num: 1, label: 'Input Devices', hint: 'Provides external data and program input to the computer.', explanation: 'Input Devices supply raw data and instructions into Memory/CPU.' },
        { num: 2, label: 'Central Processing Unit (CPU)', hint: 'Contains Control Unit (CU), ALU, Program Counter, and IR.', explanation: 'The CPU fetches, decodes, and executes instructions using CU and ALU.' },
        { num: 3, label: 'Memory Unit', hint: 'Single shared store holding both program instructions and data.', explanation: 'Von Neumann architecture stores both instructions and data inside one Memory Unit.' },
        { num: 4, label: 'System Bus', hint: 'Data Bus, Address Bus, and Control Bus linking CPU, Memory, and I/O.', explanation: 'The System Bus moves data, memory addresses, and electrical control signals.' },
        { num: 5, label: 'Output Devices', hint: 'Displays or prints execution results after Storing stage.', explanation: 'Output Devices receive final information after processing.' }
      ],
      identifyPrompts: [
        { targetNum: 3, prompt: 'Which numbered block holds BOTH program instructions and data in a single store?', answer: 'Memory Unit' },
        { targetNum: 4, prompt: 'Which numbered pathway combines Data, Address, and Control lines?', answer: 'System Bus' }
      ],
      functionMatches: [
        { func: 'Decodes opcodes (CU) and computes 2 + 2 = 4 (ALU)', answer: 'Central Processing Unit (CPU)' },
        { func: 'Stores both instructions and data at numbered addresses', answer: 'Memory Unit' },
        { func: 'Transfers data, destination addresses, and control signals', answer: 'System Bus' },
        { func: 'Delivers final calculated answer to the monitor', answer: 'Output Devices' }
      ],
      realLifeExample: {
        scenario: 'While computing 2 + 2, the Program Counter points to Memory address 104, and the destination address travels across wires to retrieve the ADD instruction.',
        question: 'Which numbered structure in Fig 1.2 carries that address and instruction between Memory and CPU?',
        options: ['Input Devices', 'System Bus', 'Output Devices', 'Mass Storage'],
        answer: 'System Bus',
        explanation: 'The System Bus (specifically Address Bus + Data Bus + Control Bus) links CPU and Memory Unit.'
      }
    },
    {
      id: 'fig1-5-ladder',
      chapter: 'ch1',
      title: 'Fig 1.5: Decimal-to-Hexadecimal Division Ladder (2297₁₀)',
      pageRef: 'Textbook Page 12 · Section 1.4',
      isSimplifiedIllustration: false,
      description: 'Complete the textbook repeated-division ladder for converting 2297₁₀ into Hexadecimal (8F9₁₆) and identify why remainders are read upward.',
      wordBank: ['Divisor (16)', 'Remainder 9', 'Remainder 15 → F', 'Remainder 8', 'Bottom-to-Top Answer: 8F9₁₆'],
      slots: [
        { num: 1, label: 'Divisor (16)', hint: 'Target base used at every division step.', explanation: 'To convert Decimal to Hexadecimal, repeatedly divide by base 16.' },
        { num: 2, label: 'Remainder 9', hint: '2297 ÷ 16 = 143 with this first remainder (LSB).', explanation: '16 × 143 = 2288; 2297 − 2288 = 9.' },
        { num: 3, label: 'Remainder 15 → F', hint: '143 ÷ 16 = 8 with remainder 15, written as a hex letter.', explanation: '16 × 8 = 128; 143 − 128 = 15, which equals F in Hexadecimal.' },
        { num: 4, label: 'Remainder 8', hint: '8 ÷ 16 = 0 with this final remainder (MSB).', explanation: '8 is smaller than 16, so quotient becomes 0 and remainder is 8.' },
        { num: 5, label: 'Bottom-to-Top Answer: 8F9₁₆', hint: 'Final hexadecimal result read from bottom remainder up.', explanation: 'Reading bottom to top yields 8, F, 9 → 8F9₁₆ (Fig 1.5, p. 12).' }
      ],
      identifyPrompts: [
        { targetNum: 3, prompt: 'In step 2 (143 ÷ 16 = 8 r15), which hex symbol replaces remainder 15?', answer: 'Remainder 15 → F' },
        { targetNum: 5, prompt: 'Reading remainders from bottom to top produces which value?', answer: 'Bottom-to-Top Answer: 8F9₁₆' }
      ],
      functionMatches: [
        { func: 'Repeatedly divides the decimal quotient at each row', answer: 'Divisor (16)' },
        { func: 'Forms the rightmost hex digit (ones place) of 8F9₁₆', answer: 'Remainder 9' },
        { func: 'Converts decimal remainder 15 into its base-16 letter', answer: 'Remainder 15 → F' },
        { func: 'Gives the correct final result by reversing division order', answer: 'Bottom-to-Top Answer: 8F9₁₆' }
      ],
      realLifeExample: {
        scenario: 'A student solves 2297 ÷ 16 correctly on paper getting remainders 9, 15, 8 from top to bottom, but writes 9F8₁₆ instead of 8F9₁₆.',
        question: 'Which rule from Fig 1.5 did the student forget?',
        options: ['Divisor (16)', 'Remainder 15 → F', 'Bottom-to-Top Answer: 8F9₁₆', 'Remainder 8'],
        answer: 'Bottom-to-Top Answer: 8F9₁₆',
        explanation: 'Remainders from repeated division must ALWAYS be read from bottom to top.'
      }
    },
    {
      id: 'ch2-p39-hub',
      chapter: 'ch2',
      title: 'Importance of Troubleshooting Six-Pillar Hub',
      pageRef: 'Textbook Page 39 · Simplified Educational Illustration',
      isSimplifiedIllustration: true,
      description: 'Label all six textbook benefits of troubleshooting (Page 39). Simplified educational diagram summarizing text content on p. 39.',
      wordBank: [
        'Preventing Downtime',
        'Ensuring Data Integrity',
        'Improving Security',
        'Enhancing Performance',
        'Extending Equipment Life',
        'Saving Costs'
      ],
      slots: [
        { num: 1, label: 'Preventing Downtime', hint: 'Minimizes non-operational time, keeping business and productivity running.', explanation: 'Resolving faults quickly keeps systems operational and avoids lost productivity.' },
        { num: 2, label: 'Ensuring Data Integrity', hint: 'Detects bugs or hardware faults corrupting stored data.', explanation: 'Keeps data accurate and reliable by stopping software/hardware corruption.' },
        { num: 3, label: 'Improving Security', hint: 'Addresses weakness breaches to protect Confidentiality, Integrity, Availability.', explanation: 'Quickly fixing security weaknesses guards systems against cyber-attacks (CIA).' },
        { num: 4, label: 'Enhancing Performance', hint: 'Fixes insufficient memory, software conflicts, or hardware malfunctions.', explanation: 'Identifies and fixes root causes of system slowdowns.' },
        { num: 5, label: 'Extending Equipment Life', hint: 'Early maintenance prevents wear and tear.', explanation: 'Prompt repairs extend the useful lifespan of hardware.' },
        { num: 6, label: 'Saving Costs', hint: 'Avoids expensive breakdowns, repairs, and replacements.', explanation: 'Prevents major outages and saves money on costly hardware replacement.' }
      ],
      identifyPrompts: [
        { targetNum: 3, prompt: 'Which numbered pillar maintains Confidentiality, Integrity, and Availability (CIA)?', answer: 'Improving Security' },
        { targetNum: 4, prompt: 'Which numbered pillar resolves insufficient memory and software conflicts?', answer: 'Enhancing Performance' }
      ],
      functionMatches: [
        { func: 'Keeps a busy shop billing counter operational without idle waits', answer: 'Preventing Downtime' },
        { func: 'Stops software bugs from corrupting saved exam marks', answer: 'Ensuring Data Integrity' },
        { func: 'Patches a network vulnerability before unauthorized access', answer: 'Improving Security' },
        { func: 'Prevents minor cooling dust/faults from ruining hardware early', answer: 'Extending Equipment Life' }
      ],
      realLifeExample: {
        scenario: 'A school principal notices the accounts computer freezes weekly and occasionally scrambles fee balances.',
        question: 'Fixing the bug so fee balances remain accurate primarily protects which Page 39 pillar?',
        options: ['Ensuring Data Integrity', 'Hexadecimal Conversion', 'Extending Equipment Life', 'Saving Costs'],
        answer: 'Ensuring Data Integrity',
        explanation: 'Preventing software bugs from corrupting stored records is Ensuring Data Integrity (Page 39).'
      }
    }
  ];

  // Persistent per-sim local interactive UI state (survives tab redraws inside session)
  var simUI = {
    sim1: { scenario: 'school', activeStep: 0, comp: 'Input Device', bankSel: '', placements: {}, qChoice: '', checked: false },
    sim2: { layer: 'system', bankSel: '', placements: {}, checked: false },
    sim3: { comp: 'CPU', cycleStep: 0, orderSlots: [null, null, null, null], orderSel: '', qAddr: '', qMem: '', checked: false },
    sim4: { dec: 83, base: 2, p1: '', p2: '', p3: '', p4: '', checked: false },
    sim5: { signed: true, bits: [1, 1, 1, 1, 1, 0, 1, 1], taskIdx: 0, qBytes: '', checked: false },
    sim6: { op: 'add', step: 0, pAdd: '', pSub: '', pMul: '', pDiv: '', checked: false },
    sim7: { textPreset: 'pk', sizeIdx: 1, q1: '', q2: '', q3: '', checked: false },
    sim8: { pillar: 0, caseIdx: 0, cause: '', action: '', pillarAns: '', checked: false },
    diag: { task: 'label', selectedWord: '', labelAns: {}, labelChecked: false, idAns: {}, idChecked: false, fnAns: {}, fnChecked: false, exChoice: '', exChecked: false }
  };

  function toBaseDigits(n, base) {
    if (n === 0) return { steps: [{ dividend: 0, quotient: 0, remainder: 0, sym: '0' }], out: '0' };
    var chars = '0123456789ABCDEF';
    var steps = [];
    var cur = n;
    var out = '';
    while (cur > 0) {
      var q = Math.floor(cur / base);
      var r = cur % base;
      var sym = chars[r];
      steps.push({ dividend: cur, quotient: q, remainder: r, sym: sym });
      out = sym + out;
      cur = q;
    }
    return { steps: steps, out: out };
  }

  function groupBits(binStr, size) {
    var padLen = (size - (binStr.length % size)) % size;
    var padded = '';
    for (var i = 0; i < padLen; i++) padded += '0';
    padded += binStr;
    var groups = [];
    var chars = '0123456789ABCDEF';
    for (var j = 0; j < padded.length; j += size) {
      var chunk = padded.slice(j, j + size);
      groups.push({ bits: chunk, digit: chars[parseInt(chunk, 2)] });
    }
    return groups;
  }

  function renderSimBody(simId) {
    var mode = simUI._mode || 'demo';
    if (simId === 'sim1-system-ipo') return renderSim1(mode);
    if (simId === 'sim2-software-bridge') return renderSim2(mode);
    if (simId === 'sim3-von-neumann') return renderSim3(mode);
    if (simId === 'sim4-number-systems') return renderSim4(mode);
    if (simId === 'sim5-data-rep') return renderSim5(mode);
    if (simId === 'sim6-binary-arithmetic') return renderSim6(mode);
    if (simId === 'sim7-text-storage') return renderSim7(mode);
    return renderSim8(mode);
  }

  // --- SIM 1: System & IPO ---
  function renderSim1(mode) {
    var st = simUI.sim1;
    var scenarios = {
      school: {
        title: 'School Result System',
        env: 'Classroom / Examination Records',
        steps: [
          { name: '1. Input (Raw Data)', detail: 'Clerk enters unorganized marks: 78, 85, 91, 74 via Keyboard.' },
          { name: '2. Process (System Unit)', detail: 'CPU sums marks (328), computes 82.0%, and assigns Grade A.' },
          { name: '3. Output (Information)', detail: 'Monitor & Printer display a clear Student Report Card.' }
        ]
      },
      thermostat: {
        title: 'Home Room Thermostat',
        env: 'Surrounding Room Air Temperature',
        steps: [
          { name: '1. Input (Environment)', detail: 'Temperature sensor reads 32°C from the room air.' },
          { name: '2. Process (Controller)', detail: 'Compares 32°C against 24°C target → decides cooling is needed.' },
          { name: '3. Output (Action)', detail: 'Sends electrical signal to switch the AC cooler ON.' }
        ]
      }
    };
    var sc = scenarios[st.scenario];
    var comps = {
      'Input Device': 'Sends raw data into the computer (e.g., Keyboard, Mouse, Sensor).',
      'System Unit': 'Contains the CPU & Memory; processes raw data into meaningful information.',
      'Output Devices': 'Displays or prints processed useful information (e.g., Monitor, Printer).',
      'Mass Storage Device': 'Stores files and programs permanently (e.g., HDD, SSD).'
    };

    if (mode === 'demo') {
      var html = '<div class="stack-sm">' +
        '<div class="row-wrap">' +
          '<button type="button" class="btn ' + (st.scenario === 'school' ? 'btn-primary' : '') + '" data-s1-sc="school">School Marks IPO</button>' +
          '<button type="button" class="btn ' + (st.scenario === 'thermostat' ? 'btn-primary' : '') + '" data-s1-sc="thermostat">Thermostat IPO</button>' +
        '</div>' +
        '<div class="card-muted">' +
          '<div class="meta-line"><strong>' + esc(sc.title) + '</strong> · External Environment: ' + esc(sc.env) + '</div>' +
          '<div class="grid-3" style="margin-top:12px;">';
      sc.steps.forEach(function (step, idx) {
        html += '<button type="button" class="option-btn ' + (st.activeStep === idx ? 'selected' : '') + '" data-s1-step="' + idx + '">' +
          '<strong>' + esc(step.name) + '</strong><br><span style="font-size:0.82rem;">' + esc(step.detail) + '</span></button>';
      });
      html += '</div></div>' +
        '<div class="card-muted"><div class="h3-title">Clickable Fig 1.1 Components</div>' +
        '<div class="row-wrap" style="margin-top:10px;">';
      Object.keys(comps).forEach(function (c) {
        html += '<button type="button" class="btn ' + (st.comp === c ? 'btn-primary' : '') + '" data-s1-comp="' + esc(c) + '">' + esc(c) + '</button>';
      });
      html += '</div><div class="notice" style="margin-top:10px;"><strong>' + esc(st.comp) + ':</strong> ' + esc(comps[st.comp]) + '</div></div></div>';
      return html;
    }

    var bank = ['Input Device', 'System Unit', 'Output Devices', 'Mass Storage Device'];
    var targets = [
      { id: 't1', prompt: 'Keyboard typing raw marks 78, 85, 91', ans: 'Input Device' },
      { id: 't2', prompt: 'Calculates total percentage inside the PC', ans: 'System Unit' },
      { id: 't3', prompt: 'Monitor displaying final merit sheet', ans: 'Output Devices' },
      { id: 't4', prompt: 'SSD saving class records permanently', ans: 'Mass Storage Device' }
    ];
    var pHtml = '<div class="stack-sm">' +
      '<p class="lead">Select or drag a component from the Word Bank onto each scenario slot, then answer the concept check.</p>' +
      '<div class="row-wrap">';
    bank.forEach(function (w) {
      pHtml += '<button type="button" draggable="true" class="btn ' + (st.bankSel === w ? 'btn-primary' : '') + '" data-s1-bank="' + esc(w) + '">' + esc(w) + '</button>';
    });
    pHtml += '</div><div class="grid-2">';
    var correctCount = 0;
    targets.forEach(function (t) {
      var placed = st.placements[t.id] || '';
      var isOk = st.checked && placed === t.ans;
      if (isOk) correctCount++;
      pHtml += '<div class="drop-zone ' + (placed ? 'filled' : '') + '" data-s1-drop="' + t.id + '">' +
        '<div style="font-size:0.86rem;font-weight:600;">' + esc(t.prompt) + '</div>' +
        '<button type="button" class="btn" style="margin-top:8px;width:100%;" data-s1-slot="' + t.id + '">' +
        (placed ? 'Placed: ' + esc(placed) : 'Tap or drop component here') + '</button>' +
        (st.checked ? '<div class="notice ' + (isOk ? 'correct' : 'incorrect') + '" style="margin-top:8px;">' +
          (isOk ? '✓ Correct!' : '✕ Expected: ' + esc(t.ans)) + '</div>' : '') +
      '</div>';
    });
    pHtml += '</div>' +
      '<div class="card-muted"><strong>Quick Check:</strong> When raw numbers 78, 85, 91 are organized into a merit card, they become:' +
      '<div class="row-wrap" style="margin-top:8px;">';
    ['Raw Data', 'Useful Information', 'Hardware Bus'].forEach(function (opt) {
      var cls = st.qChoice === opt ? 'selected' : '';
      if (st.checked) {
        if (opt === 'Useful Information') cls = 'correct';
        else if (st.qChoice === opt) cls = 'incorrect';
      }
      pHtml += '<button type="button" class="btn ' + cls + '" data-s1-q="' + esc(opt) + '">' + esc(opt) + '</button>';
    });
    pHtml += '</div></div>' +
      '<div class="row-wrap">' +
        '<button type="button" class="btn btn-primary" data-s1-check="1">Check Answers</button>' +
        '<button type="button" class="btn" data-s1-reset="1">Reset / Try Again</button>' +
        (st.checked ? '<span class="meta-accent">Score: ' + (correctCount + (st.qChoice === 'Useful Information' ? 1 : 0)) + ' / 5</span>' : '') +
      '</div></div>';
    return pHtml;
  }

  // --- SIM 2: Software Bridge ---
  function renderSim2(mode) {
    var st = simUI.sim2;
    if (mode === 'demo') {
      var layers = [
        { id: 'app', title: 'Layer 3 · Application Software', desc: 'User-installed programs for specific tasks: Microsoft Word, Google Chrome, VLC Media Player, Minecraft.' },
        { id: 'system', title: 'Layer 2 · System Software (The Bridge)', desc: 'Pre-installed management software: Operating Systems (Windows, Linux, macOS), Device Drivers (Printer Driver), Utility Programs (Antivirus, Disk Cleanup).' },
        { id: 'hw', title: 'Layer 1 · Physical Hardware', desc: 'Tangible devices: CPU, Memory, Keyboard, Monitor, Printer, HDD/SSD.' }
      ];
      var out = '<div class="stack-sm">';
      layers.forEach(function (ly) {
        out += '<button type="button" class="option-btn ' + (st.layer === ly.id ? 'selected' : '') + '" data-s2-layer="' + ly.id + '">' +
          '<strong>' + esc(ly.title) + '</strong><br><span style="font-size:0.84rem;">' + esc(ly.desc) + '</span></button>';
      });
      out += '<div class="notice"><strong>Walk-through (Printing an Essay):</strong> Clicking Print in <em>MS Word</em> (Application) asks <em>Windows OS &amp; Printer Driver</em> (System Software) to drive the <em>Printer</em> (Hardware). Historical note (p. 4): First computer virus "Creeper" (1971).</div></div>';
      return out;
    }

    var items = [
      { id: 'i1', name: 'Windows OS', cat: 'System Software' },
      { id: 'i2', name: 'Printer Driver', cat: 'System Software' },
      { id: 'i3', name: 'Antivirus Utility', cat: 'System Software' },
      { id: 'i4', name: 'Disk Cleanup', cat: 'System Software' },
      { id: 'i5', name: 'Microsoft Word', cat: 'Application Software' },
      { id: 'i6', name: 'Google Chrome', cat: 'Application Software' },
      { id: 'i7', name: 'VLC Media Player', cat: 'Application Software' },
      { id: 'i8', name: 'Minecraft', cat: 'Application Software' }
    ];
    var html = '<div class="stack-sm"><p class="lead">Select or drag each software item into System Software or Application Software.</p><div class="row-wrap">';
    items.forEach(function (it) {
      var placed = st.placements[it.id];
      html += '<button type="button" draggable="true" class="btn ' + (st.bankSel === it.id ? 'btn-primary' : '') + '" data-s2-item="' + it.id + '">' +
        esc(it.name) + (placed ? ' (' + (placed === 'System Software' ? 'Sys' : 'App') + ')' : '') + '</button>';
    });
    html += '</div><div class="grid-2">';
    var ok = 0;
    ['System Software', 'Application Software'].forEach(function (bucket) {
      var inside = items.filter(function (it) { return st.placements[it.id] === bucket; });
      html += '<div class="drop-zone filled" data-s2-bucket="' + bucket + '">' +
        '<div class="row-between"><strong>' + bucket + '</strong><button type="button" class="btn" style="min-height:34px;padding:4px 10px;" data-s2-assign="' + bucket + '">Place Selected Here</button></div>' +
        '<div class="stack-sm" style="margin-top:10px;">';
      if (inside.length === 0) html += '<div class="meta-line">No items placed yet.</div>';
      inside.forEach(function (it) {
        var right = it.cat === bucket;
        if (st.checked && right) ok++;
        html += '<div class="notice ' + (st.checked ? (right ? 'correct' : 'incorrect') : '') + '">' +
          esc(it.name) + (st.checked ? (right ? ' ✓' : ' ✕ (belongs to ' + it.cat + ')') : '') + '</div>';
      });
      html += '</div></div>';
    });
    html += '</div><div class="row-wrap">' +
      '<button type="button" class="btn btn-primary" data-s2-check="1">Check Classification</button>' +
      '<button type="button" class="btn" data-s2-reset="1">Reset / Try Again</button>' +
      (st.checked ? '<span class="meta-accent">Correctly placed: ' + ok + ' / ' + items.length + '</span>' : '') +
      '</div></div>';
    return html;
  }

  // --- SIM 3: Von Neumann ---
  function renderSim3(mode) {
    var st = simUI.sim3;
    var blocks = {
      'Input': 'Input Devices send program instructions and data (like 2 and 2) into the system.',
      'CPU': 'Control Unit (CU) decodes opcodes, Program Counter (PC) tracks next address, IR holds current instruction, and ALU runs math/logic.',
      'Memory': 'Single Memory Unit holds BOTH program instructions and data together—key hallmark of Von Neumann architecture (p. 6).',
      'Bus': 'System Bus connects parts via Data Bus (data), Address Bus (destination address), and Control Bus (control signals).',
      'Output': 'Output Devices present final stored outcomes (e.g., 4 on screen).'
    };
    var cycle = [
      { stage: '1. Fetching', detail: 'Program Counter (PC) points to next instruction in Memory; instruction is copied into the Instruction Register (IR).' },
      { stage: '2. Decoding', detail: 'Control Unit (CU) translates the ADD opcode and determines which operands (2 and 2) are required.' },
      { stage: '3. Execution', detail: 'Arithmetic Logic Unit (ALU) performs the arithmetic computation: 2 + 2 = 4.' },
      { stage: '4. Storing', detail: 'The computed result (4) is written back to Memory or sent to an Output Device.' }
    ];

    if (mode === 'demo') {
      var h = '<div class="stack-sm"><div class="row-wrap">';
      Object.keys(blocks).forEach(function (k) {
        h += '<button type="button" class="btn ' + (st.comp === k ? 'btn-primary' : '') + '" data-s3-comp="' + k + '">' + k + '</button>';
      });
      h += '</div><div class="notice"><strong>' + st.comp + ':</strong> ' + esc(blocks[st.comp]) + '</div>' +
        '<div class="card-muted"><div class="row-between"><strong>4-Stage Instruction Cycle (Evaluating 2 + 2)</strong>' +
        '<div class="row-wrap"><button type="button" class="btn" data-s3-prev="1">Prev</button>' +
        '<button type="button" class="btn btn-primary" data-s3-next="1">Next Stage</button></div></div>' +
        '<div class="grid-4" style="margin-top:10px;">';
      cycle.forEach(function (c, i) {
        h += '<button type="button" class="option-btn ' + (st.cycleStep === i ? 'selected' : '') + '" data-s3-step="' + i + '">' +
          '<strong>' + esc(c.stage) + '</strong><br><span style="font-size:0.8rem;">' + esc(c.detail) + '</span></button>';
      });
      h += '</div></div></div>';
      return h;
    }

    var stages = ['Fetching', 'Decoding', 'Execution', 'Storing'];
    var html = '<div class="stack-sm"><p class="lead">Arrange the 4 stages of the Instruction Cycle in exact textbook order, then answer two Von Neumann checks.</p>' +
      '<div class="row-wrap">';
    stages.forEach(function (sg) {
      html += '<button type="button" class="btn ' + (st.orderSel === sg ? 'btn-primary' : '') + '" data-s3-pick="' + sg + '">' + sg + '</button>';
    });
    html += '</div><div class="grid-4">';
    var orderOk = 0;
    for (var i = 0; i < 4; i++) {
      var val = st.orderSlots[i];
      var match = st.checked && val === stages[i];
      if (match) orderOk++;
      html += '<button type="button" class="option-btn ' + (st.checked ? (match ? 'correct' : 'incorrect') : (val ? 'selected' : '')) + '" data-s3-slot="' + i + '">' +
        'Stage ' + (i + 1) + ': ' + (val ? esc(val) : 'Tap to place') + '</button>';
    }
    html += '</div>' +
      '<div class="grid-2"><div class="card-muted"><strong>Which bus carries the memory destination address?</strong><div class="stack-sm" style="margin-top:8px;">';
    ['Data Bus', 'Address Bus', 'Control Bus'].forEach(function (o) {
      var cl = st.qAddr === o ? 'selected' : '';
      if (st.checked) { if (o === 'Address Bus') cl = 'correct'; else if (st.qAddr === o) cl = 'incorrect'; }
      html += '<button type="button" class="option-btn ' + cl + '" data-s3-qaddr="' + o + '">' + o + '</button>';
    });
    html += '</div></div><div class="card-muted"><strong>Von Neumann Memory stores:</strong><div class="stack-sm" style="margin-top:8px;">';
    ['Both program instructions and data in a single store', 'Only arithmetic results', 'Only keyboard strokes'].forEach(function (o) {
      var ans = 'Both program instructions and data in a single store';
      var cl = st.qMem === o ? 'selected' : '';
      if (st.checked) { if (o === ans) cl = 'correct'; else if (st.qMem === o) cl = 'incorrect'; }
      html += '<button type="button" class="option-btn ' + cl + '" data-s3-qmem="' + esc(o) + '">' + esc(o) + '</button>';
    });
    html += '</div></div></div><div class="row-wrap">' +
      '<button type="button" class="btn btn-primary" data-s3-check="1">Check Answers</button>' +
      '<button type="button" class="btn" data-s3-reset="1">Reset / Try Again</button>' +
      (st.checked ? '<span class="meta-accent">Score: ' + (orderOk + (st.qAddr === 'Address Bus' ? 1 : 0) + (st.qMem === 'Both program instructions and data in a single store' ? 1 : 0)) + ' / 6</span>' : '') +
      '</div></div>';
    return html;
  }

  // --- SIM 4: Number Systems ---
  function renderSim4(mode) {
    var st = simUI.sim4;
    var n = Math.max(0, Math.min(4095, parseInt(st.dec, 10) || 0));
    var binInfo = toBaseDigits(n, 2);
    var octInfo = toBaseDigits(n, 8);
    var hexInfo = toBaseDigits(n, 16);
    var activeInfo = st.base === 2 ? binInfo : (st.base === 8 ? octInfo : hexInfo);
    var octGroups = groupBits(binInfo.out, 3);
    var hexGroups = groupBits(binInfo.out, 4);

    if (mode === 'demo') {
      var h = '<div class="stack-sm"><div class="row-wrap">' +
        '<label>Decimal (0–4095): <input type="number" min="0" max="4095" class="input-field mono" style="width:120px;display:inline-block;" id="s4-dec-input" value="' + n + '" /></label>' +
        [11, 83, 419, 2297].map(function (p) {
          return '<button type="button" class="btn ' + (n === p ? 'btn-primary' : '') + '" data-s4-preset="' + p + '">' + p + '</button>';
        }).join('') +
        '</div><div class="grid-3">' +
          '<div class="card-muted"><div class="meta-line">Binary (Base 2)</div><div class="h2-title mono">' + binInfo.out + '₂</div></div>' +
          '<div class="card-muted"><div class="meta-line">Octal (Base 8)</div><div class="h2-title mono">' + octInfo.out + '₈</div></div>' +
          '<div class="card-muted"><div class="meta-line">Hexadecimal (Base 16)</div><div class="h2-title mono">' + hexInfo.out + '₁₆</div></div>' +
        '</div><div class="row-wrap">' +
          '<button type="button" class="btn ' + (st.base === 2 ? 'btn-primary' : '') + '" data-s4-base="2">÷ 2 Ladder</button>' +
          '<button type="button" class="btn ' + (st.base === 8 ? 'btn-primary' : '') + '" data-s4-base="8">÷ 8 Ladder</button>' +
          '<button type="button" class="btn ' + (st.base === 16 ? 'btn-primary' : '') + '" data-s4-base="16">÷ 16 Ladder</button>' +
        '</div><div class="table-wrap"><table><thead><tr><th>Division Step</th><th>Quotient</th><th>Remainder (Read Bottom ↑ to Top)</th></tr></thead><tbody>';
      activeInfo.steps.forEach(function (row) {
        h += '<tr class="mono"><td>' + row.dividend + ' ÷ ' + st.base + '</td><td>' + row.quotient + '</td><td><strong>' + row.remainder + (row.remainder >= 10 ? ' (' + row.sym + ')' : '') + '</strong></td></tr>';
      });
      h += '</tbody></table></div><div class="grid-2">' +
        '<div class="card-muted"><strong>3-Bit Grouping → Octal:</strong> <span class="mono">' +
          octGroups.map(function (g) { return g.bits + '→' + g.digit; }).join(' | ') + ' = ' + octInfo.out + '₈</span></div>' +
        '<div class="card-muted"><strong>4-Bit Grouping → Hex:</strong> <span class="mono">' +
          hexGroups.map(function (g) { return g.bits + '→' + g.digit; }).join(' | ') + ' = ' + hexInfo.out + '₁₆</span></div>' +
        '</div></div>';
      return h;
    }

    var drills = [
      { key: 'p1', label: 'Convert 83₁₀ to Binary (Fig 1.3):', ans: '1010011' },
      { key: 'p2', label: 'Convert 45₁₀ to Octal:', ans: '55' },
      { key: 'p3', label: 'Convert 110101011₂ to Octal using 3-bit groups:', ans: '653' },
      { key: 'p4', label: 'Convert 2297₁₀ to Hexadecimal (Fig 1.5):', ans: '8F9' }
    ];
    var p = '<div class="stack-sm"><p class="lead">Type each converted answer (digits/letters only, no subscript needed).</p><div class="grid-2">';
    var sc = 0;
    drills.forEach(function (d) {
      var val = (st[d.key] || '').trim().toUpperCase();
      var ok = st.checked && val === d.ans;
      if (ok) sc++;
      p += '<div class="card-muted"><label style="font-weight:600;font-size:0.88rem;">' + esc(d.label) +
        '<input type="text" class="input-field mono" style="margin-top:6px;" data-s4-inp="' + d.key + '" value="' + esc(st[d.key]) + '" /></label>' +
        (st.checked ? '<div class="notice ' + (ok ? 'correct' : 'incorrect') + '" style="margin-top:8px;">' + (ok ? '✓ Correct!' : '✕ Answer: ' + d.ans) + '</div>' : '') +
        '</div>';
    });
    p += '</div><div class="row-wrap">' +
      '<button type="button" class="btn btn-primary" data-s4-check="1">Check Conversions</button>' +
      '<button type="button" class="btn" data-s4-reset="1">Reset / Try Again</button>' +
      (st.checked ? '<span class="meta-accent">Score: ' + sc + ' / 4</span>' : '') +
      '</div></div>';
    return p;
  }

  // --- SIM 5: 8-bit Register & 2's Complement ---
  function computeRegValue(bits, signed) {
    var unsigned = 0;
    for (var i = 0; i < 8; i++) unsigned += bits[i] * Math.pow(2, 7 - i);
    var signedVal = (signed && bits[0] === 1) ? unsigned - 256 : unsigned;
    return { unsigned: unsigned, signedVal: signedVal, bin: bits.join('') };
  }

  function renderSim5(mode) {
    var st = simUI.sim5;
    var info = computeRegValue(st.bits, st.signed);
    var weights = [128, 64, 32, 16, 8, 4, 2, 1];
    var tasks = [
      { prompt: "Set the 8-bit Signed Register to −5 using 2's complement (11111011₂).", targetSigned: true, targetBits: '11111011' },
      { prompt: 'Set the 8-bit Signed Register to +127 (maximum positive signed byte).', targetSigned: true, targetBits: '01111111' },
      { prompt: 'Set the 8-bit Unsigned Register to 255 (2⁸ − 1).', targetSigned: false, targetBits: '11111111' }
    ];

    var gridHtml = '<div class="bit-grid">';
    for (var i = 0; i < 8; i++) {
      var label = (i === 0 && st.signed) ? 'Sign (−128)' : String(weights[i]);
      gridHtml += '<button type="button" class="bit-cell ' + (st.bits[i] ? 'on' : '') + '" data-s5-bit="' + i + '">' +
        '<div style="font-size:0.72rem;opacity:0.85;">' + label + '</div>' +
        '<div class="mono" style="font-size:1.3rem;font-weight:700;">' + st.bits[i] + '</div>' +
        '</button>';
    }
    gridHtml += '</div>';

    if (mode === 'demo') {
      var absVal = Math.abs(info.signedVal);
      var posBin = ('00000000' + absVal.toString(2)).slice(-8);
      var ones = posBin.split('').map(function (b) { return b === '0' ? '1' : '0'; }).join('');
      return '<div class="stack-sm">' +
        '<div class="row-wrap">' +
          '<button type="button" class="btn ' + (!st.signed ? 'btn-primary' : '') + '" data-s5-mode="unsigned">Whole Numbers (0–255)</button>' +
          '<button type="button" class="btn ' + (st.signed ? 'btn-primary' : '') + '" data-s5-mode="signed">Signed Integers (−128 to +127)</button>' +
          '<button type="button" class="btn" data-s5-preset="pos5">Load +5</button>' +
          '<button type="button" class="btn" data-s5-preset="neg5">Load −5</button>' +
          '<button type="button" class="btn" data-s5-preset="max255">Load 255</button>' +
        '</div>' + gridHtml +
        '<div class="grid-2">' +
          '<div class="card-muted"><div class="meta-line">Binary Register</div><div class="h2-title mono">' + info.bin + '₂</div></div>' +
          '<div class="card-muted"><div class="meta-line">Decimal Value</div><div class="h2-title mono">' + (st.signed ? info.signedVal : info.unsigned) + '</div></div>' +
        '</div>' +
        (st.signed && info.signedVal < 0
          ? '<div class="notice"><strong>2\'s Complement Trace for ' + info.signedVal + ':</strong> Positive +' + absVal + ' = <span class="mono">' + posBin + '</span> → 1\'s Comp (invert) = <span class="mono">' + ones + '</span> → Add 1 = <span class="mono">' + info.bin + '</span></div>'
          : '<div class="notice">Click any bit above to toggle 0/1. Notice how the MSB (leftmost bit) equals 128 in Unsigned mode and the Sign Bit in Signed mode.</div>') +
        '</div>';
    }

    var task = tasks[st.taskIdx];
    var regMatch = st.checked && info.bin === task.targetBits;
    var qMatch = st.checked && st.qBytes === '4 bytes (32 bits)';
    return '<div class="stack-sm">' +
      '<div class="row-between"><strong>Challenge ' + (st.taskIdx + 1) + ' of ' + tasks.length + ':</strong>' +
      '<div class="row-wrap">' + tasks.map(function (_, idx) {
        return '<button type="button" class="btn ' + (st.taskIdx === idx ? 'btn-primary' : '') + '" data-s5-task="' + idx + '">Task ' + (idx + 1) + '</button>';
      }).join('') + '</div></div>' +
      '<div class="notice">' + esc(task.prompt) + ' Current register: <span class="mono">' + info.bin + '₂</span> (' + (task.targetSigned ? info.signedVal : info.unsigned) + ')</div>' +
      gridHtml +
      '<div class="card-muted"><strong>Quick Check (Textbook MCQ 8):</strong> How many bytes does a typical integer occupy?' +
      '<div class="row-wrap" style="margin-top:8px;">' + ['1 byte', '2 bytes', '4 bytes (32 bits)', '8 bytes'].map(function (opt) {
        var c = st.qBytes === opt ? 'selected' : '';
        if (st.checked) { if (opt === '4 bytes (32 bits)') c = 'correct'; else if (st.qBytes === opt) c = 'incorrect'; }
        return '<button type="button" class="btn ' + c + '" data-s5-q="' + esc(opt) + '">' + esc(opt) + '</button>';
      }).join('') + '</div></div>' +
      '<div class="row-wrap">' +
        '<button type="button" class="btn btn-primary" data-s5-check="1">Verify Register &amp; Answer</button>' +
        '<button type="button" class="btn" data-s5-reset="1">Reset Register</button>' +
      '</div>' +
      (st.checked ? '<div class="notice ' + (regMatch && qMatch ? 'correct' : 'incorrect') + '">' +
        '<div>' + (regMatch ? '✓ Register matches ' + task.targetBits + '₂!' : '✕ Register is ' + info.bin + '₂; target is ' + task.targetBits + '₂.') + '</div>' +
        '<div>' + (qMatch ? '✓ Quick Check correct (4 bytes / 32 bits).' : '✕ Quick Check: A typical integer occupies 4 bytes (32 bits).') + '</div></div>' : '') +
      '</div>';
  }

  // --- SIM 6: Binary Arithmetic ---
  function renderSim6(mode) {
    var st = simUI.sim6;
    var ops = {
      add: {
        label: 'Addition (1101 + 1011)',
        steps: [
          'Setup:       1 1 0 1₂ (13)\n           + 1 0 1 1₂ (11)',
          'Column 1:    1 + 1 = 0, carry 1',
          'Column 2:    0 + 1 + carry 1 = 0, carry 1',
          'Column 3:    1 + 0 + carry 1 = 0, carry 1',
          'Column 4:    1 + 1 + carry 1 = 1, final carry 1 → Result: 11000₂ (24)'
        ]
      },
      sub: {
        label: "2's Comp Subtraction (9 − 6)",
        steps: [
          '4-bit Inputs: 9 = 1001₂,  6 = 0110₂',
          "Step 1: 1's complement of 0110₂ = 1001₂",
          "Step 2: Add 1 → 2's complement of 6 = 1010₂",
          'Step 3: Add 1001₂ + 1010₂ = 10011₂',
          'Step 4: Discard leftmost carry bit → Answer: 0011₂ (3)'
        ]
      },
      mul: {
        label: 'Multiplication (101 × 11)',
        steps: [
          'Setup:         1 0 1₂ (5)\n             ×   1 1₂ (3)',
          'Row 1 (×1):    1 0 1',
          'Row 2 (×1, shift left 1):  1 0 1 0',
          'Add partial products: 0101 + 1010 = 1111₂ (15)'
        ]
      },
      div: {
        label: 'Division (1100 ÷ 10)',
        steps: [
          'Setup: Dividend = 1100₂ (12), Divisor = 10₂ (2)',
          'First two bits 11 ÷ 10 → Quotient 1, Remainder 1',
          'Bring down 0 → 10 ÷ 10 → Quotient 1, Remainder 0',
          'Bring down final 0 → 0 ÷ 10 = 0 → Final Quotient: 110₂ (6)'
        ]
      }
    };

    if (mode === 'demo') {
      var cur = ops[st.op];
      var visible = cur.steps.slice(0, st.step + 1).join('\n');
      return '<div class="stack-sm"><div class="row-wrap">' +
        Object.keys(ops).map(function (k) {
          return '<button type="button" class="btn ' + (st.op === k ? 'btn-primary' : '') + '" data-s6-op="' + k + '">' + esc(ops[k].label) + '</button>';
        }).join('') +
        '</div><div class="code-panel">' + esc(visible) + '</div>' +
        '<div class="row-wrap">' +
          '<button type="button" class="btn btn-primary" data-s6-next="1">Next Step (' + (st.step + 1) + '/' + cur.steps.length + ')</button>' +
          '<button type="button" class="btn" data-s6-all="1">Show All Steps</button>' +
          '<button type="button" class="btn" data-s6-reset="1">Reset</button>' +
        '</div></div>';
    }

    var drills = [
      { key: 'pAdd', q: '1100₂ + 1011₂ =', ans: '10111' },
      { key: 'pSub', q: "1010₂ − 0011₂ (4-bit 2's comp) =", ans: '0111', alt: '111' },
      { key: 'pMul', q: '101₂ × 11₂ =', ans: '1111' },
      { key: 'pDiv', q: '1100₂ ÷ 10₂ =', ans: '110' }
    ];
    var h = '<div class="stack-sm"><p class="lead">Enter the binary result for each textbook-style arithmetic drill.</p><div class="grid-2">';
    var sc = 0;
    drills.forEach(function (d) {
      var val = (st[d.key] || '').trim().replace(/\s+/g, '');
      var ok = st.checked && (val === d.ans || (d.alt && val === d.alt));
      if (ok) sc++;
      h += '<div class="card-muted"><label style="font-weight:600;">' + esc(d.q) +
        '<input type="text" class="input-field mono" style="margin-top:6px;" data-s6-inp="' + d.key + '" value="' + esc(st[d.key]) + '" /></label>' +
        (st.checked ? '<div class="notice ' + (ok ? 'correct' : 'incorrect') + '" style="margin-top:8px;">' + (ok ? '✓ Correct!' : '✕ Expected: ' + d.ans + '₂') + '</div>' : '') +
        '</div>';
    });
    h += '</div><div class="row-wrap">' +
      '<button type="button" class="btn btn-primary" data-s6-check="1">Check Arithmetic</button>' +
      '<button type="button" class="btn" data-s6-reset="1">Reset / Try Again</button>' +
      (st.checked ? '<span class="meta-accent">Score: ' + sc + ' / 4</span>' : '') +
      '</div></div>';
    return h;
  }

  // --- SIM 7: Text Encoding & Storage ---
  function renderSim7(mode) {
    var st = simUI.sim7;
    var units = ['Bytes', 'Kilobyte (KB)', 'Megabyte (MB)', 'Gigabyte (GB)', 'Terabyte (TB)', 'Petabyte (PB)', 'Exabyte (EB)', 'Zettabyte (ZB)', 'Yottabyte (YB)'];
    if (mode === 'demo') {
      var presets = {
        pk: { label: '"Pakistan" (ASCII / UTF-8)', detail: '8 English characters → Standard ASCII: 7 bits/char (8 × 1 byte in UTF-8 = 8 bytes). UTF-16 = 16 bytes. UTF-32 = 32 bytes.' },
        enA: { label: 'Letter "A" (U+0041)', detail: 'ASCII Decimal 65 (1000001₂). UTF-8: 1 byte (ASCII compatible) · UTF-16: 2 bytes · UTF-32: 4 bytes.' },
        urB: { label: 'Urdu Letter "ب" (U+0628)', detail: 'Not in 7-bit ASCII! Unicode UTF-8 encodes "ب" in 2 bytes; UTF-16 in 2 bytes; UTF-32 in 4 bytes.' }
      };
      var p = presets[st.textPreset];
      var uIdx = st.sizeIdx;
      var convLine = uIdx === 0
        ? '1 Byte = 8 Bits (Smallest addressable character unit)'
        : '1 ' + units[uIdx] + ' = 1024 ' + units[uIdx - 1];
      return '<div class="stack-sm">' +
        '<div class="row-wrap">' +
          Object.keys(presets).map(function (k) {
            return '<button type="button" class="btn ' + (st.textPreset === k ? 'btn-primary' : '') + '" data-s7-pre="' + k + '">' + esc(presets[k].label) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="notice">' + esc(p.detail) + '</div>' +
        '<div class="grid-3">' +
          '<div class="card-muted"><strong>HDD</strong><div style="font-size:0.84rem;color:var(--text-muted);">Spinning magnetic disks; large capacity, slower seek time.</div></div>' +
          '<div class="card-muted"><strong>SSD</strong><div style="font-size:0.84rem;color:var(--text-muted);">Flash memory with no moving parts; faster access times.</div></div>' +
          '<div class="card-muted"><strong>Cloud Storage</strong><div style="font-size:0.84rem;color:var(--text-muted);">Remote internet servers for backup and anywhere access.</div></div>' +
        '</div>' +
        '<div class="card-muted"><strong>1024-Step Data Storage Ladder (Table 1.3):</strong>' +
          '<div class="row-wrap" style="margin-top:8px;">' +
            units.map(function (u, idx) {
              return '<button type="button" class="btn ' + (uIdx === idx ? 'btn-primary' : '') + '" style="min-height:34px;padding:6px 10px;" data-s7-unit="' + idx + '">' + esc(u.split(' ')[0]) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="notice mono" style="margin-top:10px;">' + esc(convLine) + '</div>' +
        '</div></div>';
    }

    var qs = [
      { key: 'q1', q: 'Which Unicode format is backward compatible with 7-bit Standard ASCII?', opts: ['UTF-8', 'UTF-16', 'UTF-32'], ans: 'UTF-8' },
      { key: 'q2', q: "Which standard supports Urdu characters like 'ب' (U+0628)?", opts: ['7-bit ASCII', 'Unicode', 'Octal'], ans: 'Unicode' },
      { key: 'q3', q: 'How many Bytes equal 1 Kilobyte (KB)?', opts: ['1000', '1024', '2048'], ans: '1024' }
    ];
    var h = '<div class="stack-sm">';
    var sc = 0;
    qs.forEach(function (item) {
      var ok = st.checked && st[item.key] === item.ans;
      if (ok) sc++;
      h += '<div class="card-muted"><strong>' + esc(item.q) + '</strong><div class="row-wrap" style="margin-top:8px;">';
      item.opts.forEach(function (o) {
        var c = st[item.key] === o ? 'selected' : '';
        if (st.checked) { if (o === item.ans) c = 'correct'; else if (st[item.key] === o) c = 'incorrect'; }
        h += '<button type="button" class="btn ' + c + '" data-s7-q="' + item.key + '|' + esc(o) + '">' + esc(o) + '</button>';
      });
      h += '</div></div>';
    });
    h += '<div class="row-wrap">' +
      '<button type="button" class="btn btn-primary" data-s7-check="1">Check Answers</button>' +
      '<button type="button" class="btn" data-s7-reset="1">Reset / Try Again</button>' +
      (st.checked ? '<span class="meta-accent">Score: ' + sc + ' / 3</span>' : '') +
      '</div></div>';
    return h;
  }

  // --- SIM 8: Importance of Troubleshooting (Page 39 Only) ---
  function renderSim8(mode) {
    var st = simUI.sim8;
    var pillars = [
      { name: '1. Preventing Downtime', detail: 'Minimizes non-operational time so businesses and schools avoid lost productivity and revenue.' },
      { name: '2. Ensuring Data Integrity', detail: 'Locates software bugs or hardware failures corrupting stored data so records remain accurate and reliable.' },
      { name: '3. Improving Security', detail: 'Addresses weakness breaches promptly to protect Confidentiality, Integrity, and Availability (CIA).' },
      { name: '4. Enhancing Performance', detail: 'Fixes insufficient memory, software conflicts, or hardware malfunctions causing sluggishness.' },
      { name: '5. Extending Equipment Life', detail: 'Resolving minor faults early prevents wear and tear, extending hardware lifespan.' },
      { name: '6. Saving Costs', detail: 'Prevents major outages and saves money on expensive repairs and premature replacements.' }
    ];
    if (mode === 'demo') {
      var cur = pillars[st.pillar];
      return '<div class="stack-sm">' +
        '<div class="grid-3">' +
          pillars.map(function (p, i) {
            return '<button type="button" class="option-btn ' + (st.pillar === i ? 'selected' : '') + '" data-s8-pil="' + i + '"><strong>' + esc(p.name) + '</strong></button>';
          }).join('') +
        '</div>' +
        '<div class="notice"><strong>Page 39 Explanation — ' + esc(cur.name) + ':</strong> ' + esc(cur.detail) + '</div></div>';
    }

    var cases = [
      {
        title: 'Case 1: Shop Billing PC Freeze',
        symptom: 'A retail billing PC freezes during evening rush hours, halting checkouts.',
        causes: ['Active fault causing system downtime', 'Insufficient Unicode font', 'Octal bit grouping'],
        ansCause: 'Active fault causing system downtime',
        actions: ['Troubleshoot and restore operation immediately', 'Switch off monitors forever', 'Convert prices to Hexadecimal'],
        ansAction: 'Troubleshoot and restore operation immediately',
        pillars: ['Preventing Downtime', 'Extending Equipment Life', 'Enhancing Performance'],
        ansPillar: 'Preventing Downtime'
      },
      {
        title: 'Case 2: Corrupted Exam Records',
        symptom: 'Saved class marks show distorted totals after running an unpatched grade tool.',
        causes: ['Software bug or hardware failure corrupting data', 'Using 7-bit ASCII for English', 'Turning off Cloud backup'],
        ansCause: 'Software bug or hardware failure corrupting data',
        actions: ['Debug/fix the faulty software module & verify records', 'Rename files to binary', 'Replace keyboard'],
        ansAction: 'Debug/fix the faulty software module & verify records',
        pillars: ['Ensuring Data Integrity', 'Saving Costs', 'Preventing Downtime'],
        ansPillar: 'Ensuring Data Integrity'
      },
      {
        title: 'Case 3: Network Security Vulnerability',
        symptom: 'Lab router logs reveal an open security weakness exposing student data.',
        causes: ['Security breach weakness risking CIA', '4-byte integer overflow', 'Slow HDD rotation'],
        ansCause: 'Security breach weakness risking CIA',
        actions: ['Apply security patch promptly to protect CIA', 'Ignore until exams end', 'Install extra games'],
        ansAction: 'Apply security patch promptly to protect CIA',
        pillars: ['Improving Security', 'Enhancing Performance', 'Preventing Downtime'],
        ansPillar: 'Improving Security'
      },
      {
        title: 'Case 4: Sluggish Study Laptop',
        symptom: 'A student laptop takes minutes to open simple files and fans strain continuously.',
        causes: ['Insufficient memory, software conflicts, or hardware malfunction', 'Reading remainders bottom to top', '1 KB equaling 1024 Bytes'],
        ansCause: 'Insufficient memory, software conflicts, or hardware malfunction',
        actions: ['Close/resolve conflicting apps & inspect memory/hardware early', 'Switch to UTF-32', 'Disable System Bus'],
        ansAction: 'Close/resolve conflicting apps & inspect memory/hardware early',
        pillars: ['Enhancing Performance', 'Improving Security', 'Ensuring Data Integrity'],
        ansPillar: 'Enhancing Performance'
      }
    ];
    var cs = cases[st.caseIdx];
    var okAll = st.checked && st.cause === cs.ansCause && st.action === cs.ansAction && st.pillarAns === cs.ansPillar;
    return '<div class="stack-sm">' +
      '<div class="row-wrap">' + cases.map(function (c, i) {
        return '<button type="button" class="btn ' + (st.caseIdx === i ? 'btn-primary' : '') + '" data-s8-case="' + i + '">Case ' + (i + 1) + '</button>';
      }).join('') + '</div>' +
      '<div class="notice"><strong>' + esc(cs.title) + ':</strong> ' + esc(cs.symptom) + '</div>' +
      '<div class="grid-3">' +
        '<div class="card-muted"><label style="font-weight:600;font-size:0.86rem;">1. Probable Cause<select class="select-field" style="margin-top:6px;" data-s8-sel="cause"><option value="">-- Choose --</option>' +
          cs.causes.map(function (o) { return '<option value="' + esc(o) + '"' + (st.cause === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') +
        '</select></label></div>' +
        '<div class="card-muted"><label style="font-weight:600;font-size:0.86rem;">2. Troubleshooting Step<select class="select-field" style="margin-top:6px;" data-s8-sel="action"><option value="">-- Choose --</option>' +
          cs.actions.map(function (o) { return '<option value="' + esc(o) + '"' + (st.action === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') +
        '</select></label></div>' +
        '<div class="card-muted"><label style="font-weight:600;font-size:0.86rem;">3. Page 39 Benefit<select class="select-field" style="margin-top:6px;" data-s8-sel="pillarAns"><option value="">-- Choose --</option>' +
          cs.pillars.map(function (o) { return '<option value="' + esc(o) + '"' + (st.pillarAns === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') +
        '</select></label></div>' +
      '</div>' +
      '<div class="row-wrap">' +
        '<button type="button" class="btn btn-primary" data-s8-check="1">Verify Diagnosis</button>' +
        '<button type="button" class="btn" data-s8-reset="1">Reset Case</button>' +
      '</div>' +
      (st.checked ? '<div class="notice ' + (okAll ? 'correct' : 'incorrect') + '">' +
        (okAll ? '✓ Accurate diagnosis matching Page 39!' : '✕ Expected: ' + esc(cs.ansCause) + ' → ' + esc(cs.ansAction) + ' (' + esc(cs.ansPillar) + ').') + '</div>' : '') +
      '</div>';
  }

  function renderSimulationsView(container, state, callbacks) {
    simUI._mode = state.simMode || 'demo';
    var filtered = SIM_LIST.filter(function (s) {
      return state.chapterFilter === 'all' || s.chapter === state.chapterFilter;
    });
    var active = filtered.filter(function (s) { return s.id === state.activeSimId; })[0] || filtered[0] || SIM_LIST[0];

    var html = '<div class="split-layout">' +
      '<aside class="card stack-sm">' +
        '<div class="h3-title">Interactive Simulations (' + filtered.length + ')</div>';
    filtered.forEach(function (s) {
      var explored = (state.exploredIds || []).indexOf(s.id) !== -1;
      html += '<button type="button" class="sidebar-btn ' + (s.id === active.id ? 'active' : '') + '" data-sim-pick="' + s.id + '">' +
        '<div class="meta-line"><span>' + (s.chapter === 'ch1' ? 'Chapter 1' : 'Ch 2 · p. 39') + '</span>' +
        (explored ? '<span class="meta-accent">· ✓ Explored</span>' : '') + '</div>' +
        '<div style="font-weight:600;font-size:0.88rem;margin-top:2px;">' + esc(s.title) + '</div>' +
      '</button>';
    });
    html += '</aside>' +
      '<section class="card stack">' +
        '<div class="row-between">' +
          '<div>' +
            '<div class="meta-line"><span>' + esc(active.sectionRef) + '</span></div>' +
            '<h2 class="h2-title">' + esc(active.title) + '</h2>' +
            '<p class="lead" style="margin-top:4px;">' + esc(active.objective) + '</p>' +
          '</div>' +
          '<div class="row-wrap">' +
            '<button type="button" class="btn ' + (simUI._mode === 'demo' ? 'btn-primary' : '') + '" data-sim-mode="demo">Guided Demo</button>' +
            '<button type="button" class="btn ' + (simUI._mode === 'practice' ? 'btn-primary' : '') + '" data-sim-mode="practice">Practice Activity</button>' +
          '</div>' +
        '</div>' +
        '<div id="sim-interactive-body">' + renderSimBody(active.id) + '</div>' +
      '</section></div>';

    container.innerHTML = html;

    function rerenderBody() {
      var body = container.querySelector('#sim-interactive-body');
      if (body) {
        body.innerHTML = renderSimBody(active.id);
        bindSimInteractions(body);
      }
      callbacks.onSimExplored(active.id);
    }

    container.querySelectorAll('[data-sim-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        callbacks.onSelectSim(btn.getAttribute('data-sim-pick'));
      });
    });
    container.querySelectorAll('[data-sim-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        callbacks.onChangeMode(btn.getAttribute('data-sim-mode'));
      });
    });

    function bindSimInteractions(scope) {
      // Sim 1
      scope.querySelectorAll('[data-s1-sc]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim1.scenario = el.getAttribute('data-s1-sc'); simUI.sim1.activeStep = 0; rerenderBody(); }); });
      scope.querySelectorAll('[data-s1-step]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim1.activeStep = Number(el.getAttribute('data-s1-step')); rerenderBody(); }); });
      scope.querySelectorAll('[data-s1-comp]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim1.comp = el.getAttribute('data-s1-comp'); rerenderBody(); }); });
      scope.querySelectorAll('[data-s1-bank]').forEach(function (el) {
        el.addEventListener('click', function () { simUI.sim1.bankSel = el.getAttribute('data-s1-bank'); rerenderBody(); });
        el.addEventListener('dragstart', function (e) { e.dataTransfer.setData('text/plain', el.getAttribute('data-s1-bank')); simUI.sim1.bankSel = el.getAttribute('data-s1-bank'); });
      });
      scope.querySelectorAll('[data-s1-drop]').forEach(function (el) {
        el.addEventListener('dragover', function (e) { e.preventDefault(); });
        el.addEventListener('drop', function (e) { e.preventDefault(); var w = e.dataTransfer.getData('text/plain') || simUI.sim1.bankSel; if (w) { simUI.sim1.placements[el.getAttribute('data-s1-drop')] = w; simUI.sim1.checked = false; rerenderBody(); } });
      });
      scope.querySelectorAll('[data-s1-slot]').forEach(function (el) {
        el.addEventListener('click', function () { if (simUI.sim1.bankSel) { simUI.sim1.placements[el.getAttribute('data-s1-slot')] = simUI.sim1.bankSel; simUI.sim1.checked = false; rerenderBody(); } });
      });
      scope.querySelectorAll('[data-s1-q]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim1.qChoice = el.getAttribute('data-s1-q'); simUI.sim1.checked = false; rerenderBody(); }); });
      scope.querySelectorAll('[data-s1-check]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim1.checked = true; rerenderBody(); }); });
      scope.querySelectorAll('[data-s1-reset]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim1.placements = {}; simUI.sim1.bankSel = ''; simUI.sim1.qChoice = ''; simUI.sim1.checked = false; rerenderBody(); }); });

      // Sim 2
      scope.querySelectorAll('[data-s2-layer]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim2.layer = el.getAttribute('data-s2-layer'); rerenderBody(); }); });
      scope.querySelectorAll('[data-s2-item]').forEach(function (el) {
        el.addEventListener('click', function () { simUI.sim2.bankSel = el.getAttribute('data-s2-item'); rerenderBody(); });
        el.addEventListener('dragstart', function (e) { e.dataTransfer.setData('text/plain', el.getAttribute('data-s2-item')); simUI.sim2.bankSel = el.getAttribute('data-s2-item'); });
      });
      scope.querySelectorAll('[data-s2-bucket]').forEach(function (el) {
        el.addEventListener('dragover', function (e) { e.preventDefault(); });
        el.addEventListener('drop', function (e) { e.preventDefault(); var id = e.dataTransfer.getData('text/plain') || simUI.sim2.bankSel; if (id) { simUI.sim2.placements[id] = el.getAttribute('data-s2-bucket'); simUI.sim2.checked = false; rerenderBody(); } });
      });
      scope.querySelectorAll('[data-s2-assign]').forEach(function (el) {
        el.addEventListener('click', function () { if (simUI.sim2.bankSel) { simUI.sim2.placements[simUI.sim2.bankSel] = el.getAttribute('data-s2-assign'); simUI.sim2.checked = false; rerenderBody(); } });
      });
      scope.querySelectorAll('[data-s2-check]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim2.checked = true; rerenderBody(); }); });
      scope.querySelectorAll('[data-s2-reset]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim2.placements = {}; simUI.sim2.bankSel = ''; simUI.sim2.checked = false; rerenderBody(); }); });

      // Sim 3
      scope.querySelectorAll('[data-s3-comp]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim3.comp = el.getAttribute('data-s3-comp'); rerenderBody(); }); });
      scope.querySelectorAll('[data-s3-step]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim3.cycleStep = Number(el.getAttribute('data-s3-step')); rerenderBody(); }); });
      scope.querySelectorAll('[data-s3-prev]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim3.cycleStep = (simUI.sim3.cycleStep + 3) % 4; rerenderBody(); }); });
      scope.querySelectorAll('[data-s3-next]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim3.cycleStep = (simUI.sim3.cycleStep + 1) % 4; rerenderBody(); }); });
      scope.querySelectorAll('[data-s3-pick]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim3.orderSel = el.getAttribute('data-s3-pick'); rerenderBody(); }); });
      scope.querySelectorAll('[data-s3-slot]').forEach(function (el) { el.addEventListener('click', function () { if (simUI.sim3.orderSel) { simUI.sim3.orderSlots[Number(el.getAttribute('data-s3-slot'))] = simUI.sim3.orderSel; simUI.sim3.checked = false; rerenderBody(); } }); });
      scope.querySelectorAll('[data-s3-qaddr]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim3.qAddr = el.getAttribute('data-s3-qaddr'); simUI.sim3.checked = false; rerenderBody(); }); });
      scope.querySelectorAll('[data-s3-qmem]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim3.qMem = el.getAttribute('data-s3-qmem'); simUI.sim3.checked = false; rerenderBody(); }); });
      scope.querySelectorAll('[data-s3-check]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim3.checked = true; rerenderBody(); }); });
      scope.querySelectorAll('[data-s3-reset]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim3.orderSlots = [null, null, null, null]; simUI.sim3.orderSel = ''; simUI.sim3.qAddr = ''; simUI.sim3.qMem = ''; simUI.sim3.checked = false; rerenderBody(); }); });

      // Sim 4
      var decInput = scope.querySelector('#s4-dec-input');
      if (decInput) decInput.addEventListener('change', function () { simUI.sim4.dec = Number(decInput.value); rerenderBody(); });
      scope.querySelectorAll('[data-s4-preset]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim4.dec = Number(el.getAttribute('data-s4-preset')); rerenderBody(); }); });
      scope.querySelectorAll('[data-s4-base]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim4.base = Number(el.getAttribute('data-s4-base')); rerenderBody(); }); });
      scope.querySelectorAll('[data-s4-inp]').forEach(function (el) { el.addEventListener('input', function () { simUI.sim4[el.getAttribute('data-s4-inp')] = el.value; simUI.sim4.checked = false; }); });
      scope.querySelectorAll('[data-s4-check]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim4.checked = true; rerenderBody(); }); });
      scope.querySelectorAll('[data-s4-reset]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim4.p1 = ''; simUI.sim4.p2 = ''; simUI.sim4.p3 = ''; simUI.sim4.p4 = ''; simUI.sim4.checked = false; rerenderBody(); }); });

      // Sim 5
      scope.querySelectorAll('[data-s5-bit]').forEach(function (el) { el.addEventListener('click', function () { var idx = Number(el.getAttribute('data-s5-bit')); simUI.sim5.bits[idx] = simUI.sim5.bits[idx] ? 0 : 1; simUI.sim5.checked = false; rerenderBody(); }); });
      scope.querySelectorAll('[data-s5-mode]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim5.signed = el.getAttribute('data-s5-mode') === 'signed'; rerenderBody(); }); });
      scope.querySelectorAll('[data-s5-preset]').forEach(function (el) {
        el.addEventListener('click', function () {
          var p = el.getAttribute('data-s5-preset');
          if (p === 'pos5') { simUI.sim5.signed = true; simUI.sim5.bits = [0, 0, 0, 0, 0, 1, 0, 1]; }
          else if (p === 'neg5') { simUI.sim5.signed = true; simUI.sim5.bits = [1, 1, 1, 1, 1, 0, 1, 1]; }
          else { simUI.sim5.signed = false; simUI.sim5.bits = [1, 1, 1, 1, 1, 1, 1, 1]; }
          rerenderBody();
        });
      });
      scope.querySelectorAll('[data-s5-task]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim5.taskIdx = Number(el.getAttribute('data-s5-task')); simUI.sim5.bits = [0, 0, 0, 0, 0, 0, 0, 0]; simUI.sim5.checked = false; rerenderBody(); }); });
      scope.querySelectorAll('[data-s5-q]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim5.qBytes = el.getAttribute('data-s5-q'); simUI.sim5.checked = false; rerenderBody(); }); });
      scope.querySelectorAll('[data-s5-check]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim5.checked = true; rerenderBody(); }); });
      scope.querySelectorAll('[data-s5-reset]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim5.bits = [0, 0, 0, 0, 0, 0, 0, 0]; simUI.sim5.qBytes = ''; simUI.sim5.checked = false; rerenderBody(); }); });

      // Sim 6
      scope.querySelectorAll('[data-s6-op]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim6.op = el.getAttribute('data-s6-op'); simUI.sim6.step = 0; rerenderBody(); }); });
      scope.querySelectorAll('[data-s6-next]').forEach(function (el) { el.addEventListener('click', function () { var max = (simUI.sim6.op === 'add' || simUI.sim6.op === 'sub') ? 4 : 3; simUI.sim6.step = Math.min(max, simUI.sim6.step + 1); rerenderBody(); }); });
      scope.querySelectorAll('[data-s6-all]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim6.step = 10; rerenderBody(); }); });
      scope.querySelectorAll('[data-s6-inp]').forEach(function (el) { el.addEventListener('input', function () { simUI.sim6[el.getAttribute('data-s6-inp')] = el.value; simUI.sim6.checked = false; }); });
      scope.querySelectorAll('[data-s6-check]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim6.checked = true; rerenderBody(); }); });
      scope.querySelectorAll('[data-s6-reset]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim6.step = 0; simUI.sim6.pAdd = ''; simUI.sim6.pSub = ''; simUI.sim6.pMul = ''; simUI.sim6.pDiv = ''; simUI.sim6.checked = false; rerenderBody(); }); });

      // Sim 7
      scope.querySelectorAll('[data-s7-pre]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim7.textPreset = el.getAttribute('data-s7-pre'); rerenderBody(); }); });
      scope.querySelectorAll('[data-s7-unit]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim7.sizeIdx = Number(el.getAttribute('data-s7-unit')); rerenderBody(); }); });
      scope.querySelectorAll('[data-s7-q]').forEach(function (el) { el.addEventListener('click', function () { var parts = el.getAttribute('data-s7-q').split('|'); simUI.sim7[parts[0]] = parts[1]; simUI.sim7.checked = false; rerenderBody(); }); });
      scope.querySelectorAll('[data-s7-check]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim7.checked = true; rerenderBody(); }); });
      scope.querySelectorAll('[data-s7-reset]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim7.q1 = ''; simUI.sim7.q2 = ''; simUI.sim7.q3 = ''; simUI.sim7.checked = false; rerenderBody(); }); });

      // Sim 8
      scope.querySelectorAll('[data-s8-pil]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim8.pillar = Number(el.getAttribute('data-s8-pil')); rerenderBody(); }); });
      scope.querySelectorAll('[data-s8-case]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim8.caseIdx = Number(el.getAttribute('data-s8-case')); simUI.sim8.cause = ''; simUI.sim8.action = ''; simUI.sim8.pillarAns = ''; simUI.sim8.checked = false; rerenderBody(); }); });
      scope.querySelectorAll('[data-s8-sel]').forEach(function (el) { el.addEventListener('change', function () { simUI.sim8[el.getAttribute('data-s8-sel')] = el.value; simUI.sim8.checked = false; }); });
      scope.querySelectorAll('[data-s8-check]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim8.checked = true; rerenderBody(); }); });
      scope.querySelectorAll('[data-s8-reset]').forEach(function (el) { el.addEventListener('click', function () { simUI.sim8.cause = ''; simUI.sim8.action = ''; simUI.sim8.pillarAns = ''; simUI.sim8.checked = false; rerenderBody(); }); });
    }

    bindSimInteractions(container.querySelector('#sim-interactive-body'));
  }

  // --- SVG Diagram Artwork Builders ---
  function buildDiagramSvg(diagramId, labelAns, labelChecked, slots) {
    function slotText(num) {
      var val = labelAns[num];
      if (!val) return '[' + num + '] Click / Drop Label';
      return '[' + num + '] ' + (val.length > 22 ? val.slice(0, 20) + '…' : val);
    }
    function boxFill(num) {
      var val = labelAns[num];
      var sObj = slots.filter(function (s) { return s.num === num; })[0];
      if (!labelChecked) return val ? '#e0f2fe' : '#ffffff';
      return (sObj && val === sObj.label) ? '#ecfdf5' : '#fff1f2';
    }
    function boxStroke(num) {
      var val = labelAns[num];
      var sObj = slots.filter(function (s) { return s.num === num; })[0];
      if (!labelChecked) return val ? '#0369a1' : '#94a3b8';
      return (sObj && val === sObj.label) ? '#047857' : '#be123c';
    }

    if (diagramId === 'fig1-1') {
      return '<svg class="svg-diagram" viewBox="0 0 640 280" role="img" aria-label="Fig 1.1 Computer System Diagram">' +
        '<defs><marker id="arr1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/></marker></defs>' +
        '<rect x="18" y="88" width="160" height="72" rx="10" fill="' + boxFill(1) + '" stroke="' + boxStroke(1) + '" stroke-width="2" data-svg-slot="1" style="cursor:pointer"/>' +
        '<text x="98" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">' + esc(slotText(1)) + '</text>' +
        '<line x1="178" y1="124" x2="228" y2="124" stroke="#475569" stroke-width="2" marker-end="url(#arr1)"/>' +
        '<rect x="234" y="64" width="172" height="106" rx="12" fill="' + boxFill(2) + '" stroke="' + boxStroke(2) + '" stroke-width="2" data-svg-slot="2" style="cursor:pointer"/>' +
        '<text x="320" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">' + esc(slotText(2)) + '</text>' +
        '<text x="320" y="134" text-anchor="middle" font-size="11" fill="#475569">(CPU + Main Memory)</text>' +
        '<line x1="406" y1="124" x2="456" y2="124" stroke="#475569" stroke-width="2" marker-end="url(#arr1)"/>' +
        '<rect x="462" y="88" width="160" height="72" rx="10" fill="' + boxFill(3) + '" stroke="' + boxStroke(3) + '" stroke-width="2" data-svg-slot="3" style="cursor:pointer"/>' +
        '<text x="542" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">' + esc(slotText(3)) + '</text>' +
        '<line x1="320" y1="170" x2="320" y2="202" stroke="#475569" stroke-width="2" marker-end="url(#arr1)" marker-start="url(#arr1)"/>' +
        '<rect x="210" y="206" width="220" height="58" rx="10" fill="' + boxFill(4) + '" stroke="' + boxStroke(4) + '" stroke-width="2" data-svg-slot="4" style="cursor:pointer"/>' +
        '<text x="320" y="240" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">' + esc(slotText(4)) + '</text>' +
      '</svg>';
    }

    if (diagramId === 'fig1-2') {
      return '<svg class="svg-diagram" viewBox="0 0 640 310" role="img" aria-label="Fig 1.2 Von Neumann Architecture">' +
        '<rect x="20" y="42" width="145" height="68" rx="10" fill="' + boxFill(1) + '" stroke="' + boxStroke(1) + '" stroke-width="2" data-svg-slot="1" style="cursor:pointer"/>' +
        '<text x="92" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">' + esc(slotText(1)) + '</text>' +
        '<rect x="215" y="24" width="210" height="106" rx="12" fill="' + boxFill(2) + '" stroke="' + boxStroke(2) + '" stroke-width="2" data-svg-slot="2" style="cursor:pointer"/>' +
        '<text x="320" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">' + esc(slotText(2)) + '</text>' +
        '<rect x="230" y="68" width="84" height="44" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="272" y="94" text-anchor="middle" font-size="11" fill="#334155">CU (PC/IR)</text>' +
        '<rect x="326" y="68" width="84" height="44" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="368" y="94" text-anchor="middle" font-size="11" fill="#334155">ALU</text>' +
        '<rect x="475" y="42" width="145" height="68" rx="10" fill="' + boxFill(5) + '" stroke="' + boxStroke(5) + '" stroke-width="2" data-svg-slot="5" style="cursor:pointer"/>' +
        '<text x="547" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">' + esc(slotText(5)) + '</text>' +
        '<rect x="60" y="160" width="520" height="42" rx="8" fill="' + boxFill(4) + '" stroke="' + boxStroke(4) + '" stroke-width="2" data-svg-slot="4" style="cursor:pointer"/>' +
        '<text x="320" y="186" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">' + esc(slotText(4)) + ' (Data Bus · Address Bus · Control Bus)</text>' +
        '<line x1="92" y1="110" x2="92" y2="160" stroke="#475569" stroke-width="2"/>' +
        '<line x1="320" y1="130" x2="320" y2="160" stroke="#475569" stroke-width="2"/>' +
        '<line x1="547" y1="110" x2="547" y2="160" stroke="#475569" stroke-width="2"/>' +
        '<line x1="320" y1="202" x2="320" y2="230" stroke="#475569" stroke-width="2"/>' +
        '<rect x="170" y="230" width="300" height="62" rx="10" fill="' + boxFill(3) + '" stroke="' + boxStroke(3) + '" stroke-width="2" data-svg-slot="3" style="cursor:pointer"/>' +
        '<text x="320" y="258" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">' + esc(slotText(3)) + '</text>' +
        '<text x="320" y="276" text-anchor="middle" font-size="11" fill="#475569">(Single Store: Instructions + Data)</text>' +
      '</svg>';
    }

    if (diagramId === 'fig1-5-ladder') {
      return '<svg class="svg-diagram" viewBox="0 0 640 270" role="img" aria-label="Fig 1.5 Repeated Division Ladder">' +
        '<rect x="24" y="34" width="130" height="46" rx="8" fill="' + boxFill(1) + '" stroke="' + boxStroke(1) + '" stroke-width="2" data-svg-slot="1" style="cursor:pointer"/>' +
        '<text x="89" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">' + esc(slotText(1)) + '</text>' +
        '<text x="195" y="62" font-size="14" font-family="monospace" font-weight="700" fill="#0f172a">2297  → Quotient 143</text>' +
        '<rect x="415" y="34" width="195" height="40" rx="8" fill="' + boxFill(2) + '" stroke="' + boxStroke(2) + '" stroke-width="2" data-svg-slot="2" style="cursor:pointer"/>' +
        '<text x="512" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">' + esc(slotText(2)) + '</text>' +
        '<text x="195" y="114" font-size="14" font-family="monospace" font-weight="700" fill="#0f172a"> 143  → Quotient 8</text>' +
        '<rect x="415" y="88" width="195" height="40" rx="8" fill="' + boxFill(3) + '" stroke="' + boxStroke(3) + '" stroke-width="2" data-svg-slot="3" style="cursor:pointer"/>' +
        '<text x="512" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">' + esc(slotText(3)) + '</text>' +
        '<text x="195" y="168" font-size="14" font-family="monospace" font-weight="700" fill="#0f172a">   8  → Quotient 0</text>' +
        '<rect x="415" y="142" width="195" height="40" rx="8" fill="' + boxFill(4) + '" stroke="' + boxStroke(4) + '" stroke-width="2" data-svg-slot="4" style="cursor:pointer"/>' +
        '<text x="512" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">' + esc(slotText(4)) + '</text>' +
        '<rect x="170" y="202" width="320" height="48" rx="10" fill="' + boxFill(5) + '" stroke="' + boxStroke(5) + '" stroke-width="2" data-svg-slot="5" style="cursor:pointer"/>' +
        '<text x="330" y="231" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">' + esc(slotText(5)) + '</text>' +
      '</svg>';
    }

    return '<svg class="svg-diagram" viewBox="0 0 640 290" role="img" aria-label="Page 39 Troubleshooting Hub">' +
      '<rect x="225" y="112" width="190" height="66" rx="12" fill="#0369a1"/>' +
      '<text x="320" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">Troubleshooting</text>' +
      '<text x="320" y="160" text-anchor="middle" font-size="11" fill="#e0f2fe">Page 39 · 6 Pillars</text>' +
      '<rect x="24" y="26" width="180" height="52" rx="8" fill="' + boxFill(1) + '" stroke="' + boxStroke(1) + '" stroke-width="2" data-svg-slot="1" style="cursor:pointer"/>' +
      '<text x="114" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">' + esc(slotText(1)) + '</text>' +
      '<rect x="230" y="26" width="180" height="52" rx="8" fill="' + boxFill(2) + '" stroke="' + boxStroke(2) + '" stroke-width="2" data-svg-slot="2" style="cursor:pointer"/>' +
      '<text x="320" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">' + esc(slotText(2)) + '</text>' +
      '<rect x="436" y="26" width="180" height="52" rx="8" fill="' + boxFill(3) + '" stroke="' + boxStroke(3) + '" stroke-width="2" data-svg-slot="3" style="cursor:pointer"/>' +
      '<text x="526" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">' + esc(slotText(3)) + '</text>' +
      '<rect x="24" y="212" width="180" height="52" rx="8" fill="' + boxFill(4) + '" stroke="' + boxStroke(4) + '" stroke-width="2" data-svg-slot="4" style="cursor:pointer"/>' +
      '<text x="114" y="242" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">' + esc(slotText(4)) + '</text>' +
      '<rect x="230" y="212" width="180" height="52" rx="8" fill="' + boxFill(5) + '" stroke="' + boxStroke(5) + '" stroke-width="2" data-svg-slot="5" style="cursor:pointer"/>' +
      '<text x="320" y="242" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">' + esc(slotText(5)) + '</text>' +
      '<rect x="436" y="212" width="180" height="52" rx="8" fill="' + boxFill(6) + '" stroke="' + boxStroke(6) + '" stroke-width="2" data-svg-slot="6" style="cursor:pointer"/>' +
      '<text x="526" y="242" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">' + esc(slotText(6)) + '</text>' +
    '</svg>';
  }

  function renderDiagramsView(container, state, callbacks) {
    var filtered = DIAGRAMS.filter(function (d) {
      return state.chapterFilter === 'all' || d.chapter === state.chapterFilter;
    });
    var active = filtered.filter(function (d) { return d.id === state.activeDiagramId; })[0] || filtered[0] || DIAGRAMS[0];
    var dst = simUI.diag;

    var sidebar = '<aside class="card stack-sm"><div class="h3-title">Textbook Diagrams (' + filtered.length + ')</div>';
    filtered.forEach(function (d) {
      var sc = (state.diagramScores || {})[d.id];
      sidebar += '<button type="button" class="sidebar-btn ' + (d.id === active.id ? 'active' : '') + '" data-diag-pick="' + d.id + '">' +
        '<div class="meta-line"><span>' + (d.chapter === 'ch1' ? 'Chapter 1' : 'Ch 2 · p. 39') + '</span>' +
        (sc ? '<span class="meta-accent">· ' + sc.earned + '/' + sc.total + '</span>' : '') + '</div>' +
        '<div style="font-weight:600;font-size:0.86rem;margin-top:2px;">' + esc(d.title) + '</div>' +
      '</button>';
    });
    sidebar += '</aside>';

    var taskTabs = '<div class="row-wrap">' +
      '<button type="button" class="btn ' + (dst.task === 'label' ? 'btn-primary' : '') + '" data-diag-task="label">1. Label Diagram</button>' +
      '<button type="button" class="btn ' + (dst.task === 'identify' ? 'btn-primary' : '') + '" data-diag-task="identify">2. Identify Component</button>' +
      '<button type="button" class="btn ' + (dst.task === 'match' ? 'btn-primary' : '') + '" data-diag-task="match">3. Match Function</button>' +
      '<button type="button" class="btn ' + (dst.task === 'example' ? 'btn-primary' : '') + '" data-diag-task="example">4. Real-Life Example</button>' +
    '</div>';

    var taskBody = '';
    if (dst.task === 'label') {
      var earned = 0;
      active.slots.forEach(function (s) { if (dst.labelAns[s.num] === s.label) earned++; });
      taskBody = '<p class="lead">Step 1: Click or drag a label from the Word Bank, then click a numbered box on the SVG or dropdown slot below.</p>' +
        buildDiagramSvg(active.id, dst.labelAns, dst.labelChecked, active.slots) +
        '<div class="row-wrap">' +
          active.wordBank.map(function (w) {
            return '<button type="button" draggable="true" class="btn ' + (dst.selectedWord === w ? 'btn-primary' : '') + '" data-diag-word="' + esc(w) + '">' + esc(w) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="grid-2">' +
          active.slots.map(function (s) {
            var cur = dst.labelAns[s.num] || '';
            var isOk = dst.labelChecked && cur === s.label;
            return '<div class="card-muted">' +
              '<div class="row-between"><strong>Slot #' + s.num + '</strong>' +
              '<button type="button" class="btn" style="min-height:32px;padding:4px 10px;" data-diag-slot="' + s.num + '">' + (cur ? esc(cur) : 'Tap to place') + '</button></div>' +
              '<div style="font-size:0.82rem;color:var(--text-muted);margin-top:4px;">' + esc(s.hint) + '</div>' +
              (dst.labelChecked ? '<div class="notice ' + (isOk ? 'correct' : 'incorrect') + '" style="margin-top:8px;">' +
                (isOk ? '✓ Correct! ' : '✕ Answer: ' + esc(s.label) + '. ') + esc(s.explanation) + '</div>' : '') +
            '</div>';
          }).join('') +
        '</div>' +
        '<div class="row-wrap">' +
          '<button type="button" class="btn btn-primary" data-diag-check="label">Check Diagram Labels</button>' +
          '<button type="button" class="btn" data-diag-reset="label">Retry Diagram</button>' +
          (dst.labelChecked ? '<span class="meta-accent">Score: ' + earned + ' / ' + active.slots.length + '</span>' : '') +
        '</div>';
    } else if (dst.task === 'identify') {
      var idScore = 0;
      taskBody = buildDiagramSvg(active.id, dst.labelAns, dst.labelChecked, active.slots) + '<div class="stack-sm">';
      active.identifyPrompts.forEach(function (ip, idx) {
        var chosen = dst.idAns[idx] || '';
        var ok = dst.idChecked && chosen === ip.answer;
        if (ok) idScore++;
        taskBody += '<div class="card-muted"><strong>#' + ip.targetNum + ': ' + esc(ip.prompt) + '</strong>' +
          '<div class="row-wrap" style="margin-top:8px;">' +
          active.wordBank.map(function (w) {
            var cls = chosen === w ? 'selected' : '';
            if (dst.idChecked) { if (w === ip.answer) cls = 'correct'; else if (chosen === w) cls = 'incorrect'; }
            return '<button type="button" class="btn ' + cls + '" data-diag-idopt="' + idx + '|' + esc(w) + '">' + esc(w) + '</button>';
          }).join('') +
          '</div></div>';
      });
      taskBody += '</div><div class="row-wrap">' +
        '<button type="button" class="btn btn-primary" data-diag-check="identify">Check Answers</button>' +
        '<button type="button" class="btn" data-diag-reset="identify">Retry</button>' +
        (dst.idChecked ? '<span class="meta-accent">Score: ' + idScore + ' / ' + active.identifyPrompts.length + '</span>' : '') +
        '</div>';
    } else if (dst.task === 'match') {
      var fnScore = 0;
      taskBody = '<div class="stack-sm">' + active.functionMatches.map(function (fm, idx) {
        var chosen = dst.fnAns[idx] || '';
        var ok = dst.fnChecked && chosen === fm.answer;
        if (ok) fnScore++;
        return '<div class="card-muted"><label style="font-weight:600;font-size:0.88rem;">Function: ' + esc(fm.func) +
          '<select class="select-field" style="margin-top:6px;" data-diag-fnsel="' + idx + '"><option value="">-- Match component --</option>' +
          active.wordBank.map(function (w) { return '<option value="' + esc(w) + '"' + (chosen === w ? ' selected' : '') + '>' + esc(w) + '</option>'; }).join('') +
          '</select></label>' +
          (dst.fnChecked ? '<div class="notice ' + (ok ? 'correct' : 'incorrect') + '" style="margin-top:8px;">' + (ok ? '✓ Correct match!' : '✕ Correct: ' + esc(fm.answer)) + '</div>' : '') +
        '</div>';
      }).join('') + '</div><div class="row-wrap">' +
        '<button type="button" class="btn btn-primary" data-diag-check="match">Check Matches</button>' +
        '<button type="button" class="btn" data-diag-reset="match">Retry</button>' +
        (dst.fnChecked ? '<span class="meta-accent">Score: ' + fnScore + ' / ' + active.functionMatches.length + '</span>' : '') +
        '</div>';
    } else {
      var ex = active.realLifeExample;
      var exOk = dst.exChecked && dst.exChoice === ex.answer;
      taskBody = '<div class="notice"><strong>Scenario:</strong> ' + esc(ex.scenario) + '</div>' +
        '<div class="card-muted"><strong>' + esc(ex.question) + '</strong><div class="stack-sm" style="margin-top:10px;">' +
        ex.options.map(function (o) {
          var cl = dst.exChoice === o ? 'selected' : '';
          if (dst.exChecked) { if (o === ex.answer) cl = 'correct'; else if (dst.exChoice === o) cl = 'incorrect'; }
          return '<button type="button" class="option-btn ' + cl + '" data-diag-exopt="' + esc(o) + '">' + esc(o) + '</button>';
        }).join('') +
        '</div></div><div class="row-wrap">' +
          '<button type="button" class="btn btn-primary" data-diag-check="example">Check Example</button>' +
          '<button type="button" class="btn" data-diag-reset="example">Retry</button>' +
        '</div>' +
        (dst.exChecked ? '<div class="notice ' + (exOk ? 'correct' : 'incorrect') + '">' +
          (exOk ? '✓ Correct! ' : '✕ Correct answer: ' + esc(ex.answer) + '. ') + esc(ex.explanation) + '</div>' : '');
    }

    container.innerHTML = '<div class="split-layout">' + sidebar +
      '<section class="card stack">' +
        '<div><div class="meta-line"><span>' + esc(active.pageRef) + '</span></div>' +
        '<h2 class="h2-title">' + esc(active.title) + '</h2>' +
        '<p class="lead" style="margin-top:4px;">' + esc(active.description) + '</p>' +
        (active.isSimplifiedIllustration ? '<div class="notice warn" style="margin-top:10px;">Note: Simplified educational illustration built directly from Page 39 textbook headings.</div>' : '') +
        '</div>' + taskTabs + taskBody +
      '</section></div>';

    container.querySelectorAll('[data-diag-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        dst.labelAns = {}; dst.labelChecked = false; dst.idAns = {}; dst.idChecked = false;
        dst.fnAns = {}; dst.fnChecked = false; dst.exChoice = ''; dst.exChecked = false; dst.selectedWord = '';
        callbacks.onSelectDiagram(btn.getAttribute('data-diag-pick'));
      });
    });
    container.querySelectorAll('[data-diag-task]').forEach(function (btn) {
      btn.addEventListener('click', function () { dst.task = btn.getAttribute('data-diag-task'); renderDiagramsView(container, state, callbacks); });
    });
    container.querySelectorAll('[data-diag-word]').forEach(function (btn) {
      btn.addEventListener('click', function () { dst.selectedWord = btn.getAttribute('data-diag-word'); renderDiagramsView(container, state, callbacks); });
      btn.addEventListener('dragstart', function (e) { e.dataTransfer.setData('text/plain', btn.getAttribute('data-diag-word')); dst.selectedWord = btn.getAttribute('data-diag-word'); });
    });
    container.querySelectorAll('[data-diag-slot], [data-svg-slot]').forEach(function (el) {
      el.addEventListener('click', function () {
        var num = Number(el.getAttribute('data-diag-slot') || el.getAttribute('data-svg-slot'));
        if (dst.selectedWord) {
          dst.labelAns[num] = dst.selectedWord;
          dst.labelChecked = false;
          renderDiagramsView(container, state, callbacks);
        }
      });
      el.addEventListener('dragover', function (e) { e.preventDefault(); });
      el.addEventListener('drop', function (e) {
        e.preventDefault();
        var num = Number(el.getAttribute('data-diag-slot') || el.getAttribute('data-svg-slot'));
        var word = e.dataTransfer.getData('text/plain') || dst.selectedWord;
        if (word) { dst.labelAns[num] = word; dst.labelChecked = false; renderDiagramsView(container, state, callbacks); }
      });
    });
    container.querySelectorAll('[data-diag-idopt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-diag-idopt').split('|');
        dst.idAns[Number(parts[0])] = parts[1]; dst.idChecked = false;
        renderDiagramsView(container, state, callbacks);
      });
    });
    container.querySelectorAll('[data-diag-fnsel]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        dst.fnAns[Number(sel.getAttribute('data-diag-fnsel'))] = sel.value; dst.fnChecked = false;
      });
    });
    container.querySelectorAll('[data-diag-exopt]').forEach(function (btn) {
      btn.addEventListener('click', function () { dst.exChoice = btn.getAttribute('data-diag-exopt'); dst.exChecked = false; renderDiagramsView(container, state, callbacks); });
    });
    container.querySelectorAll('[data-diag-check]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var which = btn.getAttribute('data-diag-check');
        if (which === 'label') {
          dst.labelChecked = true;
          var score = 0;
          active.slots.forEach(function (s) { if (dst.labelAns[s.num] === s.label) score++; });
          callbacks.onDiagramScore(active.id, score, active.slots.length);
        } else if (which === 'identify') dst.idChecked = true;
        else if (which === 'match') dst.fnChecked = true;
        else dst.exChecked = true;
        renderDiagramsView(container, state, callbacks);
      });
    });
    container.querySelectorAll('[data-diag-reset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var which = btn.getAttribute('data-diag-reset');
        if (which === 'label') { dst.labelAns = {}; dst.labelChecked = false; }
        else if (which === 'identify') { dst.idAns = {}; dst.idChecked = false; }
        else if (which === 'match') { dst.fnAns = {}; dst.fnChecked = false; }
        else { dst.exChoice = ''; dst.exChecked = false; }
        renderDiagramsView(container, state, callbacks);
      });
    });
  }

  Pre9Lab.Simulations = {
    SIM_LIST: SIM_LIST,
    DIAGRAMS: DIAGRAMS,
    renderSimulationsView: renderSimulationsView,
    renderDiagramsView: renderDiagramsView
  };
})(window);
