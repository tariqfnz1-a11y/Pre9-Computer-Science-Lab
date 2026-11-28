import React, { useState } from 'react';
import { StepForward } from 'lucide-react';
import { FeedbackState, SimMode } from '../../types/simulation';
import { FeedbackBanner } from '../FeedbackBanner';

interface Sim6Props {
  mode: SimMode;
  resetSignal: number;
}

type OpKey = 'add' | 'sub' | 'mul' | 'div';

const GUIDED_OPS: Record<
  OpKey,
  {
    title: string;
    ref: string;
    steps: { heading: string; display: string[]; note: string }[];
  }
> = {
  add: {
    title: 'Binary Addition: 1101₂ + 1011₂',
    ref: 'Textbook p. 15 Example 1',
    steps: [
      {
        heading: 'Column 1 (Rightmost, 2⁰)',
        display: ['  1 1 0 1', '+ 1 0 1 1', '---------', '        0  (carry 1)'],
        note: '1 + 1 = 0 with a carry of 1 to the next higher bit.',
      },
      {
        heading: 'Column 2 (2¹)',
        display: ['  1 1 0 1', '+ 1 0 1 1', '---------', '      0 0  (carry 1)'],
        note: '0 + 1 + 1 (carry) = 0 with a carry of 1.',
      },
      {
        heading: 'Column 3 (2²)',
        display: ['  1 1 0 1', '+ 1 0 1 1', '---------', '    0 0 0  (carry 1)'],
        note: '1 + 0 + 1 (carry) = 0 with a carry of 1.',
      },
      {
        heading: 'Column 4 (Leftmost, 2³)',
        display: ['  1 1 0 1', '+ 1 0 1 1', '---------', '1 1 0 0 0'],
        note: '1 + 1 + 1 (carry) = 1 with carry 1 → Final answer: 11000₂.',
      },
    ],
  },
  sub: {
    title: 'Binary Subtraction via 2’s Complement: 9 − 6 (1001₂ − 0110₂)',
    ref: 'Textbook p. 15 Example',
    steps: [
      {
        heading: 'Step 1a: Invert Subtrahend (0110₂)',
        display: ['Minuend (9)     = 1001₂', 'Subtrahend (6)  = 0110₂', 'Invert 0110₂   → 1001₂'],
        note: 'Find the 1’s complement of the subtrahend (6) by inverting every bit.',
      },
      {
        heading: 'Step 1b: Add 1 for 2’s Complement',
        display: ['1001₂ + 1₂ = 1010₂  (represents −6₁₀)'],
        note: 'Add 1 to the inverted number to form the 2’s complement of the subtrahend.',
      },
      {
        heading: 'Step 2: Add Minuend + 2’s Complement',
        display: ['  1001₂', '+ 1010₂', '-------', ' 10011₂'],
        note: 'Add 1001₂ and 1010₂ together, giving 10011₂.',
      },
      {
        heading: 'Step 3: Discard the Carry Bit',
        display: ['[1]0011₂  →  discard leftmost 1  →  0011₂ = 3₁₀'],
        note: 'Discard the extra carry bit on the left. Result: 9 − 6 = 3 (0011₂).',
      },
    ],
  },
  mul: {
    title: 'Binary Multiplication: 101₂ × 11₂',
    ref: 'Textbook p. 16 Example',
    steps: [
      {
        heading: 'Step 1: Align by LSB & Multiply by Rightmost Bit (1)',
        display: ['    1 0 1', '  ×   1 1', '  -------', '    1 0 1   (101₂ × 1₂)'],
        note: 'Align numbers by the rightmost bit (LSB) and multiply 101₂ by 1.',
      },
      {
        heading: 'Step 2: Multiply by Next Bit & Shift Left',
        display: ['    1 0 1', '  ×   1 1', '  -------', '    1 0 1', '  1 0 1 x   (101₂ × 1₂, shifted left)'],
        note: 'Shift the second partial result one place to the left.',
      },
      {
        heading: 'Step 3: Add Partial Results',
        display: ['    1 0 1', '  ×   1 1', '  -------', '    1 0 1', '+ 1 0 1 x', '  -------', '  1 1 1 1   (= 1111₂)'],
        note: 'Add all partial results to get the final product: 101₂ × 11₂ = 1111₂.',
      },
    ],
  },
  div: {
    title: 'Binary Division: 1100₂ ÷ 10₂',
    ref: 'Textbook p. 16 Example',
    steps: [
      {
        heading: 'Step 1: Compare & Subtract (First two bits 11)',
        display: ['      1', '   ------', '10 | 1100', '   - 10', '     --'],
        note: 'Compare divisor 10 with first two bits 11. Since 10 ≤ 11, write 1 in quotient and subtract 10 from 11 (remainder 1).',
      },
      {
        heading: 'Step 2: Shift Next Digit (0) Down',
        display: ['      1', '   ------', '10 | 1100', '   - 10', '     --', '     10'],
        note: 'Bring down the next binary digit 0 to form 10.',
      },
      {
        heading: 'Step 3–4: Compare, Subtract & Bring Down 0',
        display: ['      110', '   ------', '10 | 1100', '   - 10', '     --', '     10', '   - 10', '     --', '      0'],
        note: '10 fits into 10 once (quotient 1, remainder 0). Bring down last 0 (quotient 0). Result: 1100₂ ÷ 10₂ = 110₂.',
      },
    ],
  },
};

