import React, { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const Task = ({ task, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [updatedTitle, setUpdatedTitle] = useState(task.title);
  const [updatedStatus, setUpdatedStatus] = useState(task.status);

  const handleSave = () => {
    if (!updatedTitle.trim()) return;
    onEdit(task.id, updatedTitle, updatedStatus);
    setIsEditing(false);
  };

  const {attributes, listeners, setNodeRef, transition, transform} = useSortable({id: task.id})

  const styles ={
    transform:CSS.Transform.toString(transform),
    transition
  }

  return (
    <div className="task" ref={setNodeRef} {...attributes} {...listeners} style={styles}>
      {isEditing ? (
        <div className="edit-form">
          <input
            type="text"
            value={updatedTitle}
            onChange={(e) => setUpdatedTitle(e.target.value)}
          />
          <select
            value={updatedStatus}
            onChange={(e) => setUpdatedStatus(e.target.value)}
          >
            <option value="Todo">Todo</option>
            <option value="In-Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <button onClick={handleSave}>Save</button>

            <button
              onClick={() => setIsEditing(false)}
              style={{ background: "#9e9e9e" }}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
        
          <span>{task.title}</span>
          <div style={{ display: "flex", gap: "5px" }}>
            <button
              style={{ background: "#2196f3" }}
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button onClick={() => onDelete(task.id)}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Task;
