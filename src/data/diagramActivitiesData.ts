import { ChapterId } from '../types/simulation';

export type DiagramId = 'fig1-1' | 'fig1-2' | 'fig1-5-ladder' | 'ch2-p39-hub';

export interface DiagramSlot {
  num: number;
  id: string;
  correctLabel: string;
  explanation: string;
  functionText: string;
}

export interface RealLifePrompt {
  id: string;
  scenario: string;
  correctTarget: string;
  explanation: string;
}

export interface DiagramActivitySpec {
  id: DiagramId;
  chapter: ChapterId;
  chapterLabel: string;
  figureRef: string;
  title: string;
  isSimplifiedIllustration: boolean;
  illustrationNote: string;
  wordBank: string[];
  slots: DiagramSlot[];
  identifyQuestion: {
    highlightSlotNum: number;
    prompt: string;
    options: string[];
    correctLabel: string;
    explanation: string;
  };
  realLifeQuestions: RealLifePrompt[];
}

export const DIAGRAM_ACTIVITIES: DiagramActivitySpec[] = [
  {
    id: 'fig1-1',
    chapter: 'ch1',
    chapterLabel: 'Chapter 1: Introduction to Computational Systems',
    figureRef: 'Fig 1.1 · Textbook p. 2',
    title: 'Computer System Components (Fig 1.1)',
    isSimplifiedIllustration: false,
    illustrationNote:
      'Faithful interactive reproduction of Textbook Fig 1.1 (p. 2) showing the four labeled hardware groups of a Computer System.',
    wordBank: [
      'System Unit',
      'Output Devices',
      'Mass Storage Device',
      'Input Device',
    ],
    slots: [
      {
        num: 1,
        id: 'system-unit',
        correctLabel: 'System Unit',
        functionText:
          'Houses core processing hardware that coordinates operations and connects all parts of the computer system.',
        explanation:
          'Label 1 points to the computer tower/casing on the top-left of Fig 1.1, which is the System Unit.',
      },
      {
        num: 2,
        id: 'output-devices',
        correctLabel: 'Output Devices',
        functionText:
          'Present or print processed information from the computer to the user (monitor and printer).',
        explanation:
          'Label 2 covers both the monitor screen and the printer at the top-right of Fig 1.1, labeled Output Devices.',
      },
      {
        num: 3,
        id: 'mass-storage',
        correctLabel: 'Mass Storage Device',
        functionText:
          'Stores large amounts of programs and data permanently for future retrieval.',
        explanation:
          'Label 3 points to the storage drive on the bottom-left of Fig 1.1, labeled Mass Storage Device.',
      },
      {
        num: 4,
        id: 'input-device',
        correctLabel: 'Input Device',
        functionText:
          'Allows the user to enter data and commands into the computer (keyboard and mouse).',
        explanation:
          'Label 4 points to the keyboard and mouse at the bottom-right of Fig 1.1, labeled Input Device.',
      },
    ],
    identifyQuestion: {
      highlightSlotNum: 2,
      prompt:
        'Look at the highlighted hardware group #2 (Monitor + Printer) in Fig 1.1. Which label identifies this group?',
      options: ['Input Device', 'System Unit', 'Output Devices', 'Mass Storage Device'],
      correctLabel: 'Output Devices',
      explanation:
        'Monitors display visual output and printers produce paper output, so both are grouped as Output Devices in Fig 1.1 (p. 2).',
    },
    realLifeQuestions: [
      {
        id: 'rl-1a',
        scenario:
          'At school, a student types an Urdu/English essay using keys and clicks menus with a pointer.',
        correctTarget: 'Input Device',
        explanation:
          'Typing on a keyboard and clicking a mouse send data into the computer, making them Input Devices.',
      },
      {
        id: 'rl-1b',
        scenario:
          'After calculating exam results, the teacher views the grades on the screen and prints a report card.',
        correctTarget: 'Output Devices',
        explanation:
          'Both the monitor and printer communicate processed outcomes to the user as Output Devices.',
      },
    ],
  },
  {
    id: 'fig1-2',
    chapter: 'ch1',
    chapterLabel: 'Chapter 1: Introduction to Computational Systems',
    figureRef: 'Fig 1.2 · Textbook p. 6',
    title: 'Von Neumann Computer Architecture (Fig 1.2)',
    isSimplifiedIllustration: false,
    illustrationNote:
      'Faithful interactive reproduction of Textbook Fig 1.2 (p. 6) showing Input, CPU (CU & ALU), Memory Unit, and Output.',
    wordBank: [
      'Input Device',
      'Control Unit',
      'Arithmetic/Logic Unit',
      'Memory Unit',
      'Output Device',
    ],
    slots: [
      {
        num: 1,
        id: 'vn-input',
        correctLabel: 'Input Device',
        functionText:
          'Transmits user data and instructions (such as keyboard text) into the CPU for processing.',
        explanation:
          'Label 1 is the left-side block feeding data into the Central Processing Unit: Input Device.',
      },
      {
        num: 2,
        id: 'vn-cu',
        correctLabel: 'Control Unit',
        functionText:
          'Governs CPU activities by instructing the ALU and memory and decoding instruction opcodes.',
        explanation:
          'Label 2 is the upper unit inside the CPU box in Fig 1.2: Control Unit (CU).',
      },
      {
        num: 3,
        id: 'vn-alu',
        correctLabel: 'Arithmetic/Logic Unit',
        functionText:
          'Performs mathematical computations (like 2 + 2) and logical operations.',
        explanation:
          'Label 3 is the lower unit inside the CPU box in Fig 1.2: Arithmetic/Logic Unit (ALU).',
      },
      {
        num: 4,
        id: 'vn-memory',
        correctLabel: 'Memory Unit',
        functionText:
          'Single store holding both input data and program instructions required for CPU processing.',
        explanation:
          'Label 4 is the bottom block with two-way arrows connecting to the CPU: Memory Unit.',
      },
      {
        num: 5,
        id: 'vn-output',
        correctLabel: 'Output Device',
        functionText:
          'Receives processed outcomes from the CPU and presents them to the user.',
        explanation:
          'Label 5 is the right-side block receiving results from the CPU: Output Device.',
      },
    ],
    identifyQuestion: {
      highlightSlotNum: 4,
      prompt:
        'Look at highlighted block #4 connected by two-way arrows below the CPU in Fig 1.2. What does it store?',
      options: [
        'Only output display images',
        'Both program instructions and input data (Memory Unit)',
        'Only Control Bus electrical voltage',
        'External environment air temperature',
      ],
      correctLabel: 'Both program instructions and input data (Memory Unit)',
      explanation:
        'In the Von Neumann architecture (p. 6 & MCQ 5), the Memory Unit is a single store containing both program instructions and data.',
    },
    realLifeQuestions: [
      {
        id: 'rl-2a',
        scenario:
          'When calculating 2 + 2 on a calculator app, this part handles the actual numerical addition.',
        correctTarget: 'Arithmetic/Logic Unit',
        explanation:
          'Textbook p. 6 explicitly states: when doing 2 + 2 on a calculator, the Arithmetic Logic Unit (ALU) handles the numerical values.',
      },
      {
        id: 'rl-2b',
        scenario:
          'During the 2 + 2 calculation, this unit supervises the whole procedure and decodes the opcode.',
        correctTarget: 'Control Unit',
        explanation:
          'Textbook pp. 6–7 state that the Control Unit (CU) supervises the procedure and decodes the opcode.',
      },
    ],
  },
  {
    id: 'fig1-5-ladder',
    chapter: 'ch1',
    chapterLabel: 'Chapter 1: Introduction to Computational Systems',
    figureRef: 'Fig 1.5 · Textbook p. 12',
    title: 'Decimal to Hexadecimal Division Ladder (Fig 1.5)',
    isSimplifiedIllustration: false,
    illustrationNote:
      'Interactive reproduction of Textbook Figure 1.5 (p. 12) converting Decimal 2297 to Hexadecimal 8F9.',
    wordBank: [
      'Divisor (Base 16)',
      'Quotient (143)',
      'Hex Digit F (Remainder 15)',
      'Read Bottom to Top (8F9)',
    ],
    slots: [
      {
        num: 1,
        id: 'lad-divisor',
        correctLabel: 'Divisor (Base 16)',
        functionText:
          'Repeatedly divides the decimal number and each new quotient when converting to Hexadecimal.',
        explanation:
          'Label 1 is 16 on the left column because Hexadecimal is a base-16 number system.',
      },
      {
        num: 2,
        id: 'lad-quotient',
        correctLabel: 'Quotient (143)',
        functionText:
          'The whole-number result of 2297 ÷ 16, which becomes the next number divided by 16.',
        explanation:
          'Label 2 is 143 (since 2297 ÷ 16 = 143 with remainder 9).',
      },
      {
        num: 3,
        id: 'lad-hex-f',
        correctLabel: 'Hex Digit F (Remainder 15)',
        functionText:
          'Converts remainder 15 into its single Hexadecimal letter symbol F.',
        explanation:
          'Label 3 points to remainder 15 → F (in Hexadecimal, letters A–F represent values 10–15).',
      },
      {
        num: 4,
        id: 'lad-arrow',
        correctLabel: 'Read Bottom to Top (8F9)',
        functionText:
          'Determines the final order in which remainders are combined to write the converted number.',
        explanation:
          'Label 4 is the upward arrow in Fig 1.5: reading remainders from bottom to top yields 8F9₁₆.',
      },
    ],
    identifyQuestion: {
      highlightSlotNum: 3,
      prompt:
        'Look at highlighted step #3 in Fig 1.5 (143 ÷ 16 = 8 remainder 15). Why does 15 become F?',
      options: [
        'Because F is the 15th letter of English',
        'Because Hexadecimal uses A–F for numeric values 10–15',
        'Because Octal requires letters after 7',
        'Because 15 is rounded up to 16',
      ],
      correctLabel: 'Because Hexadecimal uses A–F for numeric values 10–15',
      explanation:
        'In Hexadecimal (p. 11), digits 0–9 are followed by A=10, B=11, C=12, D=13, E=14, and F=15.',
    },
    realLifeQuestions: [
      {
        id: 'rl-3a',
        scenario:
          'A student divides 83 by 2 repeatedly (remainders top-to-bottom: 1, 1, 0, 0, 1, 0, 1) and writes 1010011₂.',
        correctTarget: 'Read Bottom to Top (8F9)',
        explanation:
          'Just like the upward arrow in Figs 1.3–1.5, remainders must always be read from bottom to top.',
      },
      {
        id: 'rl-3b',
        scenario:
          'To convert a decimal number into Octal (base 8) instead of Hexadecimal (base 16), which part changes from 16 to 8?',
        correctTarget: 'Divisor (Base 16)',
        explanation:
          'The divisor always equals the target base: divide by 2 for Binary, 8 for Octal, and 16 for Hexadecimal.',
      },
    ],
  },
  {
    id: 'ch2-p39-hub',
    chapter: 'ch2',
    chapterLabel: 'Chapter 2: System Design & Troubleshooting',
    figureRef: 'Textbook p. 39 · Simplified Educational Illustration',
    title: 'Importance of Troubleshooting (Page 39 Concept Map)',
    isSimplifiedIllustration: true,
    illustrationNote:
      'Simplified Educational Illustration created from Textbook Page 39 ("Importance of Troubleshooting in Computing Systems"); no original diagram appears on p. 39.',
    wordBank: [
      'Preventing Downtime',
      'Ensuring Data Integrity',
      'Improving Security',
      'Enhancing Performance',
      'Extending Equipment Life',
      'Saving Costs',
    ],
    slots: [
      {
        num: 1,
        id: 'p39-downtime',
        correctLabel: 'Preventing Downtime',
        functionText:
          'Identifies and resolves problems quickly so systems stay operational, avoiding lost productivity and revenue.',
        explanation:
          'Label 1 represents Preventing Downtime: keeping systems operational so work does not halt.',
      },
      {
        num: 2,
        id: 'p39-integrity',
        correctLabel: 'Ensuring Data Integrity',
        functionText:
          'Finds the source of data corruption from software bugs or hardware failures so data remains accurate and reliable.',
        explanation:
          'Label 2 represents Ensuring Data Integrity: keeping stored and processed information accurate and uncorrupted.',
      },
      {
        num: 3,
        id: 'p39-security',
        correctLabel: 'Improving Security',
        functionText:
          'Identifies weakness breaches against cyber-attacks to maintain confidentiality, integrity, and availability of data.',
        explanation:
          'Label 3 represents Improving Security: protecting confidentiality, integrity, and availability (CIA).',
      },
      {
        num: 4,
        id: 'p39-performance',
        correctLabel: 'Enhancing Performance',
        functionText:
          'Diagnoses insufficient memory, software conflicts, or hardware malfunctions that slow the computer down.',
        explanation:
          'Label 4 represents Enhancing Performance: resolving bottlenecks causing slow operation.',
      },
      {
        num: 5,
        id: 'p39-lifespan',
        correctLabel: 'Extending Equipment Life',
        functionText:
          'Fixes small issues before they become big problems, preventing unnecessary wear and tear on hardware.',
        explanation:
          'Label 5 represents Extending Equipment Life through early, regular troubleshooting.',
      },
      {
        num: 6,
        id: 'p39-costs',
        correctLabel: 'Saving Costs',
        functionText:
          'Prevents costly downtime and reduces the need for expensive repairs or hardware replacements.',
        explanation:
          'Label 6 represents Saving Costs (pp. 39–40): resolving issues early saves money in businesses and homes.',
      },
    ],
    identifyQuestion: {
      highlightSlotNum: 3,
      prompt:
        'Look at highlighted pillar #3 in the simplified Page 39 illustration. Which three properties of data does it maintain?',
      options: [
        'Input, Process, and Output',
        'Confidentiality, Integrity, and Availability',
        'Binary, Octal, and Hexadecimal',
        'Fetch, Decode, and Execute',
      ],
      correctLabel: 'Confidentiality, Integrity, and Availability',
      explanation:
        'Textbook p. 39 states under Improving Security that quick action against weakness breaches maintains the confidentiality, integrity, and availability of data.',
    },
    realLifeQuestions: [
      {
        id: 'rl-4a',
        scenario:
          'A home PC runs very slowly because of insufficient memory and a software conflict between two apps.',
        correctTarget: 'Enhancing Performance',
        explanation:
          'Textbook p. 39 links insufficient memory, software conflicts, and hardware malfunctions directly to Enhancing Performance.',
      },
      {
        id: 'rl-4b',
        scenario:
          'Fixing a small problem early prevents a business from losing revenue and avoids paying for an expensive replacement.',
        correctTarget: 'Saving Costs',
        explanation:
          'Saving Costs (pp. 39–40) highlights avoiding costly downtime and expensive repairs or replacements.',
      },
    ],
  },
];
