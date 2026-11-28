import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Layers } from 'lucide-react';
import { FeedbackState, SimMode } from '../../types/simulation';
import { FeedbackBanner } from '../FeedbackBanner';

interface Sim2Props {
  mode: SimMode;
  resetSignal: number;
}

const DEMO_TASKS = [
  {
    id: 'word',
    app: 'Microsoft Word (Word Processor)',
    systemBridge: 'Operating System (Windows/macOS) + Keyboard & Monitor Drivers',
    hardware: 'Keyboard, CPU, RAM, Display Screen',
    explanation:
      'You open MS Word (Application Software, installed by user) to type an essay. System Software (OS + Device Drivers) acts as the bridge so keystrokes reach MS Word and appear on screen.',
  },
  {
    id: 'print',
    app: 'Google Chrome (Web Browser)',
    systemBridge: 'Operating System + Printer Driver',
    hardware: 'Printer Hardware',
    explanation:
      'When you print a web page from Google Chrome, the OS uses the Printer Driver (System Software) to translate the page into instructions the physical printer understands.',
  },
  {
    id: 'security',
    app: 'Utility Program (Antivirus / Disk Cleanup)',
    systemBridge: 'Operating System + Utility Software',
    hardware: 'Storage Drive & System Memory',
    explanation:
      'Utility Programs are part of System Software. Keeping system software updated protects the computer from security threats (like the historical 1971 "Creeper" virus) and enhances performance.',
  },
];

interface SortItem {
  id: string;
  name: string;
  sub: string;
  correct: 'system' | 'application';
}

const SORT_ITEMS: SortItem[] = [
  { id: 'win', name: 'Microsoft Windows', sub: 'Operating System', correct: 'system' },
  { id: 'word', name: 'Microsoft Word', sub: 'Word Processor', correct: 'application' },
  { id: 'driver', name: 'Printer Driver', sub: 'Device Driver', correct: 'system' },
  { id: 'chrome', name: 'Google Chrome', sub: 'Web Browser', correct: 'application' },
  { id: 'antivirus', name: 'Antivirus Software', sub: 'Utility Program', correct: 'system' },
  { id: 'vlc', name: 'VLC Media Player', sub: 'Media Player', correct: 'application' },
  { id: 'linux', name: 'Linux', sub: 'Operating System', correct: 'system' },
  { id: 'minecraft', name: 'Minecraft', sub: 'Game', correct: 'application' },
];

