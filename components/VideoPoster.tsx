/** The cover for worship videos, and the backdrop while a message's picture loads. */
export function VideoPoster() {
  return (
    <svg className="poster" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="640" height="360" fill="#352d68" />
      <circle cx="320" cy="250" r="230" fill="#c56f86" opacity=".28" />
      <circle cx="320" cy="250" r="160" fill="#c56f86" opacity=".4" />
      <circle cx="320" cy="250" r="94" fill="#c56f86" />
      <path fill="#8a4c84" d="M0 262c120-40 210-10 330-14 120-4 200-40 310-10v122H0z" />
      <path fill="#1b1c4a" d="M0 312c150-46 280-22 380-10 100 10 180-20 260-10v68H0z" />
    </svg>
  );
}
