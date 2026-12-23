import type { Piece } from '../lib/campaigns';

const dark = 'rgba(7, 19, 47, .22)';

/** Peças de roupa em formas simples, desenhadas num quadro de 100 × 100. */
export function Garment({ piece, color, x = 0, y = 0, size = 100 }: { piece: Piece; color: string; x?: number; y?: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 100})`} fill={color}>
      {piece === 'camisa' && <><path d="M34 8 50 17 66 8 92 24 84 48 74 43V94H26V43L16 48 8 24Z" /><path d="M50 17V94" stroke={dark} strokeWidth="3" /><path d="M34 8 50 27 66 8 50 17Z" fill="#fff" opacity=".75" />{[38, 54, 70].map((c) => <circle key={c} cx="55" cy={c} r="2.4" fill="#fff" />)}</>}
      {piece === 'blusa' && <><path d="M32 10c4 11 32 11 36 0l22 14-9 24-9-4v48H28V44l-9 4-9-24Z" />{[38, 50, 62].map((c) => <path key={c} d={`M${c} 24V90`} stroke={dark} strokeWidth="3" />)}</>}
      {piece === 'bermuda' && <><path d="M20 14h60l9 72H56L50 46 44 86H11Z" /><path d="M20 14h60l1.5 11h-63Z" fill={dark} /><path d="M50 25v21" stroke={dark} strokeWidth="3" /></>}
      {piece === 'calca' && <><path d="M28 6h44l8 90H58L50 36 42 96H20Z" /><path d="M28 6h44l1 9H27Z" fill={dark} /><path d="M50 15v21" stroke={dark} strokeWidth="3" /></>}
      {piece === 'tenis' && <><path d="M8 72V38c14 9 26 8 33-5 10 19 27 21 42 25 8 2 10 7 10 14Z" /><path d="M6 72h88v7c0 4-3 6-7 6H13c-4 0-7-2-7-6Z" fill="#fff" /><path d="m45 45 9-5M53 52l9-5" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></>}
      {piece === 'meia' && <><path d="M32 6h28v46l22 20c8 8 0 22-12 18L38 74c-4-2-6-6-6-10Z" /><path d="M32 6h28v13H32ZM32 26h28v6H32Z" fill="#fff" opacity=".7" /></>}
      {piece === 'bolsa' && <><path d="M26 44C26 0 74 0 74 44" stroke={color} strokeWidth="6" fill="none" /><path d="M14 42h72l6 50H8Z" /><path d="M14 42h72l2 15c-20 15-56 15-76 0Z" fill={dark} /><circle cx="50" cy="66" r="4.5" fill="#fff" /></>}
      {piece === 'lenco' && <><path d="M22 18c14-12 42-12 56 0 8 7 4 18-6 22l12 46-22 6-12-44-12 44-22-6 12-46c-10-4-14-15-6-22Z" /><path d="M32 25c10-7 26-7 36 0-10 8-26 8-36 0Z" fill={dark} />{[[33, 58], [30, 76], [67, 58], [70, 76], [50, 40]].map(([x1, y1]) => <circle key={`${x1}${y1}`} cx={x1} cy={y1} r="4" fill="#fff" />)}</>}
    </g>
  );
}

const looks = [
  { skin: '#b97b54', hair: 'M-31 -4C-36 -40 -12 -46 2 -45 24 -44 34 -30 31 -6 24 -18 12 -23 -2 -23c-15 0-23 6-29 19Z', color: '#1c1410' },
  { skin: '#f0bf98', hair: 'M-33 34C-42 -30 -22 -46 0 -46s42 16 33 80L24 30c4-28 0-40-8-48-12 10-30 12-38 10-4 12-3 26-2 42Z', color: '#6b3b20' },
];

/** Um quadro do roteiro, na vertical como no celular. */
export function Frame({ index, a, b, who }: { index: number; a: { piece: Piece; color: string }; b: { piece: Piece; color: string }; who: number }) {
  const look = looks[who % looks.length];
  const person = (dx: number, top: string) => (
    <g transform={`translate(${dx} 158)`}>
      <path d="M-62 190c0-92 16-122 44-126h36c28 4 44 34 44 126Z" fill={top} />
      <path d="M0 58V34" stroke={look.skin} strokeWidth="24" strokeLinecap="round" />
      <circle r="33" fill={look.skin} />
      <g fill="#1c1410"><circle cx="-10" cy="2" r="3.5" /><circle cx="12" cy="2" r="3.5" /><path d="M-7 14c5 6 12 6 17 0" stroke="#1c1410" strokeWidth="3" strokeLinecap="round" fill="none" /></g>
      <path d={look.hair} fill={look.color} />
    </g>
  );
  const hand = (cx: number, cy: number) => <circle cx={cx} cy={cy} r="11" fill={look.skin} />;
  return (
    <svg viewBox="0 0 200 300" aria-hidden="true">
      <rect width="200" height="300" fill={['#2a55bd', '#e9f0ff', '#ffe7c2', '#1c3f96'][index]} />
      {index === 0 && <>{person(100, '#f4f6fa')}<path d="M52 262 44 218M148 262l8-44" stroke="#dfe6f5" strokeWidth="24" strokeLinecap="round" /><Garment {...a} x={50} y={188} size={100} />{hand(46, 208)}{hand(154, 208)}</>}
      {index === 1 && <><path d="M18 92h164" stroke="#9a6539" strokeWidth="7" strokeLinecap="round" /><path d="M58 92v22M142 92v22" stroke="#9db4e4" strokeWidth="4" /><Garment {...b} x={12} y={106} size={92} /><Garment {...a} x={98} y={116} size={90} /></>}
      {index === 2 && <><circle cx="100" cy="170" r="74" fill="#fff" opacity=".55" /><Garment {...b} x={8} y={128} size={100} /><Garment {...a} x={92} y={134} size={100} /><path d="M0 232h200v68H0Z" fill="#c78a56" /><path d="M0 232h200v10H0Z" fill="#9a6539" /></>}
      {index === 3 && <>{person(82, b.color)}<path d="M128 246c22-4 34-24 38-50" stroke={b.color} strokeWidth="26" strokeLinecap="round" fill="none" />{hand(168, 184)}</>}
    </svg>
  );
}
