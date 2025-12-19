import { type Task } from "../App";
import TaskItem from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  onDeleteTask: (id: number) => void;
}

export default function TaskList({
  tasks,
  onDeleteTask,
}: TaskListProps) {
  if (tasks.length === 0) {
    return <p>No tasks available</p>;
  }

  return (
    <ul>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDeleteTask}
        />
      ))}
    </ul>
  );
}
