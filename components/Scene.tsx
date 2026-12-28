import type { ReactNode } from "react";

/*
 * The pictures behind every page banner. Each page has its own subject on a shared
 * sky, so the site feels like one place at different times of day.
 */
export type Subject = "church" | "cross" | "tree" | "screen" | "lights" | "loaves" | "lighthouse" | "lambs" | "bible";

type Mood = { sky: string[]; hills: string; water: string[]; land: string[]; glow: string; stars?: boolean };
const moods = {
  dawn: { sky: ["#0a1730", "#1f3b6b", "#a8748a", "#efa95c", "#ffdd98"], hills: "#6d6488", water: ["#d99a68", "#5f5f86", "#0d1d3a"], land: ["#33435f", "#0b1830"], glow: "#ffd98a", stars: true },
  day: { sky: ["#17386f", "#3a6cab", "#8db4d6", "#f3d9a8", "#ffeec4"], hills: "#6f8fb5", water: ["#a9c3d6", "#4677a8", "#17386f"], land: ["#3d6a5c", "#16382f"], glow: "#fff0c2" },
  golden: { sky: ["#2a2350", "#7a4668", "#d0785a", "#f4ab58", "#ffdc92"], hills: "#8b5670", water: ["#f0b070", "#8a5570", "#2a2350"], land: ["#5b4a3c", "#241d30"], glow: "#ffe09a" },
  dusk: { sky: ["#101238", "#352d68", "#8a4c84", "#dd7a78", "#f7b581"], hills: "#54427c", water: ["#c97f88", "#4d3f7c", "#101238"], land: ["#2f3560", "#0d1130"], glow: "#ffb98a", stars: true },
  night: { sky: ["#050b1c", "#0d1d3f", "#1f3868", "#4a5c92", "#8d86ab"], hills: "#2c4170", water: ["#6f7aa6", "#243c70", "#050b1c"], land: ["#2a3d66", "#081127"], glow: "#b9c8f0", stars: true },
} satisfies Record<string, Mood>;

const subjects: Record<Subject, { mood: keyof typeof moods; ground: "rock" | "hill"; art: ReactNode }> = {
  church: { mood: "dawn", ground: "rock", art: <Church /> },
  cross: { mood: "golden", ground: "rock", art: <Cross /> },
  tree: { mood: "day", ground: "hill", art: <Tree /> },
  screen: { mood: "night", ground: "hill", art: <Screen /> },
  lights: { mood: "dusk", ground: "hill", art: <Lights /> },
  loaves: { mood: "golden", ground: "hill", art: <Loaves /> },
  lighthouse: { mood: "dusk", ground: "rock", art: <Lighthouse /> },
  lambs: { mood: "day", ground: "hill", art: <Lambs /> },
  bible: { mood: "dawn", ground: "hill", art: <Bible /> },
};

const stars = [[180, 90], [340, 170], [520, 70], [700, 190], [860, 80], [1290, 110], [1460, 190], [90, 250], [1540, 60], [1390, 300], [620, 310], [800, 360]];

