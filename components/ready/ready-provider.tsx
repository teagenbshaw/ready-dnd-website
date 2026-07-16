"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { applySecondWind, completeTask, createTask, moveTask, rescheduleTask, skipTask, startTask } from "@/lib/domain/tasks";
import type { Duration, ReadyTask, SecondWindChoice } from "@/lib/domain/types";
import { defaultAppearance, initialPlayer, type PlayerProfile, xpForTask } from "@/lib/domain/progression";
import { initialTasks } from "@/lib/mock-data";

type ReadyContextValue = {
  tasks: ReadyTask[];
  player: PlayerProfile;
  hydrated: boolean;
  addTask: (title: string, duration: Duration, date: string) => void;
  updateTask: (id: string, title: string, duration: Duration) => void;
  removeTask: (id: string) => void;
  start: (id: string) => void;
  complete: (id: string) => void;
  skip: (id: string) => void;
  reschedule: (id: string, date: string) => void;
  move: (id: string, direction: "up" | "down") => void;
  secondWind: (today: string, choice: SecondWindChoice, options?: { taskId?: string; title?: string; duration?: Duration }) => void;
  resetDemo: () => void;
  updatePlayer: (updates: Partial<PlayerProfile>) => void;
};

const ReadyContext = createContext<ReadyContextValue | null>(null);
const STORAGE_KEY = "ready-demo-state-v1";

export function ReadyProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [player, setPlayer] = useState(initialPlayer);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setTasks(parsed);
        else { setTasks(parsed.tasks ?? initialTasks); setPlayer(parsed.player ? { ...initialPlayer, ...parsed.player, appearance: { ...defaultAppearance, ...parsed.player.appearance } } : initialPlayer); }
      } catch { window.localStorage.removeItem(STORAGE_KEY); }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => { if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ tasks, player })); }, [tasks, player, hydrated]);

  const value = useMemo<ReadyContextValue>(() => ({
    tasks,
    player,
    hydrated,
    addTask: (title, duration, date) => setTasks((current) => createTask({ title, estimatedMinutes: duration, scheduledFor: date }, current)),
    updateTask: (id, title, duration) => setTasks((current) => current.map((task) => task.id === id ? { ...task, title: title.trim(), estimatedMinutes: duration } : task)),
    removeTask: (id) => setTasks((current) => current.filter((task) => task.id !== id).map((task, index) => ({ ...task, position: index + 1 }))),
    start: (id) => setTasks((current) => startTask(current, id)),
    complete: (id) => {
      const task = tasks.find((item) => item.id === id);
      setTasks((current) => completeTask(current, id));
      if (task && task.status !== "completed") setPlayer((current) => ({ ...current, xp: current.xp + xpForTask(task.estimatedMinutes) }));
    },
    skip: (id) => setTasks((current) => skipTask(current, id)),
    reschedule: (id, date) => setTasks((current) => rescheduleTask(current, id, date)),
    move: (id, direction) => setTasks((current) => moveTask(current, id, direction)),
    secondWind: (today, choice, options) => setTasks((current) => applySecondWind(current, today, choice, options)),
    resetDemo: () => { setTasks(initialTasks); setPlayer(initialPlayer); },
    updatePlayer: (updates) => setPlayer((current) => ({ ...current, ...updates })),
  }), [tasks, player, hydrated]);

  return <ReadyContext.Provider value={value}>{children}</ReadyContext.Provider>;
}

export function useReady() {
  const context = useContext(ReadyContext);
  if (!context) throw new Error("useReady must be used within ReadyProvider");
  return context;
}
