import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TaskProvider, useTasks } from '../app/context/TaskContext';

function TestComponent() {
  const { tasks, addTask, updateTask, deleteTask } = useTasks();

  return (
    <div>
      <div data-testid="task-count">{tasks.length}</div>
      <button
        onClick={() =>
          addTask({
            title: 'New Task',
            description: 'Test',
            priority: 'medium',
            status: 'todo',
            tags: [],
          })
        }
      >
        Add Task
      </button>
      {tasks.map((task) => (
        <div key={task.id}>
          <span>{task.title}</span>
          <button onClick={() => updateTask(task.id, { title: 'Updated' })}>
            Update
          </button>
          <button onClick={() => deleteTask(task.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

describe('Task Context', () => {
  it('should add a new task', async () => {
    const user = userEvent.setup();
    render(
      <TaskProvider>
        <TestComponent />
      </TaskProvider>
    );

    expect(screen.getByTestId('task-count')).toHaveTextContent('0');

    await user.click(screen.getByText('Add Task'));

    await waitFor(() => {
      expect(screen.getByTestId('task-count')).toHaveTextContent('1');
    });
    expect(screen.getByText('New Task')).toBeInTheDocument();
  });

  it('should update a task', async () => {
    const user = userEvent.setup();
    render(
      <TaskProvider>
        <TestComponent />
      </TaskProvider>
    );

    await user.click(screen.getByText('Add Task'));
    await waitFor(() => expect(screen.getByText('New Task')).toBeInTheDocument());

    await user.click(screen.getByText('Update'));

    await waitFor(() => {
      expect(screen.getByText('Updated')).toBeInTheDocument();
    });
  });

  it('should delete a task', async () => {
    const user = userEvent.setup();
    render(
      <TaskProvider>
        <TestComponent />
      </TaskProvider>
    );

    await user.click(screen.getByText('Add Task'));
    await waitFor(() => expect(screen.getByText('New Task')).toBeInTheDocument());

    await user.click(screen.getByText('Delete'));

    await waitFor(() => {
      expect(screen.getByTestId('task-count')).toHaveTextContent('0');
    });
  });
});
