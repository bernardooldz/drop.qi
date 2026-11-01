"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { MascotPose } from "@/lib/categories";

interface StageReaction {
  pose: MascotPose;
  setHovering: (hovering: boolean) => void;
  celebrate: () => void;
}

const noop = () => {};
// Fora de um provider (ex.: card no modal do calendário) os mascotes ficam parados.
const ReactionContext = createContext<StageReaction>({ pose: "idle", setHovering: noop, celebrate: noop });

const CELEBRATION_MS = 2600;

export function ReactionProvider({ children }: { children: ReactNode }) {
  const [hovering, setHovering] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const celebrate = useCallback(() => {
    clearTimeout(timer.current);
    setCelebrating(true);
    timer.current = setTimeout(() => setCelebrating(false), CELEBRATION_MS);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const pose: MascotPose = celebrating ? "celebrate" : hovering ? "idea" : "idle";

  return <ReactionContext.Provider value={{ pose, setHovering, celebrate }}>{children}</ReactionContext.Provider>;
}

export function useStageReaction() {
  return useContext(ReactionContext);
}

// Área do card que deixa os mascotes "pensativos" enquanto o usuário lê.
export function HoverZone({ children, className }: { children: ReactNode; className?: string }) {
  const { setHovering } = useStageReaction();
  return (
    <div
      className={className}
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      {children}
    </div>
  );
}
