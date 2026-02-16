import React from 'react';
import { useTasks } from '../context/TaskContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { Activity, Plus, Edit, Move, Trash } from 'lucide-react';
import { ActivityAction } from '../types/task';

const actionIcons: Record<ActivityAction, React.ReactNode> = {
  created: <Plus className="size-4 text-green-600" />,
  edited: <Edit className="size-4 text-blue-600" />,
  moved: <Move className="size-4 text-purple-600" />,
  deleted: <Trash className="size-4 text-red-600" />,
};

const actionText: Record<ActivityAction, string> = {
  created: 'created',
  edited: 'edited',
  moved: 'moved',
  deleted: 'deleted',
};

export function ActivityLog() {
  const { activities } = useTasks();

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Activity className="size-5" />
          Activity Log
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[600px] px-6 pb-6">
          {activities.length === 0 ? (
            <div className="text-center text-muted-foreground text-sm py-8">
              No activity yet
            </div>
          ) : (
            <div className="space-y-3">
              {activities.map((activity) => (
                <div key={activity.id} className="flex gap-3 items-start">
                  <div className="mt-0.5">{actionIcons[activity.action]}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">
                      <span className="font-medium">{activity.taskTitle}</span>{' '}
                      <span className="text-muted-foreground">
                        was {actionText[activity.action]}
                      </span>
                    </p>
                    {activity.details && (
                      <p className="text-xs text-muted-foreground">{activity.details}</p>
                    )}
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatTimestamp(activity.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
