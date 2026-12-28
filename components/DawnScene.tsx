/** Placeholder hero picture: a church on a rock at sunrise over the lake. */
export function DawnScene({ id }: { id: string }) {
  const ref = (name: string) => `url(#${id}-${name})`;
  return (
    <div className="scene" aria-hidden="true">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0a1730" />
            <stop offset=".45" stopColor="#1f3b6b" />
            <stop offset=".74" stopColor="#a8748a" />
            <stop offset=".9" stopColor="#efa95c" />
            <stop offset="1" stopColor="#ffdd98" />
          </linearGradient>
          <radialGradient id={`${id}-glow`}>
            <stop offset="0" stopColor="#fff3cf" />
            <stop offset=".22" stopColor="#ffd98a" stopOpacity=".85" />
            <stop offset="1" stopColor="#f3a950" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d99a68" />
            <stop offset=".25" stopColor="#5f5f86" />
            <stop offset="1" stopColor="#0d1d3a" />
          </linearGradient>
          <linearGradient id={`${id}-ray`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#ffe2a0" stopOpacity=".5" />
            <stop offset="1" stopColor="#ffe2a0" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-rock`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#33435f" />
            <stop offset="1" stopColor="#0b1830" />
          </linearGradient>
        </defs>
        <rect width="1600" height="660" fill={ref("sky")} />
        <g fill="#fff6dd">
          {[[180, 90], [340, 170], [520, 70], [700, 190], [860, 80], [1290, 110], [1460, 190], [90, 250], [1540, 60]].map(
            ([x, y]) => <circle key={x} cx={x} cy={y} r="2" opacity=".7" />,
          )}
        </g>
        <g className="rays" fill={ref("ray")}>
          <path d="M1090 600 640 0h130z" />
          <path d="M1090 600 900 0h90z" />
          <path d="M1090 600 1150 0h110z" />
          <path d="M1090 600 1420 0h170z" />
        </g>
        <circle cx="1090" cy="590" r="430" fill={ref("glow")} />
        <g className="clouds" fill="#f6b98a">
          <path opacity=".55" d="M150 440c70-26 130-8 180-14 60-8 120-22 200 6 40 14 90 10 130 18H110z" />
          <path opacity=".4" d="M1240 380c60-22 120-8 170-12 60-6 110-16 170 10 24 6 44 12 60 18h-430z" />
          <path opacity=".35" d="M560 340c50-16 90-6 130-10 50-4 80-12 130 8l20 10H530z" />
        </g>
        <path fill="#6d6488" d="M0 640c140-44 260-30 380-46 150-20 260 14 400 20 170 8 330-34 480-24 130 8 240 20 340 0v80H0z" />
        <rect y="650" width="1600" height="250" fill={ref("water")} />
        <g className="glints" fill="#ffe3a6">
          <rect x="960" y="664" width="270" height="5" rx="2.5" opacity=".85" />
          <rect x="900" y="684" width="190" height="4" rx="2" opacity=".6" />
          <rect x="700" y="706" width="230" height="4" rx="2" opacity=".45" />
          <rect x="560" y="742" width="180" height="4" rx="2" opacity=".3" />
          <rect x="800" y="768" width="130" height="4" rx="2" opacity=".3" />
          <rect x="300" y="700" width="150" height="3" rx="1.5" opacity=".25" />
        </g>
        <path fill={ref("rock")} d="M760 900c20-60 60-74 92-118 24-34 40-78 92-92 40-10 60-34 110-38 70-6 140 0 190 16 44 14 60 44 104 60 70 26 150 40 252 34v138z" />
        <path fill="#e9a45f" opacity=".6" d="M852 782c24-34 40-78 92-92 40-10 60-34 110-38-40 22-56 40-84 54-44 22-60 52-118 76z" />
        <path fill="#0a162c" opacity=".55" d="M1040 900c14-70 70-90 96-140 20-38 60-56 108-92 44 14 60 44 104 60 70 26 150 40 252 34v138z" />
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
      </svg>
    </div>
  );
}