export function Scene({ id, subject }: { id: string; subject: Subject }) {
  const { mood, ground, art } = subjects[subject];
  const m: Mood = moods[mood];
  const ref = (name: string) => `url(#${id}-${name})`;
  const fade = (name: string, colors: string[], stops: number[]) => (
    <linearGradient id={`${id}-${name}`} x1="0" y1="0" x2="0" y2="1">
      {colors.map((color, i) => <stop key={color} offset={stops[i]} stopColor={color} />)}
    </linearGradient>
  );
  return (
    <div className="scene" aria-hidden="true">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">
        <defs>
          {fade("sky", m.sky, [0, 0.45, 0.74, 0.9, 1])}
          {fade("water", m.water, [0, 0.25, 1])}
          {fade("land", m.land, [0, 1])}
          <radialGradient id={`${id}-glow`}>
            <stop offset="0" stopColor="#fffaf0" stopOpacity=".95" />
            <stop offset=".22" stopColor={m.glow} stopOpacity=".8" />
            <stop offset="1" stopColor={m.glow} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${id}-ray`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor={m.glow} stopOpacity=".5" />
            <stop offset="1" stopColor={m.glow} stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="1600" height="660" fill={ref("sky")} />
        {m.stars && <g fill="#fff6dd">{stars.map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" opacity=".7" />)}</g>}
        <g className="rays" fill={ref("ray")}>
          <path d="M1090 600 640 0h130z" />
          <path d="M1090 600 900 0h90z" />
          <path d="M1090 600 1150 0h110z" />
          <path d="M1090 600 1420 0h170z" />
        </g>
        <circle cx="1090" cy="590" r="430" fill={ref("glow")} />
        <g className="clouds" fill={m.sky[3]}>
          <path opacity=".55" d="M150 440c70-26 130-8 180-14 60-8 120-22 200 6 40 14 90 10 130 18H110z" />
          <path opacity=".4" d="M1240 380c60-22 120-8 170-12 60-6 110-16 170 10 24 6 44 12 60 18h-430z" />
          <path opacity=".35" d="M560 340c50-16 90-6 130-10 50-4 80-12 130 8l20 10H530z" />
        </g>
        <path fill={m.hills} d="M0 640c140-44 260-30 380-46 150-20 260 14 400 20 170 8 330-34 480-24 130 8 240 20 340 0v80H0z" />
        <rect y="650" width="1600" height="250" fill={ref("water")} />
        <g className="glints" fill={m.sky[4]}>
          <rect x="960" y="664" width="270" height="5" rx="2.5" opacity=".85" />
          <rect x="900" y="684" width="190" height="4" rx="2" opacity=".6" />
          <rect x="700" y="706" width="230" height="4" rx="2" opacity=".45" />
          <rect x="560" y="742" width="180" height="4" rx="2" opacity=".3" />
          <rect x="300" y="700" width="150" height="3" rx="1.5" opacity=".25" />
        </g>
        {ground === "rock" ? (
          <>
            <path fill={ref("land")} d="M760 900c20-60 60-74 92-118 24-34 40-78 92-92 40-10 60-34 110-38 70-6 140 0 190 16 44 14 60 44 104 60 70 26 150 40 252 34v138z" />
            <path fill={m.sky[3]} opacity=".55" d="M852 782c24-34 40-78 92-92 40-10 60-34 110-38-40 22-56 40-84 54-44 22-60 52-118 76z" />
            <path fill={m.land[1]} opacity=".6" d="M1040 900c14-70 70-90 96-140 20-38 60-56 108-92 44 14 60 44 104 60 70 26 150 40 252 34v138z" />
          </>
        ) : (
          <>
            <path fill={ref("land")} d="M420 900c170-150 380-240 670-244 210-2 370 40 510 104v140z" />
            <path fill={m.sky[3]} opacity=".45" d="M560 800c150-90 320-142 530-144 80-1 150 5 214 16-280-10-520 40-744 128z" />
          </>
        )}
        {art}
      </svg>
    </div>
  );
}

function Church() {
  return (
    <g>
      <path fill="#16294c" d="M1034 660V574l62-46 62 46v86z" />
      <path fill="#0c1a35" d="M1158 660v-86l-62-46h92l58 46v86z" />
      <path fill="#263f6d" d="M1020 582l76-60h96l68 58h-14l-60-46h-90l-62 48z" />
      <path fill="#16294c" d="M1070 536V438h52v98z" />
      <path fill="#0c1a35" d="M1100 536V438h22v98z" />
      <path fill="#263f6d" d="M1062 440l34-86 34 86z" />
      <path fill="#fff0c4" d="M1093 306h6v14h12v6h-12v30h-6v-30h-12v-6h12z" />
      <path fill="#ffd27a" d="M1086 660v-44a10 10 0 0 1 20 0v44zM1050 632v-26a7 7 0 0 1 14 0v26zM1128 632v-26a7 7 0 0 1 14 0v26zM1089 494v-22a7 7 0 0 1 14 0v22z" />
      <path fill="#e8a850" d="M1176 632v-24h14v24zM1206 632v-24h14v24z" />
    </g>
  );
}

function Cross() {
  return (
    <g>
      <path fill="#2a1f3f" d="M1068 660V452h-96v-46h96V292h46v368z" />
      <path fill="#1a1330" d="M1092 660V292h22v114h96v46h-96v208z" />
      <path fill="#ffe3a6" d="M1068 292h6v368h-6zM972 406h96v6h-96z" />
      <path fill="#fff" opacity=".9" d="M1074 440c-40 8-70 30-88 74 30-22 56-26 88-24 34 2 60-8 96-38-34 0-62-20-96-12z" />
      <path fill="#d9c4c0" d="M1074 490c-34-2-58 2-88 24-6 34-4 60-14 96 22-22 34-54 48-78 14-22 34-34 54-42z" />
    </g>
  );
}

function Tree() {
  return (
    <g transform="translate(131 81) scale(.88)">
      <path fill="#3a2a2a" d="M1066 676c14-60 12-110 2-170l24 6 20-10c-8 62-6 116 14 174z" />
      <path fill="#241a22" d="M1094 676c4-60 0-110-2-164l20-10c-8 62-6 116 14 174z" />
      <g fill="#1f5a4a">
        <circle cx="1000" cy="450" r="88" /><circle cx="1184" cy="446" r="92" /><circle cx="1092" cy="376" r="104" /><circle cx="1090" cy="474" r="86" />
      </g>
      <g fill="#2f7a5f">
        <circle cx="984" cy="432" r="66" /><circle cx="1070" cy="356" r="80" /><circle cx="1160" cy="424" r="62" />
      </g>
      <g fill="#f0b64c">
        {[[952, 440], [1010, 402], [1040, 330], [1106, 366], [1060, 440], [1150, 406], [1206, 456], [1000, 498], [1120, 500]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="13" />)}
      </g>
    </g>
  );
}

function Screen() {
  return (
    <g>
      <g fill="none" stroke="#f6cd7e" strokeWidth="7" strokeLinecap="round" className="glints">
        <path d="M862 390a130 130 0 0 0 0 160" /><path d="M822 356a190 190 0 0 0 0 228" opacity=".55" />
        <path d="M1318 390a130 130 0 0 1 0 160" /><path d="M1358 356a190 190 0 0 1 0 228" opacity=".55" />
      </g>
      <path fill="#0a142c" d="M1066 600h48l20 74h-88z" />
      <rect x="896" y="334" width="388" height="272" rx="26" fill="#0a142c" />
      <rect x="912" y="350" width="356" height="226" rx="14" fill="#2c4f8c" />
      <path fill="#e9a45f" d="M912 500c90-34 240-34 356 0v62a14 14 0 0 1-14 14H926a14 14 0 0 1-14-14z" />
      <circle cx="1090" cy="462" r="60" fill="#f6cd7e" />
      <path fill="#0d1d3a" d="m1072 430 54 32-54 32z" />
    </g>
  );
}

function Lights() {
  return (
    <g>
      <path fill="#1a1d45" d="M812 700V360h14v336zM1370 700V350h14v346z" />
      <path fill="none" stroke="#1a1d45" strokeWidth="5" d="M819 364c170 110 390 110 558-10M819 364c130 40 210 26 280-54 70 70 160 84 278 44" />
      <g fill="#ffdf9a">
        {[[880, 398], [950, 426], [1030, 444], [1110, 446], [1190, 436], [1265, 414], [1330, 386], [900, 376], [985, 366], [1050, 340], [1150, 344], [1220, 364], [1300, 370]].map(([x, y]) => (
          <g key={`${x}${y}`}><circle cx={x} cy={y + 10} r="24" opacity=".22" /><circle cx={x} cy={y + 10} r="10" /></g>
        ))}
      </g>
      <path fill="#f4e4d0" d="M930 592h330v20H930z" />
      <path fill="#d9b9a8" d="M930 612h330l-14 44H944z" />
      <path fill="#1a1d45" d="M956 656h14v50h-14zM1220 656h14v50h-14z" />
      <path fill="#e9b04a" d="M1066 592c-20-34-8-52 26-54 34 2 46 20 26 54z" />
      <path fill="#fff3d6" d="M986 592v-34h26v34zM1172 592v-34h26v34z" />
      <path fill="#ffb648" d="M999 556c-8-10-4-18 0-26 4 8 8 16 0 26zM1185 556c-8-10-4-18 0-26 4 8 8 16 0 26z" />
    </g>
  );
}

function Loaves() {
  return (
    <g>
      <path fill="#8a4a24" d="M1190 548c50-50 100-60 144-46-16 44-60 74-126 74z" />
      <path fill="#a9b7cf" d="M836 500c60-36 130-30 176 14-50 40-120 44-176 10l-44 34 12-46-22-42z" />
      <circle cx="972" cy="506" r="6" fill="#241d30" />
      <g fill="#d98f45">
        <ellipse cx="1010" cy="520" rx="96" ry="54" /><ellipse cx="1168" cy="516" rx="100" ry="58" /><ellipse cx="1090" cy="470" rx="104" ry="58" />
      </g>
      <g fill="#f3bd72">
        <ellipse cx="1000" cy="506" rx="74" ry="34" /><ellipse cx="1076" cy="454" rx="80" ry="36" /><ellipse cx="1160" cy="500" rx="74" ry="36" />
      </g>
      <g stroke="#b76f30" strokeWidth="8" strokeLinecap="round">
        <path d="m1040 440 18 34M1080 432l18 36M1120 438l16 32M1130 490l16 28M1168 486l16 30M968 494l14 26M1004 488l14 28" />
      </g>
      <path fill="#7a4a2b" d="M884 536h412l-44 152H928z" />
      <path fill="#5a3320" d="M1110 536h186l-44 152h-142z" />
      <g stroke="#a86c3c" strokeWidth="7" opacity=".8"><path d="M894 572h392M904 608h370M914 644h350" /><path d="M960 540l20 146M1036 540l10 146M1112 540v146M1190 540l-12 146" /></g>
      <rect x="868" y="522" width="444" height="28" rx="14" fill="#a86c3c" />
    </g>
  );
}

function Lighthouse() {
  return (
    <g>
      <path className="rays" fill="#ffe9b0" opacity=".55" d="M1090 352-500 60v380zM1090 352l700-150v270z" />
      <path fill="#f4e9dc" d="M1040 662l18-262h64l18 262z" />
      <path fill="#c9b3bd" d="M1096 662V400h26l18 262z" />
      <path fill="#c1503f" d="M1054 458h72l4 56h-80zM1046 572h88l4 54h-96z" />
      <path fill="#8d3440" d="M1096 458h30l4 56h-34zM1096 572h38l4 54h-42z" />
      <path fill="#1a1d45" d="M1036 384h108v18h-108z" />
      <path fill="#ffe08e" d="M1060 326h60v58h-60z" />
      <path fill="#1a1d45" d="M1086 326h8v58h-8zM1048 326l42-46 42 46z" />
      <circle cx="1090" cy="354" r="62" fill="#fff0c0" opacity=".45" />
      <path fill="#1a1d45" d="M1078 662v-24a12 12 0 0 1 24 0v24z" />
    </g>
  );
}

function Lamb({ x, y, size, flip }: { x: number; y: number; size: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -size : size} ${size})`}>
      <path fill="#33303c" d="M-46 20h12v44h-12zM-20 24h12v42H-20zM18 24h12v42H18zM42 20h12v44H42z" />
      <g fill="#e4dccf"><circle cx="-44" cy="10" r="30" /><circle cx="0" cy="16" r="36" /><circle cx="44" cy="10" r="30" /></g>
      <g fill="#fffaf0"><circle cx="-46" cy="-8" r="32" /><circle cx="-8" cy="-20" r="38" /><circle cx="36" cy="-12" r="34" /></g>
      <path fill="#4a4552" d="M56-40c30-10 52 4 52 28 0 20-16 32-34 30-20-2-30-24-18-58z" />
      <path fill="#33303c" d="M58-34c-20-6-30 2-34 14 16 6 28 2 38-4z" />
      <circle cx="86" cy="-14" r="4.500" fill="#fff" />
      <circle cx="58" cy="-46" r="16" fill="#fffaf0" />
    </g>
  );
}

