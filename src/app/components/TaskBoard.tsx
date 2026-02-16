import React, { useState, useMemo } from 'react';
import { useTasks } from '../context/TaskContext';
import { TaskColumn } from './TaskColumn';
import { ActivityLog } from './ActivityLog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Search, Filter } from 'lucide-react';
import { TaskPriority } from '../types/task';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

export function TaskBoard() {
  const { tasks } = useTasks();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPriority, setFilterPriority] = useState<TaskPriority | 'all'>('all');
  const [sortByDueDate, setSortByDueDate] = useState<'none' | 'asc' | 'desc'>('none');

  const filteredAndSortedTasks = useMemo(() => {
    let result = [...tasks];

    // Search by title
    if (searchQuery.trim()) {
      result = result.filter((task) =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by priority
    if (filterPriority !== 'all') {
      result = result.filter((task) => task.priority === filterPriority);
    }

    // Sort by due date
    if (sortByDueDate !== 'none') {
      result.sort((a, b) => {
        // Tasks without due dates go last
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;

        const dateA = new Date(a.dueDate).getTime();
        const dateB = new Date(b.dueDate).getTime();

        return sortByDueDate === 'asc' ? dateA - dateB : dateB - dateA;
      });
    }

    return result;
  }, [tasks, searchQuery, filterPriority, sortByDueDate]);

  const todoTasks = filteredAndSortedTasks.filter((task) => task.status === 'todo');
  const doingTasks = filteredAndSortedTasks.filter((task) => task.status === 'doing');
  const doneTasks = filteredAndSortedTasks.filter((task) => task.status === 'done');

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-6 bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search" className="flex items-center gap-2">
                <Search className="size-4" />
                Search by Title
              </Label>
              <Input
                id="search"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="filter" className="flex items-center gap-2">
                <Filter className="size-4" />
                Filter by Priority
              </Label>
              <Select value={filterPriority} onValueChange={(value) => setFilterPriority(value as TaskPriority | 'all')}>
                <SelectTrigger id="filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="sort">Sort by Due Date</Label>
              <Select value={sortByDueDate} onValueChange={(value) => setSortByDueDate(value as 'none' | 'asc' | 'desc')}>
                <SelectTrigger id="sort">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No Sorting</SelectItem>
                  <SelectItem value="asc">Earliest First</SelectItem>
                  <SelectItem value="desc">Latest First</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[calc(100vh-240px)]">
              <TaskColumn status="todo" title="To Do" tasks={todoTasks} />
              <TaskColumn status="doing" title="Doing" tasks={doingTasks} />
              <TaskColumn status="done" title="Done" tasks={doneTasks} />
            </div>
          </div>

          <div className="lg:col-span-1">
            <ActivityLog />
          </div>
        </div>
      </div>
    </DndProvider>
  );
}
