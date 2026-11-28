import React, { useState } from 'react';
import { FeedbackState, SimMode } from '../../types/simulation';
import { FeedbackBanner } from '../FeedbackBanner';

interface Sim5Props {
  mode: SimMode;
  resetSignal: number;
}

const BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];

function bitsToUnsigned(bits: number[]): number {
  return bits.reduce((acc, b, idx) => acc + b * BIT_WEIGHTS[idx], 0);
}

function bitsToSigned2sComp(bits: number[]): number {
  const unsigned = bitsToUnsigned(bits);
  return bits[0] === 1 ? unsigned - 256 : unsigned;
}

const CHALLENGES = [
  {
    id: 'neg5',
    prompt: 'Construct −5 in 8-bit 2’s Complement (Textbook Worked Example, p. 14).',
    targetBits: [1, 1, 1, 1, 1, 0, 1, 1],
    explanation: 'Start with +5 (00000101₂) → Invert bits (11111010₂) → Add 1 to LSB (11111011₂).',
  },
  {
    id: 'max-signed',
    prompt: 'Construct the maximum positive 1-byte Signed Integer (+127, Textbook p. 13).',
    targetBits: [0, 1, 1, 1, 1, 1, 1, 1],
    explanation: 'Sign bit (MSB) is 0 (positive), and the remaining 7 bits are 1: 01111111₂ = 2⁷ − 1 = 127.',
  },
  {
    id: 'max-unsigned',
    prompt: 'Construct the maximum 1-byte Whole Number (255, Textbook p. 13).',
    targetBits: [1, 1, 1, 1, 1, 1, 1, 1],
    explanation: 'All 8 bits are ON: 11111111₂ = 2⁸ − 1 = 255.',
  },
];