const PRACTICE_PROBLEMS = [
  {
    id: 'sq10',
    source: 'Textbook Exercise SQ 10 (p. 24)',
    question: 'Add 1100₂ and 1011₂',
    answer: '10111',
    explanation: '1100₂ (12) + 1011₂ (11) = 10111₂ (23).',
  },
  {
    id: 'sq11',
    source: 'Textbook Exercise SQ 11 (p. 24)',
    question: 'Subtract 0011₂ from 1010₂ (using 2’s complement)',
    answer: '0111',
    alternative: '111',
    explanation:
      '2’s complement of 0011₂ is 1101₂. Adding 1010₂ + 1101₂ = 10111₂; discard carry → 0111₂ (10 − 3 = 7).',
  },
  {
    id: 'lq6a',
    source: 'Textbook Exercise LQ 6a (p. 24)',
    question: 'Multiply 101₂ by 11₂',
    answer: '1111',
    explanation: '101₂ + 1010₂ (shifted left) = 1111₂ (5 × 3 = 15).',
  },
  {
    id: 'lq6b',
    source: 'Textbook Exercise LQ 6b (p. 24)',
    question: 'Divide 1100₂ by 10₂',
    answer: '110',
    explanation: '1100₂ ÷ 10₂ = 110₂ (12 ÷ 2 = 6).',
  },
];

