/** The picture behind a video until its YouTube thumbnail loads. */
export function VideoPoster({ worship = false }: { worship?: boolean }) {
  const c = worship ? ["#352d68", "#c56f86", "#8a4c84", "#1b1c4a"] : ["#1b335f", "#e9a45f", "#6d6488", "#0d1d3a"];
  return (
    <svg className="poster" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="640" height="360" fill={c[0]} />
      <circle cx="320" cy="250" r="230" fill={c[1]} opacity=".28" />
      <circle cx="320" cy="250" r="160" fill={c[1]} opacity=".4" />
      <circle cx="320" cy="250" r="94" fill={c[1]} />
      <path fill={c[2]} d="M0 262c120-40 210-10 330-14 120-4 200-40 310-10v122H0z" />
      <path fill={c[3]} d="M0 312c150-46 280-22 380-10 100 10 180-20 260-10v68H0z" />
    </svg>
  );
}
