import type { Task } from "../types/Task";
import TodoItem from "./TodoItem";

interface Props {
  tasks: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, text: string) => void;
}

function TodoList({ tasks, onToggle, onDelete, onEdit }: Props) {
  if (tasks.length === 0) {
    return <p className="empty">No tasks yet ✨</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

export default TodoList;
