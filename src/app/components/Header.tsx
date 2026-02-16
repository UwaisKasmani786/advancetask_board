import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import { Button } from './ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './ui/alert-dialog';
import { CheckSquare, LogOut, RefreshCw } from 'lucide-react';

export function Header() {
  const { logout } = useAuth();
  const { resetBoard } = useTasks();
  const [resetDialogOpen, setResetDialogOpen] = useState(false);

  const handleReset = () => {
    resetBoard();
    setResetDialogOpen(false);
  };

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <CheckSquare className="size-6 text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-lg">Task Board</h1>
            <p className="text-xs text-muted-foreground">Manage your tasks efficiently</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <AlertDialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
            <AlertDialogTrigger asChild>
              <Button variant="outline" size="sm">
                <RefreshCw className="size-4 mr-2" />
                Reset Board
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete all tasks and activity logs. This action cannot be
                  undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleReset}>Reset Board</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <Button variant="outline" size="sm" onClick={logout}>
            <LogOut className="size-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}
