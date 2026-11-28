import React from 'react';
import { DiagramId } from '../data/diagramActivitiesData';

export type SlotVisualState = 'idle' | 'selected' | 'correct' | 'incorrect' | 'highlight';

interface DiagramIllustrationProps {
  diagramId: DiagramId;
  slotStates: Record<number, SlotVisualState>;
  placedLabels: Record<number, string>;
  onSlotClick?: (num: number) => void;
  onDropLabel?: (num: number, label: string) => void;
}

function getBoxStyle(state: SlotVisualState) {
  switch (state) {
    case 'correct':
      return {
        fill: '#ECFDF5',
        stroke: '#059669',
        badgeFill: '#059669',
        textFill: '#065F46',
      };
    case 'incorrect':
      return {
        fill: '#FFF1F2',
        stroke: '#E11D48',
        badgeFill: '#E11D48',
        textFill: '#9F1239',
      };
    case 'selected':
    case 'highlight':
      return {
        fill: '#E0F2FE',
        stroke: '#0284C7',
        badgeFill: '#0284C7',
        textFill: '#0C4A6E',
      };
    default:
      return {
        fill: '#FFFFFF',
        stroke: '#94A3B8',
        badgeFill: '#334155',
        textFill: '#334155',
      };
  }
}

const CalloutPill: React.FC<{
  x: number;
  y: number;
  w?: number;
  num: number;
  label: string;
  state: SlotVisualState;
  onClick?: (num: number) => void;
  onDropLabel?: (num: number, label: string) => void;
}> = ({ x, y, w = 152, num, label, state, onClick, onDropLabel }) => {
  const st = getBoxStyle(state);
  const display = label ? (label.length > 18 ? label.slice(0, 17) + '…' : label) : `Label #${num}`;
  const statusGlyph =
    state === 'correct' ? '✓ ' : state === 'incorrect' ? '✕ ' : '';

  return (
    <g
      onClick={() => onClick?.(num)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const dropped = e.dataTransfer.getData('text/plain');
        if (dropped) onDropLabel?.(num, dropped);
      }}
      className="cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label={`Diagram label ${num}: ${label || 'Blank'}`}
    >
      <rect
        x={x}
        y={y}
        width={w}
        height={32}
        rx={7}
        fill={st.fill}
        stroke={st.stroke}
        strokeWidth={2}
        strokeDasharray={label ? undefined : '4 3'}
      />
      <circle cx={x + 16} cy={y + 16} r={10} fill={st.badgeFill} />
      <text
        x={x + 16}
        y={y + 20}
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill="#FFFFFF"
      >
        {num}
      </text>
      <text
        x={x + 32}
        y={y + 20}
        fontSize="11"
        fontWeight="600"
        fill={st.textFill}
      >
        {statusGlyph}
        {display}
      </text>
    </g>
  );
};

