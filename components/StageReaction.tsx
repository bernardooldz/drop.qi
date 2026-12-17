"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { MascotPose } from "@/lib/categories";

interface StageReaction {
  pose: MascotPose;
  celebrate: () => void;
}

const noop = () => {};
// Fora de um provider (ex.: card no modal do calendário) os mascotes ficam parados.
const ReactionContext = createContext<StageReaction>({ pose: "idle", celebrate: noop });

const AMBIENT_POSES: readonly MascotPose[] = ["idle", "idea", "action"];
const POSE_INTERVAL_MS = 4500;
const CELEBRATION_MS = 2600;

export function ReactionProvider({ children }: { children: ReactNode }) {
  const [ambientIndex, setAmbientIndex] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const celebrateTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let intervalId: ReturnType<typeof setInterval> | undefined;

    const syncCycle = () => {
      clearInterval(intervalId);
      if (mediaQuery.matches) {
        setAmbientIndex(0);
        return;
      }
      intervalId = setInterval(() => {
        setAmbientIndex((current) => (current + 1) % AMBIENT_POSES.length);
      }, POSE_INTERVAL_MS);
    };

    syncCycle();
    mediaQuery.addEventListener("change", syncCycle);

    return () => {
      clearInterval(intervalId);
      mediaQuery.removeEventListener("change", syncCycle);
    };
  }, []);

  const celebrate = useCallback(() => {
    clearTimeout(celebrateTimer.current);
    setCelebrating(true);
    celebrateTimer.current = setTimeout(() => setCelebrating(false), CELEBRATION_MS);
  }, []);

  useEffect(() => () => clearTimeout(celebrateTimer.current), []);

  const pose: MascotPose = celebrating ? "celebrate" : AMBIENT_POSES[ambientIndex];

  return <ReactionContext.Provider value={{ pose, celebrate }}>{children}</ReactionContext.Provider>;
}

export function useStageReaction() {
  return useContext(ReactionContext);
}
