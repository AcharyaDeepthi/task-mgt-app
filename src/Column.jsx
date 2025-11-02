import React from "react";
import Task from "./Task";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";

export const Column = ({ id, title, tasks, onDelete, onEdit }) => {
  const { setNodeRef } = useDroppable({ id });
  return (
    <div className="column" ref={setNodeRef}>
      <div className={`col-${title}`}>
        <h3>{title}</h3>
      </div>

      <SortableContext
        id={id}
        items={tasks.map((task) => task.id)}
        strategy={verticalListSortingStrategy}
      >
        {tasks.length === 0 ? (
          <p className="no-tasks">No tasks</p>
        ) : (
          tasks.map((task) => (
            <Task
              key={task.id}
              task={task}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))
        )}
      </SortableContext>
    </div>
  );
};