function Lambs() {
  return (
    <g>
      <g fill="none" strokeWidth="20" opacity=".8">
        <path stroke="#e2725b" d="M800 690a300 300 0 0 1 600 0" /><path stroke="#f0b64c" d="M820 690a280 280 0 0 1 560 0" />
        <path stroke="#5aa08a" d="M840 690a260 260 0 0 1 520 0" /><path stroke="#3a6cab" d="M860 690a240 240 0 0 1 480 0" />
      </g>
            <Lamb x={1010} y={590} size={1.15} /><Lamb x={1200} y={612} size={0.8} flip />
      <g fill="#f6cd7e"><circle cx="900" cy="704" r="8" /><circle cx="1108" cy="694" r="7" /><circle cx="1300" cy="700" r="8" /><circle cx="960" cy="730" r="6" /></g>
    </g>
  );
}

function Bible() {
  return (
    <g>
      <path fill="#fff1c4" opacity=".35" className="rays" d="M900 560 820 250h540l-80 310z" />
      <path fill="#3b1f2b" d="M846 566c90-34 176-30 244 8 68-38 154-42 244-8v98c-90-26-176-22-244 14-68-36-154-40-244-14z" />
      <path fill="#fffaf0" d="M862 540c84-34 164-28 228 14v104c-64-38-144-42-228-14z" />
      <path fill="#e6d6bd" d="M1318 540c-84-34-164-28-228 14v104c64-38 144-42 228-14z" />
      <g stroke="#b9a58a" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M890 558c56-16 116-12 172 12M890 582c56-16 116-12 172 12M890 606c56-16 116-12 172 12M1290 558c-56-16-116-12-172 12M1290 582c-56-16-116-12-172 12M1290 606c-56-16-116-12-172 12" />
      </g>
      <path fill="#c1503f" d="M1104 556h20v122l-10-14-10 14z" />
    </g>
  );
}
