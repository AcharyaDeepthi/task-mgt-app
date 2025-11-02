import React, { useState } from "react";
import { tasks as initialTasks } from "./tasksData";
import { Column } from "./Column";
import "./App.css";
import { nanoid } from "nanoid";
import { closestCorners, DndContext } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";

const App = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState("");
  const [status, setStatus] = useState("Todo");
  const [searchTerm, setSearchTerm] = useState('')

  const handleDelete = (id) => {
    setTasks((prevTask) => prevTask.filter((task) => task.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!newTask.trim()) return;

    const newId = nanoid();
    const task = { id: newId, title: newTask, status: status };
    console.log(task);
    setTasks((prev) => [...prev, task]);
    setNewTask("");
    setStatus("Todo");
  };


  console.log(tasks);

  const handleEdit = (id, newTitle, newStatus) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, title: newTitle, status: newStatus } : task
      )
    );
  };

  const todo = tasks.filter((task) => task.status === "Todo");
  const inProgress = tasks.filter((task) => task.status === "In-Progress");
  const done = tasks.filter((task) => task.status === "Done");

  // const statuses = ["Todo", "In-Progress", "Done"]

 const handleDragEnd = (event) => {
  const { active, over } = event;

  console.log(over)

  console.log("Active Task:", active.id, "Over ID:", over.id);

  if (!over) return;
  if (active.id === over.id) return;

  setTasks((prevTasks) => {
    const activeTask = prevTasks.find((task) => task.id === active.id);
    if(!activeTask) return  


    const overTask = prevTasks.find((task) => task.id === over.id);

    const isOverColumn = ["Todo", "In-Progress", "Done"].includes(over.id)
    console.log(isOverColumn)

    // same column reorder
    if (activeTask && overTask && activeTask.status === overTask.status) {
      const sameColTasks = prevTasks.filter(
        (task) => task.status === activeTask.status
      );

      const oldIndex = sameColTasks.findIndex((task) => task.id === active.id);
      const newIndex = sameColTasks.findIndex((task) => task.id === over.id);

      const reordered = arrayMove(sameColTasks, oldIndex, newIndex);
      // console.log(reordered)

      const otherTaks = prevTasks.filter((t)=> t.status !== activeTask.status)

      return [...otherTaks, ...reordered]

      // keep tasks from other columns unchanged
      // return prevTasks.map((task) => {
      //   console.log(task)
      //   if (task.status !== activeTask.status) return task;
      //   return reordered.find((r) => r.id === task.id) || task;
      // });
    }

    // move to different column
    if (overTask || isOverColumn) {
      const newStatus = isOverColumn ? over.id : overTask.status
      console.log(over.id)
      return prevTasks.map((task) =>
        task.id === active.id ? { ...task, status: newStatus } : task
      );
    }

    return prevTasks;
  });
};

// const getPosition = (id) => tasks.findIndex(task=>task.id === id)

// const handleDragEnd = (event)=>{
//   let {active, over} = event
  
//   const originalPos = getPosition(active.id)
//   const newPos = getPosition(over.id)

//   if(active.id === over.id ) return

//   setTasks(arrayMove(tasks, originalPos, newPos))


// }

const handleTaskSearch = (term)=>{
  console.log(term)
  const filteredTask = tasks.filter(task=> task.title.toLowerCase().indexOf(term.toLowerCase())>-1)
  console.log(filteredTask)
}

  return (
    <main>
      <h1>Task Management Dashboard</h1>

<div style={{display:"flex", justifyContent:"space-around", alignItems:"center"}}>
  <div>
      <form className="add-task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter a new task"
          value={newTask}
          onChange={(e) => {
            setNewTask(e.target.value);
          }}
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="Todo">Todo</option>
          <option value="In-Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>

        <button type="submit">Add Task</button>
        </form>
        </div>
<div style={{display:"flex", justifyContent:"space-between", gap:"5px"}}>
   <input className="search-task" type="text"
        placeholder="enter task name to search"
        value={searchTerm}
        onChange={(e)=> setSearchTerm(e.target.value) }/>
        <button type="button" onClick={()=>handleTaskSearch(searchTerm)} style={{width:"60px", height:"20px", margin:"30px 0"}}>Search</button>
</div>
       
      
</div>

      <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
      <div className="board">
        <Column
        id="Todo"
          title="Todo"
          tasks={todo}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
        <Column
        id="In-Progress"
          title="In-Progress"
          tasks={inProgress}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
        <Column
        id="Done"
          title="Done"
          tasks={done}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      </div>
      </DndContext>
    </main>
  );
};

export default App;
