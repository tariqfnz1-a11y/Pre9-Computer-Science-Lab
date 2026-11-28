import React, { useState } from 'react';
import { Cloud, Cpu, HardDrive } from 'lucide-react';
import { FeedbackState, SimMode } from '../../types/simulation';
import { FeedbackBanner } from '../FeedbackBanner';

interface Sim7Props {
  mode: SimMode;
  resetSignal: number;
}

const PAKISTAN_CHARS = [
  { char: 'P', code: 80 },
  { char: 'a', code: 97 },
  { char: 'k', code: 107 },
  { char: 'i', code: 105 },
  { char: 's', code: 115 },
  { char: 't', code: 116 },
  { char: 'a', code: 97 },
  { char: 'n', code: 110 },
];

const UNICODE_SAMPLES = {
  A: {
    label: "English Letter 'A'",
    codePoint: 'U+0041',
    utf8: { bytes: '1 byte', bin: '01000001', note: 'Backward compatible with 7-bit ASCII.' },
    utf16: {
      bytes: '2 bytes',
      bin: '00000000 01000001',
      note: 'Not compatible with ASCII (65 in decimal, 2 bytes).',
    },
    utf32: {
      bytes: '4 bytes (fixed)',
      bin: '00000000 00000000 00000000 01000001',
      note: 'Fixed 4 bytes per character; simple but uses more space.',
    },
  },
  beh: {
    label: "Urdu Letter 'ب'",
    codePoint: 'U+0628',
    utf8: {
      bytes: '2 bytes',
      bin: '11011000 10101000',
      note: 'UTF-8 uses 1 to 4 bytes depending on the character.',
    },
    utf16: {
      bytes: '2 bytes',
      bin: '00000110 00101000',
      note: 'Occupies 2 bytes of memory in UTF-16.',
    },
    utf32: {
      bytes: '4 bytes (fixed)',
      bin: '00000000 00000000 00000110 00101000',
      note: 'Fixed 4 bytes for every Unicode character.',
    },
  },
};

const STORAGE_DEVICES = [
  {
    id: 'hdd',
    name: 'Hard Disk Drive (HDD)',
    icon: HardDrive,
    summary: 'Uses spinning disks to read/write binary data. Offers large storage capacities.',
  },
  {
    id: 'ssd',
    name: 'Solid State Drive (SSD)',
    icon: Cpu,
    summary: 'Uses flash memory for faster access times and better performance.',
  },
  {
    id: 'cloud',
    name: 'Cloud Storage',
    icon: Cloud,
    summary: 'Stores files on remote servers accessible via the internet, providing flexibility and backup options.',
  },
];

const BYTE_UNITS = [
  { unit: '1 Byte (B)', equals: '8 Bits' },
  { unit: '1 Kilobyte (KB)', equals: '1024 Bytes' },
  { unit: '1 Megabyte (MB)', equals: '1024 Kilobytes' },
  { unit: '1 Gigabyte (GB)', equals: '1024 Megabytes' },
  { unit: '1 Terabyte (TB)', equals: '1024 Gigabytes' },
  { unit: '1 Petabyte (PB)', equals: '1024 Terabytes' },
  { unit: '1 Exabyte (EB)', equals: '1024 Petabytes' },
  { unit: '1 Zettabyte (ZB)', equals: '1024 Exabytes' },
  { unit: '1 Yottabyte (YB)', equals: '1024 Zettabytes' },
];

const MATCH_CHIPS = ['7 bits', '8 bits', '1–4 bytes (ASCII compatible)', '4 bytes (fixed)'];

