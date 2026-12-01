import type { AnchorHTMLAttributes, ReactNode } from 'react';
import type { RouteId } from '../content';
import { useRouter, type TransitionKind } from '../navigation/router';
import { href } from '../utils/routes';

interface Props extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: RouteId;
  transition?: TransitionKind;
  children: ReactNode;
}

/** Enllaç intern: URL real (compartible, obrible en pestanya nova) + navegació sense recàrrega. */
export default function Link({ to, transition, children, onClick, ...rest }: Props) {
  const { lang, navigate } = useRouter();
  return (
    <a
      href={href(lang, to)}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        navigate(to, { transition });
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