export const Sim5DataRepresentation: React.FC<Sim5Props> = ({ mode, resetSignal }) => {
  // Default to +5 (00000101) so students can see 1's and 2's complement to -5
  const [bits, setBits] = useState<number[]>([0, 0, 0, 0, 0, 1, 0, 1]);
  const [repType, setRepType] = useState<'whole' | 'signed'>('signed');

  // Practice
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [practiceBits, setPracticeBits] = useState<number[]>([0, 0, 0, 0, 0, 0, 0, 0]);
  const [typicalBytes, setTypicalBytes] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState>({
    status: 'idle',
    title: '',
    message: '',
  });

  React.useEffect(() => {
    setBits([0, 0, 0, 0, 0, 1, 0, 1]);
    setRepType('signed');
    setChallengeIdx(0);
    setPracticeBits([0, 0, 0, 0, 0, 0, 0, 0]);
    setTypicalBytes('');
    setFeedback({ status: 'idle', title: '', message: '' });
  }, [resetSignal, mode]);

  const toggleBit = (index: number, isPractice = false) => {
    if (isPractice) {
      setPracticeBits((prev) => prev.map((b, i) => (i === index ? (b === 1 ? 0 : 1) : b)));
      setFeedback({ status: 'idle', title: '', message: '' });
    } else {
      setBits((prev) => prev.map((b, i) => (i === index ? (b === 1 ? 0 : 1) : b)));
    }
  };

  const onesComp = bits.map((b) => (b === 1 ? 0 : 1));
  const twosCompNum = (bitsToUnsigned(onesComp) + 1) % 256;
  const twosCompBits = twosCompNum
    .toString(2)
    .padStart(8, '0')
    .split('')
    .map(Number);

  const activeChallenge = CHALLENGES[challengeIdx];

  const handleCheckPractice = () => {
    const bitsMatch = practiceBits.every((b, i) => b === activeChallenge.targetBits[i]);
    const mcqMatch = typicalBytes === '4';
    if (!typicalBytes) {
      setFeedback({
        status: 'incorrect',
        title: 'Answer Both Parts',
        message: 'Toggle the 8 bits AND answer how many bytes store a typical integer.',
      });
      return;
    }

    if (bitsMatch && mcqMatch) {
      setFeedback({
        status: 'correct',
        title: 'Bit Register & Textbook MCQ Verified!',
        message: `${activeChallenge.explanation} And yes, a typical integer uses 4 bytes (32 bits).`,
      });
    } else {
      setFeedback({
        status: 'incorrect',
        title: 'Check Bit Pattern or Byte Size',
        message: !bitsMatch
          ? `Register mismatch. Hint: ${activeChallenge.explanation}`
          : 'Check Textbook MCQ 8: a typical integer is stored in 4 bytes (32 bits).',
      });
    }
  };

  if (mode === 'guided') {
    const unsignedVal = bitsToUnsigned(bits);
    const signedVal = bitsToSigned2sComp(bits);

    return (
      <div className="space-y-6">
        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Interactive 8-Bit (1-Byte) Register
              </h3>
              <p className="text-xs text-slate-500">
                Click any bit below to flip between 0 (OFF) and 1 (ON).
              </p>
            </div>
            <div className="inline-flex p-1 bg-white border border-slate-300 rounded-lg">
              <button
                type="button"
                onClick={() => setRepType('whole')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md min-h-[36px] ${
                  repType === 'whole' ? 'bg-sky-700 text-white' : 'text-slate-700'
                }`}
              >
                Whole Numbers (W)
              </button>
              <button
                type="button"
                onClick={() => setRepType('signed')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md min-h-[36px] ${
                  repType === 'signed' ? 'bg-sky-700 text-white' : 'text-slate-700'
                }`}
              >
                Signed Integers (Z)
              </button>
            </div>
          </div>

          {/* Presets */}
          <div className="flex flex-wrap gap-2">
            {[
              { label: '+5 (p. 14)', bits: [0, 0, 0, 0, 0, 1, 0, 1] },
              { label: '−5 in 2’s Comp (p. 14)', bits: [1, 1, 1, 1, 1, 0, 1, 1] },
              { label: 'Max Signed +127', bits: [0, 1, 1, 1, 1, 1, 1, 1] },
              { label: 'Min Signed −128', bits: [1, 0, 0, 0, 0, 0, 0, 0] },
              { label: 'Max Whole 255', bits: [1, 1, 1, 1, 1, 1, 1, 1] },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setBits(p.bits)}
                className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-md hover:bg-slate-100 min-h-[36px]"
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* 8-bit Clickable Cells */}
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
            {bits.map((b, idx) => {
              const isMsb = idx === 0;
              const isLsb = idx === 7;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleBit(idx)}
                  className={`p-3 rounded-xl border text-center transition-all min-h-[82px] ${
                    isMsb && repType === 'signed'
                      ? b === 1
                        ? 'bg-amber-50 border-amber-500 text-amber-950'
                        : 'bg-sky-50 border-sky-500 text-sky-950'
                      : b === 1
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                      : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <span className="block text-[10px] font-semibold text-slate-500">
                    {isMsb ? (repType === 'signed' ? 'Sign (MSB)' : 'MSB (128)') : isLsb ? 'LSB (1)' : `2^${7 - idx} (${BIT_WEIGHTS[idx]})`}
                  </span>
                  <span className="block text-2xl font-mono font-bold mt-1 tabular-nums">
                    {b}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <span className="text-xs font-semibold text-slate-500">
                {repType === 'whole'
                  ? 'Unsigned Whole Number Value (0 to 255)'
                  : 'Signed Integer Value (−128 to +127)'}
              </span>
              <p className="text-2xl font-mono font-bold text-slate-900 tabular-nums">
                {repType === 'whole' ? unsignedVal : signedVal}
              </p>
            </div>
            {repType === 'signed' && (
              <p className="text-xs text-slate-600">
                Sign Bit (MSB) = <span className="font-mono font-bold">{bits[0]}</span> →{' '}
                {bits[0] === 1 ? 'Negative value' : 'Zero or Positive value'}
              </p>
            )}
          </div>
        </div>

        {/* 1's and 2's Complement Breakdown + Bit-width table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 p-5 rounded-xl bg-white border border-slate-200 space-y-3">
            <h4 className="text-sm sm:text-base font-bold text-slate-900">
              How 1&apos;s &amp; 2&apos;s Complement Transforms Current Bits
            </h4>
            <div className="space-y-2 text-xs sm:text-sm font-mono tabular-nums">
              <div className="p-2.5 rounded-lg bg-slate-50 flex justify-between">
                <span className="text-slate-600 font-sans">Original 8-bit value:</span>
                <span className="font-bold">{bits.join('')}₂</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 flex justify-between">
                <span className="text-slate-600 font-sans">1. Invert bits (1&apos;s Complement):</span>
                <span className="font-bold text-sky-800">{onesComp.join('')}₂</span>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 flex justify-between">
                <span className="text-emerald-900 font-sans font-semibold">
                  2. Add 1 to LSB (2&apos;s Complement):
                </span>
                <span className="font-bold text-emerald-900">{twosCompBits.join('')}₂</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 p-5 rounded-xl bg-white border border-slate-200 space-y-3">
            <h4 className="text-sm sm:text-base font-bold text-slate-900">
              Bit-Width Formulas (Textbook pp. 13–14)
            </h4>
            <table className="w-full text-xs sm:text-sm font-mono tabular-nums">
              <thead>
                <tr className="border-b border-slate-200 text-left font-sans text-slate-500">
                  <th className="py-1.5">Size</th>
                  <th className="py-1.5">Whole Max (2ⁿ−1)</th>
                  <th className="py-1.5">Signed Min (−2ⁿ⁻¹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2 font-sans font-semibold">1-Byte (8 bits)</td>
                  <td className="py-2">255</td>
                  <td className="py-2">−128</td>
                </tr>
                <tr>
                  <td className="py-2 font-sans font-semibold">2-Byte (16 bits)</td>
                  <td className="py-2">65,535</td>
                  <td className="py-2">−32,768</td>
                </tr>
                <tr>
                  <td className="py-2 font-sans font-semibold">4-Byte (32 bits)</td>
                  <td className="py-2">4,294,967,295</td>
                  <td className="py-2">−2,147,483,648</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // Practice Mode
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {CHALLENGES.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => {
              setChallengeIdx(idx);
              setPracticeBits([0, 0, 0, 0, 0, 0, 0, 0]);
              setFeedback({ status: 'idle', title: '', message: '' });
            }}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border min-h-[40px] ${
              challengeIdx === idx
                ? 'bg-sky-700 text-white border-sky-700'
                : 'bg-white text-slate-700 border-slate-300'
            }`}
          >
            Challenge {idx + 1}
          </button>
        ))}
      </div>

      <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
        <p className="text-base font-bold text-slate-900">{activeChallenge.prompt}</p>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {practiceBits.map((b, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => toggleBit(idx, true)}
              className={`p-3 rounded-xl border text-center min-h-[76px] ${
                b === 1
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white text-slate-800 border-slate-300 hover:border-sky-500'
              }`}
            >
              <span className="block text-[10px] opacity-75">Bit {7 - idx}</span>
              <span className="block text-2xl font-mono font-bold mt-1 tabular-nums">{b}</span>
            </button>
          ))}
        </div>

        <div className="pt-2 space-y-2">
          <p className="text-sm font-semibold text-slate-900">
            How many bytes are used to store a typical integer? (Textbook MCQ 8)
          </p>
          <div className="flex flex-wrap gap-2">
            {['1', '2', '4', '8'].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => {
                  setTypicalBytes(val);
                  setFeedback({ status: 'idle', title: '', message: '' });
                }}
                className={`px-4 py-2 text-sm font-semibold rounded-lg border min-h-[42px] ${
                  typicalBytes === val
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                {val} {val === '1' ? 'byte' : 'bytes'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCheckPractice}
          className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-sky-700 text-white hover:bg-sky-800 min-h-[44px]"
        >
          Check Answer
        </button>
        <button
          type="button"
          onClick={() => {
            setPracticeBits([0, 0, 0, 0, 0, 0, 0, 0]);
            setTypicalBytes('');
            setFeedback({ status: 'idle', title: '', message: '' });
          }}
          className="px-4 py-2.5 text-sm font-medium rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 min-h-[44px]"
        >
          Try Again
        </button>
      </div>

      <FeedbackBanner
        feedback={feedback}
        onTryAgain={() => setFeedback({ status: 'idle', title: '', message: '' })}
        onReset={() => {
          setPracticeBits([0, 0, 0, 0, 0, 0, 0, 0]);
          setTypicalBytes('');
          setFeedback({ status: 'idle', title: '', message: '' });
        }}
      />
    </div>
  );
};
