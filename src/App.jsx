  import React, { useRef, useState } from "react";
  import Swal from "sweetalert2";

  const App = () => {

    const showToast = (msg, icon) => {
      Swal.fire({
        toast: true,
        icon: icon,
        title: msg,
        position: "top-right",
        showConfirmButton: false,
        timer: 2000,
        timerProgressBar: true,
      });
    };

    const [task, setTask] = useState([]);
    const [editId, setEditId] = useState(null);
    const inpurRef = useRef(null);
    const priorityRef = useRef(null);
    

    const handleAddTask = () => {
        let taskName = inpurRef.current.value.trim();
        let priority = priorityRef.current.value.trim();

        if (!taskName) {
          showToast("Task name is required", "error");
          return;
        }

        if (!priority) {
          showToast("Please select a priority", "error");
          return;
        }

        if(editId){
          const updatedTaskList = task.map((task) => {
            return task.id === editId ? {...task, taskName, priority} : task;
          })
          setTask(updatedTaskList);
          showToast("Task Updated Successfully", "success");
          setEditId(null);

        }else{
          let taskObj = {
            id: Date.now(),
            taskName,
            priority,
        };
          setTask([...task, taskObj]);
          showToast("Task Added Successfully", "success");

    }
        inpurRef.current.value = "";
        priorityRef.current.value = "";
    }

    const handleDeleteTask = (id) => {
        const newTask = task.filter((task) => {
          return task.id !== id;
        })
        setTask(newTask);
        showToast("Task Deleted Successfully", "warning");

    }

    const handleUpdateTask= (taskName, taskPriority, id) => {
        inpurRef.current.value = taskName;
        priorityRef.current.value = taskPriority;
        setEditId(id);
    }

    const getPriorityColor = (priority) => {
      if (priority === "High") return "btn-danger"; // Red
      if (priority === "Medium") return "btn-warning"; // Yellow
      if (priority === "Low") return "btn-success"; // Green
      return "btn-secondary";
    };


    return (
      <>
        <div className="main-container ">
          <div className="wrapper">
            <h1 className="text-center text-black fw-bolder mb-4">To Do List🗒️</h1>
            <div className="d-flex gap-3 mb-2">
              <input
                type="text"
                id="input-tect"
                placeholder="Enter Your Task"
                className="rounded-3 border-0 form-control"
                ref={inpurRef}
              />
              <select
                name=""
                id="priority"
                className="rounded-3 form-select"
                ref={priorityRef}
              >
                <option value="">Select your Priority</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            {editId === null ? (
              <button className="btn btn-dark add-btn" onClick={handleAddTask}>
                Add Task
              </button>
            ) : (
              <button className="btn btn-success add-btn" onClick={handleAddTask}>
                Update Task
              </button>
            )}

            <div className="mt-5">
              {task.map((task) => {
                return (
                  <ul className="p-0" key={task.id}>
                    <li>
                      <div className="task-item d-flex justify-content-between bg-color">
                        <div>
                          <h3>{task.taskName}</h3>
                        </div>
                        <div className="d-flex gap-2">
                          <button
                            className={`btn rounded-5 text-white ${getPriorityColor(
                              task.priority
                            )}`}
                          >
                            {task.priority} Priority
                          </button>
                          <button
                            className="btn btn-info text-white fs-5"
                            onClick={() => {
                              handleUpdateTask(
                                task.taskName,
                                task.priority,
                                task.id
                              );
                            }}
                          >
                            <i className="ri-edit-line"></i>
                          </button>
                          <button
                            className="btn btn-danger fs-5"
                            onClick={() => {
                              handleDeleteTask(task.id);
                            }}
                          >
                            <i className="ri-delete-bin-line"></i>
                          </button>
                        </div>
                      </div>
                    </li>
                  </ul>
                );
              })}
            </div>
          </div>
        </div>
      </>
    );
  };

  export default App;
