"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "../../lib/firebase";
import { addTask, getUserTasks } from "../../lib/tasks";
import { logoutUser } from "../../lib/auth";


export default function Dashboard() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [tasks, setTasks] = useState([]);
  

 useEffect(() => {
  const unsubscribe = auth.onAuthStateChanged((user) => {
    if (!user) {
      router.push("/");
    } else {
      loadTasks();
    }
  });

  return () => unsubscribe();
}, []);


  const loadTasks = async () => {
    const data = await getUserTasks();
    setTasks(data);
  };

  const handleAddTask = async () => {
    if (!title || !deadline) return;
    await addTask(title, deadline);
    setTitle("");
    setDeadline("");
    loadTasks();
  };

  const dash = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6fb"
  },
  card: {
    width: "420px",
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px"
  },
  logout: {
    background: "#ff4d4d",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },
  addBtn: {
    width: "100%",
    padding: "10px",
    background: "#667eea",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "15px"
  },
  list: {
    listStyle: "none",
    padding: 0
  },
  taskItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px",
    marginBottom: "8px",
    background: "#f1f3f9",
    borderRadius: "6px"
  },
  date: {
    fontSize: "12px",
    color: "#555"
  }
};


  return (
  <div style={dash.container}>
    <div style={dash.card}>
      <div style={dash.header}>
        <h2>📋 My Tasks</h2>
        <button onClick={logoutUser} style={dash.logout}>
          Logout
        </button>
      </div>

      <input
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={dash.input}
      />

      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        style={dash.input}
      />

      <button onClick={handleAddTask} style={dash.addBtn}>
        ➕ Add Task
      </button>

      <ul style={dash.list}>
        {tasks.map(task => (
          <li key={task.id} style={dash.taskItem}>
            <span>{task.title}</span>
            <span style={dash.date}>{task.deadline}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

}
