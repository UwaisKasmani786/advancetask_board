import { describe, it, expect, beforeEach } from 'vitest';
import { storage } from '../app/utils/storage';
import { Task, ActivityLog } from '../app/types/task';

describe('Storage Utilities', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should save and retrieve tasks', () => {
    const tasks: Task[] = [
      {
        id: '1',
        title: 'Test Task',
        description: 'Test Description',
        priority: 'high',
        status: 'todo',
        tags: ['test'],
        createdAt: new Date().toISOString(),
      },
    ];

    storage.saveTasks(tasks);
    const retrieved = storage.getTasks();

    expect(retrieved).toEqual(tasks);
    expect(retrieved[0].title).toBe('Test Task');
  });

  it('should save and retrieve activities', () => {
    const activities: ActivityLog[] = [
      {
        id: '1',
        action: 'created',
        taskTitle: 'Test Task',
        timestamp: new Date().toISOString(),
      },
    ];

    storage.saveActivities(activities);
    const retrieved = storage.getActivities();

    expect(retrieved).toEqual(activities);
    expect(retrieved[0].action).toBe('created');
  });

  it('should handle missing data gracefully', () => {
    const tasks = storage.getTasks();
    const activities = storage.getActivities();
    const auth = storage.getAuth();

    expect(tasks).toEqual([]);
    expect(activities).toEqual([]);
    expect(auth).toBeNull();
  });

  it('should reset board data', () => {
    const tasks: Task[] = [
      {
        id: '1',
        title: 'Test',
        priority: 'medium',
        status: 'todo',
        tags: [],
        createdAt: new Date().toISOString(),
      },
    ];

    storage.saveTasks(tasks);
    storage.resetBoard();

    expect(storage.getTasks()).toEqual([]);
  });
});
