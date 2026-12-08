import React from 'react';
import { navigate } from '../../lib/router';

type LinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** Enlace interno: navega sin recargar salvo con teclas modificadoras o botón central. */
export const Link: React.FC<LinkProps> = ({ href, onClick, target, ...rest }) => {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (target && target !== '_self')
    ) {
      return;
    }
    event.preventDefault();
    navigate(href);
  };
  return <a href={href} target={target} onClick={handleClick} {...rest} />;
};
