import React, { useState } from 'react';
import {
  ArrowRight,
  Cpu,
  HardDrive,
  Keyboard,
  Monitor,
  Play,
  Pause,
  StepForward,
} from 'lucide-react';
import { FeedbackState, SimMode } from '../../types/simulation';
import { FeedbackBanner } from '../FeedbackBanner';

interface Sim1Props {
  mode: SimMode;
  resetSignal: number;
}

const IPO_SCENARIOS = [
  {
    id: 'school-marks',
    title: 'School Exam Marks (Data → Information)',
    environment: 'Teacher and students in a school',
    rawData: 'Raw test numbers: 85, 78, 92, 75',
    steps: [
      {
        stage: 'Input',
        component: 'Input Device (Keyboard / Mouse)',
        detail:
          'Raw exam marks (85, 78, 92, 75) are entered into the computer using a keyboard and mouse.',
      },
      {
        stage: 'Process',
        component: 'System Unit (CPU & Memory)',
        detail:
          'The System Unit processes the raw data—adding scores and finding the percentage/grade—communicating with Mass Storage if needed.',
      },
      {
        stage: 'Output',
        component: 'Output Devices (Monitor / Printer)',
        detail:
          'Useful Information (a complete Student Report Card showing Total: 330, Average: 82.5%) is displayed on the monitor or printed.',
      },
    ],
  },
  {
    id: 'thermostat',
    title: 'Thermostat Temperature System (Simple System)',
    environment: 'Room air temperature outside the thermostat',
    rawData: 'Current room temperature reading: 32°C',
    steps: [
      {
        stage: 'Input',
        component: 'Temperature Sensor (Input)',
        detail:
          'The thermostat senses external room temperature (32°C) from its environment.',
      },
      {
        stage: 'Process',
        component: 'Controller (Process)',
        detail:
          'Compares 32°C against the target setting (24°C) to decide whether cooling is needed.',
      },
      {
        stage: 'Output',
        component: 'Cooling Switch Signal (Output)',
        detail:
          'Sends a signal to turn the cooling unit ON so the system achieves its objective: regulating temperature.',
      },
    ],
  },
];

const FIG1_COMPONENTS = [
  {
    id: 'system-unit',
    label: 'System Unit',
    role: 'Houses the main processing components that coordinate tasks, process raw data, and communicate with input, output, and storage devices.',
  },
  {
    id: 'input-device',
    label: 'Input Device',
    role: 'Allows users to enter data and instructions from the environment into the computer (e.g., keyboard and mouse in Fig 1.1).',
  },
  {
    id: 'output-devices',
    label: 'Output Devices',
    role: 'Present processed, useful information back to the user (e.g., monitor screen and printer in Fig 1.1).',
  },
  {
    id: 'mass-storage',
    label: 'Mass Storage Device',
    role: 'Stores data and programs permanently so the system can save and retrieve information whenever needed.',
  },
];

const LABEL_OPTIONS = [
  'System Unit',
  'Input Device',
  'Output Devices',
  'Mass Storage Device',
];

