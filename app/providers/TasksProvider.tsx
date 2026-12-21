
"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";
import { useTasks } from "../hooks/useTasks";

type TasksContextType = ReturnType<typeof useTasks>;

const TasksContext = createContext<TasksContextType | undefined>(
  undefined
);

export function TasksProvider({ children }: { children: ReactNode }) {
  const tasks = useTasks();

  return (
    <TasksContext.Provider value={tasks}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasksContext() {
  const context = useContext(TasksContext);

  if (!context) {
    throw new Error(
      "useTasksContext must be used within TasksProvider"
    );
  }

  return context;
}
