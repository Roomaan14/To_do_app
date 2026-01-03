import { useState } from "react";
import type { Task } from "../types/Task";



interface Props {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, text: string) => void;
}

function TodoItem({ task, onToggle, onDelete, onEdit }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const saveEdit = () => {
    onEdit(task.id, editText);
    setIsEditing(false);
  };

  return (
    <li className={task.completed ? "done" : ""}>
      {isEditing ? (
        <>
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          <button onClick={saveEdit}>💾</button>
        </>
      ) : (
        <>
          <span onClick={() => onToggle(task.id)}>{task.text}</span>
          <div className="actions">
            <button onClick={() => setIsEditing(true)}>✏️</button>
            <button onClick={() => onDelete(task.id)}>❌</button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;