export const Sim2SoftwareBridge: React.FC<Sim2Props> = ({ mode, resetSignal }) => {
  const [selectedDemo, setSelectedDemo] = useState(0);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [buckets, setBuckets] = useState<Record<string, 'system' | 'application' | ''>>(() =>
    Object.fromEntries(SORT_ITEMS.map((item) => [item.id, '']))
  );
  const [feedback, setFeedback] = useState<FeedbackState>({
    status: 'idle',
    title: '',
    message: '',
  });

  React.useEffect(() => {
    setSelectedDemo(0);
    setSelectedItem(null);
    setBuckets(Object.fromEntries(SORT_ITEMS.map((item) => [item.id, ''])));
    setFeedback({ status: 'idle', title: '', message: '' });
  }, [resetSignal, mode]);

  const demo = DEMO_TASKS[selectedDemo];

  const assignToBucket = (itemId: string, bucket: 'system' | 'application') => {
    setBuckets((prev) => ({ ...prev, [itemId]: bucket }));
    setSelectedItem(null);
    setFeedback({ status: 'idle', title: '', message: '' });
  };

  const handleCheck = () => {
    const placedCount = Object.values(buckets).filter(Boolean).length;
    if (placedCount < SORT_ITEMS.length) {
      setFeedback({
        status: 'incorrect',
        title: 'Sort All 8 Programs',
        message: `You have sorted ${placedCount} of ${SORT_ITEMS.length} software items. Please sort all items into System Software or Application Software.`,
      });
      return;
    }

    const mistakes = SORT_ITEMS.filter((item) => buckets[item.id] !== item.correct);
    if (mistakes.length === 0) {
      setFeedback({
        status: 'correct',
        title: 'Perfect Software Classification!',
        message:
          'Operating Systems (Windows, Linux), Device Drivers (Printer Driver), and Utility Programs (Antivirus) are System Software. MS Word, Chrome, VLC, and Minecraft are Application Software.',
      });
    } else {
      setFeedback({
        status: 'incorrect',
        title: `${mistakes.length} item(s) misplaced`,
        message:
          'Check closely: Utility Programs (like Antivirus) and Device Drivers belong to System Software because they manage and support the computer system.',
      });
    }
  };

  const handleResetPractice = () => {
    setSelectedItem(null);
    setBuckets(Object.fromEntries(SORT_ITEMS.map((item) => [item.id, ''])));
    setFeedback({ status: 'idle', title: '', message: '' });
  };

  if (mode === 'guided') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-slate-900">
              Click a User Task to Trace the Software Bridge
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {DEMO_TASKS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedDemo(idx)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors min-h-[40px] ${
                  selectedDemo === idx
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                {idx === 0 ? 'Type in Word' : idx === 1 ? 'Print Web Page' : 'Run Antivirus'}
              </button>
            ))}
          </div>

          {/* 3-Layer Stack Visual */}
          <div className="space-y-2.5 pt-2">
            <div className="p-4 rounded-xl bg-white border border-sky-300">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-sky-700">
                  Layer 3 · User-Facing Programs
                </span>
                <span className="text-xs text-slate-500">Installed as needed</span>
              </div>
              <p className="text-sm font-bold text-slate-900 mt-1">{demo.app}</p>
            </div>

            <div className="flex justify-center text-sky-700">
              <ArrowDown className="w-4 h-4" />
              <ArrowUp className="w-4 h-4" />
            </div>

            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-800">
                  Layer 2 · System Software (The Bridge)
                </span>
                <span className="text-xs text-emerald-700">Usually pre-installed</span>
              </div>
              <p className="text-sm font-bold text-slate-900 mt-1">{demo.systemBridge}</p>
            </div>

            <div className="flex justify-center text-emerald-700">
              <ArrowDown className="w-4 h-4" />
              <ArrowUp className="w-4 h-4" />
            </div>

            <div className="p-4 rounded-xl bg-slate-800 text-white border border-slate-700">
              <span className="text-xs font-medium text-slate-300">
                Layer 1 · Physical Computer Hardware
              </span>
              <p className="text-sm font-semibold mt-1">{demo.hardware}</p>
            </div>
          </div>
        </div>

        {/* Comparison & Notes */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-sky-700">
              <Layers className="w-4 h-4" />
              <span className="text-xs font-semibold">How It Works (Textbook pp. 4–5)</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{demo.explanation}</p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs sm:text-sm text-slate-700">
            <h4 className="font-bold text-slate-900">Key Comparison Points (p. 5)</h4>
            <p>
              <span className="font-semibold text-slate-900">Purpose: </span>
              System software manages hardware so applications can run; application software performs specific user tasks.
            </p>
            <p>
              <span className="font-semibold text-slate-900">Installation: </span>
              System software is usually pre-installed; application software is installed by the user as needed.
            </p>
            <p className="pt-1 border-t border-slate-200 text-xs text-slate-600">
              <span className="font-semibold text-slate-800">Did You Know? (p. 4): </span>
              The first computer virus, called &ldquo;Creeper&rdquo;, was created in 1971 and displayed: &ldquo;I&apos;m the creeper, catch me if you can!&rdquo;
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Practice Mode
  const unsorted = SORT_ITEMS.filter((i) => !buckets[i.id]);
  const systemList = SORT_ITEMS.filter((i) => buckets[i.id] === 'system');
  const appList = SORT_ITEMS.filter((i) => buckets[i.id] === 'application');

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-700">
        <span className="font-semibold text-slate-900">Task: </span>
        Drag each software item into either <span className="font-semibold">System Software</span> or <span className="font-semibold">Application Software</span> (or tap an item, then tap a box).
      </div>

      {/* Unsorted Pool */}
      <div className="p-4 rounded-xl bg-white border border-slate-200">
        <p className="text-xs font-semibold text-slate-500 mb-3">
          Software Items Remaining ({unsorted.length})
        </p>
        {unsorted.length === 0 ? (
          <p className="text-sm text-slate-500">All items placed. Click Check Answers below.</p>
        ) : (
          <div className="flex flex-wrap gap-2.5">
            {unsorted.map((item) => {
              const isSelected = selectedItem === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('text/plain', item.id)}
                  onClick={() => setSelectedItem(isSelected ? null : item.id)}
                  className={`px-3.5 py-2 rounded-lg border text-left transition-all min-h-[44px] cursor-grab active:cursor-grabbing ${
                    isSelected
                      ? 'bg-sky-700 text-white border-sky-700 ring-2 ring-sky-200'
                      : 'bg-slate-50 text-slate-900 border-slate-300 hover:border-sky-500'
                  }`}
                >
                  <span className="block text-xs sm:text-sm font-semibold">{item.name}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Two Buckets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          {
            key: 'system' as const,
            title: 'System Software',
            desc: 'Manages hardware resources, drivers, and system utilities',
            items: systemList,
          },
          {
            key: 'application' as const,
            title: 'Application Software',
            desc: 'Helps users perform specific tasks like writing, browsing, or media',
            items: appList,
          },
        ].map((bucket) => (
          <div
            key={bucket.key}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const itemId = e.dataTransfer.getData('text/plain');
              if (itemId) assignToBucket(itemId, bucket.key);
            }}
            onClick={() => {
              if (selectedItem) assignToBucket(selectedItem, bucket.key);
            }}
            className={`p-4 rounded-xl border-2 border-dashed min-h-[180px] transition-colors ${
              selectedItem
                ? 'bg-sky-50/40 border-sky-500 cursor-pointer'
                : 'bg-slate-50 border-slate-300'
            }`}
          >
            <h4 className="text-sm font-bold text-slate-900">{bucket.title}</h4>
            <p className="text-xs text-slate-500 mt-0.5 mb-3">{bucket.desc}</p>
            <div className="flex flex-wrap gap-2">
              {bucket.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setBuckets((prev) => ({ ...prev, [item.id]: '' }));
                  }}
                  title="Click to return to list"
                  className="px-3 py-1.5 text-xs font-semibold rounded-md bg-white border border-slate-300 text-slate-800 hover:bg-rose-50 hover:border-rose-300 min-h-[36px]"
                >
                  {item.name} ×
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCheck}
          className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-sky-700 text-white hover:bg-sky-800 transition-colors min-h-[44px]"
        >
          Check Answers
        </button>
        <button
          type="button"
          onClick={handleResetPractice}
          className="px-4 py-2.5 text-sm font-medium rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors min-h-[44px]"
        >
          Try Again
        </button>
      </div>

      <FeedbackBanner
        feedback={feedback}
        onTryAgain={() => setFeedback({ status: 'idle', title: '', message: '' })}
        onReset={handleResetPractice}
      />
    </div>
  );
};
