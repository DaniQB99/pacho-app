import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { usePrefersReducedMotion } from '../../lib/usePrefersReducedMotion';

interface ParallaxProps {
  children: React.ReactNode;
  /** Desplazamiento máximo en px (sube al bajar, baja al subir). */
  distance?: number;
  className?: string;
}

/**
 * Desplaza su contenido según el scroll mientras cruza la pantalla.
 * Reversible y sin re-render (valores de framer-motion). Sin movimiento si
 * el usuario pide menos movimiento.
 */
export const Parallax: React.FC<ParallaxProps> = ({ children, distance = 40, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <motion.div ref={ref} style={reduced ? undefined : { y }} className={`relative ${className}`}>
      {children}
    </motion.div>
  );
};

/** Aparece suavemente al entrar en pantalla (solo opacidad con menos movimiento: MotionConfig). */
export const Reveal: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({
  children,
  className = '',
  delay = 0,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
    className={className}
  >
    {children}
  </motion.div>
);