export const Sim7TextEncodingStorage: React.FC<Sim7Props> = ({ mode, resetSignal }) => {
  const [subTab, setSubTab] = useState<'ascii' | 'unicode' | 'storage'>('ascii');
  const [selectedCharIdx, setSelectedCharIdx] = useState(0);
  const [unicodeChar, setUnicodeChar] = useState<'A' | 'beh'>('A');
  const [utfFormat, setUtfFormat] = useState<'utf8' | 'utf16' | 'utf32'>('utf8');
  const [selectedStorage, setSelectedStorage] = useState('hdd');
  const [unitStep, setUnitStep] = useState(1);

  // Practice
  const [selectedChip, setSelectedChip] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({
    ascii: '',
    ext: '',
    utf8: '',
    utf32: '',
  });
  const [mcqBits, setMcqBits] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState>({
    status: 'idle',
    title: '',
    message: '',
  });

  React.useEffect(() => {
    setSubTab('ascii');
    setSelectedCharIdx(0);
    setUnicodeChar('A');
    setUtfFormat('utf8');
    setSelectedStorage('hdd');
    setUnitStep(1);
    setSelectedChip(null);
    setMatches({ ascii: '', ext: '', utf8: '', utf32: '' });
    setMcqBits('');
    setFeedback({ status: 'idle', title: '', message: '' });
  }, [resetSignal, mode]);

  const assignMatch = (targetKey: string, val: string) => {
    if (!val) return;
    setMatches((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (next[k] === val) next[k] = '';
      });
      next[targetKey] = val;
      return next;
    });
    setSelectedChip(null);
    setFeedback({ status: 'idle', title: '', message: '' });
  };

  const handleCheck = () => {
    const expected: Record<string, string> = {
      ascii: '7 bits',
      ext: '8 bits',
      utf8: '1–4 bytes (ASCII compatible)',
      utf32: '4 bytes (fixed)',
    };
    const allFilled = Object.values(matches).every(Boolean);
    if (!allFilled || !mcqBits) {
      setFeedback({
        status: 'incorrect',
        title: 'Complete All Matches',
        message: 'Place all 4 encoding sizes and answer the 1 Kilobyte question.',
      });
      return;
    }

    const wrong = Object.keys(expected).filter((k) => matches[k] !== expected[k]);
    if (wrong.length === 0 && mcqBits === '1024') {
      setFeedback({
        status: 'correct',
        title: 'Encoding & Storage Specs Mastered!',
        message:
          'Standard ASCII uses 7 bits, Extended ASCII uses 8 bits, UTF-8 uses 1–4 bytes (backward compatible), UTF-32 uses a fixed 4 bytes, and 1 KB = 1024 Bytes.',
      });
    } else {
      setFeedback({
        status: 'incorrect',
        title: 'Review Encoding Sizes or KB Unit',
        message:
          'Check Textbook pp. 20–21: Standard ASCII is 7 bits (128 chars), Extended ASCII is 8 bits (256 chars), UTF-8 is 1–4 bytes, UTF-32 is fixed 4 bytes, and 1 KB = 1024 Bytes.',
      });
    }
  };

  if (mode === 'guided') {
    const activeChar = PAKISTAN_CHARS[selectedCharIdx];
    const uniSample = UNICODE_SAMPLES[unicodeChar];
    const utfDetail = uniSample[utfFormat];
    const storageItem =
      STORAGE_DEVICES.find((s) => s.id === selectedStorage) ?? STORAGE_DEVICES[0];

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'ascii' as const, label: 'ASCII ("Pakistan")' },
            { id: 'unicode' as const, label: 'Unicode & Urdu (UTF-8/16/32)' },
            { id: 'storage' as const, label: 'Storage Devices & Byte Units' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border min-h-[40px] ${
                subTab === t.id
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {subTab === 'ascii' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
              <h3 className="text-base font-bold text-slate-900">
                Click Each Letter of &ldquo;Pakistan&rdquo; (Textbook p. 17)
              </h3>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {PAKISTAN_CHARS.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedCharIdx(idx)}
                    className={`p-3 rounded-xl border text-center min-h-[74px] transition-all ${
                      selectedCharIdx === idx
                        ? 'bg-sky-700 text-white border-sky-700 ring-2 ring-sky-200'
                        : 'bg-white text-slate-900 border-slate-300 hover:border-sky-500'
                    }`}
                  >
                    <span className="block text-xl font-bold">{item.char}</span>
                    <span
                      className={`block text-xs font-mono mt-1 tabular-nums ${
                        selectedCharIdx === idx ? 'text-sky-100' : 'text-slate-500'
                      }`}
                    >
                      {item.code}
                    </span>
                  </button>
                ))}
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <span className="text-xs text-slate-500">Selected Character</span>
                  <p className="text-lg font-bold text-slate-900">
                    &lsquo;{activeChar.char}&rsquo; → ASCII Code {activeChar.code}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-xs text-slate-500">7-Bit Binary</span>
                  <p className="text-lg font-mono font-bold text-emerald-700 tabular-nums">
                    {activeChar.code.toString(2).padStart(7, '0')}₂
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 rounded-xl bg-white border border-slate-200 space-y-3 text-sm text-slate-700">
              <h4 className="font-bold text-slate-900">ASCII &amp; Extended ASCII (pp. 17, 20)</h4>
              <p>
                <span className="font-semibold text-slate-900">Standard ASCII: </span>
                Acronym for <em>American Standard Code for Information Interchange</em>. Uses{' '}
                <span className="font-semibold">7 bits</span> (codes 0–127, 128 characters).
              </p>
              <p>
                <span className="font-semibold text-slate-900">Extended ASCII: </span>
                Uses <span className="font-semibold">8 bits</span> (256 characters), adding extra symbols and accented letters.
              </p>
            </div>
          </div>
        )}

        {subTab === 'unicode' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setUnicodeChar('A')}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border min-h-[40px] ${
                      unicodeChar === 'A'
                        ? 'bg-sky-700 text-white border-sky-700'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    English &lsquo;A&rsquo; (U+0041)
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnicodeChar('beh')}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border min-h-[40px] ${
                      unicodeChar === 'beh'
                        ? 'bg-sky-700 text-white border-sky-700'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    Urdu &lsquo;ب&rsquo; (U+0628)
                  </button>
                </div>

                <div className="inline-flex p-1 bg-white border border-slate-300 rounded-lg">
                  {(['utf8', 'utf16', 'utf32'] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setUtfFormat(fmt)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md min-h-[34px] ${
                        utfFormat === fmt ? 'bg-sky-700 text-white' : 'text-slate-700'
                      }`}
                    >
                      {fmt.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    {uniSample.label} · {uniSample.codePoint}
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-700">
                    {utfDetail.bytes}
                  </span>
                </div>
                <p className="p-3 rounded-lg bg-slate-900 text-emerald-300 font-mono text-sm sm:text-base break-all tabular-nums">
                  {utfDetail.bin}
                </p>
                <p className="text-xs sm:text-sm text-slate-600">{utfDetail.note}</p>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 rounded-xl bg-white border border-slate-200 space-y-2.5 text-sm text-slate-700">
              <h4 className="font-bold text-slate-900">Unicode Transformation Formats (pp. 20–21)</h4>
              <p>
                Unicode maps over a million graphic characters across world writing systems via{' '}
                <span className="font-semibold">UTF</span>:
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm list-disc pl-5">
                <li>
                  <span className="font-semibold">UTF-8:</span> 1–4 bytes, backward compatible with ASCII.
                </li>
                <li>
                  <span className="font-semibold">UTF-16:</span> 2 or 4 bytes, not compatible with ASCII.
                </li>
                <li>
                  <span className="font-semibold">UTF-32:</span> Fixed 4 bytes per character.
                </li>
              </ul>
            </div>
          </div>
        )}

        {subTab === 'storage' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
              <h3 className="text-base font-bold text-slate-900">
                Storage Devices (Click to Compare, p. 21)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {STORAGE_DEVICES.map((dev) => {
                  const Icon = dev.icon;
                  const active = selectedStorage === dev.id;
                  return (
                    <button
                      key={dev.id}
                      type="button"
                      onClick={() => setSelectedStorage(dev.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all min-h-[84px] ${
                        active
                          ? 'bg-sky-50 border-sky-600 ring-2 ring-sky-200'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${active ? 'text-sky-700' : 'text-slate-500'}`} />
                      <span className="block text-xs sm:text-sm font-bold text-slate-900 mt-2">
                        {dev.name}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <p className="text-sm font-bold text-slate-900">{storageItem.name}</p>
                <p className="text-sm text-slate-600 mt-1">{storageItem.summary}</p>
              </div>
            </div>

            <div className="lg:col-span-6 p-5 rounded-xl bg-white border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">
                  Data Size Multiples (p. 21)
                </h3>
                <span className="text-xs font-mono text-sky-700 tabular-nums">
                  {BYTE_UNITS[unitStep].unit}
                </span>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="unit-slider" className="text-xs font-semibold text-slate-600">
                  Unit Scale Step: {unitStep + 1} of {BYTE_UNITS.length} ({BYTE_UNITS[unitStep].unit})
                </label>
                <input
                  id="unit-slider"
                  type="range"
                  min={0}
                  max={BYTE_UNITS.length - 1}
                  value={unitStep}
                  onChange={(e) => setUnitStep(Number(e.target.value))}
                  className="w-full accent-sky-700"
                />
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono text-base font-bold text-slate-900 tabular-nums">
                {BYTE_UNITS[unitStep].unit} = {BYTE_UNITS[unitStep].equals}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Practice Mode
  const used = new Set(Object.values(matches).filter(Boolean));
  return (
    <div className="space-y-5">
      <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-700">
        <span className="font-semibold text-slate-900">Instructions: </span>
        Drag each size/property chip onto the matching text encoding scheme (or tap a chip, then tap a slot).
      </div>

      <div className="flex flex-wrap gap-2">
        {MATCH_CHIPS.map((chip) => {
          const isUsed = used.has(chip);
          const isSel = selectedChip === chip;
          return (
            <button
              key={chip}
              type="button"
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', chip)}
              onClick={() => setSelectedChip(isSel ? null : chip)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border min-h-[44px] cursor-grab ${
                isSel
                  ? 'bg-sky-700 text-white border-sky-700'
                  : isUsed
                  ? 'bg-slate-100 text-slate-400 border-slate-200'
                  : 'bg-white text-slate-800 border-slate-300 hover:border-sky-500'
              }`}
            >
              {chip}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          { key: 'ascii', title: 'Standard ASCII' },
          { key: 'ext', title: 'Extended ASCII' },
          { key: 'utf8', title: 'UTF-8' },
          { key: 'utf32', title: 'UTF-32' },
        ].map((slot) => (
          <div
            key={slot.key}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              assignMatch(slot.key, e.dataTransfer.getData('text/plain'));
            }}
            onClick={() => {
              if (selectedChip) assignMatch(slot.key, selectedChip);
              else if (matches[slot.key])
                setMatches((p) => ({ ...p, [slot.key]: '' }));
            }}
            className={`p-4 rounded-xl border-2 border-dashed cursor-pointer min-h-[84px] flex items-center justify-between ${
              matches[slot.key]
                ? 'bg-sky-50 border-sky-400'
                : selectedChip
                ? 'bg-white border-sky-500'
                : 'bg-slate-50 border-slate-300'
            }`}
          >
            <span className="text-sm font-bold text-slate-900">{slot.title}</span>
            <span className="text-xs sm:text-sm font-semibold text-sky-800">
              {matches[slot.key] || 'Drop / Tap'}
            </span>
          </div>
        ))}
      </div>

      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
        <p className="text-sm font-semibold text-slate-900">
          How many Bytes equal 1 Kilobyte (KB)? (Textbook p. 21)
        </p>
        <div className="flex flex-wrap gap-2">
          {['512', '1000', '1024', '2048'].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => {
                setMcqBits(v);
                setFeedback({ status: 'idle', title: '', message: '' });
              }}
              className={`px-4 py-2 text-sm font-mono font-semibold rounded-lg border min-h-[42px] ${
                mcqBits === v
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white text-slate-800 border-slate-300'
              }`}
            >
              {v} Bytes
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleCheck}
          className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-sky-700 text-white hover:bg-sky-800 min-h-[44px]"
        >
          Check Answers
        </button>
        <button
          type="button"
          onClick={() => {
            setSelectedChip(null);
            setMatches({ ascii: '', ext: '', utf8: '', utf32: '' });
            setMcqBits('');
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
          setSelectedChip(null);
          setMatches({ ascii: '', ext: '', utf8: '', utf32: '' });
          setMcqBits('');
          setFeedback({ status: 'idle', title: '', message: '' });
        }}
      />
    </div>
  );
};
