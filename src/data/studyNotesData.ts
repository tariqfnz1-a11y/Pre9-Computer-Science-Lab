import { StudyNoteTopic } from '../types/learningLab';

export const STUDY_NOTES: StudyNoteTopic[] = [
  {
    id: 'note-1-1',
    chapter: 'ch1',
    sectionRef: 'Section 1.1',
    pageRef: 'Textbook pp. 1–4 · Fig 1.1',
    title: 'Theory of Systems & Computer as a System',
    learningObjectives: [
      'Define a system, its objective, components, communication, and external environment.',
      'Distinguish between natural systems and artificial systems.',
      'Identify the four main hardware components of a computer system (Fig 1.1) and explain how data becomes useful information.',
    ],
    simpleExplanation:
      'A system is a collection of connected parts that work together to reach a shared goal. Your body, a school, and a computer are all systems. A computer system takes raw facts (data) from its surroundings, processes them inside the System Unit, and produces meaningful results (information).',
    textbookDefinition:
      'A system is a set of interrelated components working together to achieve a specific objective within an environment. A computer system’s principal goal is to process raw data and provide useful information to users.',
    conceptFlow: {
      concept: 'Input → Process → Output (IPO) within an Environment',
      howItWorks:
        'Input devices (keyboard, mouse) send raw data into the System Unit. The System Unit processes the data (using memory and storage as needed) and sends useful information to Output devices (monitor, printer).',
      realLifeExample:
        'In a school office, a clerk types raw marks (78, 85, 91) on a keyboard, the computer computes totals and percentages, and prints a clean student report card.',
      whyItMatters:
        'Understanding a computer as an interconnected system helps you see why every part—input, processing, storage, and output—depends on the others.',
    },
    differences: {
      heading: 'Natural Systems vs. Artificial Systems',
      leftTitle: 'Natural Systems',
      rightTitle: 'Artificial Systems',
      rows: [
        {
          aspect: 'Origin',
          left: 'Occur naturally in the universe without human construction.',
          right: 'Designed and built by humans to solve problems or fulfill goals.',
        },
        {
          aspect: 'Examples',
          left: 'Solar system, human digestive system, forest ecosystem.',
          right: 'Computer system, room thermostat, school attendance software.',
        },
      ],
    },
    examPoints: [
      'Memorize all four labeled parts of Fig 1.1 (p. 2): System Unit, Input Device, Output Devices, Mass Storage Device.',
      'Always state that data is raw/unorganized facts, while information is processed/meaningful output.',
      'Remember that system components communicate with each other and interact with their external environment.',
    ],
    misconceptions: [
      'Misconception: A monitor alone is "the computer." Correction: The monitor is an Output Device; processing happens inside the System Unit.',
      'Misconception: Data and information mean the same thing. Correction: Unprocessed numbers are data; organized results are information.',
    ],
    revisionSummary:
      'A computer is an artificial system whose components communicate via Input → Process → Output to turn raw data into useful information.',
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
      'Compare System Software and Application Software with everyday examples.',
    ],
    simpleExplanation:
      'Hardware is the physical machine you can touch, while software is the set of instructions that tells the hardware what to do. System software runs behind the scenes as a bridge so that user programs (application software) can work on the hardware.',
    textbookDefinition:
      'Software is a collection of programs and instructions that direct computer hardware. System software manages hardware resources and acts as a bridge for application software, whereas application software helps users perform specific tasks.',
    conceptFlow: {
      concept: 'Three-Layer Bridge (Hardware ↔ System Software ↔ Application Software)',
      howItWorks:
        'When you click Print in a word processor (Application Software), the Operating System and Printer Driver (System Software) translate your document into signals that the physical printer (Hardware) understands.',
      realLifeExample:
        'On a smartphone, Android or iOS is the Operating System (System Software), while WhatsApp or a calculator app is Application Software.',
      whyItMatters:
        'Without System Software (including drivers and antivirus utilities), applications could not access hardware safely or reliably.',
    },
    differences: {
      heading: 'System Software vs. Application Software',
      leftTitle: 'System Software',
      rightTitle: 'Application Software',
      rows: [
        {
          aspect: 'Primary Role',
          left: 'Controls hardware and provides a platform for other programs.',
          right: 'Performs specific tasks for the user (writing, browsing, gaming).',
        },
        {
          aspect: 'Installation',
          left: 'Usually pre-installed with the computer.',
          right: 'Installed by the user according to need.',
        },
        {
          aspect: 'Examples',
          left: 'Windows, Linux, macOS, Printer Driver, Antivirus, Disk Cleanup.',
          right: 'Microsoft Word, Google Chrome, VLC Media Player, Minecraft.',
        },
      ],
    },
    examPoints: [
      'Know all three sub-types of System Software: Operating Systems, Device Drivers, and Utility Programs (such as Antivirus and Disk Cleanup).',
      'Textbook historical fact (p. 4): The first computer virus, "Creeper" (1971), displayed "I’m the creeper, catch me if you can!"',
    ],
    misconceptions: [
      'Misconception: Antivirus and Device Drivers are Application Software. Correction: Both are System Software because they protect and manage the system.',
    ],
    revisionSummary:
      'System software (OS, drivers, utilities) manages hardware and acts as a bridge; application software serves specific user needs.',
  },
  {
    id: 'note-1-3',
    chapter: 'ch1',
    sectionRef: 'Section 1.3',
    pageRef: 'Textbook pp. 5–7 · Fig 1.2',
    title: 'Von Neumann Architecture & CPU Instruction Cycle',
    learningObjectives: [
      'Identify the four primary components of the Von Neumann model (Fig 1.2).',
      'Explain the roles of the Control Unit (CU), Arithmetic Logic Unit (ALU), Program Counter (PC), and Instruction Register (IR).',
      'Describe the three System Buses (Data, Address, Control) and trace the 4-stage Instruction Cycle.',
    ],
    simpleExplanation:
      'Proposed by John von Neumann, almost all modern computers store both program instructions and data together inside one Memory Unit. Inside the CPU, the Control Unit acts like a traffic supervisor while the ALU does the math and logic.',
    textbookDefinition:
      'The Von Neumann architecture uses a single memory store for both program instructions and data, connected to the Central Processing Unit (CU and ALU), Input Devices, and Output Devices via a System Bus.',
    conceptFlow: {
      concept: 'Fetch → Decode → Execute → Store Cycle',
      howItWorks:
        '1. Fetching: Program Counter (PC) points to the next instruction in Memory, which is copied into the Instruction Register (IR). 2. Decoding: The Control Unit (CU) decodes the opcode. 3. Execution: The ALU performs calculations (e.g., 2 + 2 = 4). 4. Storing: Results go back to Memory or an Output Device.',
      realLifeExample:
        'When you tap 2 + 2 = on a calculator app, the CU decodes ADD, the ALU adds 2 and 2, and the result 4 is sent to the display.',
      whyItMatters:
        'Knowing how instructions travel over the Data, Address, and Control buses explains why CPU speed and memory capacity both affect performance.',
    },
    differences: {
      heading: 'Control Unit (CU) vs. Arithmetic Logic Unit (ALU)',
      leftTitle: 'Control Unit (CU)',
      rightTitle: 'Arithmetic Logic Unit (ALU)',
      rows: [
        {
          aspect: 'Function',
          left: 'Supervises CPU operations, decodes opcodes, and directs data flow.',
          right: 'Executes arithmetic (+, −, ×, ÷) and logical comparisons.',
        },
        {
          aspect: '2 + 2 Role (p. 7)',
          left: 'Decodes the ADD instruction and coordinates registers.',
          right: 'Computes the numerical sum 2 + 2 = 4.',
        },
      ],
    },
    examPoints: [
      'Key Von Neumann characteristic (MCQ 5): Single memory store holding BOTH program instructions and data.',
      'Three System Buses (p. 6): Data Bus (carries data), Address Bus (carries destination memory address), Control Bus (carries electrical control signals).',
      'Exact sequence: Fetching → Decoding → Execution → Storing.',
    ],
    misconceptions: [
      'Misconception: Data and instructions live in separate memories in Von Neumann computers. Correction: They share ONE single Memory Unit.',
    ],
    revisionSummary:
      'Von Neumann computers share one Memory Unit for data and instructions and run Fetch → Decode → Execute → Store using CU, ALU, and System Buses.',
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
      'Convert between Binary, Octal (3-bit grouping), and Hexadecimal (4-bit grouping).',
    ],
    simpleExplanation:
      'Humans count in Base 10 (digits 0–9), but computers store everything using two electrical states: ON (1) and OFF (0) in Base 2 (Binary). Octal (Base 8) and Hexadecimal (Base 16) act as compact shorthand for long binary numbers.',
    textbookDefinition:
      'A number system is a method of representing quantities using a fixed set of digits and a base (radix): Decimal (base 10), Binary (base 2), Octal (base 8), and Hexadecimal (base 16 using 0–9 and A–F).',
    conceptFlow: {
      concept: 'Repeated Division & Bit Grouping',
      howItWorks:
        'To convert from Decimal to base b (2, 8, or 16), repeatedly divide by b and read the remainders from BOTTOM to TOP. To convert Binary to Octal or Hex, group bits from right to left into 3s (Octal) or 4s (Hex).',
      realLifeExample:
        'Color codes in web pages use Hexadecimal (e.g., #FF0000) because 2 hex digits neatly pack 8 binary bits without writing long strings of 1s and 0s.',
      whyItMatters:
        'Binary, Octal, and Hexadecimal are the foundation of how computers store numbers, memory addresses, and character codes.',
    },
    examPoints: [
      'Hexadecimal letters: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.',
      'Textbook worked examples: 83₁₀ = 1010011₂ (Fig 1.3), 83₁₀ = 123₈ (Fig 1.4), 2297₁₀ = 8F9₁₆ (Fig 1.5).',
      'Always read remainders from BOTTOM to TOP; pad with leading zeros on the left when grouping bits.',
    ],
    misconceptions: [
      'Misconception: Read remainders from top to bottom. Correction: Always read bottom to top (the last remainder is the Most Significant Digit).',
    ],
    revisionSummary:
      'Divide repeatedly by the target base and read bottom-to-top; use 3-bit groups for Octal and 4-bit groups for Hexadecimal.',
  },
  {
    id: 'note-1-5',
    chapter: 'ch1',
    sectionRef: 'Section 1.5',
    pageRef: 'Textbook pp. 12–14',
    title: "Data Representation: Whole Numbers, Signed Integers & 2's Complement",
    learningObjectives: [
      'Distinguish unsigned Whole Numbers (W) from Signed Integers (Z).',
      'Calculate maximum and minimum ranges using bit-width formulas (2ⁿ − 1, 2ⁿ⁻¹ − 1, −2ⁿ⁻¹).',
      "Represent negative integers using 1's complement and 2's complement.",
    ],
    simpleExplanation:
      'Computers only have 0s and 1s—there is no minus (−) key inside memory! For Whole Numbers (0 and positive), all bits store size. For Signed Integers, the leftmost bit (MSB) acts as a sign flag (0 = positive, 1 = negative), and negative numbers are stored in 2’s complement form.',
    textbookDefinition:
      "Whole Numbers (W) represent non-negative values (0 to 2ⁿ − 1). Signed Integers (Z) represent positive and negative values (−2ⁿ⁻¹ to 2ⁿ⁻¹ − 1) using the Most Significant Bit (MSB) as the sign bit and 2's complement for negative values.",
    conceptFlow: {
      concept: "Converting a Negative Integer to 2's Complement",
      howItWorks:
        'Step 1: Write the positive value in fixed-width binary (e.g., +5 in 8 bits = 00000101₂). Step 2: Invert every bit to get 1’s complement (11111010₂). Step 3: Add 1 to the LSB to get 2’s complement (11111011₂ = −5).',
      realLifeExample:
        'Weather apps storing temperatures like −5°C or bank software tracking negative balances rely on signed 2’s complement integers.',
      whyItMatters:
        '2’s complement allows the CPU’s ALU to subtract numbers using the exact same addition circuitry.',
    },
    differences: {
      heading: '1-Byte (8-Bit) Whole Numbers vs. Signed Integers',
      leftTitle: 'Whole Numbers (Unsigned)',
      rightTitle: 'Signed Integers (2’s Complement)',
      rows: [
        {
          aspect: 'MSB Role',
          left: 'Worth 128 (part of magnitude).',
          right: 'Sign Bit (0 = +, 1 = −).',
        },
        {
          aspect: '8-Bit Range',
          left: '0 to 255 (2⁸ − 1).',
          right: '−128 to +127 (−2⁷ to 2⁷ − 1).',
        },
      ],
    },
    examPoints: [
      'Typical integer size (Textbook MCQ 8): 4 bytes (32 bits).',
      '2-byte (16-bit) whole number max = 65,535; signed range = −32,768 to +32,767.',
      'Worked example (p. 14): −5 in 8-bit 2’s complement is 11111011₂.',
    ],
    misconceptions: [
      'Misconception: Simply flipping the first bit to 1 makes a valid negative number in 2’s complement. Correction: You must invert ALL bits (1’s complement) and then add 1.',
    ],
    revisionSummary:
      "Unsigned 8-bit numbers run 0–255; signed 8-bit integers run −128 to +127 using MSB as sign bit and 2's complement for negatives.",
  },
  {
    id: 'note-1-6',
    chapter: 'ch1',
    sectionRef: 'Section 1.6',
    pageRef: 'Textbook pp. 14–17',
    title: 'Binary Arithmetic Operations',
    learningObjectives: [
      'Perform binary addition following base-2 carry rules.',
      "Perform binary subtraction by adding the 2's complement of the subtrahend and discarding the extra carry bit.",
      'Execute binary multiplication (with left-shifted partial rows) and binary division.',
    ],
    simpleExplanation:
      'Binary arithmetic works just like everyday arithmetic, except you carry or borrow in groups of 2 instead of 10. Subtraction is neatly turned into addition using 2’s complement.',
    textbookDefinition:
      "Binary arithmetic comprises base-2 addition, subtraction (commonly via 2's complement addition), multiplication (shift-and-add partial products), and long division.",
    conceptFlow: {
      concept: 'Base-2 Arithmetic Rules',
      howItWorks:
        'Addition: 0+0=0, 0+1=1, 1+0=1, 1+1=0 (carry 1), 1+1+1=1 (carry 1). Subtraction (A − B): find 2’s complement of B, add to A, and discard any leftmost overflow carry bit.',
      realLifeExample:
        'Every time a phone game updates your score or deducts coins, the processor’s ALU executes millions of binary additions and 2’s complement subtractions per second.',
      whyItMatters:
        'Arithmetic in binary is the core calculation engine behind all calculators, spreadsheets, and graphics.',
    },
    examPoints: [
      'Practice textbook examples: 1101₂ + 1011₂ = 11000₂ (p. 15); 9 − 6 (1001₂ − 0110₂) = 0011₂ (p. 15); 101₂ × 11₂ = 1111₂ (p. 16); 1100₂ ÷ 10₂ = 110₂ (p. 16).',
      'In binary multiplication, always shift each subsequent partial row one position to the left before adding.',
    ],
    misconceptions: [
      'Misconception: Keep the extra leftmost carry bit in 2’s complement subtraction. Correction: Discard that carry bit when subtracting a smaller positive number from a larger one.',
    ],
    revisionSummary:
      'Binary addition carries at 2; subtraction adds the 2’s complement and drops the carry; multiplication shifts partial products left.',
  },
  {
    id: 'note-1-7',
    chapter: 'ch1',
    sectionRef: 'Section 1.7',
    pageRef: 'Textbook pp. 17–21 · Table 1.3',
    title: 'Text Encoding (ASCII & Unicode), Media & Storage Units',
    learningObjectives: [
      'Explain how Standard ASCII (7-bit) and Extended ASCII (8-bit) represent English text.',
      'Compare UTF-8, UTF-16, and UTF-32 in Unicode for representing global languages including Urdu.',
      'Compare HDD, SSD, and Cloud Storage, and convert between Bit, Byte, KB, MB, GB, and TB (1024-step multiples).',
    ],
    simpleExplanation:
      'Since computers only store binary numbers, every letter, Urdu character, image pixel, and sound sample is assigned a numeric code. ASCII covers basic English (128 characters), while Unicode covers over a million characters across all world scripts—including Urdu.',
    textbookDefinition:
      'Text encoding assigns binary codes to characters. Standard ASCII uses 7 bits (128 characters), Extended ASCII uses 8 bits (256 characters), and Unicode maps over one million characters worldwide via UTF-8, UTF-16, and UTF-32. Storage capacity scales in powers of 1024 starting from 1 Byte = 8 Bits.',
    conceptFlow: {
      concept: 'Character Codes & 1024-Step Storage Hierarchy',
      howItWorks:
        'Each key you press maps to a code (e.g., "A" = 65 in ASCII / U+0041; Urdu "ب" = U+0628). UTF-8 uses 1–4 bytes (ASCII compatible), UTF-16 uses 2 or 4 bytes (not ASCII compatible), and UTF-32 uses a fixed 4 bytes.',
      realLifeExample:
        'Typing a bilingual English + Urdu SMS on a mobile phone relies on UTF-8/Unicode so both "Pakistan" and Urdu letters display properly on any screen.',
      whyItMatters:
        'Choosing the right encoding prevents garbled text, and understanding HDD/SSD/Cloud and KB/MB/GB helps manage device storage.',
    },
    differences: {
      heading: 'Standard ASCII vs. Unicode (UTF-8)',
      leftTitle: 'Standard ASCII',
      rightTitle: 'Unicode (UTF-8)',
      rows: [
        {
          aspect: 'Size per Character',
          left: '7 bits (128 total characters).',
          right: '1 to 4 bytes (over 1 million characters).',
        },
        {
          aspect: 'Language Support',
          left: 'English letters, digits, and basic symbols only.',
          right: 'All world scripts including Urdu, Arabic, Chinese, and symbols.',
        },
      ],
    },
    examPoints: [
      '1 Byte = 8 Bits; 1 KB = 1024 Bytes; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB (followed by PB, EB, ZB, YB).',
      'HDD uses spinning magnetic disks (large capacity); SSD uses flash memory (faster access); Cloud Storage stores files on remote internet servers.',
      'Images are stored as grids of pixels (RGB color values); audio and video are sampled/digitized into binary.',
    ],
    misconceptions: [
      'Misconception: 1 KB = 1000 Bytes in textbook storage tables. Correction: The textbook table (p. 21) defines each step as 1024 (2¹⁰).',
      'Misconception: UTF-16 is backward compatible with ASCII. Correction: Only UTF-8 is backward compatible with 7-bit ASCII.',
    ],
    revisionSummary:
      'ASCII encodes English in 7–8 bits; Unicode encodes global scripts (including Urdu); 1 Byte = 8 Bits and every higher storage unit multiplies by 1024.',
  },
  {
    id: 'note-2-p39',
    chapter: 'ch2',
    sectionRef: 'Topic: Importance of Troubleshooting',
    pageRef: 'Textbook Page 39 (Syllabus Scoped)',
    title: 'Importance of Troubleshooting in Computing Systems',
    learningObjectives: [
      'Explain why troubleshooting is essential for keeping computing systems operational, accurate, and secure.',
      'Identify all six benefits of troubleshooting presented on Page 39: Preventing Downtime, Ensuring Data Integrity, Improving Security, Enhancing Performance, Extending Equipment Life, and Saving Costs.',
      'Connect realistic home, school lab, and office computer problems to the exact Page 39 pillar and solution.',
    ],
    simpleExplanation:
      'Troubleshooting means finding out why a computer is not working properly and fixing the root cause. Just like visiting a doctor early stops a minor fever from becoming serious, timely computer troubleshooting keeps work moving, protects files, speeds up slow PCs, and saves money.',
    textbookDefinition:
      'Troubleshooting in computing systems is vital for maintaining smooth and reliable operation by preventing downtime, ensuring data integrity, improving security, enhancing performance, extending equipment life, and saving costs.',
    conceptFlow: {
      concept: 'Six Pillars of Importance of Troubleshooting (Page 39)',
      howItWorks:
        '1. Preventing Downtime reduces non-operational time. 2. Ensuring Data Integrity stops bugs or hardware faults from corrupting data. 3. Improving Security fixes weakness breaches to preserve Confidentiality, Integrity, and Availability (CIA). 4. Enhancing Performance fixes insufficient memory, software conflicts, or hardware malfunctions. 5. Extending Equipment Life fixes small issues early to prevent wear and tear. 6. Saving Costs avoids costly breakdowns and replacements.',
      realLifeExample:
        'When a school office PC slows down due to insufficient memory or a software conflict, diagnosing and resolving the issue restores smooth fee collection without buying a brand-new machine.',
      whyItMatters:
        'Without regular troubleshooting, minor software or hardware faults grow into data loss, security breaches, stalled offices, and expensive hardware replacements.',
    },
    examPoints: [
      'Memorize all 6 headings from Page 39: Preventing Downtime, Ensuring Data Integrity, Improving Security, Enhancing Performance, Extending Equipment Life, Saving Costs.',
      'Under Improving Security, remember the three data properties maintained: Confidentiality, Integrity, and Availability (CIA).',
      'Under Enhancing Performance, remember the three listed causes of slowness: insufficient memory, software conflicts, or hardware malfunctions.',
    ],
    misconceptions: [
      'Misconception: Troubleshooting only matters when a computer refuses to turn on. Correction: Even a slow computer, corrupted file, or security weakness requires troubleshooting.',
    ],
    revisionSummary:
      'Page 39 emphasizes six benefits of troubleshooting: less downtime, accurate data, stronger security (CIA), better speed, longer hardware life, and lower costs.',
  },
];
