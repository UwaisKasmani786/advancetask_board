import React, { useState } from 'react';
import { Task, TaskStatus } from '../types/task';
import { useTasks } from '../context/TaskContext';
import { TaskCard } from './TaskCard';
import { TaskDialog } from './TaskDialog';
import { Button } from './ui/button';
import { Plus } from 'lucide-react';
import { useDrop } from 'react-dnd';

interface TaskColumnProps {
  status: TaskStatus;
  title: string;
  tasks: Task[];
}

const columnColors = {
  todo: 'bg-gray-50 border-gray-200',
  doing: 'bg-blue-50 border-blue-200',
  done: 'bg-green-50 border-green-200',
};

export function TaskColumn({ status, title, tasks }: TaskColumnProps) {
  const { moveTask } = useTasks();
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'TASK',
    drop: (item: { id: string }) => {
      moveTask(item.id, status);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h2 className="font-semibold text-base">{title}</h2>
          <span className="bg-gray-200 text-gray-700 text-xs px-2 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="size-7 p-0"
          onClick={() => setCreateDialogOpen(true)}
        >
          <Plus className="size-4" />
        </Button>
      </div>

      <div
        ref={drop}
        className={`flex-1 p-3 rounded-lg border-2 ${columnColors[status]} ${
          isOver ? 'border-indigo-400 bg-indigo-50' : ''
        } transition-colors min-h-[200px]`}
      >
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
          {tasks.length === 0 && (
            <div className="text-center text-muted-foreground text-sm py-8">
              No tasks yet. Drag tasks here or click + to add.
            </div>
          )}
        </div>
      </div>

      <TaskDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        defaultStatus={status}
      />
    </div>
  );
}
