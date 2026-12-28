import Link from "next/link";
import type { ComponentProps } from "react";

const preview = process.env.NEXT_PUBLIC_PREVIEW === "1";
type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

/** A link to another page of this site. */
export function PageLink({ href, ...rest }: Props) {
  if (!preview) return <Link href={href} {...rest} />;
  const [path, anchor] = href.split("#");
  return <a href={`#${anchor ?? (path === "/" ? "home" : path.slice(1))}`} {...rest} />;
}
