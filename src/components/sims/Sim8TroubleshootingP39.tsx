import React, { useState } from 'react';
import {
  Activity,
  Clock,
  Coins,
  Database,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { FeedbackState, SimMode } from '../../types/simulation';
import { FeedbackBanner } from '../FeedbackBanner';

interface Sim8Props {
  mode: SimMode;
  resetSignal: number;
}

const PILLARS_P39 = [
  {
    id: 'downtime',
    title: 'Preventing Downtime',
    icon: Clock,
    textbookSummary:
      'Downtime occurs when a computer system is not operational, leading to lost productivity and revenue. Troubleshooting identifies and resolves problems quickly to reduce downtime.',
    exampleProblem:
      'A business billing computer stops working during busy working hours, blocking staff from serving customers.',
    probableCause: 'System malfunction halting normal operation.',
    actionStep:
      'Quickly identify and resolve the problem so the computer returns to operational status in a short time.',
    outcome: 'Employees continue working without lost productivity or revenue.',
  },
  {
    id: 'integrity',
    title: 'Ensuring Data Integrity',
    icon: Database,
    textbookSummary:
      'Data integrity means ensuring data is accurate and reliable. Software bugs or hardware failures can corrupt data; troubleshooting finds the source and prevents recurrence.',
    exampleProblem:
      'Student exam marks saved on a school computer suddenly show incorrect, corrupted values.',
    probableCause: 'Software bugs or hardware failures corrupting stored or processed data.',
    actionStep:
      'Troubleshoot to identify the exact source of data corruption and fix it so it does not happen again.',
    outcome: 'Stored and processed information remains accurate and reliable.',
  },
  {
    id: 'security',
    title: 'Improving Security',
    icon: ShieldCheck,
    textbookSummary:
      'Computer systems are targets for cyber-attacks. Troubleshooting identifies weakness breaches for quick action, maintaining confidentiality, integrity, and availability of data.',
    exampleProblem:
      'An office computer shows signs of a weakness breach that could expose sensitive records to cyber-attacks.',
    probableCause: 'A system weakness breach making the system vulnerable to cyber-attacks.',
    actionStep:
      'Identify the weakness breach and take quick corrective action to protect the system.',
    outcome: 'Confidentiality, integrity, and availability (CIA) of data are maintained.',
  },
  {
    id: 'performance',
    title: 'Enhancing Performance',
    icon: Activity,
    textbookSummary:
      'Troubleshooting identifies reasons for slow performance—such as insufficient memory, software conflicts, or hardware malfunctions—and resolves them to improve overall speed.',
    exampleProblem:
      'A student’s computer slows down badly whenever applications are opened.',
    probableCause: 'Insufficient memory, software conflicts, or hardware malfunctions.',
    actionStep:
      'Diagnose which factor (memory, conflicting software, or faulty hardware) is slowing the system and resolve it.',
    outcome: 'Overall system performance and responsiveness improve.',
  },
  {
    id: 'lifespan',
    title: 'Extending Equipment Life',
    icon: Wrench,
    textbookSummary:
      'Regular troubleshooting and maintenance identify and fix small issues before they become big problems, preventing unnecessary wear and tear on equipment.',
    exampleProblem:
      'A minor recurring glitch on a lab computer is noticed early before causing major damage.',
    probableCause: 'A small developing issue that could cause wear and tear if ignored.',
    actionStep:
      'Perform regular troubleshooting and maintenance to resolve the small issue early.',
    outcome: 'Unnecessary wear and tear is prevented, extending the equipment’s working life.',
  },
  {
    id: 'cost',
    title: 'Saving Costs',
    icon: Coins,
    textbookSummary:
      'Effective troubleshooting prevents costly downtime, maintains productivity, and saves money by reducing the need for expensive repairs or replacements when issues are resolved early.',
    exampleProblem:
      'An office avoids paying for expensive replacement hardware and lost business hours by fixing an early fault.',
    probableCause: 'Unresolved early issues that otherwise grow into expensive breakdowns.',
    actionStep:
      'Identify and resolve issues early instead of waiting until costly repairs or replacements are needed.',
    outcome: 'Costly downtime is avoided and money is saved.',
  },
];

const DIAGNOSTIC_SCENARIOS = [
  {
    id: 'case1',
    title: 'Case 1: Office Computer Suddenly Stops Operating',
    problem:
      'At an office, the main customer-service computer stops working in the middle of the morning. Employees cannot work, risking lost productivity and revenue.',
    causes: [
      { id: 'c1', label: 'A system issue has made the computer non-operational (downtime)' },
      { id: 'c2', label: 'The monitor screen color is slightly too bright' },
      { id: 'c3', label: 'Too many desktop wallpaper files are saved' },
    ],
    correctCause: 'c1',
    steps: [
      { id: 's1', label: 'Wait a week before checking the system' },
      { id: 's2', label: 'Troubleshoot quickly to identify and resolve the fault in a very short time' },
      { id: 's3', label: 'Throw away the entire computer immediately' },
    ],
    correctStep: 's2',
    pillars: ['Preventing Downtime', 'Ensuring Data Integrity', 'Improving Security'],
    correctPillar: 'Preventing Downtime',
    reasoning:
      'Textbook p. 39 explains that downtime occurs when a computer system is not operational, causing lost productivity and revenue. Quick troubleshooting reduces system downtime.',
  },
  {
    id: 'case2',
    title: 'Case 2: Stored Records Keep Getting Corrupted',
    problem:
      'A school clerk notices that student fee records saved in the system are becoming inaccurate and unreliable after processing.',
    causes: [
      { id: 'c1', label: 'Software bugs or hardware failures corrupting data' },
      { id: 'c2', label: 'The keyboard is placed on the left side of the desk' },
      { id: 'c3', label: 'The computer is operating too smoothly' },
    ],
    correctCause: 'c1',
    steps: [
      { id: 's1', label: 'Ignore the corrupted values and keep entering new records' },
      { id: 's2', label: 'Troubleshoot to identify the source of data corruption and prevent recurrence' },
      { id: 's3', label: 'Turn off the printer' },
    ],
    correctStep: 's2',
    pillars: ['Enhancing Performance', 'Ensuring Data Integrity', 'Extending Equipment Life'],
    correctPillar: 'Ensuring Data Integrity',
    reasoning:
      'Textbook p. 39 states that software bugs or hardware failures can corrupt data; troubleshooting identifies the source of corruption so data remains accurate and reliable.',
  },
  {
    id: 'case3',
    title: 'Case 3: Sluggish Computer During Everyday Tasks',
    problem:
      'A home computer runs noticeably slower than it should, taking a long time to respond when opening programs.',
    causes: [
      { id: 'c1', label: 'Insufficient memory, software conflicts, or hardware malfunctions' },
      { id: 'c2', label: 'Strong cybersecurity protection' },
      { id: 'c3', label: 'High data integrity' },
    ],
    correctCause: 'c1',
    steps: [
      { id: 's1', label: 'Troubleshoot to pinpoint whether low memory, software conflict, or malfunction is slowing it and resolve it' },
      { id: 's2', label: 'Leave the problem unfixed so it wears out faster' },
      { id: 's3', label: 'Delete the operating system' },
    ],
    correctStep: 's1',
    pillars: ['Improving Security', 'Enhancing Performance', 'Preventing Downtime'],
    correctPillar: 'Enhancing Performance',
    reasoning:
      'Textbook p. 39 notes that insufficient memory, software conflicts, or hardware malfunctions cause slow performance; troubleshooting resolves them to enhance overall performance.',
  },
  {
    id: 'case4',
    title: 'Case 4: Weakness Breach Threatening Sensitive Data',
    problem:
      'An administrator discovers a weakness breach on a network computer that makes it a target for cyber-attacks.',
    causes: [
      { id: 'c1', label: 'A system weakness breach exposing data to potential cyber-attacks' },
      { id: 'c2', label: 'Excessive equipment life' },
      { id: 'c3', label: 'Too much available memory' },
    ],
    correctCause: 'c1',
    steps: [
      { id: 's1', label: 'Take quick troubleshooting action to address the weakness breach and protect the system' },
      { id: 's2', label: 'Share the weakness publicly' },
      { id: 's3', label: 'Wait until data is stolen before checking' },
    ],
    correctStep: 's1',
    pillars: ['Improving Security', 'Saving Costs', 'Extending Equipment Life'],
    correctPillar: 'Improving Security',
    reasoning:
      'Textbook p. 39 explains that troubleshooting identifies weakness breaches for quick action, maintaining the confidentiality, integrity, and availability of data.',
  },
];

export const Sim8TroubleshootingP39: React.FC<Sim8Props> = ({ mode, resetSignal }) => {
  const [selectedPillarId, setSelectedPillarId] = useState('downtime');

  // Practice state
  const [caseIdx, setCaseIdx] = useState(0);
  const [pickedCause, setPickedCause] = useState('');
  const [pickedStep, setPickedStep] = useState('');
  const [pickedPillar, setPickedPillar] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState>({
    status: 'idle',
    title: '',
    message: '',
  });

  React.useEffect(() => {
    setSelectedPillarId('downtime');
    setCaseIdx(0);
    setPickedCause('');
    setPickedStep('');
    setPickedPillar('');
    setFeedback({ status: 'idle', title: '', message: '' });
  }, [resetSignal, mode]);

  const activePillar =
    PILLARS_P39.find((p) => p.id === selectedPillarId) ?? PILLARS_P39[0];
  const activeCase = DIAGNOSTIC_SCENARIOS[caseIdx];

  const handleCheckCase = () => {
    if (!pickedCause || !pickedStep || !pickedPillar) {
      setFeedback({
        status: 'incorrect',
        title: 'Complete All 3 Diagnostic Choices',
        message:
          'Select a probable cause, an appropriate troubleshooting step, and the main Page 39 pillar protected.',
      });
      return;
    }

    const ok =
      pickedCause === activeCase.correctCause &&
      pickedStep === activeCase.correctStep &&
      pickedPillar === activeCase.correctPillar;

    if (ok) {
      setFeedback({
        status: 'correct',
        title: `${activeCase.correctPillar} Confirmed!`,
        message: activeCase.reasoning,
      });
    } else {
      setFeedback({
        status: 'incorrect',
        title: 'Review Your Diagnosis',
        message: `Check Page 39 carefully: ${activeCase.reasoning}`,
      });
    }
  };

  const resetCase = () => {
    setPickedCause('');
    setPickedStep('');
    setPickedPillar('');
    setFeedback({ status: 'idle', title: '', message: '' });
  };

  if (mode === 'guided') {
    const ActiveIcon = activePillar.icon;
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 6 Interactive Pillars from Page 39 */}
        <div className="lg:col-span-6 p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">
              6 Reasons Troubleshooting Matters (Page 39)
            </h3>
            <span className="text-xs text-slate-500">Click any card</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PILLARS_P39.map((pillar) => {
              const Icon = pillar.icon;
              const isSel = selectedPillarId === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedPillarId(pillar.id)}
                  className={`p-3.5 rounded-xl border text-left transition-all min-h-[78px] flex items-start gap-2.5 ${
                    isSel
                      ? 'bg-sky-700 text-white border-sky-700 ring-2 ring-sky-200'
                      : 'bg-white text-slate-900 border-slate-200 hover:border-sky-400'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 mt-0.5 shrink-0 ${
                      isSel ? 'text-sky-100' : 'text-sky-700'
                    }`}
                  />
                  <div>
                    <span className="block text-sm font-bold">{pillar.title}</span>
                    <span
                      className={`block text-[11px] mt-0.5 ${
                        isSel ? 'text-sky-100' : 'text-slate-500'
                      }`}
                    >
                      Inspect scenario &amp; impact
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Guided Scenario Walkthrough */}
        <div className="lg:col-span-6 p-5 rounded-xl bg-white border border-slate-200 space-y-4">
          <div className="flex items-center gap-2.5">
            <ActiveIcon className="w-5 h-5 text-sky-700 shrink-0" />
            <h4 className="text-lg font-bold text-slate-900">{activePillar.title}</h4>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">
            {activePillar.textbookSummary}
          </p>

          <div className="space-y-2.5 pt-2 border-t border-slate-100 text-sm">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="font-semibold text-slate-900">Realistic Problem: </span>
              <span className="text-slate-700">{activePillar.exampleProblem}</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="font-semibold text-slate-900">Probable Cause: </span>
              <span className="text-slate-700">{activePillar.probableCause}</span>
            </div>
            <div className="p-3 rounded-lg bg-sky-50 border border-sky-200">
              <span className="font-semibold text-sky-950">Troubleshooting Action: </span>
              <span className="text-sky-900">{activePillar.actionStep}</span>
            </div>
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
              <span className="font-semibold text-emerald-950">Positive Result: </span>
              <span className="text-emerald-900">{activePillar.outcome}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Practice Mode
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {DIAGNOSTIC_SCENARIOS.map((sc, idx) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => {
              setCaseIdx(idx);
              resetCase();
            }}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border min-h-[40px] ${
              caseIdx === idx
                ? 'bg-sky-700 text-white border-sky-700'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            Scenario {idx + 1}
          </button>
        ))}
      </div>

      {/* Problem Description */}
      <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
        <h3 className="text-base font-bold text-slate-900">{activeCase.title}</h3>
        <p className="text-sm text-slate-700 leading-relaxed">{activeCase.problem}</p>
      </div>

      {/* 3-Step Student Diagnosis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Step 1: Probable Cause */}
        <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5">
          <p className="text-xs font-bold text-sky-700">1. Identify Possible Cause</p>
          <div className="space-y-2">
            {activeCase.causes.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setPickedCause(c.id);
                  setFeedback({ status: 'idle', title: '', message: '' });
                }}
                className={`w-full p-3 text-left text-xs sm:text-sm rounded-lg border min-h-[44px] ${
                  pickedCause === c.id
                    ? 'bg-sky-700 text-white border-sky-700 font-semibold'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Appropriate Action */}
        <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5">
          <p className="text-xs font-bold text-sky-700">2. Select Troubleshooting Step</p>
          <div className="space-y-2">
            {activeCase.steps.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setPickedStep(s.id);
                  setFeedback({ status: 'idle', title: '', message: '' });
                }}
                className={`w-full p-3 text-left text-xs sm:text-sm rounded-lg border min-h-[44px] ${
                  pickedStep === s.id
                    ? 'bg-sky-700 text-white border-sky-700 font-semibold'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Step 3: Pillar Protected */}
        <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5">
          <p className="text-xs font-bold text-sky-700">3. Primary Page 39 Benefit</p>
          <div className="space-y-2">
            {activeCase.pillars.map((pil) => (
              <button
                key={pil}
                type="button"
                onClick={() => {
                  setPickedPillar(pil);
                  setFeedback({ status: 'idle', title: '', message: '' });
                }}
                className={`w-full p-3 text-left text-xs sm:text-sm rounded-lg border min-h-[44px] ${
                  pickedPillar === pil
                    ? 'bg-sky-700 text-white border-sky-700 font-semibold'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {pil}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleCheckCase}
          className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-sky-700 text-white hover:bg-sky-800 min-h-[44px]"
        >
          Verify Solution
        </button>
        <button
          type="button"
          onClick={resetCase}
          className="px-4 py-2.5 text-sm font-medium rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 min-h-[44px]"
        >
          Try Again
        </button>
      </div>

      <FeedbackBanner
        feedback={feedback}
        onTryAgain={() => setFeedback({ status: 'idle', title: '', message: '' })}
        onReset={resetCase}
      />
    </div>
  );
};
