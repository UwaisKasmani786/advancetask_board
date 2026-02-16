import { Task, ActivityLog } from '../types/task';

const TASKS_KEY = 'taskboard_tasks';
const ACTIVITIES_KEY = 'taskboard_activities';
const AUTH_KEY = 'taskboard_auth';

export const storage = {
  getTasks(): Task[] {
    try {
      const data = localStorage.getItem(TASKS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading tasks:', error);
      return [];
    }
  },

  saveTasks(tasks: Task[]): void {
    try {
      localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  },

  getActivities(): ActivityLog[] {
    try {
      const data = localStorage.getItem(ACTIVITIES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading activities:', error);
      return [];
    }
  },

  saveActivities(activities: ActivityLog[]): void {
    try {
      localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(activities));
    } catch (error) {
      console.error('Error saving activities:', error);
    }
  },

  getAuth(): { email: string; rememberMe: boolean } | null {
    try {
      const data = localStorage.getItem(AUTH_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading auth:', error);
      return null;
    }
  },

  saveAuth(email: string, rememberMe: boolean): void {
    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify({ email, rememberMe }));
    } catch (error) {
      console.error('Error saving auth:', error);
    }
  },

  clearAuth(): void {
    try {
      localStorage.removeItem(AUTH_KEY);
    } catch (error) {
      console.error('Error clearing auth:', error);
    }
  },

  resetBoard(): void {
    try {
      localStorage.removeItem(TASKS_KEY);
      localStorage.removeItem(ACTIVITIES_KEY);
    } catch (error) {
      console.error('Error resetting board:', error);
    }
  },
};
