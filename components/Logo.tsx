import logo from "@/content/photos/logo.webp";

/** The church's logo on a white disc. The church's name always appears in text beside it. */
export function Logo({ size }: { size: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="logo" src={logo.src} width={size} height={size} alt="" />;
}