export const Sim6BinaryArithmetic: React.FC<Sim6Props> = ({ mode, resetSignal }) => {
  const [op, setOp] = useState<OpKey>('add');
  const [stepIdx, setStepIdx] = useState(0);

  // Practice state
  const [probIdx, setProbIdx] = useState(0);
  const [ans, setAns] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState>({
    status: 'idle',
    title: '',
    message: '',
  });

  React.useEffect(() => {
    setOp('add');
    setStepIdx(0);
    setProbIdx(0);
    setAns('');
    setFeedback({ status: 'idle', title: '', message: '' });
  }, [resetSignal, mode]);

  const currentOp = GUIDED_OPS[op];
  const currentStep = currentOp.steps[stepIdx] ?? currentOp.steps[0];
  const problem = PRACTICE_PROBLEMS[probIdx];

  const handleCheck = () => {
    const clean = ans.trim().replace(/\s+/g, '');
    if (!clean) {
      setFeedback({
        status: 'incorrect',
        title: 'Enter Binary Result',
        message: 'Use the 0 / 1 buttons or keyboard to enter your binary answer.',
      });
      return;
    }

    if (clean === problem.answer || (problem.alternative && clean === problem.alternative)) {
      setFeedback({
        status: 'correct',
        title: 'Correct Binary Calculation!',
        message: problem.explanation,
      });
    } else {
      setFeedback({
        status: 'incorrect',
        title: 'Recheck Your Steps',
        message: `Hint: ${problem.explanation}`,
      });
    }
  };

  if (mode === 'guided') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'add' as OpKey, label: 'Addition' },
            { key: 'sub' as OpKey, label: 'Subtraction (2’s Comp)' },
            { key: 'mul' as OpKey, label: 'Multiplication' },
            { key: 'div' as OpKey, label: 'Division' },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setOp(item.key);
                setStepIdx(0);
              }}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border min-h-[40px] ${
                op === item.key
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 p-5 rounded-xl bg-slate-900 text-slate-100 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm sm:text-base font-bold text-white">{currentOp.title}</h3>
              <span className="text-xs text-slate-400">{currentOp.ref}</span>
            </div>

            <pre className="p-4 rounded-lg bg-slate-800 border border-slate-700 font-mono text-sm sm:text-base leading-relaxed overflow-x-auto tabular-nums text-emerald-300">
              {currentStep.display.join('\n')}
            </pre>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <div className="flex flex-wrap gap-1.5">
                {currentOp.steps.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setStepIdx(idx)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md min-h-[36px] ${
                      stepIdx === idx
                        ? 'bg-sky-500 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    Step {idx + 1}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setStepIdx((p) => (p + 1) % currentOp.steps.length)}
                className="px-3.5 py-1.5 text-xs font-semibold rounded-md bg-white text-slate-900 hover:bg-slate-100 flex items-center gap-1 min-h-[36px]"
              >
                <StepForward className="w-3.5 h-3.5" />
                <span>Next Step</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-2">
              <p className="text-xs font-semibold text-sky-700">
                Step {stepIdx + 1} of {currentOp.steps.length}
              </p>
              <h4 className="text-base font-bold text-slate-900">{currentStep.heading}</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{currentStep.note}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-1">
              <p className="font-bold text-slate-900">Binary Addition Rules (p. 14):</p>
              <p className="font-mono tabular-nums">
                0+0 = 0 · 0+1 = 1 · 1+0 = 1 · 1+1 = 0 (carry 1)
              </p>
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
        {PRACTICE_PROBLEMS.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setProbIdx(idx);
              setAns('');
              setFeedback({ status: 'idle', title: '', message: '' });
            }}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border min-h-[40px] ${
              probIdx === idx
                ? 'bg-sky-700 text-white border-sky-700'
                : 'bg-white text-slate-700 border-slate-300'
            }`}
          >
            Problem {idx + 1}
          </button>
        ))}
      </div>

      <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
        <div>
          <p className="text-xs font-medium text-slate-500">{problem.source}</p>
          <p className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            {problem.question}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <input
            type="text"
            value={ans}
            onChange={(e) => {
              setAns(e.target.value.replace(/[^01]/g, ''));
              setFeedback({ status: 'idle', title: '', message: '' });
            }}
            placeholder="Enter binary bits (0 and 1)"
            className="w-full sm:w-64 px-3.5 py-2.5 text-base font-mono font-bold bg-white border border-slate-300 rounded-lg min-h-[44px]"
          />
          <div className="flex items-center gap-2">
            {['0', '1'].map((bit) => (
              <button
                key={bit}
                type="button"
                onClick={() => {
                  setAns((p) => p + bit);
                  setFeedback({ status: 'idle', title: '', message: '' });
                }}
                className="px-4 py-2.5 text-sm font-mono font-bold bg-white border border-slate-300 rounded-lg hover:bg-slate-100 min-h-[44px] min-w-[44px]"
              >
                {bit}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setAns((p) => p.slice(0, -1))}
              className="px-3 py-2.5 text-xs font-medium bg-white border border-slate-300 rounded-lg hover:bg-slate-100 min-h-[44px]"
            >
              Del
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleCheck}
            className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-sky-700 text-white hover:bg-sky-800 min-h-[44px]"
          >
            Check Answer
          </button>
          <button
            type="button"
            onClick={() => {
              setAns('');
              setFeedback({ status: 'idle', title: '', message: '' });
            }}
            className="px-4 py-2.5 text-sm font-medium rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 min-h-[44px]"
          >
            Try Again
          </button>
        </div>
      </div>

      <FeedbackBanner
        feedback={feedback}
        onTryAgain={() => setFeedback({ status: 'idle', title: '', message: '' })}
        onReset={() => {
          setAns('');
          setFeedback({ status: 'idle', title: '', message: '' });
        }}
      />
    </div>
  );
};
