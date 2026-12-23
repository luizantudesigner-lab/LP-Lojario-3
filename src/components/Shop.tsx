import type { ReactNode } from 'react';
import { Lio, type LioScene } from './Lio';

/**
 * A loja física, em corte, num palco de 1600 × 760.
 * `on` acende as luzes: é o "antes e depois" de instalar a IA.
 * Os filhos são posicionados por cima do desenho, em % do palco.
 */
const FLOOR = 640;
const skins = ['#7a4a2f', '#f0bf98', '#b97b54'];

type PersonProps = { x: number; skin: string; hair: ReactNode; top: string; pants: string; armA: string; armB: string; id: string; face: number; back?: ReactNode; children?: ReactNode };

/** Pessoa em formas simples. Pés em (x, FLOOR). */
function Person({ x, skin, hair, top, pants, armA, armB, id, face, back, children }: PersonProps) {
  return (
    <g transform={`translate(${x} ${FLOOR})`}>
      <ellipse cx="0" cy="4" rx="58" ry="9" fill="#050b20" opacity=".45" />
      <path d="M-17 -140V-14M17 -140V-14" stroke={pants} strokeWidth="29" strokeLinecap="round" />
      <path d="M-24 -4h20M12 -4h22" stroke="#f4f6fa" strokeWidth="13" strokeLinecap="round" />
      <g className="shop-breathe" style={{ animationDelay: `${id.length * -0.7}s` }}>
        <path d={armB} stroke={top} strokeWidth="23" strokeLinecap="round" strokeLinejoin="round" fill="none" style={{ filter: 'brightness(.8)' }} />
        {back}
        <path d="M-36 -238c0-16 12-27 28-27H8c16 0 28 11 28 27l5 104c0 8-5 13-13 13h-56c-8 0-13-5-13-13Z" fill={top} />
        <path d="M0 -262v-22" stroke={skin} strokeWidth="21" strokeLinecap="round" />
        <circle cx="0" cy="-308" r="31" fill={skin} />
        <g transform={`translate(${face * 9} -304)`} fill="#1c1410"><circle cx="-9" cy="0" r="3.1" /><circle cx="11" cy="0" r="3.1" /><path d="M-6 11c4 5 10 5 14 0" stroke="#1c1410" strokeWidth="2.8" strokeLinecap="round" fill="none" /></g>
        {hair}
        {children}
        <path d={armA} stroke={top} strokeWidth="23" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </g>
  );
}

/** Produtos de prateleira: [tipo, x, cor]. A base fica em y. */
function Goods({ y, items }: { y: number; items: [string, number, string][] }) {
  return (
    <g transform={`translate(0 ${y})`}>
      {items.map(([kind, x, fill]) => (
        <g key={`${kind}${x}`} transform={`translate(${x} 0)`}>
          {kind === 'box' && <><rect x="0" y="-52" width="56" height="52" rx="5" fill={fill} /><rect x="22" y="-52" width="12" height="20" fill="#fff" opacity=".35" /></>}
          {kind === 'tall' && <><rect x="0" y="-74" width="34" height="74" rx="6" fill={fill} /><rect x="0" y="-48" width="34" height="22" fill="#fff" opacity=".4" /></>}
          {kind === 'jar' && <><rect x="0" y="-46" width="36" height="46" rx="10" fill={fill} /><rect x="4" y="-55" width="28" height="11" rx="4" fill="#f4f6fa" /></>}
          {kind === 'fold' && [0, 1, 2].map((i) => <rect key={i} x="0" y={-17 - i * 17} width="66" height="15" rx="7" fill={fill} opacity={1 - i * 0.18} />)}
          {kind === 'shoe' && <><path d="M0 -10v-20c10 6 20 5 25-3 8 14 22 14 33 17 6 2 7 6 7 12H0Z" fill={fill} /><rect x="0" y="-7" width="66" height="7" rx="3" fill="#f4f6fa" /></>}
          {kind === 'bag' && <><path d="M14 -46v-9a15 15 0 0 1 30 0v9" stroke={fill} strokeWidth="6" fill="none" /><path d="M2 -48h54l5 48H-3Z" fill={fill} /></>}
          {kind === 'mug' && <><rect x="0" y="-34" width="32" height="34" rx="7" fill={fill} /><path d="M32 -26c14 0 14 18 0 18" stroke={fill} strokeWidth="6" fill="none" /></>}
          {kind === 'plant' && <><path d="M18 -30C-2 -38 0 -66 0 -66s18 4 18 36Zm0 0c18 -6 24 -30 24 -30s-22 0 -24 30Z" fill="#46c08f" /><path d="M4 -30h28l-5 30H9Z" fill={fill} /></>}
        </g>
      ))}
    </g>
  );
}

const C = { coral: '#ff7a59', sun: '#ffc24b', mint: '#5fd3b0', sky: '#70b7ff', cream: '#ffe7c2', blue: '#1467ff', rose: '#ff9db0' };
const wood = '#c78a56';
const woodDark = '#9a6539';

