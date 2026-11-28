import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Pause, Play, StepForward } from 'lucide-react';
import { FeedbackState, SimMode } from '../../types/simulation';
import { FeedbackBanner } from '../FeedbackBanner';

interface Sim3Props {
  mode: SimMode;
  resetSignal: number;
}

const CYCLE_STAGES = [
  {
    id: 'fetching',
    step: 1,
    name: 'Fetching',
    components: 'Memory, CPU, Program Counter (PC), Instruction Register (IR)',
    activeBlocks: ['memory', 'cu', 'bus-addr', 'bus-data'],
    description:
      'The Program Counter (PC) holds the memory address of the next instruction (e.g., Add 2 + 2). The CPU retrieves the instruction from Memory via the System Bus and places it into the Instruction Register (IR).',
    pcValue: '0x01 → 0x02',
    irValue: 'ADD 2, 2',
  },
  {
    id: 'decoding',
    step: 2,
    name: 'Decoding',
    components: 'Control Unit (CU)',
    activeBlocks: ['cu', 'bus-ctrl'],
    description:
      'The Control Unit (CU) decodes the opcode (operation code) inside the Instruction Register (IR) to determine the required procedure ("ADD") and locate the data.',
    pcValue: '0x02',
    irValue: 'Opcode: ADD',
  },
  {
    id: 'execution',
    step: 3,
    name: 'Execution',
    components: 'Arithmetic Logic Unit (ALU), Control Unit (CU)',
    activeBlocks: ['alu', 'cu', 'bus-ctrl'],
    description:
      'The Arithmetic Logic Unit (ALU) performs the mathematical calculation (2 + 2 = 4), while the Control Unit (CU) governs data transmission.',
    pcValue: '0x02',
    irValue: 'ALU: 2 + 2 = 4',
  },
  {
    id: 'storing',
    step: 4,
    name: 'Storing',
    components: 'Memory and Output Device',
    activeBlocks: ['memory', 'output', 'bus-data'],
    description:
      'The outcome (4) is either written back to a designated location in Memory or transmitted to an Output Device such as a monitor display.',
    pcValue: '0x02',
    irValue: 'Result: 4 → Display',
  },
];

const COMPONENT_DETAILS: Record<string, { title: string; detail: string }> = {
  input: {
    title: 'Input Devices',
    detail:
      'Enable users to enter data and instructions into the computer system (e.g., keyboard, mouse, microphone).',
  },
  memory: {
    title: 'Memory Unit (Single Store)',
    detail:
      'Contains both input data and program instructions required for CPU processing (key characteristic of Von Neumann architecture). Example: loading programs into RAM for faster execution.',
  },
  cu: {
    title: 'Control Unit (CU)',
    detail:
      'Governs CPU activities by instructing the ALU and memory, decodes instruction opcodes, and ensures timely execution.',
  },
  alu: {
    title: 'Arithmetic / Logic Unit (ALU)',
    detail:
      'Performs mathematical computations (like 2 + 2) and logical operations inside the CPU.',
  },
  output: {
    title: 'Output Devices',
    detail:
      'Present or communicate the outcomes of executed tasks (e.g., monitor and printer).',
  },
  'bus-data': {
    title: 'Data Bus (Part of System Bus)',
    detail: 'Transports actual data between internal computer components.',
  },
  'bus-addr': {
    title: 'Address Bus (Part of System Bus)',
    detail: 'Maintains data destination (memory address) information.',
  },
  'bus-ctrl': {
    title: 'Control Bus (Part of System Bus)',
    detail: 'Transports electrical control signals to coordinate operations.',
  },
};

const CORRECT_ORDER = ['Fetching', 'Decoding', 'Execution', 'Storing'];

