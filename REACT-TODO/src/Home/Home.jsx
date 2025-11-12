import React from "react";
import { useState } from "react";


function Home() {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [tasks, setTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [deletedTasks, setDeletedTasks] = useState([]);
  const [editId, setEditId] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = () => 
  {
    
    if (!task.trim() || !date.trim()) 
    {
      alert("Please enter both task and date!");
      return;
    }

     const selectedDate = new Date(date);
    const now = new Date();
    if (selectedDate < now) 
    {
      alert("You cannot select a past date!");
      return;
    }

    if (editId) 
    {

      const updated = tasks.map((t) =>
        t.id === editId ? { ...t, name: task, date: date } : t
      );
      setTasks(updated);
      setEditId(null);
    } 
    
    else 
    {
      const newTask = 
      {
        id: tasks.length + 1,
        name: task,
        date: date,
      };
      setTasks([...tasks, newTask]);
    }

    setTask("");
    setDate("");
  };

  const handleComplete = (id) => 
  {
    const completedTask = tasks.find((t) => t.id === id);
    setCompletedTasks([completedTask, ...completedTasks]);
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handleDelete = (id, type = "active") => 
  {
    if (type === "active") 
    {
      const deleted = tasks.find((t) => t.id === id);
      setDeletedTasks([deleted, ...deletedTasks]);
      setTasks(tasks.filter((t) => t.id !== id));
    } 
    else if (type === "completed") 
    {
      const deleted = completedTasks.find((t) => t.id === id);
      setDeletedTasks([deleted, ...deletedTasks]);
      setCompletedTasks(completedTasks.filter((t) => t.id !== id));
    }
  };

  const handleEdit = (task) => 
  {
    setTask(task.name);
    setDate(task.date);
    setEditId(task.id);
  };

  const getDayLabel = (dateStr) => 
  {
    const taskDate = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    taskDate.setHours(0, 0, 0, 0);
    const diff = (taskDate - today) / (1000 * 60 * 60 * 24);
    if (diff === 0) return "Today";
    if (diff === 1) return "Tomorrow";
    if (diff === -1) return "Yesterday";
    return taskDate.toLocaleDateString();
  };

  const filteredTasks = () => 
  {
    if (activeTab === "all") return tasks
    if (activeTab === "completed") return completedTasks
    if (activeTab === "deleted") return deletedTasks
    return [];
  };

  return (
    <div style={{ display: "flex", fontFamily: "Poppins, sans-serif" }}>

      <div
        style = 
        {{
          width: "180px",
          backgroundColor: "#f7f7f7",
          padding: "20px",
          borderRight: "1px solid #ddd",
          height: "100vh",
        }}
      >
        <h2 style = 
              {{ 
                  
                 marginBottom: "20px" 
              }}>Menu
        </h2>
        {["all", "completed", "deleted"].map((tab) => (
          <div
            key = {tab}
            onClick = {() => setActiveTab(tab)}
            style = 
            {{
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "8px",
              cursor: "pointer",
              backgroundColor: activeTab === tab ? "#ff5e62" : "transparent",
              color: activeTab === tab ? "white" : "black",
            }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </div>
        ))}
      </div>


      <div style = 
              {{ 
                  flex: 1, 
                  padding: "30px" 
              }}>
        <h1 style = 
                {{ 
                     fontSize: "28px", 
                     marginBottom: "20px" 
                  }}>Personal Task Manager 📝
          </h1>

        {activeTab !== "deleted" && (
          <div style={{ marginBottom: "20px" }}>
            <input
              type="text"
              placeholder="Enter your task..."
              value={task}
              onChange={(e) => setTask(e.target.value)}
              style={{
                height: "45px",
                width: "250px",
                marginRight: "10px",
                borderRadius: "8px",
                paddingLeft: "10px",
              }}
            />
            <input
              type = "date"
              value = {date}
              min = {today}
              onChange = {(e) => setDate(e.target.value)}
              style = 
              {{
                height: "45px",
                width: "180px",
                marginRight: "10px",
                borderRadius: "8px",
                paddingLeft: "5px",
              }}
            />
            <button
              onClick = {handleSubmit}
              style = 
              {{
                height: "45px",
                width: "80px",
                borderRadius: "10px",
                backgroundColor: editId ? "orange" : "lightcoral",
                cursor: "pointer",
                border: "none",
                color: "white",
              }}
            >
              {editId ? "Update" : "Add"}
            </button>
          </div>
        )}


        <ul style = 
              {{ 
                 listStyle: "none", 
                 padding: 0 
              }}>
          {filteredTasks().map((t) => (
            <li
              key = {t.id}
              style = 
              {{
                backgroundColor: "#fff0f0",
                padding: "15px",
                borderRadius: "10px",
                marginBottom: "15px",
              }}
            >
              <div>
                <span>{t.name}</span>
                <br />
                <span style = 
                      {{ 
                           color: "gray", 
                           fontSize: "14px" 
                      }}>
                  ⏰ {t.date} — {getDayLabel(t.date)}
                </span>
              </div>

              {activeTab !== "deleted" && (
                <div
                  style = 
                  {{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: "10px",
                  }}
                >
                  {activeTab === "all" && (
                    <>
                      <button
                        onClick = {() => handleComplete(t.id)}
                        style = 
                        {{
                          backgroundColor: "lightgreen",
                          border: "none",
                          borderRadius: "5px",
                          padding: "5px 10px",
                          cursor: "pointer",
                          fontSize: "14px",
                        }}
                      >
                        Complete
                      </button>
                      <button
                        onClick = {() => handleEdit(t)}
                        style = 
                        {{
                          backgroundColor: "orange",
                          border: "none",
                          borderRadius: "5px",
                          padding: "5px 10px",
                          cursor: "pointer",
                          fontSize: "14px",
                        }}
                      >
                        Edit
                      </button>
                    </>
                  )}

                  <button
                    onClick = {() =>
                      handleDelete(
                        t.id,
                        activeTab === "all" ? "active" : "completed"
                      )
                    }
                    style = 
                    {{
                      backgroundColor: "red",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      padding: "5px 10px",
                      cursor: "pointer",
                      fontSize: "14px",
                    }}
                  >
                    Delete
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Home;
