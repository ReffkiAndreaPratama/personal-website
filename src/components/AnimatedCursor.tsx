import { motion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function AnimatedCursor() {
  const [enabled, setEnabled] = useState(false);
  const [down, setDown] = useState(false);
  const x = useSpring(0, { stiffness: 500, damping: 35, mass: 0.4 });
  const y = useSpring(0, { stiffness: 500, damping: 35, mass: 0.4 });
  const x2 = useSpring(0, { stiffness: 220, damping: 28, mass: 0.6 });
  const y2 = useSpring(0, { stiffness: 220, damping: 28, mass: 0.6 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const apply = () => setEnabled(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      x2.set(e.clientX);
      y2.set(e.clientY);
    };
    const up = () => setDown(false);
    const dn = () => setDown(true);
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", dn);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", dn);
      window.removeEventListener("mouseup", up);
    };
  }, [enabled, x, y, x2, y2]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[90] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/50 mix-blend-difference"
        style={{ x: x2, y: y2, scale: down ? 0.85 : 1 }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[91] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 mix-blend-difference"
        style={{ x, y }}
      />
    </>
  );
}