export const Sim1SystemIPO: React.FC<Sim1Props> = ({ mode, resetSignal }) => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedPart, setSelectedPart] = useState<string>('system-unit');

  // Practice state
  const [selectedChip, setSelectedChip] = useState<string | null>(null);
  const [slotLabels, setSlotLabels] = useState<Record<string, string>>({
    'system-unit': '',
    'input-device': '',
    'output-devices': '',
    'mass-storage': '',
  });
  const [ipoChoice, setIpoChoice] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState>({
    status: 'idle',
    title: '',
    message: '',
  });

  React.useEffect(() => {
    setActiveStep(0);
    setIsPlaying(false);
    setSelectedPart('system-unit');
    setSelectedChip(null);
    setSlotLabels({
      'system-unit': '',
      'input-device': '',
      'output-devices': '',
      'mass-storage': '',
    });
    setIpoChoice('');
    setFeedback({ status: 'idle', title: '', message: '' });
  }, [resetSignal, mode]);

  React.useEffect(() => {
    if (!isPlaying || mode !== 'guided') return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= 2) {
          setIsPlaying(false);
          return 2;
        }
        return prev + 1;
      });
    }, 1500);
    return () => window.clearInterval(timer);
  }, [isPlaying, mode]);

  const scenario = IPO_SCENARIOS[scenarioIdx];
  const activePartInfo =
    FIG1_COMPONENTS.find((c) => c.id === selectedPart) ?? FIG1_COMPONENTS[0];

  const handleAssignSlot = (slotId: string, label: string) => {
    if (!label) return;
    setSlotLabels((prev) => {
      const updated = { ...prev };
      // Remove label if previously assigned elsewhere
      Object.keys(updated).forEach((k) => {
        if (updated[k] === label) updated[k] = '';
      });
      updated[slotId] = label;
      return updated;
    });
    setSelectedChip(null);
    setFeedback({ status: 'idle', title: '', message: '' });
  };

  const handleCheckPractice = () => {
    const expected: Record<string, string> = {
      'system-unit': 'System Unit',
      'input-device': 'Input Device',
      'output-devices': 'Output Devices',
      'mass-storage': 'Mass Storage Device',
    };
    const allPlaced = Object.values(slotLabels).every((v) => v !== '');
    if (!allPlaced || !ipoChoice) {
      setFeedback({
        status: 'incorrect',
        title: 'Incomplete Activity',
        message:
          'Please place all 4 labels onto the Fig 1.1 diagram and select the correct Data-to-Information answer.',
      });
      return;
    }

    const wrongSlots = Object.keys(expected).filter(
      (k) => slotLabels[k] !== expected[k]
    );
    const ipoCorrect = ipoChoice === 'information';

    if (wrongSlots.length === 0 && ipoCorrect) {
      setFeedback({
        status: 'correct',
        title: 'All Components & Concepts Verified!',
        message:
          'You accurately labeled Fig 1.1 (System Unit, Input Device, Output Devices, Mass Storage Device) and identified that processed data becomes useful Information.',
      });
    } else {
      setFeedback({
        status: 'incorrect',
        title: `${wrongSlots.length} diagram label(s) or concept answer need review`,
        message:
          'Remember: Keyboard & Mouse are Input Devices, Monitor & Printer are Output Devices, the main tower is the System Unit, and processed data becomes useful Information.',
      });
    }
  };

  const handleTryAgain = () => {
    setFeedback({ status: 'idle', title: '', message: '' });
  };

  const handleLocalReset = () => {
    setActiveStep(0);
    setIsPlaying(false);
    setSelectedChip(null);
    setSlotLabels({
      'system-unit': '',
      'input-device': '',
      'output-devices': '',
      'mass-storage': '',
    });
    setIpoChoice('');
    setFeedback({ status: 'idle', title: '', message: '' });
  };

  if (mode === 'guided') {
    return (
      <div className="space-y-6">
        {/* Part 1: Interactive IPO Pipeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Interactive Input → Process → Output Sequence
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Environment: {scenario.environment} · Raw Input: {scenario.rawData}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {IPO_SCENARIOS.map((sc, idx) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => {
                      setScenarioIdx(idx);
                      setActiveStep(0);
                      setIsPlaying(false);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap min-h-[36px] ${
                      scenarioIdx === idx
                        ? 'bg-sky-700 text-white border-sky-700'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {idx === 0 ? 'Computer Marks' : 'Thermostat'}
                  </button>
                ))}
              </div>
            </div>

            {/* Pipeline Nodes */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 items-center">
              {scenario.steps.map((step, index) => {
                const isActive = activeStep === index;
                const isDone = activeStep > index;
                return (
                  <React.Fragment key={step.stage}>
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setActiveStep(index);
                      }}
                      className={`text-left p-4 rounded-xl border transition-all min-h-[112px] flex flex-col justify-between ${
                        isActive
                          ? 'bg-sky-50 border-sky-600 ring-2 ring-sky-200'
                          : isDone
                          ? 'bg-emerald-50/70 border-emerald-300'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="text-xs font-semibold text-slate-500">
                        Step {index + 1} · {step.stage}
                      </span>
                      <span className="text-sm font-bold text-slate-900 mt-1">
                        {step.component}
                      </span>
                      <span className="text-xs font-medium text-sky-700 mt-2">
                        {isActive ? 'Active Stage' : isDone ? 'Completed' : 'Click to inspect'}
                      </span>
                    </button>
                    {index < 2 && (
                      <div className="hidden sm:flex justify-center">
                        <ArrowRight
                          className={`w-5 h-5 ${
                            activeStep > index ? 'text-emerald-600' : 'text-slate-300'
                          }`}
                        />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Playback Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (activeStep === 2) setActiveStep(0);
                    setIsPlaying((p) => !p);
                  }}
                  className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-sky-700 text-white hover:bg-sky-800 transition-colors flex items-center gap-1.5 min-h-[40px]"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? 'Pause' : 'Play Sequence'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveStep((prev) => (prev + 1) % 3);
                  }}
                  className="px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors flex items-center gap-1.5 min-h-[40px]"
                >
                  <StepForward className="w-4 h-4" />
                  <span>Step Forward</span>
                </button>
              </div>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                Stage {activeStep + 1} of 3
              </span>
            </div>
          </div>

          {/* Explanation Deck */}
          <div className="lg:col-span-4 p-5 rounded-xl bg-white border border-slate-200 space-y-3">
            <p className="text-xs font-semibold text-sky-700">
              Stage {activeStep + 1}: {scenario.steps[activeStep].stage}
            </p>
            <h4 className="text-lg font-bold text-slate-900">
              {scenario.steps[activeStep].component}
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {scenario.steps[activeStep].detail}
            </p>
            <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1.5">
              <p>
                <span className="font-semibold text-slate-900">Key Fact (p. 3): </span>
                A computer system's principal goal is to process data and provide useful information to users.
              </p>
              <p>
                <span className="font-semibold text-slate-900">Communication (p. 3): </span>
                Components exchange signals so they work together smoothly inside the environment.
              </p>
            </div>
          </div>
        </div>

        {/* Part 2: Clickable Fig 1.1 Diagram Explorer */}
        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <h3 className="text-base font-semibold text-slate-900">
              Fig 1.1 Computer System Explorer (Click Any Component)
            </h3>
            <span className="text-xs text-slate-500">Textbook p. 2 · Fig 1.1</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7 grid grid-cols-2 gap-3">
              {[
                { id: 'system-unit', icon: Cpu, label: 'System Unit' },
                { id: 'output-devices', icon: Monitor, label: 'Output Devices (Monitor / Printer)' },
                { id: 'mass-storage', icon: HardDrive, label: 'Mass Storage Device' },
                { id: 'input-device', icon: Keyboard, label: 'Input Device (Keyboard / Mouse)' },
              ].map((item) => {
                const Icon = item.icon;
                const active = selectedPart === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedPart(item.id)}
                    className={`p-4 rounded-xl border text-left transition-all min-h-[92px] flex flex-col justify-between ${
                      active
                        ? 'bg-sky-50 border-sky-600 ring-2 ring-sky-200'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${active ? 'text-sky-700' : 'text-slate-500'}`} />
                    <span className="text-sm font-semibold text-slate-900 mt-2">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 p-4 rounded-xl bg-white border border-slate-200 space-y-2">
              <p className="text-xs font-semibold text-emerald-700">Selected Component</p>
              <h4 className="text-base font-bold text-slate-900">{activePartInfo.label}</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{activePartInfo.role}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Independent Practice Mode
  const usedLabels = new Set(Object.values(slotLabels).filter(Boolean));

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-700">
        <span className="font-semibold text-slate-900">Instructions: </span>
        Drag each label onto the matching computer component box below (or tap a label, then tap a box on touch screens). Then answer the Data-to-Information question.
      </div>

      {/* Draggable / Tappable Label Chips */}
      <div className="flex flex-wrap gap-2.5" aria-label="Component labels">
        {LABEL_OPTIONS.map((label) => {
          const isUsed = usedLabels.has(label);
          const isSelected = selectedChip === label;
          return (
            <button
              key={label}
              type="button"
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', label)}
              onClick={() => setSelectedChip(isSelected ? null : label)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-all min-h-[44px] cursor-grab active:cursor-grabbing ${
                isSelected
                  ? 'bg-sky-700 text-white border-sky-700 ring-2 ring-sky-200'
                  : isUsed
                  ? 'bg-slate-100 text-slate-400 border-slate-200'
                  : 'bg-white text-slate-800 border-slate-300 hover:border-sky-500'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Drop Zones matching Fig 1.1 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          {
            id: 'system-unit',
            hint: 'Main computer tower housing CPU and memory',
            icon: Cpu,
          },
          {
            id: 'output-devices',
            hint: 'Monitor and Printer showing results to the user',
            icon: Monitor,
          },
          {
            id: 'mass-storage',
            hint: 'External or internal drive storing files permanently',
            icon: HardDrive,
          },
          {
            id: 'input-device',
            hint: 'Keyboard and Mouse used to enter data',
            icon: Keyboard,
          },
        ].map((zone) => {
          const Icon = zone.icon;
          const assigned = slotLabels[zone.id];
          return (
            <div
              key={zone.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const dropped = e.dataTransfer.getData('text/plain');
                handleAssignSlot(zone.id, dropped);
              }}
              onClick={() => {
                if (selectedChip) {
                  handleAssignSlot(zone.id, selectedChip);
                } else if (assigned) {
                  setSlotLabels((prev) => ({ ...prev, [zone.id]: '' }));
                }
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && selectedChip) {
                  e.preventDefault();
                  handleAssignSlot(zone.id, selectedChip);
                }
              }}
              className={`p-4 rounded-xl border-2 border-dashed transition-colors min-h-[112px] flex flex-col justify-between cursor-pointer ${
                assigned
                  ? 'bg-sky-50/70 border-sky-400'
                  : selectedChip
                  ? 'bg-white border-sky-500 hover:bg-sky-50/40'
                  : 'bg-slate-50 border-slate-300 hover:border-slate-400'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Icon className="w-5 h-5 text-slate-600 shrink-0" />
                  <p className="text-xs sm:text-sm text-slate-600">{zone.hint}</p>
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-200/80 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Placed Label:</span>
                <span
                  className={`text-sm font-bold ${
                    assigned ? 'text-sky-800' : 'text-slate-400'
                  }`}
                >
                  {assigned || 'Drop or tap here'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Data to Information Question */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
        <p className="text-sm font-semibold text-slate-900">
          When a computer processes raw exam scores (85, 78, 92) into a sorted grade report for the principal, what is the principal goal achieved?
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            { id: 'raw', text: 'Creating unorganized raw data' },
            { id: 'information', text: 'Providing useful information to users' },
            { id: 'environment', text: 'Replacing the external environment' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setIpoChoice(opt.id);
                setFeedback({ status: 'idle', title: '', message: '' });
              }}
              className={`p-3 text-left text-xs sm:text-sm rounded-lg border transition-colors min-h-[44px] ${
                ipoChoice === opt.id
                  ? 'bg-sky-700 text-white border-sky-700 font-semibold'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              {opt.text}
            </button>
          ))}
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
          onClick={handleLocalReset}
          className="px-4 py-2.5 text-sm font-medium rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors min-h-[44px]"
        >
          Try Again
        </button>
      </div>

      <FeedbackBanner
        feedback={feedback}
        onTryAgain={handleTryAgain}
        onReset={handleLocalReset}
      />
    </div>
  );
};
