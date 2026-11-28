(function (global) {
  'use strict';
  var Pre9Lab = global.Pre9Lab || (global.Pre9Lab = {});

  var MCQS = [
    {
      id: 'mcq-1',
      chapter: 'ch1',
      topic: 'Sec 1.1: System & Environment',
      difficulty: 'Easy',
      questionType: 'Conceptual',
      question: 'A thermostat turns a cooler ON when a room gets too warm. What does the room air temperature represent?',
      options: ['System software', 'The external environment providing input', 'Mass storage', 'Processed information'],
      correctIndex: 1,
      explanation: 'Room air temperature lies outside the thermostat and acts as the external environment supplying input (Sec 1.1).'
    },
    {
      id: 'mcq-2',
      chapter: 'ch1',
      topic: 'Sec 1.1: Data vs. Information',
      difficulty: 'Easy',
      questionType: 'Application',
      question: 'A teacher enters raw quiz marks (18, 14, 19, 15) and prints a sorted merit list with averages. What is the merit list?',
      options: ['Raw data', 'Hardware', 'Useful information', 'An electrical control signal'],
      correctIndex: 2,
      explanation: 'Raw marks are data; once processed into a sorted merit list, they become useful information (Sec 1.1, p. 3).'
    },
    {
      id: 'mcq-3',
      chapter: 'ch1',
      topic: 'Sec 1.2: Software Bridge',
      difficulty: 'Medium',
      questionType: 'Conceptual',
      question: 'Why is System Software described as a bridge in a computer system?',
      options: [
        'It connects the monitor plug to the wall socket',
        'It manages hardware resources so Application Software can run smoothly',
        'It permanently replaces the CPU',
        'It converts hex digits into Urdu text'
      ],
      correctIndex: 1,
      explanation: 'System Software coordinates hardware and provides a platform so Application Software can run (Sec 1.2, pp. 4–5).'
    },
    {
      id: 'mcq-4',
      chapter: 'ch1',
      topic: 'Sec 1.2: Types of Software',
      difficulty: 'Easy',
      questionType: 'Factual',
      question: 'Which of the following is an example of a Utility Program under System Software?',
      options: ['VLC Media Player', 'Google Chrome', 'Antivirus Software', 'Minecraft'],
      correctIndex: 2,
      explanation: 'Antivirus software is a Utility Program (System Software); VLC, Chrome, and Minecraft are Application Software (Sec 1.2).'
    },
    {
      id: 'mcq-5',
      chapter: 'ch1',
      topic: 'Sec 1.3: Von Neumann Architecture',
      difficulty: 'Easy',
      questionType: 'Factual',
      question: 'What is the defining feature of the Memory Unit in a Von Neumann computer?',
      options: [
        'It stores only display images and audio',
        'It uses one single store for both program instructions and data',
        'It contains separate memories exclusively for printing',
        'It operates without any bus connection'
      ],
      correctIndex: 1,
      explanation: 'Von Neumann architecture uses a single memory store holding both instructions and data (Sec 1.3, p. 6).'
    },
    {
      id: 'mcq-6',
      chapter: 'ch1',
      topic: 'Sec 1.3: System Bus',
      difficulty: 'Medium',
      questionType: 'Conceptual',
      question: 'Which part of the System Bus carries the destination memory address for data?',
      options: ['Data Bus', 'Control Bus', 'Address Bus', 'Power Bus'],
      correctIndex: 2,
      explanation: 'The Address Bus maintains memory address/destination information (Sec 1.3, p. 6).'
    },
    {
      id: 'mcq-7',
      chapter: 'ch1',
      topic: 'Sec 1.3: Instruction Cycle',
      difficulty: 'Medium',
      questionType: 'Application',
      question: 'When evaluating 2 + 2 on a calculator app, which CPU component decodes the ADD opcode?',
      options: ['Control Unit (CU)', 'Mass Storage Device', 'Arithmetic Logic Unit (ALU)', 'Output Device'],
      correctIndex: 0,
      explanation: 'The Control Unit (CU) decodes the opcode in the Instruction Register before the ALU computes 2 + 2 (Sec 1.3, p. 7).'
    },
    {
      id: 'mcq-8',
      chapter: 'ch1',
      topic: 'Sec 1.4: Number Systems',
      difficulty: 'Medium',
      questionType: 'Application',
      question: 'What is the binary equivalent of decimal 75₁₀?',
      options: ['1001010₂', '1001011₂', '1010011₂', '1101001₂'],
      correctIndex: 1,
      explanation: '75 = 64 + 8 + 2 + 1 = 1001011₂.'
    },
    {
      id: 'mcq-9',
      chapter: 'ch1',
      topic: 'Sec 1.4: Bit Grouping',
      difficulty: 'Medium',
      questionType: 'Application',
      question: 'Using 4-bit grouping right to left, what is the hexadecimal equivalent of 10111110₂?',
      options: ['AE₁₆', 'BD₁₆', 'BE₁₆', 'CF₁₆'],
      correctIndex: 2,
      explanation: '1011₂ = 11 (B) and 1110₂ = 14 (E), giving BE₁₆ (Sec 1.4).'
    },
    {
      id: 'mcq-10',
      chapter: 'ch1',
      topic: 'Sec 1.5: Data Representation',
      difficulty: 'Hard',
      questionType: 'Conceptual',
      question: "Using 8-bit signed 2's complement (−2ⁿ⁻¹ to 2ⁿ⁻¹ − 1), what is the lowest integer 1 byte can store?",
      options: ['−127', '−128', '−255', '−256'],
      correctIndex: 1,
      explanation: 'For n = 8 bits, the minimum signed integer is −2⁷ = −128 (Sec 1.5, p. 13).'
    },
    {
      id: 'mcq-11',
      chapter: 'ch1',
      topic: "Sec 1.5: 2's Complement",
      difficulty: 'Hard',
      questionType: 'Application',
      question: "How is −9 represented in an 8-bit 2's complement register?",
      options: ['10001001₂', '11110110₂', '11110111₂', '00001001₂'],
      correctIndex: 2,
      explanation: '+9 is 00001001₂ → invert (11110110₂) → add 1 = 11110111₂ (Sec 1.5, p. 14).'
    },
    {
      id: 'mcq-12',
      chapter: 'ch1',
      topic: 'Sec 1.6: Binary Arithmetic',
      difficulty: 'Medium',
      questionType: 'Application',
      question: 'What is the binary sum of 1011₂ + 0111₂?',
      options: ['10000₂', '10010₂', '10100₂', '11010₂'],
      correctIndex: 1,
      explanation: '1011₂ (11) + 0111₂ (7) = 10010₂ (18) (Sec 1.6).'
    },
    {
      id: 'mcq-13',
      chapter: 'ch1',
      topic: 'Sec 1.7: Text Encoding',
      difficulty: 'Medium',
      questionType: 'Factual',
      question: 'Which Unicode format uses 1 to 4 bytes per character and stays backward compatible with 7-bit ASCII?',
      options: ['UTF-32', 'UTF-16', 'UTF-8', 'Extended ASCII'],
      correctIndex: 2,
      explanation: 'UTF-8 uses 1–4 bytes and is backward compatible with 7-bit Standard ASCII (Sec 1.7, p. 20).'
    },
    {
      id: 'mcq-14',
      chapter: 'ch1',
      topic: 'Sec 1.7: Storage Devices',
      difficulty: 'Easy',
      questionType: 'Factual',
      question: 'Which storage device uses flash memory instead of spinning disks for faster access times?',
      options: ['Hard Disk Drive (HDD)', 'Solid State Drive (SSD)', 'Printer Buffer', 'Keyboard Cache'],
      correctIndex: 1,
      explanation: 'SSDs use flash memory for faster access than spinning HDDs (Sec 1.7, p. 21).'
    },
    {
      id: 'mcq-15',
      chapter: 'ch2',
      topic: 'Page 39: Preventing Downtime',
      difficulty: 'Easy',
      questionType: 'Conceptual',
      question: 'A billing PC stops working during rush hours, causing lost revenue. Which Page 39 benefit targets minimizing this idle time?',
      options: ['Extending Equipment Life', 'Preventing Downtime', 'Encoding Text', 'Increasing Bit Width'],
      correctIndex: 1,
      explanation: 'Preventing Downtime (p. 39) resolves faults quickly so systems stay operational.'
    },
    {
      id: 'mcq-16',
      chapter: 'ch2',
      topic: 'Page 39: Improving Security',
      difficulty: 'Medium',
      questionType: 'Factual',
      question: 'Under Improving Security (p. 39), fixing weakness breaches quickly maintains which three data properties?',
      options: [
        'Input, Process, and Output',
        'Confidentiality, Integrity, and Availability',
        'Binary, Octal, and Hexadecimal',
        'Fetching, Decoding, and Storing'
      ],
      correctIndex: 1,
      explanation: 'Page 39 specifies Confidentiality, Integrity, and Availability (CIA).'
    },
    {
      id: 'mcq-17',
      chapter: 'ch2',
      topic: 'Page 39: Ensuring Data Integrity',
      difficulty: 'Medium',
      questionType: 'Application',
      question: 'A school clerk finds saved exam marks corrupted by a software bug. Which troubleshooting pillar is protected by fixing the bug?',
      options: ['Ensuring Data Integrity', 'Preventing Downtime', 'Saving Electricity', 'Expanding Word Size'],
      correctIndex: 0,
      explanation: 'Ensuring Data Integrity (p. 39) fixes bugs or hardware faults corrupting data.'
    },
    {
      id: 'mcq-18',
      chapter: 'ch2',
      topic: 'Page 39: Enhancing Performance',
      difficulty: 'Easy',
      questionType: 'Application',
      question: 'When a home PC runs very slowly while opening apps, which probable causes does Page 39 list?',
      options: [
        'Cloud backups and high screen brightness',
        'Insufficient memory, software conflicts, or hardware malfunctions',
        'Using UTF-8 instead of Extended ASCII',
        'Reading binary remainders bottom to top'
      ],
      correctIndex: 1,
      explanation: 'Page 39 lists insufficient memory, software conflicts, or hardware malfunctions.'
    }
  ];

  var BLANKS = [
    { id: 'blk-1', chapter: 'ch1', topic: 'Sec 1.1: System Concepts', difficulty: 'Easy', promptBefore: "A computer system's principal goal is to process raw data and provide useful", promptAfter: 'to users.', answer: 'information', acceptedVariations: ['information', 'useful information'], explanation: 'Textbook p. 3 defines the principal goal as turning data into useful information.' },
    { id: 'blk-2', chapter: 'ch1', topic: 'Sec 1.1: Natural vs. Artificial', difficulty: 'Easy', promptBefore: 'A forest ecosystem is natural, whereas a computer or thermostat is an', promptAfter: 'system.', answer: 'artificial', acceptedVariations: ['artificial', 'human-made', 'man-made'], explanation: 'Human-created systems are artificial systems (Sec 1.1).' },
    { id: 'blk-3', chapter: 'ch1', topic: 'Sec 1.2: System Software', difficulty: 'Easy', promptBefore: 'A', promptAfter: 'acts as a translator between the OS and a physical peripheral like a printer.', answer: 'device driver', acceptedVariations: ['device driver', 'driver', 'printer driver'], explanation: 'Device drivers connect the operating system to hardware devices (Sec 1.2, p. 4).' },
    { id: 'blk-4', chapter: 'ch1', topic: 'Sec 1.3: Von Neumann Registers', difficulty: 'Medium', promptBefore: 'During Fetching, the', promptAfter: 'holds the memory address of the next instruction.', answer: 'Program Counter', acceptedVariations: ['program counter', 'pc'], explanation: 'The Program Counter (PC) holds the next instruction address (Sec 1.3, p. 7).' },
    { id: 'blk-5', chapter: 'ch1', topic: 'Sec 1.3: CPU Components', difficulty: 'Easy', promptBefore: 'Inside the CPU, the', promptAfter: 'performs mathematical computations and logical operations.', answer: 'Arithmetic Logic Unit', acceptedVariations: ['arithmetic logic unit', 'arithmetic/logic unit', 'alu'], explanation: 'The ALU executes arithmetic and logic inside the CPU (Sec 1.3, p. 6).' },
    { id: 'blk-6', chapter: 'ch1', topic: 'Sec 1.4: Number Systems', difficulty: 'Easy', promptBefore: 'In Hexadecimal (base 16), the decimal value 15 is written as the letter', promptAfter: '.', answer: 'F', acceptedVariations: ['f'], explanation: 'Hexadecimal uses A=10 through F=15 (Sec 1.4, p. 11).' },
    { id: 'blk-7', chapter: 'ch1', topic: 'Sec 1.4: Bit Grouping', difficulty: 'Medium', promptBefore: 'Because 8 = 2³, each Octal digit corresponds to a group of', promptAfter: 'binary bits.', answer: '3', acceptedVariations: ['3', 'three'], explanation: 'Octal maps 3 binary bits per digit (Sec 1.4, p. 9).' },
    { id: 'blk-8', chapter: 'ch1', topic: 'Sec 1.5: Signed Integers', difficulty: 'Medium', promptBefore: 'In signed integers, the leftmost bit—called the', promptAfter: '—shows whether the number is positive (0) or negative (1).', answer: 'Most Significant Bit', acceptedVariations: ['most significant bit', 'msb', 'sign bit'], explanation: 'The MSB acts as the sign bit (Sec 1.5, p. 13).' },
    { id: 'blk-9', chapter: 'ch1', topic: 'Sec 1.5: Integer Storage', difficulty: 'Easy', promptBefore: 'A typical integer is stored using', promptAfter: 'bytes (32 bits).', answer: '4', acceptedVariations: ['4', 'four'], explanation: 'A typical integer uses 4 bytes (32 bits) (Sec 1.5 / MCQ 8).' },
    { id: 'blk-10', chapter: 'ch1', topic: 'Sec 1.6: Binary Subtraction', difficulty: 'Medium', promptBefore: 'When subtracting binary numbers via the', promptAfter: 'method, the leftmost carry bit is discarded.', answer: "2's complement", acceptedVariations: ["2's complement", "two's complement", 'twos complement', '2s complement'], explanation: "2's complement subtraction discards the extra overflow carry bit (p. 15)." },
    { id: 'blk-11', chapter: 'ch1', topic: 'Sec 1.7: Text Encoding', difficulty: 'Easy', promptBefore: 'Standard ASCII uses', promptAfter: 'bits per character, representing 128 characters.', answer: '7', acceptedVariations: ['7', 'seven'], explanation: 'Standard ASCII is 7-bit (Sec 1.7, p. 20).' },
    { id: 'blk-12', chapter: 'ch1', topic: 'Sec 1.7: Data Size Units', difficulty: 'Easy', promptBefore: 'One Gigabyte (GB) equals', promptAfter: 'Megabytes (MB).', answer: '1024', acceptedVariations: ['1024', '1,024'], explanation: '1 GB = 1024 MB (p. 21).' },
    { id: 'blk-13', chapter: 'ch2', topic: 'Page 39: Preventing Downtime', difficulty: 'Easy', promptBefore: '', promptAfter: 'occurs when a computer system is not operational, causing lost productivity.', answer: 'Downtime', acceptedVariations: ['downtime', 'system downtime'], explanation: 'Page 39 defines downtime as non-operational system time.' },
    { id: 'blk-14', chapter: 'ch2', topic: 'Page 39: Extending Equipment Life', difficulty: 'Medium', promptBefore: 'Regular troubleshooting fixes small faults early, preventing wear and tear and', promptAfter: '.', answer: 'extending equipment life', acceptedVariations: ['extending equipment life', 'extending lifespan', 'extending the life of equipment', 'increasing equipment life'], explanation: 'Early fixes extend equipment lifespan (p. 39).' }
  ];

  var TRUE_FALSE = [
    { id: 'tf-1', chapter: 'ch1', topic: 'Sec 1.1: System Interaction', difficulty: 'Easy', statement: 'Components of a system work completely independently without communicating.', isTrue: false, explanation: 'False. System components are interdependent and must communicate to achieve the system objective (p. 3).' },
    { id: 'tf-2', chapter: 'ch1', topic: 'Sec 1.2: Software Types', difficulty: 'Easy', statement: 'Application software is pre-installed and required before an operating system can run.', isTrue: false, explanation: 'False. System software (like the OS) is pre-installed; application software is installed by users for specific tasks (p. 5).' },
    { id: 'tf-3', chapter: 'ch1', topic: 'Sec 1.2: Historical Fact', difficulty: 'Medium', statement: 'The first computer virus, named "Creeper," appeared in 1971.', isTrue: true, explanation: 'True. Textbook p. 4 notes the Creeper virus was created in 1971.' },
    { id: 'tf-4', chapter: 'ch1', topic: 'Sec 1.3: System Bus', difficulty: 'Medium', statement: 'In a Von Neumann computer, the Data Bus carries electrical control signals.', isTrue: false, explanation: 'False. The Control Bus carries electrical control signals; the Data Bus carries actual data (p. 6).' },
    { id: 'tf-5', chapter: 'ch1', topic: 'Sec 1.4: Base Conversion', difficulty: 'Medium', statement: 'When converting decimal to binary via repeated division by 2, remainders are read top to bottom.', isTrue: false, explanation: 'False. Remainders must always be read bottom to top (Figs 1.3–1.5).' },
    { id: 'tf-6', chapter: 'ch1', topic: 'Sec 1.5: Unsigned Range', difficulty: 'Hard', statement: 'An 8-bit unsigned whole number can represent values from 0 to 255.', isTrue: true, explanation: 'True. 2⁸ − 1 = 255, so unsigned 8-bit integers span 0–255 (p. 13).' },
    { id: 'tf-7', chapter: 'ch1', topic: 'Sec 1.6: Binary Addition', difficulty: 'Easy', statement: 'In binary addition, 1 + 1 equals 0 with a carry of 1.', isTrue: true, explanation: 'True. 1 + 1 = 10₂ (0 with carry 1) (p. 14).' },
    { id: 'tf-8', chapter: 'ch1', topic: 'Sec 1.7: UTF Compatibility', difficulty: 'Medium', statement: 'UTF-16 is backward compatible with 7-bit Standard ASCII.', isTrue: false, explanation: 'False. UTF-8 is backward compatible with ASCII; UTF-16 is not (p. 20).' },
    { id: 'tf-9', chapter: 'ch1', topic: 'Sec 1.7: Unicode & Urdu', difficulty: 'Easy', statement: 'Unicode represents world scripts including Urdu characters like ب (U+0628).', isTrue: true, explanation: 'True. Unicode covers over a million characters worldwide including Urdu (pp. 20–21).' },
    { id: 'tf-10', chapter: 'ch1', topic: 'Sec 1.7: Cloud Storage', difficulty: 'Easy', statement: 'Cloud storage saves files on remote servers accessible over the internet.', isTrue: true, explanation: 'True. Cloud storage uses remote internet servers for flexible access and backup (p. 21).' },
    { id: 'tf-11', chapter: 'ch2', topic: 'Page 39: Data Integrity', difficulty: 'Easy', statement: 'Data integrity means ensuring stored and processed data remains accurate and reliable.', isTrue: true, explanation: 'True. Page 39 defines Data Integrity as keeping data accurate and reliable.' },
    { id: 'tf-12', chapter: 'ch2', topic: 'Page 39: Scope', difficulty: 'Medium', statement: 'Troubleshooting only improves speed and has no role in saving costs or protecting against cyber-attacks.', isTrue: false, explanation: 'False. Page 39 includes Improving Security (CIA) and Saving Costs among its six pillars.' }
  ];

  var SHORT_QUESTIONS = [
    { id: 'sq-1', chapter: 'ch1', topic: 'Sec 1.1: Data vs. Information', difficulty: 'Easy', marks: 2, question: 'Differentiate between data and information using a school example.', modelAnswer: 'Data is raw unorganized facts (like test scores 72, 85, 90), whereas information is processed meaningful output (like a student grade report card).', markingPoints: ['1 mark: Raw facts vs. processed output', '1 mark: Valid school example'] },
    { id: 'sq-2', chapter: 'ch1', topic: 'Sec 1.2: Software Classification', difficulty: 'Easy', marks: 3, question: 'State three differences between System Software and Application Software with one example each.', modelAnswer: 'System software manages hardware and is usually pre-installed (e.g., Windows, Antivirus); application software performs user tasks and is installed as needed (e.g., MS Word, Chrome).', markingPoints: ['1 mark: Purpose difference', '1 mark: Installation difference', '1 mark: Valid examples'] },
    { id: 'sq-3', chapter: 'ch1', topic: 'Sec 1.3: Instruction Cycle', difficulty: 'Medium', marks: 4, question: 'List the four stages of the CPU instruction cycle in order and briefly explain each.', modelAnswer: '1. Fetching (PC/IR fetch instruction from Memory), 2. Decoding (CU decodes opcode), 3. Execution (ALU runs math/logic), 4. Storing (save result to Memory or Output).', markingPoints: ['1 mark: Correct order', '3 marks: Accurate description of all 4 stages'] },
    { id: 'sq-4', chapter: 'ch1', topic: 'Sec 1.3: System Bus', difficulty: 'Medium', marks: 3, question: 'Name the three buses in the System Bus and state each role.', modelAnswer: 'Data Bus transports data; Address Bus carries memory destination addresses; Control Bus carries electrical control signals.', markingPoints: ['1 mark each for naming and stating role of Data, Address, and Control Bus'] },
    { id: 'sq-5', chapter: 'ch1', topic: 'Sec 1.4: Decimal to Hex', difficulty: 'Medium', marks: 3, question: 'Convert 419₁₀ to Hexadecimal, showing steps.', modelAnswer: '419 ÷ 16 = 26 r3; 26 ÷ 16 = 1 r10 (A); 1 ÷ 16 = 0 r1. Reading bottom to top gives 1A3₁₆.', markingPoints: ['1 mark: Division by 16', '1 mark: 10 → A', '1 mark: Bottom-to-top 1A3₁₆'] },
    { id: 'sq-6', chapter: 'ch1', topic: 'Sec 1.4: Binary to Octal', difficulty: 'Medium', marks: 2, question: 'Convert 110101011₂ to Octal using 3-bit grouping.', modelAnswer: 'Group right to left: 110 | 101 | 011 → 6 | 5 | 3 = 653₈.', markingPoints: ['1 mark: 3-bit grouping', '1 mark: 653₈'] },
    { id: 'sq-7', chapter: 'ch1', topic: "Sec 1.5: 2's Complement", difficulty: 'Hard', marks: 3, question: "Convert −12₁₀ into an 8-bit 2's complement binary number.", modelAnswer: '+12 = 00001100₂ → 1’s complement = 11110011₂ → add 1 = 11110100₂.', markingPoints: ['1 mark: 8-bit +12', '1 mark: 1’s comp 11110011₂', '1 mark: +1 → 11110100₂'] },
    { id: 'sq-8', chapter: 'ch1', topic: 'Sec 1.6: Binary Subtraction', difficulty: 'Hard', marks: 3, question: "Subtract 0101₂ from 1100₂ using 4-bit 2's complement.", modelAnswer: "2's comp of 0101₂ = 1011₂. 1100₂ + 1011₂ = 10111₂. Discard leftmost carry → 0111₂ (7).", markingPoints: ["1 mark: 2's comp 1011₂", '1 mark: Sum 10111₂', '1 mark: Discard carry → 0111₂'] },
    { id: 'sq-9', chapter: 'ch1', topic: 'Sec 1.7: ASCII vs. Unicode', difficulty: 'Medium', marks: 3, question: 'Why was Unicode introduced alongside ASCII? Compare UTF-8 and UTF-32.', modelAnswer: '7-bit ASCII only supports 128 English/basic chars; Unicode covers global scripts including Urdu. UTF-8 uses 1–4 bytes (ASCII compatible), while UTF-32 uses fixed 4 bytes.', markingPoints: ['1 mark: ASCII limit / Unicode need', '1 mark: UTF-8', '1 mark: UTF-32'] },
    { id: 'sq-10', chapter: 'ch1', topic: 'Sec 1.7: Storage Units', difficulty: 'Easy', marks: 2, question: 'Define bit and byte, and find how many bytes equal 2 KB.', modelAnswer: 'A bit is 0 or 1; 1 Byte = 8 bits. Since 1 KB = 1024 Bytes, 2 KB = 2048 Bytes.', markingPoints: ['1 mark: Definitions', '1 mark: 2048 Bytes'] },
    { id: 'sq-11', chapter: 'ch2', topic: 'Page 39: Importance', difficulty: 'Easy', marks: 3, question: 'Explain any three reasons why troubleshooting is important (Page 39).', modelAnswer: 'Preventing Downtime (keeps systems operational), Ensuring Data Integrity (prevents corruption), and Improving Security (maintains CIA against breaches).', markingPoints: ['1 mark each for any 3 Page 39 pillars accurately explained'] },
    { id: 'sq-12', chapter: 'ch2', topic: 'Page 39: Saving Costs', difficulty: 'Medium', marks: 2, question: 'How does troubleshooting help save costs?', modelAnswer: 'Fixing small faults early avoids costly downtime and reduces the need for expensive repairs or hardware replacements.', markingPoints: ['1 mark: Preventing costly downtime', '1 mark: Avoiding expensive repairs/replacements'] }
  ];

  var APPLICATIONS = [
    {
      id: 'app-1',
      chapter: 'ch1',
      topic: 'Sec 1.1 & 1.3: Lab IPO & CPU',
      difficulty: 'Medium',
      context: 'School Laboratory',
      scenario: 'A student enters two physics readings on a keyboard, adds them in a calculator app, and reads the answer on the monitor.',
      problemQuestion: 'Which device sends data in, which CPU unit adds the numbers, and which unit decodes ADD?',
      options: [
        'Input Device (keyboard) → ALU adds → Control Unit decodes opcode',
        'Output Device (monitor) → Control Unit adds → Storage decodes opcode',
        'System Unit → Data Bus adds → Printer decodes opcode'
      ],
      correctOption: 'Input Device (keyboard) → ALU adds → Control Unit decodes opcode',
      solutionExplanation: 'Keyboard is an Input Device (Fig 1.1); inside the CPU (pp. 6–7), CU decodes the opcode and ALU performs the addition.'
    },
    {
      id: 'app-2',
      chapter: 'ch1',
      topic: 'Sec 1.2: Device Drivers',
      difficulty: 'Easy',
      context: 'Everyday Situation',
      scenario: 'Hina plugs in a new printer, but MS Word cannot print until she installs software from the printer maker.',
      problemQuestion: 'What type of software did Hina install and to which main category does it belong?',
      options: [
        'A Device Driver, which belongs to System Software',
        'A Word Processor, which belongs to Application Software',
        'A Mass Storage Device, which is hardware'
      ],
      correctOption: 'A Device Driver, which belongs to System Software',
      solutionExplanation: 'A Printer Driver is a Device Driver (System Software) bridging the OS/applications with printer hardware (pp. 4–5).'
    },
    {
      id: 'app-3',
      chapter: 'ch1',
      topic: 'Sec 1.4 & 1.6: Conversion & Multiplication',
      difficulty: 'Medium',
      context: 'School Laboratory',
      scenario: 'A student reads 83 ÷ 2 remainders top-to-bottom as 1100101₂. Another multiplies 110₂ × 11₂ without shifting the second row left.',
      problemQuestion: 'What are the corrected binary equivalent of 83₁₀ and product of 110₂ × 11₂?',
      options: [
        '83₁₀ = 1010011₂ (bottom-to-top) and 110₂ × 11₂ = 10010₂',
        '83₁₀ = 1100101₂ and 110₂ × 11₂ = 1100₂',
        '83₁₀ = 1010011₂ and 110₂ × 11₂ = 1111₂'
      ],
      correctOption: '83₁₀ = 1010011₂ (bottom-to-top) and 110₂ × 11₂ = 10010₂',
      solutionExplanation: 'Read remainders bottom-to-top for 1010011₂ (Fig 1.3); shift left in multiplication: 110₂ + 1100₂ = 10010₂.'
    },
    {
      id: 'app-4',
      chapter: 'ch1',
      topic: 'Sec 1.7: Multilingual Text Encoding',
      difficulty: 'Medium',
      context: 'Everyday Situation',
      scenario: 'A school newsletter mixes English notices with Urdu text containing letters like ب (U+0628).',
      problemQuestion: 'Why does 7-bit ASCII fail and which Unicode format keeps English compact while supporting Urdu?',
      options: [
        'ASCII holds only 128 English/basic chars; use Unicode UTF-8 (1–4 bytes, ASCII compatible)',
        'ASCII holds 1 million chars; switch to Extended ASCII',
        'ASCII only works on SSDs; use UTF-32 for smaller files'
      ],
      correctOption: 'ASCII holds only 128 English/basic chars; use Unicode UTF-8 (1–4 bytes, ASCII compatible)',
      solutionExplanation: 'ASCII has no Urdu codes. UTF-8 uses 1 byte for English and multi-byte codes for Urdu (pp. 20–21).'
    },
    {
      id: 'app-5',
      chapter: 'ch2',
      topic: 'Page 39: Performance & Integrity',
      difficulty: 'Medium',
      context: 'Office & Home',
      scenario: 'An office fee PC becomes sluggish when opening apps, and a bug corrupts saved fee totals.',
      problemQuestion: 'Which two Page 39 pillars are protected by diagnosing memory/software conflicts and fixing the bug?',
      options: [
        'Enhancing Performance and Ensuring Data Integrity',
        'Preventing Downtime and Hexadecimal Conversion',
        'Extending Equipment Life and UTF-16 Encoding'
      ],
      correctOption: 'Enhancing Performance and Ensuring Data Integrity',
      solutionExplanation: 'Page 39 links insufficient memory/conflicts to Enhancing Performance and bug corruption fixes to Ensuring Data Integrity.'
    },
    {
      id: 'app-6',
      chapter: 'ch2',
      topic: 'Page 39: Security & Equipment Life',
      difficulty: 'Medium',
      context: 'School Laboratory',
      scenario: 'A lab technician inspects PCs monthly to fix small glitches early and patches network weakness breaches.',
      problemQuestion: 'Which two Page 39 benefits do these actions achieve?',
      options: [
        'Extending Equipment Life (less wear and tear) and Improving Security (maintaining CIA)',
        'Increasing Downtime and Corrupted Storage',
        'Using 7-bit ASCII for faster internet'
      ],
      correctOption: 'Extending Equipment Life (less wear and tear) and Improving Security (maintaining CIA)',
      solutionExplanation: 'Early fixes stop wear and tear (Extending Equipment Life), and patching breaches maintains CIA (Improving Security, p. 39).'
    }
  ];

  var DICT_QUIZ_PAIRS = [
    { id: 'p1', term: 'Address Bus', definition: 'Carries destination memory address information inside the System Bus.' },
    { id: 'p2', term: 'Device Driver', definition: 'System software translating OS commands for a peripheral like a printer.' },
    { id: 'p3', term: 'Data Integrity', definition: 'Keeping stored and processed data accurate and uncorrupted (Page 39).' },
    { id: 'p4', term: 'UTF-8', definition: 'Unicode format using 1–4 bytes per character that stays ASCII compatible.' },
    { id: 'p5', term: 'Downtime', definition: 'Non-operational system time causing lost productivity and revenue (Page 39).' }
  ];

  Pre9Lab.Questions = {
    MCQS: MCQS,
    BLANKS: BLANKS,
    TRUE_FALSE: TRUE_FALSE,
    SHORT_QUESTIONS: SHORT_QUESTIONS,
    APPLICATIONS: APPLICATIONS,
    DICT_QUIZ_PAIRS: DICT_QUIZ_PAIRS
  };
})(window);
