import { SimulationMeta } from '../types/simulation';

export const SIMULATIONS: SimulationMeta[] = [
  {
    id: 'sim1-system-ipo',
    number: '01',
    chapter: 'ch1',
    chapterLabel: 'Chapter 1: Computational Systems',
    sectionRef: 'Section 1.1',
    pageRef: 'Textbook pp. 2–3 · Fig 1.1',
    title: 'Computational System, IPO & Data-to-Information Lab',
    shortTitle: 'System & IPO',
    learningObjective:
      'Describe a computer as a system with interdependent components, trace the Input → Process → Output sequence, and distinguish raw data from useful information.',
    textbookConnection:
      'Section 1.1 Theory of Systems & Basic Concepts of Systems (pp. 2–3) and Fig 1.1 Computer System (System Unit, Input Device, Output Devices, Mass Storage Device).',
    interactionsSummary: 'Clickable pipeline · Drag-and-drop / Tap labeling · Data-to-Info explorer',
  },
  {
    id: 'sim2-software-bridge',
    number: '02',
    chapter: 'ch1',
    chapterLabel: 'Chapter 1: Computational Systems',
    sectionRef: 'Section 1.2',
    pageRef: 'Textbook pp. 4–5',
    title: 'Software Layers Bridge & Classifier',
    shortTitle: 'Software Bridge',
    learningObjective:
      'Explain how System Software acts as a bridge between Hardware and Application Software, and classify Operating Systems, Device Drivers, Utility Programs, and Application Software.',
    textbookConnection:
      'Section 1.2 Software (pp. 4–5), including System Software examples (Windows, macOS, Linux, Drivers, Antivirus, Disk Cleanup) and Application Software (MS Word, Chrome, VLC, Minecraft).',
    interactionsSummary: 'Interactive layer stack · Drag-and-drop / Tap software sorting',
  },
  {
    id: 'sim3-von-neumann',
    number: '03',
    chapter: 'ch1',
    chapterLabel: 'Chapter 1: Computational Systems',
    sectionRef: 'Section 1.3',
    pageRef: 'Textbook pp. 5–7 · Fig 1.2',
    title: 'Von Neumann Architecture & Instruction Cycle',
    shortTitle: 'Von Neumann CPU',
    learningObjective:
      'Identify the four primary Von Neumann components (Memory, CPU [ALU & CU], Input, Output), Data/Address/Control buses, and trace Fetching, Decoding, Execution, and Storing.',
    textbookConnection:
      'Section 1.3 The Architecture of von Neumann Computers (pp. 5–7), Fig 1.2, System Bus (p. 6), and the 2 + 2 calculator instruction cycle (PC, IR, opcode, ALU, CU on p. 7).',
    interactionsSummary: 'Step-by-step CPU cycle player · Interactive bus diagram · Role practice',
  },
  {
    id: 'sim4-number-systems',
    number: '04',
    chapter: 'ch1',
    chapterLabel: 'Chapter 1: Computational Systems',
    sectionRef: 'Section 1.4',
    pageRef: 'Textbook pp. 8–12 · Tables 1.1–1.2 · Figs 1.3–1.5',
    title: 'Number Systems & Base Conversion Explorer',
    shortTitle: 'Number Systems',
    learningObjective:
      'Compare Decimal (base 10), Binary (base 2), Octal (base 8), and Hexadecimal (base 16), and perform conversions using repeated division and 3-bit / 4-bit grouping.',
    textbookConnection:
      'Section 1.4 Number Systems (pp. 8–12), including worked examples 83 → 1010011₂ (Fig 1.3), 83 → 123₈ (Fig 1.4), 2297 → 8F9₁₆ (Fig 1.5), and Tables 1.1–1.2.',
    interactionsSummary: 'Repeated division ladder · 3-bit & 4-bit groupers · Bit-toggle drills',
  },
  {
    id: 'sim5-data-rep',
    number: '05',
    chapter: 'ch1',
    chapterLabel: 'Chapter 1: Computational Systems',
    sectionRef: 'Section 1.5',
    pageRef: 'Textbook pp. 12–14',
    title: "Whole Numbers, Signed Integers & 2's Complement Lab",
    shortTitle: "Integers & 2's Comp",
    learningObjective:
      "Distinguish Whole Numbers (W) from Signed Integers (Z), inspect the MSB sign bit and bit-width limits (2ⁿ−1, 2ⁿ⁻¹−1, −2ⁿ⁻¹), and construct 1's and 2's complement.",
    textbookConnection:
      "Section 1.5 Data Representation in Computing Systems (pp. 12–14), including 1-byte/2-byte/4-byte limits and converting −5 to 8-bit 2's complement (11111011₂).",
    interactionsSummary: 'Clickable 8-bit register · 1’s & 2’s complement stepper · Bit builder',
  },
  {
    id: 'sim6-binary-arithmetic',
    number: '06',
    chapter: 'ch1',
    chapterLabel: 'Chapter 1: Computational Systems',
    sectionRef: 'Section 1.6',
    pageRef: 'Textbook pp. 14–17',
    title: 'Binary Arithmetic Step-by-Step Workbench',
    shortTitle: 'Binary Arithmetic',
    learningObjective:
      "Perform binary addition with carries, binary subtraction via 2's complement (discarding the carry bit), binary multiplication (left-shifted partial rows), and binary division.",
    textbookConnection:
      'Section 1.6 Binary Arithmetic Operations (pp. 14–17), including 1101 + 1011 (p. 15), 9 − 6 (p. 15), 101 × 11 (p. 16), 1100 ÷ 10 (p. 16), and Exercise SQ 10–11 / LQ 6.',
    interactionsSummary: 'Column-by-column tracer · Interactive arithmetic practice grid',
  },
  {
    id: 'sim7-text-storage',
    number: '07',
    chapter: 'ch1',
    chapterLabel: 'Chapter 1: Computational Systems',
    sectionRef: 'Section 1.7',
    pageRef: 'Textbook pp. 17–21 · Table 1.3',
    title: 'Text Encoding (ASCII & Unicode) & File Storage Lab',
    shortTitle: 'Text & Storage',
    learningObjective:
      'Explain how Standard ASCII (7-bit), Extended ASCII (8-bit), and Unicode (UTF-8, UTF-16, UTF-32) encode text including Urdu characters, and compare HDD, SSD, Cloud Storage, and byte units.',
    textbookConnection:
      'Section 1.7 Common Text Encoding Schemes (pp. 17–21), encoding "Pakistan", English "A" vs. Urdu "ب" (U+0628), Storage Devices, and 1024-step data size units (p. 21).',
    interactionsSummary: 'Interactive ASCII & Urdu UTF inspector · Storage & unit lab',
  },
  {
    id: 'sim8-troubleshooting',
    number: '08',
    chapter: 'ch2',
    chapterLabel: 'Chapter 2: System Design & Troubleshooting',
    sectionRef: 'Topic: Importance of Troubleshooting',
    pageRef: 'Textbook p. 39 (Syllabus Scoped)',
    title: 'Importance of Troubleshooting Diagnostic Lab',
    shortTitle: 'Troubleshooting (p. 39)',
    learningObjective:
      'Analyze realistic computing problems to identify probable causes, choose an appropriate troubleshooting action, and explain which of the 6 Page 39 pillars is protected.',
    textbookConnection:
      'Chapter 2, Topic "Importance of Troubleshooting in Computing Systems" (p. 39, intro p. 38, wrap p. 40): Preventing Downtime, Ensuring Data Integrity, Improving Security (CIA), Enhancing Performance, Extending Equipment Life, Saving Costs.',
    interactionsSummary: 'Realistic scenario analyzer · Cause & action selector · Pillar impact check',
  },
];
