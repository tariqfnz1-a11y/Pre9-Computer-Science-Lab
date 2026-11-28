import React, { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { FeedbackState, SimMode } from '../../types/simulation';
import { FeedbackBanner } from '../FeedbackBanner';

interface Sim4Props {
  mode: SimMode;
  resetSignal: number;
}

type TargetBase = 2 | 8 | 16;

interface DivisionRow {
  divisor: number;
  dividend: number;
  quotient: number;
  remainder: number;
  hexDigit: string;
}

function computeDivisionLadder(num: number, base: TargetBase): DivisionRow[] {
  if (num === 0) {
    return [{ divisor: base, dividend: 0, quotient: 0, remainder: 0, hexDigit: '0' }];
  }
  const rows: DivisionRow[] = [];
  let current = num;
  while (current > 0) {
    const q = Math.floor(current / base);
    const r = current % base;
    rows.push({
      divisor: base,
      dividend: current,
      quotient: q,
      remainder: r,
      hexDigit: r.toString(16).toUpperCase(),
    });
    current = q;
  }
  return rows;
}

function groupBinary(bin: string, groupSize: 3 | 4): string[] {
  const padLen = Math.ceil(bin.length / groupSize) * groupSize;
  const padded = bin.padStart(padLen, '0');
  const groups: string[] = [];
  for (let i = 0; i < padded.length; i += groupSize) {
    groups.push(padded.slice(i, i + groupSize));
  }
  return groups;
}

const PRACTICE_DRILLS = [
  {
    id: 'p1',
    prompt: 'Convert Decimal 83 to Binary (Textbook Fig 1.3).',
    hint: 'Repeatedly divide 83 by 2 and read remainders from bottom to top.',
    answer: '1010011',
    type: 'binary' as const,
  },
  {
    id: 'p2',
    prompt: 'Convert Decimal 45 to Octal (Textbook Class Activity, p. 10).',
    hint: '45 ÷ 8 = 5 remainder 5; 5 ÷ 8 = 0 remainder 5.',
    answer: '55',
    type: 'text' as const,
  },
  {
    id: 'p3',
    prompt: 'Convert Binary 110101011 to Octal using 3-bit groups (Textbook p. 9).',
    hint: 'Group from right to left: 110 | 101 | 011.',
    answer: '653',
    type: 'text' as const,
  },
  {
    id: 'p4',
    prompt: 'Convert Decimal 2297 to Hexadecimal (Textbook Fig 1.5).',
    hint: 'Remember 15 in Hex is F.',
    answer: '8F9',
    type: 'text' as const,
  },
];

export const Sim4NumberSystems: React.FC<Sim4Props> = ({ mode, resetSignal }) => {
  const [decimalInput, setDecimalInput] = useState<number>(83);
  const [targetBase, setTargetBase] = useState<TargetBase>(2);
  const [groupExample, setGroupExample] = useState<'octal' | 'hex'>('octal');

  // Practice state
  const [drillIdx, setDrillIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState>({
    status: 'idle',
    title: '',
    message: '',
  });

  React.useEffect(() => {
    setDecimalInput(83);
    setTargetBase(2);
    setGroupExample('octal');
    setDrillIdx(0);
    setUserAnswer('');
    setFeedback({ status: 'idle', title: '', message: '' });
  }, [resetSignal, mode]);

  const safeDecimal = Math.max(0, Math.min(4095, Number.isNaN(decimalInput) ? 0 : decimalInput));
  const ladder = computeDivisionLadder(safeDecimal, targetBase);
  const convertedValue = safeDecimal.toString(targetBase).toUpperCase();
  const binaryStr = safeDecimal.toString(2);
  const octGroups = groupBinary(binaryStr, 3);
  const hexGroups = groupBinary(binaryStr, 4);

  const activeDrill = PRACTICE_DRILLS[drillIdx];

  const handleCheckDrill = () => {
    const cleaned = userAnswer.trim().toUpperCase().replace(/\s+/g, '');
    if (!cleaned) {
      setFeedback({
        status: 'incorrect',
        title: 'Enter Your Answer',
        message: 'Type your converted number in the box before checking.',
      });
      return;
    }

    if (cleaned === activeDrill.answer) {
      setFeedback({
        status: 'correct',
        title: 'Accurate Conversion!',
        message: `Yes, the correct answer is ${activeDrill.answer}. ${activeDrill.hint}`,
      });
    } else {
      setFeedback({
        status: 'incorrect',
        title: 'Not Quite Right',
        message: `Hint: ${activeDrill.hint}`,
      });
    }
  };

  if (mode === 'guided') {
    return (
      <div className="space-y-6">
        {/* Controls & Presets */}
        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="dec-input"
                className="block text-xs font-semibold text-slate-700"
              >
                Decimal Number (Base 10, 0–4095)
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  id="dec-input"
                  type="number"
                  min={0}
                  max={4095}
                  value={safeDecimal}
                  onChange={(e) => setDecimalInput(Number(e.target.value))}
                  className="w-28 px-3 py-2 text-sm font-mono font-semibold bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 min-h-[42px]"
                />
                {[
                  { val: 11, label: '11 (p. 8)' },
                  { val: 83, label: '83 (Fig 1.3/1.4)' },
                  { val: 419, label: '419 (1A3₁₆)' },
                  { val: 2297, label: '2297 (Fig 1.5)' },
                ].map((preset) => (
                  <button
                    key={preset.val}
                    type="button"
                    onClick={() => setDecimalInput(preset.val)}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border min-h-[40px] ${
                      safeDecimal === preset.val
                        ? 'bg-sky-700 text-white border-sky-700'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-slate-700">
                Target Number System
              </span>
              <div className="inline-flex p-1 bg-white border border-slate-300 rounded-lg">
                {[
                  { b: 2 as TargetBase, label: 'Binary (÷2)' },
                  { b: 8 as TargetBase, label: 'Octal (÷8)' },
                  { b: 16 as TargetBase, label: 'Hex (÷16)' },
                ].map((opt) => (
                  <button
                    key={opt.b}
                    type="button"
                    onClick={() => setTargetBase(opt.b)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md min-h-[36px] whitespace-nowrap ${
                      targetBase === opt.b
                        ? 'bg-sky-700 text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4-System Live Comparison Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {[
              { label: 'Decimal (Base 10)', val: String(safeDecimal) },
              { label: 'Binary (Base 2)', val: binaryStr },
              { label: 'Octal (Base 8)', val: safeDecimal.toString(8) },
              { label: 'Hexadecimal (Base 16)', val: safeDecimal.toString(16).toUpperCase() },
            ].map((item) => (
              <div
                key={item.label}
                className="p-3 rounded-lg bg-white border border-slate-200"
              >
                <span className="block text-[11px] font-medium text-slate-500">
                  {item.label}
                </span>
                <span className="block text-base sm:text-lg font-mono font-bold text-slate-900 mt-0.5 break-all tabular-nums">
                  {item.val}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Division Ladder + Bit Grouping */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Repeated Division Ladder */}
          <div className="lg:col-span-6 p-5 rounded-xl bg-white border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                Repeated Division by {targetBase}
              </h3>
              <span className="text-xs font-semibold text-sky-700 flex items-center gap-1">
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Read Remainders Bottom to Top</span>
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm font-mono tabular-nums border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500 text-left">
                    <th className="py-2 pr-3">Divisor</th>
                    <th className="py-2 px-3">Step</th>
                    <th className="py-2 pl-3 text-right">Remainder</th>
                  </tr>
                </thead>
                <tbody>
                  {ladder.map((row, i) => (
                    <tr key={i} className="border-b border-slate-100">
                      <td className="py-2 pr-3 text-slate-500 font-semibold">{row.divisor}</td>
                      <td className="py-2 px-3 text-slate-800">
                        {row.dividend} ÷ {row.divisor} ={' '}
                        <span className="font-bold">{row.quotient}</span>
                      </td>
                      <td className="py-2 pl-3 text-right font-bold text-sky-700">
                        {row.remainder}
                        {targetBase === 16 && row.remainder >= 10
                          ? ` (${row.hexDigit})`
                          : ''}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-3 rounded-lg bg-sky-50 border border-sky-200 text-sm font-mono tabular-nums">
              Result (Bottom → Top):{' '}
              <span className="font-bold text-sky-900">
                {safeDecimal}₁₀ = {convertedValue}
                {targetBase === 2 ? '₂' : targetBase === 8 ? '₈' : '₁₆'}
              </span>
            </div>
          </div>

          {/* 3-bit Octal & 4-bit Hex Grouping */}
          <div className="lg:col-span-6 p-5 rounded-xl bg-white border border-slate-200 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                Bit Grouping Explorer (Tables 1.1 &amp; 1.2)
              </h3>
              <div className="inline-flex p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setGroupExample('octal')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md min-h-[34px] ${
                    groupExample === 'octal'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  Octal (3-bit)
                </button>
                <button
                  type="button"
                  onClick={() => setGroupExample('hex')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md min-h-[34px] ${
                    groupExample === 'hex'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  Hex (4-bit)
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {groupExample === 'octal'
                ? 'Because 8 = 2³, every Octal digit (0–7) matches exactly 3 binary bits grouped right-to-left (add 0s on the left if needed).'
                : 'Because 16 = 2⁴, every Hexadecimal digit (0–9, A–F) matches exactly 4 binary bits grouped right-to-left.'}
            </p>

            <div className="flex flex-wrap gap-2.5">
              {(groupExample === 'octal' ? octGroups : hexGroups).map((grp, idx) => {
                const digit = parseInt(grp, 2)
                  .toString(groupExample === 'octal' ? 8 : 16)
                  .toUpperCase();
                return (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-center min-w-[76px]"
                  >
                    <span className="block text-xs font-mono text-slate-500">{grp}₂</span>
                    <span className="block text-lg font-mono font-bold text-emerald-700 mt-1">
                      {digit}
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
              Textbook examples: Binary <span className="font-mono">110101011₂ = 653₈</span> (p. 9) · Binary{' '}
              <span className="font-mono">1101011010110010₂ = D6B2₁₆</span> (p. 11).
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Practice Mode
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        {PRACTICE_DRILLS.map((drill, idx) => (
          <button
            key={drill.id}
            type="button"
            onClick={() => {
              setDrillIdx(idx);
              setUserAnswer('');
              setFeedback({ status: 'idle', title: '', message: '' });
            }}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border min-h-[40px] ${
              drillIdx === idx
                ? 'bg-sky-700 text-white border-sky-700'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            Drill {idx + 1}
          </button>
        ))}
      </div>

      <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
        <p className="text-base font-bold text-slate-900">{activeDrill.prompt}</p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <input
            type="text"
            value={userAnswer}
            onChange={(e) => {
              setUserAnswer(e.target.value);
              setFeedback({ status: 'idle', title: '', message: '' });
            }}
            placeholder="Type converted value..."
            className="w-full sm:w-64 px-3.5 py-2.5 text-sm font-mono font-semibold bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 min-h-[44px]"
          />
          <button
            type="button"
            onClick={handleCheckDrill}
            className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-sky-700 text-white hover:bg-sky-800 min-h-[44px]"
          >
            Check Answer
          </button>
          <button
            type="button"
            onClick={() => {
              setUserAnswer('');
              setFeedback({ status: 'idle', title: '', message: '' });
            }}
            className="px-4 py-2.5 text-sm font-medium rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 min-h-[44px]"
          >
            Try Again
          </button>
        </div>

        {/* Helpful clickable bit buttons for Drill 1 */}
        {activeDrill.type === 'binary' && (
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500">Quick append bit:</span>
            {['0', '1'].map((bit) => (
              <button
                key={bit}
                type="button"
                onClick={() => setUserAnswer((p) => p + bit)}
                className="px-3 py-1.5 text-xs font-mono font-bold bg-white border border-slate-300 rounded-md hover:bg-slate-100 min-h-[36px] min-w-[40px]"
              >
                {bit}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setUserAnswer((p) => p.slice(0, -1))}
              className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-md hover:bg-slate-100 min-h-[36px]"
            >
              Backspace
            </button>
          </div>
        )}
      </div>

      <FeedbackBanner
        feedback={feedback}
        onTryAgain={() => setFeedback({ status: 'idle', title: '', message: '' })}
        onReset={() => {
          setUserAnswer('');
          setFeedback({ status: 'idle', title: '', message: '' });
        }}
      />
    </div>
  );
};
