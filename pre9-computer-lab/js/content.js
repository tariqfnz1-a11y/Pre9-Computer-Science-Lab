(function (global) {
  'use strict';
  var Pre9Lab = global.Pre9Lab || (global.Pre9Lab = {});

  var STUDY_NOTES = [
    {
      id: 'note-1-1',
      chapter: 'ch1',
      sectionRef: 'Section 1.1',
      pageRef: 'Textbook pp. 1–4 · Fig 1.1',
      title: 'Theory of Systems & Computer as a System',
      learningObjectives: [
        'Define a system, its objective, components, communication, and external environment.',
        'Distinguish between natural systems and artificial systems.',
        'Identify the four main hardware components of a computer system (Fig 1.1) and explain how data becomes useful information.'
      ],
      simpleExplanation:
        'A system is a collection of connected parts that work together to reach a shared goal. A computer system takes raw facts (data) from its surroundings, processes them inside the System Unit, and produces meaningful results (information).',
      textbookDefinition:
        'A system is a set of interrelated components working together to achieve a specific objective within an environment. A computer system’s principal goal is to process raw data and provide useful information to users.',
      conceptFlow: {
        concept: 'Input → Process → Output (IPO) within an Environment',
        howItWorks:
          'Input devices (keyboard, mouse) send raw data into the System Unit. The System Unit processes the data (using memory and storage as needed) and sends useful information to Output devices (monitor, printer).',
        realLifeExample:
          'In a school office, a clerk types raw marks (78, 85, 91) on a keyboard, the computer computes totals and percentages, and prints a clean student report card.',
        whyItMatters:
          'Understanding a computer as an interconnected system shows why every part—input, processing, storage, and output—depends on the others.'
      },
      differences: {
        heading: 'Natural Systems vs. Artificial Systems',
        leftTitle: 'Natural Systems',
        rightTitle: 'Artificial Systems',
        rows: [
          { aspect: 'Origin', left: 'Occur naturally without human construction.', right: 'Designed and built by humans to fulfill goals.' },
          { aspect: 'Examples', left: 'Solar system, human digestive system, forest ecosystem.', right: 'Computer system, room thermostat, school software.' }
        ]
      },
      examPoints: [
        'Memorize all four labeled parts of Fig 1.1 (p. 2): System Unit, Input Device, Output Devices, Mass Storage Device.',
        'Data is raw/unorganized facts; information is processed/meaningful output.',
        'Components communicate with one another and interact with their external environment.'
      ],
      misconceptions: [
        'Misconception: A monitor alone is the computer. Correction: The monitor is an Output Device; processing happens in the System Unit.'
      ],
      revisionSummary:
        'A computer is an artificial system whose components communicate via Input → Process → Output to turn raw data into useful information.'
    },
    {
      id: 'note-1-2',
      chapter: 'ch1',
      sectionRef: 'Section 1.2',
      pageRef: 'Textbook pp. 4–5',
      title: 'Software: System Software & Application Software',
      learningObjectives: [
        'Define computer software and explain why hardware needs software to operate.',
        'Classify System Software into Operating Systems, Device Drivers, and Utility Programs.',
        'Compare System Software and Application Software with everyday examples.'
      ],
      simpleExplanation:
        'Hardware is the physical machine you can touch, while software is the set of instructions telling hardware what to do. System software acts as a bridge behind the scenes so application software can run.',
      textbookDefinition:
        'Software is a collection of programs that direct computer hardware. System software manages hardware resources and acts as a bridge for application software, whereas application software performs specific user tasks.',
      conceptFlow: {
        concept: 'Three-Layer Bridge (Hardware ↔ System Software ↔ Application Software)',
        howItWorks:
          'When you click Print in Microsoft Word (Application Software), the Operating System and Printer Driver (System Software) translate the document for the physical printer (Hardware).',
        realLifeExample:
          'On a phone, Android or iOS is the Operating System (System Software), while WhatsApp or a calculator app is Application Software.',
        whyItMatters:
          'Without System Software (OS, drivers, utilities), applications cannot access hardware safely.'
      },
      differences: {
        heading: 'System Software vs. Application Software',
        leftTitle: 'System Software',
        rightTitle: 'Application Software',
        rows: [
          { aspect: 'Primary Role', left: 'Controls hardware and provides a platform for apps.', right: 'Performs specific user tasks (writing, browsing, gaming).' },
          { aspect: 'Installation', left: 'Usually pre-installed on the computer.', right: 'Installed by the user as needed.' },
          { aspect: 'Examples', left: 'Windows, Linux, macOS, Printer Driver, Antivirus, Disk Cleanup.', right: 'Microsoft Word, Google Chrome, VLC Media Player, Minecraft.' }
        ]
      },
      examPoints: [
        'Three sub-types of System Software: Operating Systems, Device Drivers, and Utility Programs (Antivirus, Disk Cleanup).',
        'Textbook fact (p. 4): First computer virus "Creeper" (1971) displayed "I’m the creeper, catch me if you can!"'
      ],
      misconceptions: [
        'Misconception: Antivirus and Device Drivers are Application Software. Correction: Both belong to System Software.'
      ],
      revisionSummary:
        'System software (OS, drivers, utilities) manages hardware as a bridge; application software serves specific user tasks.'
    },
    {
      id: 'note-1-3',
      chapter: 'ch1',
      sectionRef: 'Section 1.3',
      pageRef: 'Textbook pp. 5–7 · Fig 1.2',
      title: 'Von Neumann Architecture & CPU Instruction Cycle',
      learningObjectives: [
        'Identify the four primary components of the Von Neumann model (Fig 1.2).',
        'Explain the roles of CU, ALU, Program Counter (PC), and Instruction Register (IR).',
        'Describe Data, Address, and Control buses and trace the 4-stage Instruction Cycle.'
      ],
      simpleExplanation:
        'In Von Neumann computers, one single Memory Unit holds both program instructions and data. Inside the CPU, the Control Unit directs operations while the ALU performs math and logic.',
      textbookDefinition:
        'The Von Neumann architecture uses a single memory store for both program instructions and data, connected to the CPU (CU and ALU), Input Devices, and Output Devices via a System Bus.',
      conceptFlow: {
        concept: 'Fetch → Decode → Execute → Store Cycle',
        howItWorks:
          '1. Fetching: PC points to the next instruction in Memory, copied into IR. 2. Decoding: CU decodes the opcode. 3. Execution: ALU computes results (e.g., 2 + 2 = 4). 4. Storing: Outcome goes back to Memory or Output Device.',
        realLifeExample:
          'When adding 2 + 2 on a calculator app, CU decodes ADD, ALU adds 2 + 2, and 4 is sent to the display.',
        whyItMatters:
          'Understanding CPU, Memory, and the System Bus explains how instructions flow inside every modern computer.'
      },
      differences: {
        heading: 'Control Unit (CU) vs. Arithmetic Logic Unit (ALU)',
        leftTitle: 'Control Unit (CU)',
        rightTitle: 'Arithmetic Logic Unit (ALU)',
        rows: [
          { aspect: 'Function', left: 'Supervises CPU operations, decodes opcodes, directs flow.', right: 'Executes arithmetic (+, −, ×, ÷) and logical checks.' },
          { aspect: '2 + 2 Role (p. 7)', left: 'Decodes the ADD instruction and coordinates registers.', right: 'Computes the numerical sum 2 + 2 = 4.' }
        ]
      },
      examPoints: [
        'Key Von Neumann characteristic: Single memory store holding BOTH instructions and data.',
        'System Bus (p. 6): Data Bus (data), Address Bus (destination address), Control Bus (control signals).',
        'Exact instruction cycle order: Fetching → Decoding → Execution → Storing.'
      ],
      misconceptions: [
        'Misconception: Data and instructions use separate memories in Von Neumann design. Correction: They share one single Memory Unit.'
      ],
      revisionSummary:
        'Von Neumann computers share one Memory Unit for data and instructions and run Fetch → Decode → Execute → Store.'
    },
    {
      id: 'note-1-4',
      chapter: 'ch1',
      sectionRef: 'Section 1.4',
      pageRef: 'Textbook pp. 8–12 · Figs 1.3–1.5',
      title: 'Number Systems & Base Conversions',
      learningObjectives: [
        'Compare Decimal (base 10), Binary (base 2), Octal (base 8), and Hexadecimal (base 16).',
        'Convert decimal numbers to Binary, Octal, and Hexadecimal using repeated division.',
        'Convert between Binary, Octal (3-bit groups), and Hexadecimal (4-bit groups).'
      ],
      simpleExplanation:
        'Humans count in Base 10, while computers store data using Base 2 (Binary: 0 and 1). Octal (Base 8) and Hexadecimal (Base 16) serve as compact shorthand for long binary strings.',
      textbookDefinition:
        'A number system represents quantities using a fixed digit set and base: Decimal (base 10), Binary (base 2), Octal (base 8), and Hexadecimal (base 16 using 0–9 and A–F).',
      conceptFlow: {
        concept: 'Repeated Division & Bit Grouping',
        howItWorks:
          'Divide a decimal number repeatedly by target base b (2, 8, or 16) and read remainders from BOTTOM to TOP. Group binary bits right-to-left in 3s for Octal or 4s for Hexadecimal.',
        realLifeExample:
          'Hexadecimal color codes like #FF0000 pack 8 binary bits into two neat hex characters.',
        whyItMatters:
          'Base conversions let us translate human numbers into machine binary and compact debug notation.'
      },
      examPoints: [
        'Hex letters: A=10, B=11, C=12, D=13, E=14, F=15.',
        'Textbook examples: 83₁₀ = 1010011₂ (Fig 1.3), 83₁₀ = 123₈ (Fig 1.4), 2297₁₀ = 8F9₁₆ (Fig 1.5).'
      ],
      misconceptions: [
        'Misconception: Read division remainders top to bottom. Correction: Always read bottom to top.'
      ],
      revisionSummary:
        'Divide repeatedly by the target base and read bottom-to-top; use 3-bit groups for Octal and 4-bit groups for Hexadecimal.'
    },
    {
      id: 'note-1-5',
      chapter: 'ch1',
      sectionRef: 'Section 1.5',
      pageRef: 'Textbook pp. 12–14',
      title: "Data Representation: Whole Numbers, Signed Integers & 2's Complement",
      learningObjectives: [
        'Distinguish unsigned Whole Numbers (W) from Signed Integers (Z).',
        'Calculate bit-width ranges (2ⁿ − 1, 2ⁿ⁻¹ − 1, −2ⁿ⁻¹).',
        "Represent negative integers using 1's complement and 2's complement."
      ],
      simpleExplanation:
        'Computers have no minus sign key inside memory—only 0s and 1s. Unsigned Whole Numbers use all bits for size, while Signed Integers reserve the leftmost bit (MSB) as the sign bit and use 2’s complement for negatives.',
      textbookDefinition:
        "Whole Numbers (W) span 0 to 2ⁿ − 1. Signed Integers (Z) span −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1 using the Most Significant Bit (MSB) as the sign bit (0 = +, 1 = −) and 2's complement for negative values.",
      conceptFlow: {
        concept: "Converting a Negative Integer to 2's Complement",
        howItWorks:
          'Step 1: Write the positive binary value (e.g., +5 = 00000101₂). Step 2: Invert every bit for 1’s complement (11111010₂). Step 3: Add 1 to the LSB for 2’s complement (11111011₂ = −5).',
        realLifeExample:
          'Weather apps storing temperatures like −5°C rely on signed 2’s complement integers.',
        whyItMatters:
          '2’s complement lets the ALU perform subtraction using addition hardware.'
      },
      differences: {
        heading: '1-Byte (8-Bit) Whole Numbers vs. Signed Integers',
        leftTitle: 'Whole Numbers (Unsigned)',
        rightTitle: 'Signed Integers (2’s Complement)',
        rows: [
          { aspect: 'MSB Role', left: 'Worth 128 (magnitude).', right: 'Sign bit (0 = +, 1 = −).' },
          { aspect: '8-Bit Range', left: '0 to 255 (2⁸ − 1).', right: '−128 to +127 (−2⁷ to 2⁷ − 1).' }
        ]
      },
      examPoints: [
        'Typical integer size (Textbook MCQ 8): 4 bytes (32 bits).',
        'Worked example (p. 14): −5 in 8-bit 2’s complement is 11111011₂.'
      ],
      misconceptions: [
        'Misconception: Flipping only the leftmost bit forms 2’s complement. Correction: Invert ALL bits (1’s complement) and add 1.'
      ],
      revisionSummary:
        "Unsigned 8-bit numbers run 0–255; signed 8-bit integers run −128 to +127 using MSB and 2's complement."
    },
    {
      id: 'note-1-6',
      chapter: 'ch1',
      sectionRef: 'Section 1.6',
      pageRef: 'Textbook pp. 14–17',
      title: 'Binary Arithmetic Operations',
      learningObjectives: [
        'Perform binary addition following base-2 carry rules.',
        "Subtract binary numbers via 2's complement addition and carry discard.",
        'Execute binary multiplication (left-shifted partial rows) and binary division.'
      ],
      simpleExplanation:
        'Binary arithmetic follows the same principles as decimal math, carrying or borrowing at 2 instead of 10. Subtraction uses 2’s complement addition.',
      textbookDefinition:
        "Binary arithmetic comprises base-2 addition, subtraction (via 2's complement addition), multiplication (shift-and-add partial products), and long division.",
      conceptFlow: {
        concept: 'Base-2 Arithmetic Rules',
        howItWorks:
          'Addition: 0+0=0, 0+1=1, 1+0=1, 1+1=0 (carry 1). Subtraction (A−B): add 2’s complement of B to A and discard the extra leftmost carry bit.',
        realLifeExample:
          'Every score calculation or timer deduction in a mobile game executes binary arithmetic inside the ALU.',
        whyItMatters:
          'Binary arithmetic powers all calculations in calculators, spreadsheets, and apps.'
      },
      examPoints: [
        'Textbook worked examples: 1101₂ + 1011₂ = 11000₂; 9 − 6 (1001₂ − 0110₂) = 0011₂; 101₂ × 11₂ = 1111₂; 1100₂ ÷ 10₂ = 110₂.',
        'In multiplication, shift each next partial row one bit left before adding.'
      ],
      misconceptions: [
        'Misconception: Keep the overflow carry bit in 2’s complement subtraction. Correction: Discard that leftmost carry bit.'
      ],
      revisionSummary:
        'Binary addition carries at 2; subtraction adds the 2’s complement and drops the carry; multiplication shifts partial rows left.'
    },
    {
      id: 'note-1-7',
      chapter: 'ch1',
      sectionRef: 'Section 1.7',
      pageRef: 'Textbook pp. 17–21 · Table 1.3',
      title: 'Text Encoding (ASCII & Unicode), Media & Storage Units',
      learningObjectives: [
        'Explain Standard ASCII (7-bit) and Extended ASCII (8-bit).',
        'Compare UTF-8, UTF-16, and UTF-32 in Unicode for global languages including Urdu.',
        'Compare HDD, SSD, and Cloud Storage, and convert byte units in 1024-step multiples.'
      ],
      simpleExplanation:
        'Computers store letters, Urdu characters, pixels, and audio as binary numbers. Standard ASCII covers 128 English characters, while Unicode covers over a million characters across world languages including Urdu.',
      textbookDefinition:
        'Standard ASCII uses 7 bits (128 chars), Extended ASCII uses 8 bits (256 chars), and Unicode maps over one million characters via UTF-8, UTF-16, and UTF-32. Storage units scale by 1024 starting from 1 Byte = 8 Bits.',
      conceptFlow: {
        concept: 'Character Codes & 1024-Step Storage Hierarchy',
        howItWorks:
          'English "A" = 65 (U+0041); Urdu "ب" = U+0628. UTF-8 uses 1–4 bytes (ASCII compatible), UTF-16 uses 2 or 4 bytes (not ASCII compatible), and UTF-32 uses fixed 4 bytes.',
        realLifeExample:
          'Sending a bilingual English + Urdu SMS uses Unicode UTF-8 so both scripts display accurately.',
        whyItMatters:
          'Choosing the right encoding prevents garbled text, and understanding HDD/SSD/Cloud and KB/MB/GB helps manage device storage.'
      },
      differences: {
        heading: 'Standard ASCII vs. Unicode (UTF-8)',
        leftTitle: 'Standard ASCII',
        rightTitle: 'Unicode (UTF-8)',
        rows: [
          { aspect: 'Size', left: '7 bits (128 characters).', right: '1–4 bytes (over 1 million characters).' },
          { aspect: 'Languages', left: 'English letters, digits, basic symbols.', right: 'All world scripts including Urdu, Arabic, and symbols.' }
        ]
      },
      examPoints: [
        '1 Byte = 8 Bits; 1 KB = 1024 Bytes; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB (then PB, EB, ZB, YB).',
        'HDD uses spinning disks; SSD uses fast flash memory; Cloud Storage saves on remote internet servers.'
      ],
      misconceptions: [
        'Misconception: UTF-16 is compatible with ASCII. Correction: Only UTF-8 is backward compatible with 7-bit ASCII.'
      ],
      revisionSummary:
        'ASCII encodes English in 7–8 bits; Unicode encodes global scripts (including Urdu); storage multiples increase by 1024.'
    },
    {
      id: 'note-2-p39',
      chapter: 'ch2',
      sectionRef: 'Topic: Importance of Troubleshooting',
      pageRef: 'Textbook Page 39 (Syllabus Scoped)',
      title: 'Importance of Troubleshooting in Computing Systems',
      learningObjectives: [
        'Explain why troubleshooting keeps computing systems operational, accurate, and secure.',
        'Identify all six benefits of troubleshooting on Page 39.',
        'Connect home, school lab, and office problems to the exact Page 39 pillar.'
      ],
      simpleExplanation:
        'Troubleshooting means finding why a computer is misbehaving and fixing the root cause so work continues smoothly, data stays safe, and hardware lasts longer.',
      textbookDefinition:
        'Troubleshooting in computing systems is vital for smooth operation by preventing downtime, ensuring data integrity, improving security, enhancing performance, extending equipment life, and saving costs.',
      conceptFlow: {
        concept: 'Six Pillars of Importance of Troubleshooting (Page 39)',
        howItWorks:
          '1. Preventing Downtime reduces idle time. 2. Ensuring Data Integrity stops bugs/hardware faults from corrupting data. 3. Improving Security fixes weakness breaches to protect Confidentiality, Integrity, and Availability (CIA). 4. Enhancing Performance fixes insufficient memory, software conflicts, or hardware malfunctions. 5. Extending Equipment Life fixes small faults early to stop wear and tear. 6. Saving Costs avoids costly breakdowns and replacements.',
        realLifeExample:
          'Diagnosing insufficient memory or a software conflict on a slow school office PC restores fast fee collection without buying new hardware.',
        whyItMatters:
          'Without timely troubleshooting, minor glitches turn into data corruption, cyber-attack exposure, downtime, and expensive replacements.'
      },
      examPoints: [
        'All 6 Page 39 headings: Preventing Downtime, Ensuring Data Integrity, Improving Security, Enhancing Performance, Extending Equipment Life, Saving Costs.',
        'Security protects Confidentiality, Integrity, and Availability (CIA); slowness stems from insufficient memory, software conflicts, or hardware malfunctions.'
      ],
      misconceptions: [
        'Misconception: Troubleshooting only matters when a PC will not power on. Correction: Slowdowns, corrupted files, and security weaknesses also require troubleshooting.'
      ],
      revisionSummary:
        'Page 39 highlights six troubleshooting benefits: preventing downtime, protecting data integrity, improving security (CIA), boosting performance, extending hardware life, and saving costs.'
    }
  ];

  var GLOSSARY = [
    { id: 't-alu', term: 'Arithmetic Logic Unit (ALU)', chapter: 'ch1', sectionRef: 'Sec 1.3 · p. 6', simpleDefinition: 'CPU unit that performs math calculations and logical checks.', technicalExplanation: 'Executes arithmetic (+, −, ×, ÷) and logic operations during the Execution stage.', practicalExample: 'Computes 2 + 2 = 4 in a calculator.', relatedTerm: 'Control Unit (CU)' },
    { id: 't-addr', term: 'Address Bus', chapter: 'ch1', sectionRef: 'Sec 1.3 · p. 6', simpleDefinition: 'System Bus pathway carrying memory destination addresses.', technicalExplanation: 'Maintains memory address information so the CPU reads or writes at the right location.', practicalExample: 'Like a house number on a delivery parcel.', relatedTerm: 'Data Bus' },
    { id: 't-app', term: 'Application Software', chapter: 'ch1', sectionRef: 'Sec 1.2 · p. 5', simpleDefinition: 'Programs installed by users to do specific tasks.', technicalExplanation: 'Runs atop System Software for word processing, browsing, media, or games.', practicalExample: 'Microsoft Word, Google Chrome, VLC, Minecraft.', relatedTerm: 'System Software' },
    { id: 't-ascii', term: 'ASCII (Standard & Extended)', chapter: 'ch1', sectionRef: 'Sec 1.7 · pp. 17, 20', simpleDefinition: 'Encoding assigning numeric codes to English letters and symbols.', technicalExplanation: 'Standard ASCII uses 7 bits (128 chars); Extended ASCII uses 8 bits (256 chars).', practicalExample: "Letter 'A' = code 65 (1000001₂).", relatedTerm: 'Unicode' },
    { id: 't-bin', term: 'Binary Number System', chapter: 'ch1', sectionRef: 'Sec 1.4 · p. 8', simpleDefinition: 'Base-2 counting system using only digits 0 and 1.', technicalExplanation: 'Represents digital data using two electrical states (OFF = 0, ON = 1).', practicalExample: 'Decimal 83 equals 1010011₂.', relatedTerm: 'Bit & Byte' },
    { id: 't-bit', term: 'Bit & Byte', chapter: 'ch1', sectionRef: 'Sec 1.7 · p. 21', simpleDefinition: 'A bit is a single 0 or 1; 8 bits equal 1 Byte.', technicalExplanation: 'Smallest data unit is 1 bit; 1024 Bytes = 1 KB.', practicalExample: 'One ASCII letter in UTF-8 takes 1 Byte (8 bits).', relatedTerm: 'Binary Number System' },
    { id: 't-cloud', term: 'Cloud Storage', chapter: 'ch1', sectionRef: 'Sec 1.7 · p. 21', simpleDefinition: 'Saving files on remote servers over the internet.', technicalExplanation: 'Provides off-site backup and flexible access across devices.', practicalExample: 'Backing up class notes online.', relatedTerm: 'SSD & HDD' },
    { id: 't-ctrlbus', term: 'Control Bus', chapter: 'ch1', sectionRef: 'Sec 1.3 · p. 6', simpleDefinition: 'Wires carrying electrical control signals across components.', technicalExplanation: 'Coordinates read/write timing and operations inside the System Bus.', practicalExample: 'Traffic signals coordinating memory access.', relatedTerm: 'Address Bus' },
    { id: 't-cu', term: 'Control Unit (CU)', chapter: 'ch1', sectionRef: 'Sec 1.3 · pp. 6–7', simpleDefinition: 'Supervisor inside the CPU that decodes opcodes and directs units.', technicalExplanation: 'Governs CPU activity and coordinates ALU and Memory.', practicalExample: 'Decodes ADD before the ALU adds 2 + 2.', relatedTerm: 'Arithmetic Logic Unit (ALU)' },
    { id: 't-datainfo', term: 'Data vs. Information', chapter: 'ch1', sectionRef: 'Sec 1.1 · p. 3', simpleDefinition: 'Data is raw facts; information is processed meaningful output.', technicalExplanation: 'Computers process raw data into organized useful information.', practicalExample: 'Marks 85, 78, 92 (data) → printed grade card (information).', relatedTerm: 'System Unit' },
    { id: 't-integrity', term: 'Data Integrity', chapter: 'ch2', sectionRef: 'Page 39', simpleDefinition: 'Keeping stored and processed data accurate and uncorrupted.', technicalExplanation: 'Troubleshooting locates bugs or hardware failures corrupting data.', practicalExample: 'Fixing a bug distorting saved exam marks.', relatedTerm: 'Downtime' },
    { id: 't-driver', term: 'Device Driver', chapter: 'ch1', sectionRef: 'Sec 1.2 · p. 4', simpleDefinition: 'System software translating OS commands for hardware.', technicalExplanation: 'Enables the OS and apps to operate printers, mice, or displays.', practicalExample: 'Installing a printer driver for MS Word.', relatedTerm: 'Operating System (OS)' },
    { id: 't-downtime', term: 'Downtime', chapter: 'ch2', sectionRef: 'Page 39', simpleDefinition: 'Time when a computer system is not operational.', technicalExplanation: 'Causes lost productivity and revenue; reduced by fast troubleshooting.', practicalExample: 'A shop billing PC freezing during business hours.', relatedTerm: 'Saving Costs' },
    { id: 't-hex', term: 'Hexadecimal Number System', chapter: 'ch1', sectionRef: 'Sec 1.4 · pp. 11–12', simpleDefinition: 'Base-16 number system using 0–9 and A–F.', technicalExplanation: 'Each symbol compresses 4 binary bits (A=10 to F=15).', practicalExample: 'Decimal 2297 = 8F9₁₆ (Fig 1.5).', relatedTerm: 'Octal Number System' },
    { id: 't-pcir', term: 'Program Counter (PC) & Instruction Register (IR)', chapter: 'ch1', sectionRef: 'Sec 1.3 · p. 7', simpleDefinition: 'Registers tracking next instruction address (PC) and current instruction (IR).', technicalExplanation: 'Used during Fetching and Decoding inside the CPU.', practicalExample: 'Bookmark for next step (PC) while reading current step (IR).', relatedTerm: 'Control Unit (CU)' },
    { id: 't-msb', term: 'Most Significant Bit (MSB)', chapter: 'ch1', sectionRef: 'Sec 1.5 · p. 13', simpleDefinition: 'Leftmost bit used as sign bit in signed integers.', technicalExplanation: '0 indicates non-negative, 1 indicates negative in 2’s complement.', practicalExample: 'In 11111011₂ (−5), leftmost 1 marks negative.', relatedTerm: "2's Complement" },
    { id: 't-oct', term: 'Octal Number System', chapter: 'ch1', sectionRef: 'Sec 1.4 · pp. 9–10', simpleDefinition: 'Base-8 number system using digits 0–7.', technicalExplanation: 'Groups binary digits into 3-bit sets since 8 = 2³.', practicalExample: '110101011₂ = 653₈.', relatedTerm: 'Hexadecimal Number System' },
    { id: 't-os', term: 'Operating System (OS)', chapter: 'ch1', sectionRef: 'Sec 1.2 · pp. 4–5', simpleDefinition: 'Core pre-installed system software managing hardware and apps.', technicalExplanation: 'Coordinates CPU, memory, files, and I/O devices.', practicalExample: 'Windows, macOS, and Linux.', relatedTerm: 'Device Driver' },
    { id: 't-ssd', term: 'SSD & HDD', chapter: 'ch1', sectionRef: 'Sec 1.7 · p. 21', simpleDefinition: 'Permanent drives: HDD uses spinning disks; SSD uses fast flash memory.', technicalExplanation: 'HDDs offer high capacity; SSDs deliver faster access and performance.', practicalExample: 'Upgrading a laptop to an SSD speeds up app loading.', relatedTerm: 'Cloud Storage' },
    { id: 't-cia', term: 'Security (Confidentiality, Integrity, Availability)', chapter: 'ch2', sectionRef: 'Page 39', simpleDefinition: 'Protecting systems from weakness breaches and cyber-attacks.', technicalExplanation: 'Quick action on breaches maintains CIA of data.', practicalExample: 'Patching a network weakness before data is stolen.', relatedTerm: 'Data Integrity' },
    { id: 't-twos', term: "2's Complement", chapter: 'ch1', sectionRef: 'Sec 1.5 · pp. 13–14', simpleDefinition: 'Standard binary representation for negative integers.', technicalExplanation: "Invert all bits (1's complement) and add 1 to the LSB.", practicalExample: '+5 (00000101₂) → 11111011₂ (−5).', relatedTerm: 'Most Significant Bit (MSB)' },
    { id: 't-uni', term: 'Unicode (UTF-8, UTF-16, UTF-32)', chapter: 'ch1', sectionRef: 'Sec 1.7 · pp. 20–21', simpleDefinition: 'Universal text encoding supporting over 1 million global characters.', technicalExplanation: 'UTF-8 (1–4 bytes, ASCII compatible), UTF-16 (2/4 bytes), UTF-32 (fixed 4 bytes).', practicalExample: "Encodes Urdu 'ب' (U+0628) and English 'A' (U+0041).", relatedTerm: 'ASCII (Standard & Extended)' },
    { id: 't-vn', term: 'Von Neumann Architecture', chapter: 'ch1', sectionRef: 'Sec 1.3 · pp. 5–7', simpleDefinition: 'Computer design with a single memory holding both instructions and data.', technicalExplanation: 'Connects Input, CPU (CU + ALU), single Memory Unit, and Output via System Bus.', practicalExample: 'A PC loading both a program and its data into RAM.', relatedTerm: 'Control Unit (CU)' }
  ];

  var REAL_LIFE_EXAMPLES = [
    {
      id: 'ex-school-marks',
      chapter: 'ch1',
      topic: 'Sec 1.1: Data vs. Information & IPO',
      context: 'School',
      title: 'Class Exam Result Processing',
      scenario: 'A teacher types raw quiz numbers (78, 84, 90, 88) into the school lab PC, which calculates percentages and prints a merit sheet.',
      explanation: 'Keyboard enters raw data (Input), System Unit calculates results (Process), and printer outputs useful information (Output).',
      quickCheckPrompt: 'What represents raw "data" before processing?',
      quickCheckOptions: [
        'The unorganized test numbers (78, 84, 90, 88)',
        'The printed merit sheet with ranks',
        'The printer power cord'
      ],
      quickCheckAnswer: 'The unorganized test numbers (78, 84, 90, 88)'
    },
    {
      id: 'ex-home-thermostat',
      chapter: 'ch1',
      topic: 'Sec 1.1: Artificial Systems & Environment',
      context: 'Home',
      title: 'Home Room Thermostat Controller',
      scenario: 'A thermostat senses 32°C room air against a 24°C target and turns the cooling unit ON.',
      explanation: 'An artificial system interacting with its external environment (room air) via Input → Process → Output.',
      quickCheckPrompt: 'What is the external environment of the thermostat?',
      quickCheckOptions: [
        'The surrounding room air temperature',
        'A Word essay file',
        'The 7-bit ASCII table'
      ],
      quickCheckAnswer: 'The surrounding room air temperature'
    },
    {
      id: 'ex-mobile-urdu',
      chapter: 'ch1',
      topic: 'Sec 1.7: Unicode & UTF-8',
      context: 'Mobile Phones',
      title: 'Bilingual English & Urdu Messaging',
      scenario: 'A student sends a mobile message containing "Pakistan" and Urdu letters such as "ب" (U+0628).',
      explanation: 'ASCII lacks Urdu codes, so phones use Unicode (UTF-8) to encode English in 1 byte and Urdu in multi-byte sequences.',
      quickCheckPrompt: 'Which encoding keeps English compact (1 byte) while supporting Urdu?',
      quickCheckOptions: ['UTF-8 (Unicode)', '7-bit Standard ASCII', '3-bit Octal grouping'],
      quickCheckAnswer: 'UTF-8 (Unicode)'
    },
    {
      id: 'ex-computer-printer',
      chapter: 'ch1',
      topic: 'Sec 1.2: System Software Bridge',
      context: 'Computers',
      title: 'Printing an Essay from MS Word',
      scenario: 'Pressing Print in Microsoft Word uses Windows and a Printer Driver to send pages to the printer.',
      explanation: 'MS Word is Application Software; Windows (OS) and the Printer Driver (Device Driver) are System Software.',
      quickCheckPrompt: 'Which software category does a Printer Driver belong to?',
      quickCheckOptions: ['System Software', 'Application Software', 'Mass Storage Hardware'],
      quickCheckAnswer: 'System Software'
    },
    {
      id: 'ex-office-cloud',
      chapter: 'ch1',
      topic: 'Sec 1.7: SSD & Cloud Storage',
      context: 'Offices',
      title: 'Fast SSD Booting & Cloud Backups',
      scenario: 'An office equips staff PCs with SSDs for speed and saves daily backups to Cloud Storage.',
      explanation: 'SSDs use flash memory for faster access than spinning HDDs; Cloud Storage saves files on remote internet servers.',
      quickCheckPrompt: 'Why is an SSD faster than a traditional HDD?',
      quickCheckOptions: [
        'SSD uses flash memory instead of spinning magnetic disks',
        'SSD stores only 7-bit ASCII text',
        'SSD removes the need for an OS'
      ],
      quickCheckAnswer: 'SSD uses flash memory instead of spinning magnetic disks'
    },
    {
      id: 'ex-office-downtime',
      chapter: 'ch2',
      topic: 'Page 39: Preventing Downtime & Saving Costs',
      context: 'Offices',
      title: 'Keeping Customer Billing Operational',
      scenario: 'A billing desk PC freezes during busy hours; rapid troubleshooting restores service within minutes.',
      explanation: 'Page 39 notes that preventing downtime avoids lost productivity/revenue and saves money.',
      quickCheckPrompt: 'Which Page 39 benefit targets minimizing non-operational time?',
      quickCheckOptions: ['Preventing Downtime', 'Hexadecimal Conversion', 'Extended ASCII'],
      quickCheckAnswer: 'Preventing Downtime'
    },
    {
      id: 'ex-school-integrity',
      chapter: 'ch2',
      topic: 'Page 39: Ensuring Data Integrity',
      context: 'School',
      title: 'Fixing Corrupted Examination Records',
      scenario: 'Saved student marks show inaccurate values due to a software bug; troubleshooting finds and fixes the source.',
      explanation: 'Page 39 links software bugs or hardware failures to data corruption and explains troubleshooting ensures accurate data.',
      quickCheckPrompt: 'What causes data corruption according to Page 39?',
      quickCheckOptions: [
        'Software bugs or hardware failures',
        'Using UTF-8 encoding',
        'Grouping bits in threes'
      ],
      quickCheckAnswer: 'Software bugs or hardware failures'
    },
    {
      id: 'ex-home-performance',
      chapter: 'ch2',
      topic: 'Page 39: Enhancing Performance & Extending Equipment Life',
      context: 'Home',
      title: 'Speeding Up a Sluggish Study Laptop',
      scenario: 'A home PC slows down due to insufficient memory and a software conflict; early troubleshooting fixes both.',
      explanation: 'Page 39 lists insufficient memory, software conflicts, and hardware malfunctions as slowness causes and notes early fixes prevent wear and tear.',
      quickCheckPrompt: 'Which factors slow down a PC on Page 39?',
      quickCheckOptions: [
        'Insufficient memory, software conflicts, or hardware malfunctions',
        'Data Bus, Address Bus, and Control Bus',
        'Bit, Byte, and Kilobyte'
      ],
      quickCheckAnswer: 'Insufficient memory, software conflicts, or hardware malfunctions'
    }
  ];

  Pre9Lab.Content = {
    STUDY_NOTES: STUDY_NOTES,
    GLOSSARY: GLOSSARY,
    REAL_LIFE_EXAMPLES: REAL_LIFE_EXAMPLES
  };
})(window);