export function Shop({ on, lio, lioClass = '', view = '0 0 1600 760', children }: { on: boolean; view?: string; lio?: LioScene; lioClass?: string; children?: ReactNode }) {
  return (
    <div className="shop" data-on={on}>
      <svg viewBox={view} role="img" aria-label="Loja física vista por dentro: vitrine, prateleiras, caixa, uma cliente e a equipe">
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c3f96" /><stop offset="1" stopColor="#2a55bd" /></linearGradient>
          <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14296a" /><stop offset="1" stopColor="#0b1536" /></linearGradient>
          <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff1d0" stopOpacity=".95" /><stop offset=".7" stopColor="#ffd48a" stopOpacity=".5" /><stop offset="1" stopColor="#ffd48a" stopOpacity="0" /></linearGradient>
          <radialGradient id="pool"><stop offset="0" stopColor="#ffd48a" stopOpacity=".5" /><stop offset="1" stopColor="#ffd48a" stopOpacity="0" /></radialGradient>
          <clipPath id="pane"><rect x="66" y="196" width="286" height="380" rx="14" /></clipPath>
        </defs>

        <rect width="1600" height={FLOOR} fill="url(#wall)" />
        <rect y={FLOOR} width="1600" height="120" fill="url(#floor)" />
        <rect y={FLOOR - 16} width="1600" height="16" fill="#16337f" />

        {/* Vitrine com a rua lá fora */}
        <g>
          <rect x="50" y="180" width="318" height="412" rx="22" fill="#0e2561" />
          <g clipPath="url(#pane)">
            <rect x="66" y="196" width="286" height="380" fill="#07132f" />
            <circle cx="300" cy="248" r="22" fill="#ffe7c2" />
            <path d="M66 576V398h62v-46h66v84h54v-60h58v44h46v156Z" fill="#12285f" />
            {[[84, 420], [106, 420], [146, 376], [168, 376], [146, 404], [264, 400], [286, 400], [320, 446], [168, 460]].map(([a, b]) => <rect key={`${a}-${b}`} x={a} y={b} width="12" height="14" rx="2" fill="#ffd48a" opacity=".85" />)}
          </g>
          {/* manequim */}
          <path d="M150 640V470" stroke="#f4f6fa" strokeWidth="6" /><ellipse cx="150" cy="640" rx="38" ry="7" fill="#0b1a45" />
          <path d="M118 378c8-14 24-20 32-20s24 6 32 20l-8 60 14 92c-22 12-54 12-76 0l14-92Z" fill={C.coral} /><path d="M118 434h64" stroke="#d75a3b" strokeWidth="8" /><circle cx="150" cy="332" r="23" fill="#f4f6fa" />
          <g className="shop-sign"><path d="M236 196v44M306 196v44" stroke="#c9d7f7" strokeWidth="3" /><rect x="214" y="240" width="114" height="46" rx="12" fill="#f4f6fa" /><text x="271" y="271" textAnchor="middle" fontSize="24" fontWeight="700" fill="#07132f">Aberto</text></g>
        </g>

        {/* Prateleira da esquerda */}
        <g>
          <rect x="392" y="196" width="306" height="446" rx="12" fill={woodDark} />
          <rect x="406" y="210" width="278" height="432" fill="#7c4f2b" />
          <Goods y={308} items={[['plant', 418, C.cream], ['box', 472, C.sky], ['tall', 542, C.coral], ['tall', 582, C.sun], ['mug', 636, C.mint]]} />
          <Goods y={418} items={[['shoe', 420, C.blue], ['shoe', 498, C.coral], ['jar', 584, C.sun], ['jar', 628, C.mint]]} />
          <Goods y={528} items={[['fold', 420, C.cream]]} />
          <Goods y={630} items={[['box', 420, C.sun], ['box', 482, C.coral], ['bag', 560, C.blue], ['mug', 634, C.cream]]} />
          {[308, 418, 528, 630].map((y) => <rect key={y} x="392" y={y} width="306" height="13" rx="3" fill={wood} />)}
          {/* vaga vazia: o produto que está acabando */}
          <rect x="504" y="456" width="164" height="64" rx="10" fill="none" stroke="#ffd48a" strokeWidth="3.5" strokeDasharray="9 8" className="shop-gap" />
        </g>

        {/* Arara e estoque da direita */}
        <g>
          <path d="M1386 640V268h186v372" stroke="#dbe6ff" strokeWidth="9" fill="none" strokeLinejoin="round" />
          {[[C.sky, 0], [C.cream, 42], [C.coral, 84], [C.blue, 126]].map(([fill, dx]) => (
            <g key={fill} transform={`translate(${1394 + Number(dx)} 268)`}><path d="M22 0v16" stroke="#dbe6ff" strokeWidth="4" /><path d="M4 30 22 16l18 14 9 24-9 4v104H4V58l-9-4Z" fill={String(fill)} /></g>
          ))}
          <rect x="1466" y="566" width="92" height="74" rx="6" fill={wood} /><rect x="1504" y="566" width="16" height="30" fill="#f0c48e" /><rect x="1484" y="506" width="66" height="60" rx="6" fill="#d99c66" /><rect x="1510" y="506" width="14" height="24" fill="#f0c48e" />
        </g>

        {/* Lucas no caixa, atrás do balcão */}
        <Person id="lucas" face={-0.6} x={1050} skin={skins[2]} top={C.blue} pants="#0d1f52" armB="M30 -236L58 -190L34 -166" armA="M-30 -236L-66 -196L-96 -186"
          hair={<path d="M-32 -306c-4-34 18-42 34-41 20 0 32 15 30 38-8-12-20-17-34-17-16 0-24 6-30 20Z" fill="#1c1410" />} />
        <g>
          <rect x="866" y="462" width="384" height="180" rx="16" fill="#f4f6fa" /><rect x="866" y="462" width="384" height="22" rx="11" fill={wood} />
          <rect x="888" y="512" width="340" height="106" rx="12" fill="#dfe8fb" />
          <g transform="translate(1034 541)"><path d="M12 4v-6A12 12 0 0 1 36 -2v6" stroke={C.blue} strokeWidth="6" fill="none" /><rect x="0" y="2" width="48" height="42" rx="8" fill={C.blue} /><path d="M12 19h24M12 31h13" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></g>
          {/* tela do caixa */}
          <g transform="translate(42 0)"><path d="M902 462v-26" stroke="#0b1a45" strokeWidth="12" /><rect x="852" y="340" width="106" height="98" rx="12" fill="#0b1a45" transform="skewY(-3) translate(0 47)" /><rect x="862" y="350" width="86" height="76" rx="6" fill="#1467ff" className="shop-screen" transform="skewY(-3) translate(0 47)" />
          <g transform="skewY(-3) translate(0 47)" className="shop-screen-ui"><rect x="872" y="361" width="40" height="8" rx="4" fill="#fff" /><rect x="872" y="378" width="62" height="7" rx="3" fill="#a9ceff" /><rect x="872" y="392" width="52" height="7" rx="3" fill="#a9ceff" /><rect x="872" y="408" width="66" height="11" rx="5" fill="#71ffbc" /></g></g>
        </g>

        {/* Ana, a cliente */}
        <Person id="ana1" face={1} x={762} skin={skins[1]} top={C.sun} pants="#2f4a94" armB="M-28 -236L-50 -180L-46 -128" armA="M28 -236L64 -200L112 -194"
          back={<path d="M-37 -310c0-30 16-44 37-44s39 14 39 46c0 28 7 50-1 66-24 8-50 8-74 0-9-16-1-40-1-68Z" fill="#5a2d1c" />}
          hair={<path d="M-32 -302c-3-32 13-45 33-45s34 14 31 42c-13-3-22-11-28-20-8 12-20 20-36 23Z" fill="#5a2d1c" />}>
          <g transform="translate(-74 -126)"><path d="M14 0v-6a13 13 0 0 1 26 0v6" stroke="#f4f6fa" strokeWidth="5" fill="none" /><path d="M2 0h50l5 58H-3Z" fill={C.rose} /></g>
        </Person>

        {/* Camila, da equipe, com o celular */}
        <Person id="camila2" face={-0.3} x={1318} skin={skins[0]} top={C.mint} pants="#0d1f52" armB="M28 -236L46 -192L12 -178" armA="M-28 -236L-50 -188L-16 -178"
          hair={<g fill="#17110e"><circle cx="0" cy="-352" r="17" /><path d="M-33 -304c-3-34 14-43 33-43s36 9 33 43c-9-14-20-20-33-20s-24 6-33 20Z" /></g>}>
          <rect x="-14" y="-206" width="26" height="42" rx="6" fill="#07132f" /><rect x="-10" y="-201" width="18" height="32" rx="3" fill="#70b7ff" />
        </Person>

        {/* Luzes */}
        <path d="M0 0h1600v26H0Z" fill="#0d1f52" />
        {[210, 545, 1050, 1440].map((x, i) => (
          <g key={x}>
            <path d={`M${x} 26v82`} stroke="#0b1a45" strokeWidth="5" />
            <g className="shop-light" style={{ transitionDelay: `${i * 0.13}s` }}><path d={`M${x - 34} 136h68l150 504H${x - 184}Z`} fill="url(#cone)" className="shop-cone" /><ellipse cx={x} cy={FLOOR + 14} rx="190" ry="34" fill="url(#pool)" /></g>
            <path d={`M${x - 44} 138c0-26 18-38 44-38s44 12 44 38Z`} fill="#f4f6fa" /><ellipse cx={x} cy="138" rx="30" ry="9" className="shop-bulb" fill="#ffe3ae" style={{ transitionDelay: `${i * 0.13}s` }} />
          </g>
        ))}
        <rect width="1600" height="760" fill="#040817" className="shop-night" />
      </svg>
      {lio && <div className={`shop-lio ${lioClass}`}><Lio scene={lio} look={-0.3} /></div>}
      {children}
    </div>
  );
}