export const Sim3VonNeumann: React.FC<Sim3Props> = ({ mode, resetSignal }) => {
  const [stageIdx, setStageIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [inspectedId, setInspectedId] = useState<string>('cu');

  // Practice state
  const [orderList, setOrderList] = useState<string[]>([
    'Storing',
    'Fetching',
    'Execution',
    'Decoding',
  ]);
  const [selectedOrderStage, setSelectedOrderStage] = useState<number | null>(null);
  const [busAnswer, setBusAnswer] = useState('');
  const [singleMemAnswer, setSingleMemAnswer] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState>({
    status: 'idle',
    title: '',
    message: '',
  });

  React.useEffect(() => {
    setStageIdx(0);
    setIsPlaying(false);
    setInspectedId('cu');
    setOrderList(['Storing', 'Fetching', 'Execution', 'Decoding']);
    setSelectedOrderStage(null);
    setBusAnswer('');
    setSingleMemAnswer('');
    setFeedback({ status: 'idle', title: '', message: '' });
  }, [resetSignal, mode]);

  React.useEffect(() => {
    if (!isPlaying || mode !== 'guided') return;
    const timer = window.setInterval(() => {
      setStageIdx((prev) => {
        if (prev >= 3) {
          setIsPlaying(false);
          return 3;
        }
        return prev + 1;
      });
    }, 1800);
    return () => window.clearInterval(timer);
  }, [isPlaying, mode]);

  const activeStage = CYCLE_STAGES[stageIdx];
  const isHighlighted = (id: string) => activeStage.activeBlocks.includes(id);

  const swapOrder = (idxA: number, idxB: number) => {
    setOrderList((prev) => {
      const next = [...prev];
      const temp = next[idxA];
      next[idxA] = next[idxB];
      next[idxB] = temp;
      return next;
    });
    setFeedback({ status: 'idle', title: '', message: '' });
  };

  const handleCheckPractice = () => {
    const orderOk = orderList.every((v, i) => v === CORRECT_ORDER[i]);
    const busOk = busAnswer === 'address';
    const memOk = singleMemAnswer === 'single';

    if (!busAnswer || !singleMemAnswer) {
      setFeedback({
        status: 'incorrect',
        title: 'Complete All Practice Steps',
        message: 'Arrange the 4 cycle stages and answer both questions below.',
      });
      return;
    }

    if (orderOk && busOk && memOk) {
      setFeedback({
        status: 'correct',
        title: 'Von Neumann Cycle & Architecture Mastered!',
        message:
          'Correct order: Fetching → Decoding → Execution → Storing. The Address Bus holds destination addresses, and Von Neumann uses a single memory store for both instructions and data.',
      });
    } else {
      setFeedback({
        status: 'incorrect',
        title: 'Review Cycle Order or Bus/Memory Answer',
        message:
          'Hint: First Fetch (PC/IR), then Decode (CU), then Execute (ALU), then Store. The Address Bus maintains destination info, and Von Neumann uses one single memory.',
      });
    }
  };

  const handleResetPractice = () => {
    setOrderList(['Storing', 'Fetching', 'Execution', 'Decoding']);
    setSelectedOrderStage(null);
    setBusAnswer('');
    setSingleMemAnswer('');
    setFeedback({ status: 'idle', title: '', message: '' });
  };

  if (mode === 'guided') {
    const inspected = COMPONENT_DETAILS[inspectedId] ?? COMPONENT_DETAILS.cu;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Architecture Diagram (Fig 1.2) */}
        <div className="lg:col-span-7 p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-slate-900">
              Fig 1.2 Von Neumann Architecture (2 + 2 Calculator Trace)
            </h3>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              Stage {activeStage.step}/4: {activeStage.name}
            </span>
          </div>

          {/* Clickable Diagram Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            {/* Input */}
            <button
              type="button"
              onClick={() => setInspectedId('input')}
              className={`sm:col-span-3 p-3.5 rounded-xl border text-center transition-all min-h-[88px] ${
                inspectedId === 'input'
                  ? 'ring-2 ring-sky-300 border-sky-600 bg-sky-50'
                  : 'bg-white border-slate-300 hover:border-sky-400'
              }`}
            >
              <span className="block text-xs font-semibold text-slate-500">Input</span>
              <span className="block text-sm font-bold text-slate-900 mt-1">Input Device</span>
            </button>

            {/* Center CPU + Memory */}
            <div className="sm:col-span-6 space-y-3">
              <div className="p-3.5 rounded-xl bg-white border border-slate-300 space-y-2.5">
                <p className="text-xs font-bold text-center text-slate-700">
                  Central Processing Unit (CPU)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setInspectedId('cu')}
                    className={`p-2.5 rounded-lg border text-center transition-all min-h-[60px] ${
                      isHighlighted('cu')
                        ? 'bg-sky-50 border-sky-600 ring-2 ring-sky-200'
                        : 'bg-slate-50 border-slate-200 hover:border-sky-400'
                    }`}
                  >
                    <span className="block text-xs font-bold text-slate-900">Control Unit</span>
                    <span className="block text-[11px] text-slate-500">(CU)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setInspectedId('alu')}
                    className={`p-2.5 rounded-lg border text-center transition-all min-h-[60px] ${
                      isHighlighted('alu')
                        ? 'bg-emerald-50 border-emerald-600 ring-2 ring-emerald-200'
                        : 'bg-slate-50 border-slate-200 hover:border-sky-400'
                    }`}
                  >
                    <span className="block text-xs font-bold text-slate-900">Arithmetic/Logic</span>
                    <span className="block text-[11px] text-slate-500">(ALU)</span>
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] font-mono text-slate-700 tabular-nums">
                  <div className="px-2 py-1 rounded bg-slate-100 text-center">
                    PC: {activeStage.pcValue}
                  </div>
                  <div className="px-2 py-1 rounded bg-slate-100 text-center truncate">
                    IR: {activeStage.irValue}
                  </div>
                </div>
              </div>

              {/* System Bus Strip */}
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'bus-data', label: 'Data Bus' },
                  { id: 'bus-addr', label: 'Address Bus' },
                  { id: 'bus-ctrl', label: 'Control Bus' },
                ].map((bus) => (
                  <button
                    key={bus.id}
                    type="button"
                    onClick={() => setInspectedId(bus.id)}
                    className={`py-2 px-1.5 rounded-lg border text-[11px] font-semibold transition-all flex items-center justify-center gap-1 min-h-[38px] ${
                      isHighlighted(bus.id)
                        ? 'bg-amber-50 border-amber-500 text-amber-900 ring-1 ring-amber-300'
                        : 'bg-white border-slate-300 text-slate-700 hover:border-sky-400'
                    }`}
                  >
                    <ArrowUp className="w-3 h-3 shrink-0" />
                    <ArrowDown className="w-3 h-3 shrink-0" />
                    <span className="truncate">{bus.label}</span>
                  </button>
                ))}
              </div>

              {/* Memory Unit */}
              <button
                type="button"
                onClick={() => setInspectedId('memory')}
                className={`w-full p-3.5 rounded-xl border text-center transition-all min-h-[68px] ${
                  isHighlighted('memory')
                    ? 'bg-sky-50 border-sky-600 ring-2 ring-sky-200'
                    : 'bg-white border-slate-300 hover:border-sky-400'
                }`}
              >
                <span className="block text-sm font-bold text-slate-900">Memory Unit</span>
                <span className="block text-xs text-slate-500">
                  Stores both Instructions &amp; Data
                </span>
              </button>
            </div>

            {/* Output */}
            <button
              type="button"
              onClick={() => setInspectedId('output')}
              className={`sm:col-span-3 p-3.5 rounded-xl border text-center transition-all min-h-[88px] ${
                isHighlighted('output')
                  ? 'bg-emerald-50 border-emerald-600 ring-2 ring-emerald-200'
                  : inspectedId === 'output'
                  ? 'ring-2 ring-sky-300 border-sky-600 bg-sky-50'
                  : 'bg-white border-slate-300 hover:border-sky-400'
              }`}
            >
              <span className="block text-xs font-semibold text-slate-500">Output</span>
              <span className="block text-sm font-bold text-slate-900 mt-1">Output Device</span>
            </button>
          </div>

          {/* Stage Selector & Playback */}
          <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {CYCLE_STAGES.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setStageIdx(idx);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md border min-h-[36px] ${
                    stageIdx === idx
                      ? 'bg-sky-700 text-white border-sky-700'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {st.step}. {st.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (stageIdx === 3) setStageIdx(0);
                  setIsPlaying((p) => !p);
                }}
                className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-sky-700 text-white hover:bg-sky-800 flex items-center gap-1.5 min-h-[38px]"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play Cycle'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStageIdx((p) => (p + 1) % 4);
                }}
                className="px-3 py-2 text-xs font-medium rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 flex items-center gap-1 min-h-[38px]"
              >
                <StepForward className="w-3.5 h-3.5" />
                <span>Step</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Active Cycle Explanation + Component Inspector */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-2.5">
            <p className="text-xs font-semibold text-sky-700">
              Active Stage {activeStage.step}: {activeStage.name}
            </p>
            <p className="text-xs text-slate-500">
              <span className="font-semibold text-slate-700">Comprising Components: </span>
              {activeStage.components}
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">{activeStage.description}</p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <p className="text-xs font-semibold text-emerald-700">
              Component Inspector (Click any block on the diagram)
            </p>
            <h4 className="text-base font-bold text-slate-900">{inspected.title}</h4>
            <p className="text-sm text-slate-600 leading-relaxed">{inspected.detail}</p>
          </div>
        </div>
      </div>
    );
  }

  // Practice Mode
  return (
    <div className="space-y-6">
      {/* Task 1: Sequence the 4 stages */}
      <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
        <h3 className="text-sm sm:text-base font-semibold text-slate-900">
          1. Arrange the 4 CPU Instruction Cycle Stages in Exact Order
        </h3>
        <p className="text-xs text-slate-600">
          Drag a stage card onto another to swap positions, or tap two cards to swap them.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-1">
          {orderList.map((stageName, idx) => {
            const isSelected = selectedOrderStage === idx;
            return (
              <button
                key={stageName}
                type="button"
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', String(idx))}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const from = Number(e.dataTransfer.getData('text/plain'));
                  if (!Number.isNaN(from) && from !== idx) swapOrder(from, idx);
                }}
                onClick={() => {
                  if (selectedOrderStage === null) {
                    setSelectedOrderStage(idx);
                  } else {
                    if (selectedOrderStage !== idx) swapOrder(selectedOrderStage, idx);
                    setSelectedOrderStage(null);
                  }
                }}
                className={`p-4 rounded-xl border text-left transition-all min-h-[76px] cursor-grab ${
                  isSelected
                    ? 'bg-sky-700 text-white border-sky-700 ring-2 ring-sky-200'
                    : 'bg-white text-slate-900 border-slate-300 hover:border-sky-500'
                }`}
              >
                <span
                  className={`text-xs font-mono ${
                    isSelected ? 'text-sky-100' : 'text-slate-500'
                  }`}
                >
                  Position {idx + 1}
                </span>
                <span className="block text-sm font-bold mt-1">{stageName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Task 2 & 3: Bus & Architecture Questions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5">
          <p className="text-sm font-semibold text-slate-900">
            2. Which part of the System Bus maintains data destination information?
          </p>
          <div className="space-y-2">
            {[
              { id: 'data', label: 'Data Bus' },
              { id: 'address', label: 'Address Bus' },
              { id: 'control', label: 'Control Bus' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setBusAnswer(opt.id);
                  setFeedback({ status: 'idle', title: '', message: '' });
                }}
                className={`w-full px-3.5 py-2.5 text-left text-sm rounded-lg border min-h-[44px] ${
                  busAnswer === opt.id
                    ? 'bg-sky-700 text-white border-sky-700 font-semibold'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5">
          <p className="text-sm font-semibold text-slate-900">
            3. What is the main characteristic of the Von Neumann architecture? (Textbook MCQ 5)
          </p>
          <div className="space-y-2">
            {[
              { id: 'separate', label: 'Separate memory for data and instructions' },
              { id: 'single', label: 'Single memory store for both program instructions and data' },
              { id: 'multi', label: 'Multiple CPUs for different tasks' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setSingleMemAnswer(opt.id);
                  setFeedback({ status: 'idle', title: '', message: '' });
                }}
                className={`w-full px-3.5 py-2.5 text-left text-sm rounded-lg border min-h-[44px] ${
                  singleMemAnswer === opt.id
                    ? 'bg-sky-700 text-white border-sky-700 font-semibold'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCheckPractice}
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