export const DiagramIllustration: React.FC<DiagramIllustrationProps> = ({
  diagramId,
  slotStates,
  placedLabels,
  onSlotClick,
  onDropLabel,
}) => {
  const getState = (n: number): SlotVisualState => slotStates[n] ?? 'idle';
  const getLbl = (n: number) => placedLabels[n] ?? '';

  if (diagramId === 'fig1-1') {
    return (
      <svg
        viewBox="0 0 640 340"
        className="w-full h-auto rounded-xl bg-[#F8FAFC] border border-slate-200"
        role="img"
        aria-label="Fig 1.1 Computer System Diagram"
      >
        {/* Background plate */}
        <rect x="20" y="18" width="600" height="304" rx="12" fill="#EFF6FF" stroke="#CBD5E1" />

        {/* 1. Tower / System Unit (top-left) */}
        <rect x="55" y="72" width="84" height="140" rx="6" fill="#334155" stroke="#1E293B" strokeWidth="2" />
        <rect x="67" y="88" width="60" height="14" rx="2" fill="#64748B" />
        <rect x="67" y="108" width="60" height="10" rx="2" fill="#475569" />
        <circle cx="97" cy="152" r="8" fill="#38BDF8" />
        <line x1="115" y1="68" x2="115" y2="56" stroke="#334155" strokeWidth="1.5" />
        <CalloutPill x={42} y={24} w={156} num={1} label={getLbl(1)} state={getState(1)} onClick={onSlotClick} onDropLabel={onDropLabel} />

        {/* 2. Monitor + Printer (top-right Output Devices) */}
        {/* Monitor */}
        <rect x="220" y="80" width="166" height="108" rx="6" fill="#1E293B" />
        <rect x="230" y="90" width="146" height="84" rx="3" fill="#BAE6FD" />
        <rect x="288" y="188" width="30" height="16" fill="#64748B" />
        <rect x="266" y="204" width="74" height="8" rx="3" fill="#475569" />
        {/* Printer */}
        <rect x="425" y="122" width="146" height="68" rx="6" fill="#475569" />
        <rect x="452" y="100" width="92" height="24" rx="2" fill="#FFFFFF" stroke="#94A3B8" />
        <rect x="456" y="172" width="84" height="30" rx="2" fill="#F8FAFC" stroke="#94A3B8" />
        {/* Bracket connecting monitor & printer */}
        <path d="M 303 74 L 303 60 L 498 60 L 498 94" fill="none" stroke="#334155" strokeWidth="1.5" />
        <CalloutPill x={326} y={24} w={164} num={2} label={getLbl(2)} state={getState(2)} onClick={onSlotClick} onDropLabel={onDropLabel} />

        {/* 3. Mass Storage Device (bottom-left) */}
        <rect x="64" y="236" width="84" height="32" rx="4" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
        <line x1="72" y1="252" x2="128" y2="252" stroke="#94A3B8" strokeWidth="2" />
        <circle cx="136" cy="252" r="3" fill="#0284C7" />
        <CalloutPill x={32} y={278} w={172} num={3} label={getLbl(3)} state={getState(3)} onClick={onSlotClick} onDropLabel={onDropLabel} />

        {/* 4. Keyboard + Mouse (bottom-right Input Device) */}
        <rect x="230" y="232" width="212" height="44" rx="5" fill="#475569" stroke="#334155" />
        <rect x="240" y="240" width="192" height="28" rx="2" fill="#CBD5E1" />
        {/* Mouse */}
        <ellipse cx="496" cy="254" rx="20" ry="26" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
        <line x1="496" y1="228" x2="496" y2="250" stroke="#475569" strokeWidth="1.5" />
        <path d="M 446 254 L 468 254" stroke="#334155" strokeWidth="1.5" />
        <CalloutPill x={338} y={282} w={164} num={4} label={getLbl(4)} state={getState(4)} onClick={onSlotClick} onDropLabel={onDropLabel} />
      </svg>
    );
  }

  if (diagramId === 'fig1-2') {
    return (
      <svg
        viewBox="0 0 640 330"
        className="w-full h-auto rounded-xl bg-[#F8FAFC] border border-slate-200"
        role="img"
        aria-label="Fig 1.2 Von Neumann Architecture Diagram"
      >
        <defs>
          <marker id="vnArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#334155" />
          </marker>
        </defs>

        {/* Outer frame */}
        <rect x="18" y="16" width="604" height="298" rx="12" fill="#F1F5F9" stroke="#CBD5E1" />

        {/* Input box (left) */}
        <rect x="34" y="102" width="136" height="68" rx="8" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
        <CalloutPill x={38} y={120} w={128} num={1} label={getLbl(1)} state={getState(1)} onClick={onSlotClick} onDropLabel={onDropLabel} />

        {/* Arrow Input -> CPU */}
        <line x1="170" y1="136" x2="210" y2="136" stroke="#334155" strokeWidth="2" markerEnd="url(#vnArrow)" />

        {/* Central Processing Unit container */}
        <rect x="214" y="34" width="212" height="168" rx="10" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="1.5" />
        <text x="320" y="56" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E293B">
          Central Processing Unit
        </text>

        {/* Control Unit (2) */}
        <rect x="230" y="68" width="180" height="52" rx="6" fill="#FCE7F3" stroke="#DB2777" strokeWidth="1.5" />
        <CalloutPill x={238} y={78} w={164} num={2} label={getLbl(2)} state={getState(2)} onClick={onSlotClick} onDropLabel={onDropLabel} />

        {/* ALU (3) */}
        <rect x="230" y="132" width="180" height="54" rx="6" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
        <CalloutPill x={234} y={143} w={172} num={3} label={getLbl(3)} state={getState(3)} onClick={onSlotClick} onDropLabel={onDropLabel} />

        {/* Bidirectional arrows CPU <-> Memory */}
        <line x1="290" y1="202" x2="290" y2="236" stroke="#334155" strokeWidth="2" markerEnd="url(#vnArrow)" />
        <line x1="350" y1="238" x2="350" y2="204" stroke="#334155" strokeWidth="2" markerEnd="url(#vnArrow)" />

        {/* Memory Unit (4) */}
        <rect x="214" y="240" width="212" height="56" rx="8" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
        <CalloutPill x={236} y={252} w={168} num={4} label={getLbl(4)} state={getState(4)} onClick={onSlotClick} onDropLabel={onDropLabel} />

        {/* Arrow CPU -> Output */}
        <line x1="426" y1="136" x2="466" y2="136" stroke="#334155" strokeWidth="2" markerEnd="url(#vnArrow)" />

        {/* Output box (right) */}
        <rect x="470" y="102" width="136" height="68" rx="8" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
        <CalloutPill x={474} y={120} w={128} num={5} label={getLbl(5)} state={getState(5)} onClick={onSlotClick} onDropLabel={onDropLabel} />
      </svg>
    );
  }

  if (diagramId === 'fig1-5-ladder') {
    return (
      <svg
        viewBox="0 0 640 310"
        className="w-full h-auto rounded-xl bg-[#F8FAFC] border border-slate-200"
        role="img"
        aria-label="Fig 1.5 Decimal to Hexadecimal Division Ladder"
      >
        <defs>
          <marker id="upArrow" markerWidth="8" markerHeight="8" refX="4" refY="2" orient="auto">
            <path d="M0,8 L4,0 L8,8 Z" fill="#0284C7" />
          </marker>
        </defs>
        <rect x="20" y="18" width="600" height="274" rx="12" fill="#FFFFFF" stroke="#CBD5E1" />

        {/* Division grid lines matching Fig 1.5 */}
        <line x1="150" y1="54" x2="150" y2="246" stroke="#1E293B" strokeWidth="2" />
        <line x1="110" y1="96" x2="290" y2="96" stroke="#1E293B" strokeWidth="1.5" />
        <line x1="110" y1="146" x2="290" y2="146" stroke="#1E293B" strokeWidth="1.5" />
        <line x1="110" y1="196" x2="290" y2="196" stroke="#1E293B" strokeWidth="1.5" />

        {/* Numbers in ladder */}
        <text x="128" y="82" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0F172A">16</text>
        <text x="195" y="82" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0F172A">2297</text>

        <text x="128" y="128" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0F172A">16</text>
        <text x="180" y="128" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0F172A">143</text>
        <text x="236" y="128" textAnchor="middle" fontSize="16" fontWeight="600" fill="#475569">— 9  →  9</text>

        <text x="128" y="178" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0F172A">16</text>
        <text x="180" y="178" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0F172A">8</text>
        <text x="236" y="178" textAnchor="middle" fontSize="16" fontWeight="600" fill="#475569">— 15 →  F</text>

        <text x="180" y="228" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0F172A">0</text>
        <text x="236" y="228" textAnchor="middle" fontSize="16" fontWeight="600" fill="#475569">— 8  →  8</text>

        {/* Upward reading arrow */}
        <line x1="316" y1="234" x2="316" y2="108" stroke="#0284C7" strokeWidth="3" markerEnd="url(#upArrow)" />

        {/* Pointer lines to callouts */}
        <line x1="108" y1="76" x2="80" y2="54" stroke="#64748B" strokeDasharray="3 3" />
        <CalloutPill x={34} y={26} w={172} num={1} label={getLbl(1)} state={getState(1)} onClick={onSlotClick} onDropLabel={onDropLabel} />

        <line x1="205" y1="122" x2="364" y2="70" stroke="#64748B" strokeDasharray="3 3" />
        <CalloutPill x={364} y={52} w={216} num={2} label={getLbl(2)} state={getState(2)} onClick={onSlotClick} onDropLabel={onDropLabel} />

        <line x1="286" y1="172" x2="364" y2="140" stroke="#64748B" strokeDasharray="3 3" />
        <CalloutPill x={364} y={122} w={232} num={3} label={getLbl(3)} state={getState(3)} onClick={onSlotClick} onDropLabel={onDropLabel} />

        <line x1="320" y1="210" x2="364" y2="210" stroke="#64748B" strokeDasharray="3 3" />
        <CalloutPill x={364} y={194} w={232} num={4} label={getLbl(4)} state={getState(4)} onClick={onSlotClick} onDropLabel={onDropLabel} />
      </svg>
    );
  }

  // Simplified Educational Illustration for Chapter 2 Page 39
  return (
    <svg
      viewBox="0 0 640 330"
      className="w-full h-auto rounded-xl bg-[#F8FAFC] border border-slate-200"
      role="img"
      aria-label="Simplified Educational Illustration of Importance of Troubleshooting Page 39"
    >
      <rect x="18" y="16" width="604" height="298" rx="12" fill="#F8FAFC" stroke="#CBD5E1" />

      {/* Connecting spokes */}
      {[
        [115, 76],
        [525, 76],
        [115, 165],
        [525, 165],
        [115, 254],
        [525, 254],
      ].map(([tx, ty], idx) => (
        <line
          key={idx}
          x1={320}
          y1={165}
          x2={tx}
          y2={ty}
          stroke="#94A3B8"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
      ))}

      {/* Central Computing System Hub */}
      <rect x="242" y="125" width="156" height="80" rx="12" fill="#0369A1" />
      <text x="320" y="160" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
        Computing System
      </text>
      <text x="320" y="179" textAnchor="middle" fontSize="11" fill="#E0F2FE">
        Smooth &amp; Secure Operation
      </text>

      {/* 6 Numbered Pillar Callouts */}
      <CalloutPill x={32} y={58} w={196} num={1} label={getLbl(1)} state={getState(1)} onClick={onSlotClick} onDropLabel={onDropLabel} />
      <CalloutPill x={412} y={58} w={196} num={2} label={getLbl(2)} state={getState(2)} onClick={onSlotClick} onDropLabel={onDropLabel} />
      <CalloutPill x={32} y={149} w={196} num={3} label={getLbl(3)} state={getState(3)} onClick={onSlotClick} onDropLabel={onDropLabel} />
      <CalloutPill x={412} y={149} w={196} num={4} label={getLbl(4)} state={getState(4)} onClick={onSlotClick} onDropLabel={onDropLabel} />
      <CalloutPill x={32} y={240} w={196} num={5} label={getLbl(5)} state={getState(5)} onClick={onSlotClick} onDropLabel={onDropLabel} />
      <CalloutPill x={412} y={240} w={196} num={6} label={getLbl(6)} state={getState(6)} onClick={onSlotClick} onDropLabel={onDropLabel} />
    </svg>
  );
};
