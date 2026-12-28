import pastor from "@/content/photos/pastor-theresa-inniss.webp";

export function PastorPhoto() {
  return (
    <div className="pastor-photo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={pastor.src} width={pastor.width} height={pastor.height} loading="lazy" alt="Pastor Theresa Inniss, smiling, in a bright blue jacket" />
    </div>
  );
}
