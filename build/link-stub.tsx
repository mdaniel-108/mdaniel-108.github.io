import type { ReactNode, AnchorHTMLAttributes } from "react";
export default function Link({ href, children, ...rest }: { href: string; children: ReactNode } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a href={href} {...rest}>{children}</a>;
}
