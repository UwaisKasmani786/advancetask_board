import React, { createContext, useContext, useState, useEffect } from 'react';
import { Task, ActivityLog, TaskStatus, TaskPriority, ActivityAction } from '../types/task';
import { storage } from '../utils/storage';

interface TaskContextType {
  tasks: Task[];
  activities: ActivityLog[];
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, task: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, newStatus: TaskStatus) => void;
  resetBoard: () => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(() => storage.getTasks());
  const [activities, setActivities] = useState<ActivityLog[]>(() => storage.getActivities());

  useEffect(() => {
    storage.saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    storage.saveActivities(activities);
  }, [activities]);

  const addActivity = (action: ActivityAction, taskTitle: string, details?: string) => {
    const activity: ActivityLog = {
      id: `activity-${Date.now()}-${Math.random()}`,
      action,
      taskTitle,
      timestamp: new Date().toISOString(),
      details,
    };
    setActivities((prev) => [activity, ...prev].slice(0, 50)); // Keep last 50 activities
  };

  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: `task-${Date.now()}-${Math.random()}`,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [...prev, newTask]);
    addActivity('created', newTask.title);
  };

  const updateTask = (id: string, updatedFields: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          return { ...task, ...updatedFields };
        }
        return task;
      })
    );
    const task = tasks.find((t) => t.id === id);
    if (task) {
      addActivity('edited', task.title);
    }
  };

  const deleteTask = (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (task) {
      setTasks((prev) => prev.filter((t) => t.id !== id));
      addActivity('deleted', task.title);
    }
  };

  const moveTask = (id: string, newStatus: TaskStatus) => {
    setTasks((prev) => {
      const task = prev.find((t) => t.id === id);
      if (task && task.status !== newStatus) {
        addActivity('moved', task.title, `from ${task.status} to ${newStatus}`);
        return prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t));
      }
      return prev;
    });
  };

  const resetBoard = () => {
    setTasks([]);
    setActivities([]);
    storage.resetBoard();
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        activities,
        addTask,
        updateTask,
        deleteTask,
        moveTask,
        resetBoard,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within TaskProvider');
  }
  return context;
}
