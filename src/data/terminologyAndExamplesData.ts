import { GlossaryEntry, RealLifeExampleItem } from '../types/learningLab';

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    id: 'term-alu',
    term: 'Arithmetic Logic Unit (ALU)',
    chapter: 'ch1',
    sectionRef: 'Sec 1.3 · p. 6',
    simpleDefinition: 'The part of the CPU that performs math calculations and logical comparisons.',
    technicalExplanation:
      'Executes arithmetic operations (+, −, ×, ÷) and logical checks inside the Von Neumann CPU during the Execution stage.',
    practicalExample: 'Computes 2 + 2 = 4 inside a calculator app.',
    relatedTerm: 'Control Unit (CU)',
  },
  {
    id: 'term-address-bus',
    term: 'Address Bus',
    chapter: 'ch1',
    sectionRef: 'Sec 1.3 · p. 6',
    simpleDefinition: 'The pathway in the System Bus that carries memory location addresses.',
    technicalExplanation:
      'Maintains destination address information so the CPU knows exactly where to read or write data in memory.',
    practicalExample: 'Like writing a house address on an envelope so mail reaches the right room.',
    relatedTerm: 'Data Bus',
  },
  {
    id: 'term-app-software',
    term: 'Application Software',
    chapter: 'ch1',
    sectionRef: 'Sec 1.2 · p. 5',
    simpleDefinition: 'Programs installed by users to complete specific everyday tasks.',
    technicalExplanation:
      'End-user software running on top of System Software to perform tasks such as document editing, web browsing, or media playback.',
    practicalExample: 'Microsoft Word, Google Chrome, VLC Media Player, and Minecraft.',
    relatedTerm: 'System Software',
  },
  {
    id: 'term-ascii',
    term: 'ASCII (Standard & Extended)',
    chapter: 'ch1',
    sectionRef: 'Sec 1.7 · pp. 17, 20',
    simpleDefinition: 'A character encoding standard that assigns numbers to English letters and symbols.',
    technicalExplanation:
      'Standard ASCII uses 7 bits (128 characters, codes 0–127), while Extended ASCII uses 8 bits (256 characters).',
    practicalExample: "Capital letter 'A' is stored as code 65 (1000001₂).",
    relatedTerm: 'Unicode',
  },
  {
    id: 'term-binary',
    term: 'Binary Number System',
    chapter: 'ch1',
    sectionRef: 'Sec 1.4 · p. 8',
    simpleDefinition: 'A base-2 counting system that uses only two digits: 0 and 1.',
    technicalExplanation:
      'Represents digital data using two electrical states (OFF = 0, ON = 1) with positional powers of 2.',
    practicalExample: 'Decimal 83 equals 1010011₂ in binary.',
    relatedTerm: 'Bit',
  },
  {
    id: 'term-bit-byte',
    term: 'Bit & Byte',
    chapter: 'ch1',
    sectionRef: 'Sec 1.7 · p. 21',
    simpleDefinition: 'A bit is a single 0 or 1; a byte is a group of 8 bits.',
    technicalExplanation:
      'Bit (binary digit) is the smallest unit of digital information; 8 bits form 1 Byte, and 1024 Bytes form 1 Kilobyte.',
    practicalExample: "One standard English letter in UTF-8 occupies 1 Byte (8 bits).",
    relatedTerm: 'Kilobyte (KB)',
  },
  {
    id: 'term-cloud',
    term: 'Cloud Storage',
    chapter: 'ch1',
    sectionRef: 'Sec 1.7 · p. 21',
    simpleDefinition: 'Saving files on remote internet servers instead of only on your device.',
    technicalExplanation:
      'Off-site storage accessed via the internet that offers backup options and access across multiple devices.',
    practicalExample: 'Uploading school notes to online drive storage so you can open them at home and school.',
    relatedTerm: 'Solid State Drive (SSD)',
  },
  {
    id: 'term-control-bus',
    term: 'Control Bus',
    chapter: 'ch1',
    sectionRef: 'Sec 1.3 · p. 6',
    simpleDefinition: 'The wires of the System Bus that carry timing and control signals.',
    technicalExplanation:
      'Transports electrical control signals from the Control Unit to coordinate reading, writing, and hardware activity.',
    practicalExample: 'Traffic signals telling memory when to read versus when to write.',
    relatedTerm: 'System Bus',
  },
  {
    id: 'term-cu',
    term: 'Control Unit (CU)',
    chapter: 'ch1',
    sectionRef: 'Sec 1.3 · pp. 6–7',
    simpleDefinition: 'The supervisor inside the CPU that directs all operations and decodes instructions.',
    technicalExplanation:
      'Governs CPU activity, decodes instruction opcodes during the Decoding stage, and coordinates the ALU and Memory.',
    practicalExample: 'Reads the ADD instruction and tells the ALU to add two numbers.',
    relatedTerm: 'Arithmetic Logic Unit (ALU)',
  },
  {
    id: 'term-data-info',
    term: 'Data vs. Information',
    chapter: 'ch1',
    sectionRef: 'Sec 1.1 · p. 3',
    simpleDefinition: 'Data is raw unorganized facts; information is processed, meaningful output.',
    technicalExplanation:
      'Computers accept raw input data and process it into organized, useful information for decision-making.',
    practicalExample: 'Raw numbers "85, 78, 92" are data; a printed student grade report is information.',
    relatedTerm: 'System Unit',
  },
  {
    id: 'term-data-integrity',
    term: 'Data Integrity',
    chapter: 'ch2',
    sectionRef: 'Page 39',
    simpleDefinition: 'Keeping stored and processed data accurate, complete, and uncorrupted.',
    technicalExplanation:
      'Troubleshooting protects data integrity by locating software bugs or hardware faults that corrupt data and preventing them from recurring.',
    practicalExample: 'Fixing a bug that was distorting saved student marks in a school database.',
    relatedTerm: 'Troubleshooting',
  },
  {
    id: 'term-driver',
    term: 'Device Driver',
    chapter: 'ch1',
    sectionRef: 'Sec 1.2 · p. 4',
    simpleDefinition: 'System software that lets the operating system communicate with a hardware device.',
    technicalExplanation:
      'Translates generic OS commands into device-specific instructions for peripherals such as printers, keyboards, or displays.',
    practicalExample: 'Installing a printer driver so Microsoft Word can print an assignment.',
    relatedTerm: 'System Software',
  },
  {
    id: 'term-downtime',
    term: 'Downtime',
    chapter: 'ch2',
    sectionRef: 'Page 39',
    simpleDefinition: 'The period when a computer system is not working or unavailable for use.',
    technicalExplanation:
      'Non-operational time that causes lost productivity and revenue; quick troubleshooting minimizes downtime.',
    practicalExample: 'A shop billing computer freezing for two hours during busy sales.',
    relatedTerm: 'Saving Costs',
  },
  {
    id: 'term-hex',
    term: 'Hexadecimal Number System',
    chapter: 'ch1',
    sectionRef: 'Sec 1.4 · pp. 11–12',
    simpleDefinition: 'A base-16 number system using digits 0–9 and letters A–F.',
    technicalExplanation:
      'Represents 4 binary bits with a single symbol (A=10, B=11, C=12, D=13, E=14, F=15).',
    practicalExample: 'Decimal 2297 converts to 8F9₁₆ (Fig 1.5).',
    relatedTerm: 'Octal Number System',
  },
  {
    id: 'term-ir-pc',
    term: 'Program Counter (PC) & Instruction Register (IR)',
    chapter: 'ch1',
    sectionRef: 'Sec 1.3 · p. 7',
    simpleDefinition: 'CPU registers that track the next instruction address (PC) and hold the current instruction (IR).',
    technicalExplanation:
      'During Fetching, PC supplies the memory address of the instruction and IR holds the fetched instruction for decoding by the CU.',
    practicalExample: 'Like a bookmark pointing to the next line in a recipe (PC) while you read the current step (IR).',
    relatedTerm: 'Control Unit (CU)',
  },
  {
    id: 'term-msb',
    term: 'Most Significant Bit (MSB)',
    chapter: 'ch1',
    sectionRef: 'Sec 1.5 · p. 13',
    simpleDefinition: 'The leftmost bit in a binary number, used as the sign bit in signed integers.',
    technicalExplanation:
      'Carries the highest place value in unsigned numbers and indicates sign (0 = non-negative, 1 = negative) in 2’s complement integers.',
    practicalExample: 'In 11111011₂ (−5), the leftmost 1 signals a negative integer.',
    relatedTerm: "2's Complement",
  },
  {
    id: 'term-octal',
    term: 'Octal Number System',
    chapter: 'ch1',
    sectionRef: 'Sec 1.4 · pp. 9–10',
    simpleDefinition: 'A base-8 number system using digits 0 through 7.',
    technicalExplanation:
      'Groups binary digits into sets of 3 bits (since 8 = 2³) for shorter representation.',
    practicalExample: 'Binary 110101011₂ converts to 653₈.',
    relatedTerm: 'Hexadecimal Number System',
  },
  {
    id: 'term-os',
    term: 'Operating System (OS)',
    chapter: 'ch1',
    sectionRef: 'Sec 1.2 · pp. 4–5',
    simpleDefinition: 'The core system software that manages hardware and runs all applications.',
    technicalExplanation:
      'Usually pre-installed software coordinating CPU, memory, files, and I/O devices as the foundation for user programs.',
    practicalExample: 'Microsoft Windows, macOS, and Linux.',
    relatedTerm: 'System Software',
  },
  {
    id: 'term-ssd-hdd',
    term: 'SSD & HDD',
    chapter: 'ch1',
    sectionRef: 'Sec 1.7 · p. 21',
    simpleDefinition: 'Permanent storage drives: HDD uses spinning disks while SSD uses fast flash memory.',
    technicalExplanation:
      'Hard Disk Drives offer large magnetic storage capacity; Solid State Drives use solid-state flash chips for faster access times.',
    practicalExample: 'Upgrading a slow laptop from an HDD to an SSD makes programs open much faster.',
    relatedTerm: 'Cloud Storage',
  },
  {
    id: 'term-security-cia',
    term: 'Security (Confidentiality, Integrity, Availability)',
    chapter: 'ch2',
    sectionRef: 'Page 39',
    simpleDefinition: 'Protecting systems against weakness breaches and cyber-attacks.',
    technicalExplanation:
      'Troubleshooting identifies weakness breaches quickly to preserve data confidentiality, integrity, and availability (CIA).',
    practicalExample: 'Patching an office computer weakness before attackers can steal or lock records.',
    relatedTerm: 'Data Integrity',
  },
  {
    id: 'term-twos-comp',
    term: "2's Complement",
    chapter: 'ch1',
    sectionRef: 'Sec 1.5 · pp. 13–14',
    simpleDefinition: 'The standard method computers use to represent negative numbers in binary.',
    technicalExplanation:
      'Obtained by inverting all bits of the positive binary value (1’s complement) and adding 1 to the Least Significant Bit.',
    practicalExample: '+5 (00000101₂) → invert (11111010₂) + 1 = 11111011₂ (−5).',
    relatedTerm: 'Most Significant Bit (MSB)',
  },
  {
    id: 'term-unicode',
    term: 'Unicode (UTF-8, UTF-16, UTF-32)',
    chapter: 'ch1',
    sectionRef: 'Sec 1.7 · pp. 20–21',
    simpleDefinition: 'A universal text encoding standard covering over a million characters across world languages.',
    technicalExplanation:
      'Includes UTF-8 (1–4 bytes, ASCII compatible), UTF-16 (2 or 4 bytes, not ASCII compatible), and UTF-32 (fixed 4 bytes).',
    practicalExample: "Encodes Urdu letter 'ب' (U+0628) as well as English 'A' (U+0041).",
    relatedTerm: 'ASCII (Standard & Extended)',
  },
  {
    id: 'term-von-neumann',
    term: 'Von Neumann Architecture',
    chapter: 'ch1',
    sectionRef: 'Sec 1.3 · pp. 5–7',
    simpleDefinition: 'The computer design where one memory stores both instructions and data.',
    technicalExplanation:
      'Consists of Input, CPU (CU + ALU), single Memory Unit, and Output connected via the System Bus.',
    practicalExample: 'A desktop PC loading both a spreadsheet app and its numbers into RAM.',
    relatedTerm: 'Control Unit (CU)',
  },
];

