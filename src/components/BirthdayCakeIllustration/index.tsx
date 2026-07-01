import type { BirthdayCakeIllustrationProps } from './types';

const Flower = ({ cx, cy }: { cx: number; cy: number }) => (
  <g transform={`translate(${cx} ${cy})`}>
    <circle r="5" fill="#E85D5D" />
    <circle r="3.5" fill="#FFD166" />
    <circle r="2" fill="#5CB85C" />
  </g>
);

const BorderCandle = ({ x, y, rotate = 0 }: { x: number; y: number; rotate?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
    <rect x="-3" y="0" width="6" height="14" rx="1" fill="#fff" stroke="#D64545" strokeWidth="1" />
    <line x1="-2" y1="3" x2="2" y2="7" stroke="#D64545" strokeWidth="1.5" />
    <line x1="-2" y1="9" x2="2" y2="5" stroke="#D64545" strokeWidth="1.5" />
    <ellipse cx="0" cy="-2" rx="3" ry="4" fill="#FFD166" />
    <ellipse cx="0" cy="-3" rx="1.5" ry="2.5" fill="#FF8C42" />
  </g>
);

export const BirthdayCakeIllustration = ({
  compact = false,
  detailed = false,
}: BirthdayCakeIllustrationProps) => {
  if (compact) {
    return (
      <svg width={72} height={88} viewBox="0 0 140 160" fill="none" aria-hidden>
        <ellipse cx="70" cy="148" rx="52" ry="8" fill="rgba(125,60,88,0.12)" />
        <rect x="28" y="92" width="84" height="28" rx="8" fill="#7EB6FF" />
        <rect x="38" y="68" width="64" height="24" rx="8" fill="#B57DFF" />
        <rect x="48" y="44" width="44" height="24" rx="8" fill="#FF8CB8" />
        <BorderCandle x={58} y={36} />
        <BorderCandle x={70} y={32} />
        <BorderCandle x={82} y={36} />
      </svg>
    );
  }

  if (detailed) {
    return (
      <svg
        width={220}
        height={240}
        viewBox="0 0 220 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
        style={{ transform: 'rotate(-8deg)' }}
      >
        <rect x="30" y="150" width="130" height="42" rx="10" fill="#8EC5FF" stroke="#333" strokeWidth="2.5" />
        {[45, 65, 85, 105, 125, 145].map((x) => (
          <circle key={`b-${x}`} cx={x} cy={168} r="2.5" fill="#fff" />
        ))}

        <rect x="50" y="108" width="90" height="38" rx="10" fill="#B57DFF" stroke="#333" strokeWidth="2.5" />
        {[62, 82, 102, 122].map((x) => (
          <circle key={`m-${x}`} cx={x} cy={126} r="2.5" fill="#fff" />
        ))}

        <rect x="68" y="68" width="54" height="36" rx="10" fill="#FF8CB8" stroke="#333" strokeWidth="2.5" />
        {[78, 92, 106, 120].map((x) => (
          <circle key={`t-${x}`} cx={x} cy={84} r="2.5" fill="#fff" />
        ))}

        <Flower cx={42} cy={132} />
        <Flower cx={52} cy={118} />
        <Flower cx={62} cy={104} />
        <Flower cx={72} cy={92} />
        <Flower cx={82} cy={82} />

        <BorderCandle x={78} y={58} />
        <BorderCandle x={92} y={52} />
        <BorderCandle x={106} y={58} />
        <BorderCandle x={120} y={52} />
      </svg>
    );
  }

  return (
    <svg width={140} height={160} viewBox="0 0 140 160" fill="none" aria-hidden>
      <ellipse cx="70" cy="148" rx="52" ry="8" fill="rgba(125,60,88,0.12)" />
      <rect x="28" y="92" width="84" height="28" rx="8" fill="#7EB6FF" />
      <rect x="38" y="68" width="64" height="24" rx="8" fill="#B57DFF" />
      <rect x="48" y="44" width="44" height="24" rx="8" fill="#FF8CB8" />
      <BorderCandle x={58} y={36} />
      <BorderCandle x={70} y={32} />
      <BorderCandle x={82} y={36} />
    </svg>
  );
};

export const CandleIcon = ({ rotate = 0 }: { rotate?: number }) => (
  <svg width="18" height="22" viewBox="0 0 18 22" fill="none" aria-hidden style={{ transform: `rotate(${rotate}deg)` }}>
    <rect x="6" y="6" width="6" height="14" rx="1" fill="#fff" stroke="#D64545" strokeWidth="1" />
    <line x1="7" y1="9" x2="11" y2="13" stroke="#D64545" strokeWidth="1.2" />
    <line x1="7" y1="15" x2="11" y2="11" stroke="#D64545" strokeWidth="1.2" />
    <ellipse cx="9" cy="4" rx="3" ry="4" fill="#FFD166" />
    <ellipse cx="9" cy="3" rx="1.5" ry="2.5" fill="#FF8C42" />
  </svg>
);