export const REAL_LIFE_EXAMPLES: RealLifeExampleItem[] = [
  {
    id: 'ex-school-marks',
    chapter: 'ch1',
    topic: 'Sec 1.1: Data vs. Information & IPO',
    context: 'School',
    title: 'Class Exam Result Processing',
    scenario:
      'A teacher types individual test numbers (78, 84, 90, 88) into the school lab computer, which computes total marks and prints a merit sheet.',
    explanation:
      'The keyboard enters raw data (Input), the System Unit calculates totals and grades (Process), and the printer produces meaningful information (Output).',
    quickCheckPrompt: 'In this school scenario, what represents raw "data" before processing?',
    quickCheckOptions: [
      'The unorganized test numbers (78, 84, 90, 88)',
      'The printed merit sheet with ranks',
      'The laser printer cable',
    ],
    quickCheckAnswer: 'The unorganized test numbers (78, 84, 90, 88)',
  },
  {
    id: 'ex-home-thermostat',
    chapter: 'ch1',
    topic: 'Sec 1.1: Artificial Systems & Environment',
    context: 'Home',
    title: 'Home Room Thermostat Controller',
    scenario:
      'An air-conditioner thermostat senses that the room temperature is 32°C when the target is 24°C and automatically switches on cooling.',
    explanation:
      'A thermostat is an artificial system interacting with its external environment (room air) using Input (temperature sensor) → Process (comparison) → Output (cooling signal).',
    quickCheckPrompt: 'What is the external environment of the thermostat system?',
    quickCheckOptions: [
      'The room air temperature surrounding the thermostat',
      'A Word document on a laptop',
      'The 8-bit ASCII table',
    ],
    quickCheckAnswer: 'The room air temperature surrounding the thermostat',
  },
  {
    id: 'ex-mobile-urdu',
    chapter: 'ch1',
    topic: 'Sec 1.7: Unicode & UTF-8 Text Encoding',
    context: 'Mobile Phones',
    title: 'Sending Bilingual English & Urdu Messages',
    scenario:
      'A student sends a mobile message containing "Pakistan" and Urdu letters such as "ب" (U+0628) to a family group.',
    explanation:
      '7-bit ASCII only supports 128 English/basic characters, so phones use Unicode (especially UTF-8) to encode both English (1 byte) and Urdu (multi-byte) seamlessly.',
    quickCheckPrompt: 'Which encoding lets the phone store English in 1 byte while also supporting Urdu?',
    quickCheckOptions: ['UTF-8 (Unicode)', '7-bit Standard ASCII', 'Octal 3-bit grouping'],
    quickCheckAnswer: 'UTF-8 (Unicode)',
  },
  {
    id: 'ex-computer-printer',
    chapter: 'ch1',
    topic: 'Sec 1.2: System Software Bridge',
    context: 'Computers',
    title: 'Printing an Essay from MS Word',
    scenario:
      'When you finish typing an essay in Microsoft Word and press Ctrl+P, your Windows PC uses a Printer Driver to send pages to the printer.',
    explanation:
      'MS Word is Application Software, while Windows (OS) and the Printer Driver (Device Driver) are System Software acting as a bridge to physical hardware.',
    quickCheckPrompt: 'Which category does the Printer Driver belong to?',
    quickCheckOptions: [
      'System Software',
      'Application Software',
      'Mass Storage Hardware',
    ],
    quickCheckAnswer: 'System Software',
  },
  {
    id: 'ex-office-cloud',
    chapter: 'ch1',
    topic: 'Sec 1.7: Storage Devices (SSD & Cloud)',
    context: 'Offices',
    title: 'Fast SSD Booting & Remote Cloud Backups',
    scenario:
      'An accounting office installs SSDs on staff laptops for fast startup and saves daily backups onto Cloud Storage servers.',
    explanation:
      'SSDs use flash memory for faster access than spinning HDDs, while Cloud Storage saves files on remote internet servers for backup and multi-location access.',
    quickCheckPrompt: 'Why does an SSD respond faster than a traditional HDD?',
    quickCheckOptions: [
      'SSD uses flash memory instead of spinning magnetic disks',
      'SSD stores only 7-bit ASCII text',
      'SSD removes the need for an Operating System',
    ],
    quickCheckAnswer: 'SSD uses flash memory instead of spinning magnetic disks',
  },
  {
    id: 'ex-office-downtime',
    chapter: 'ch2',
    topic: 'Page 39: Preventing Downtime & Saving Costs',
    context: 'Offices',
    title: 'Keeping Customer Billing Operational',
    scenario:
      'During busy morning hours, a billing desk computer stops responding. Rapid troubleshooting restores operation in minutes instead of losing a whole day of work.',
    explanation:
      'Page 39 explains that downtime stops productivity and causes lost revenue; fast troubleshooting prevents costly downtime and saves money.',
    quickCheckPrompt: 'Which Page 39 benefit focuses on avoiding lost productivity when a PC stops working?',
    quickCheckOptions: [
      'Preventing Downtime',
      'Hexadecimal Conversion',
      'Extended ASCII',
    ],
    quickCheckAnswer: 'Preventing Downtime',
  },
  {
    id: 'ex-school-integrity',
    chapter: 'ch2',
    topic: 'Page 39: Ensuring Data Integrity',
    context: 'School',
    title: 'Fixing Corrupted Examination Records',
    scenario:
      'A school clerk notices saved attendance and fee totals turning inaccurate due to a software bug. The technician finds and fixes the root cause.',
    explanation:
      'Page 39 highlights under Ensuring Data Integrity that software bugs or hardware failures corrupt data; troubleshooting stops corruption from happening again.',
    quickCheckPrompt: 'What causes data corruption according to Page 39?',
    quickCheckOptions: [
      'Software bugs or hardware failures',
      'Using UTF-8 encoding',
      'Grouping binary bits in threes',
    ],
    quickCheckAnswer: 'Software bugs or hardware failures',
  },
  {
    id: 'ex-home-performance',
    chapter: 'ch2',
    topic: 'Page 39: Enhancing Performance & Extending Equipment Life',
    context: 'Home',
    title: 'Speeding Up a Sluggish Study Laptop',
    scenario:
      'A student’s home laptop slows down whenever apps open. Checking memory usage and resolving a software conflict fixes the slowdown early.',
    explanation:
      'Page 39 identifies insufficient memory, software conflicts, and hardware malfunctions as causes of slowness, and notes early fixes prevent wear and tear.',
    quickCheckPrompt: 'Which three factors can slow down a computer according to Page 39?',
    quickCheckOptions: [
      'Insufficient memory, software conflicts, or hardware malfunctions',
      'Data Bus, Address Bus, and Control Bus',
      'Bit, Byte, and Kilobyte',
    ],
    quickCheckAnswer: 'Insufficient memory, software conflicts, or hardware malfunctions',
  },
];
