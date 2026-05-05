import { useEffect, useState } from "react";
import { getTasks } from "../api/taskApi";
import TaskList from "../components/TaskList";
import TaskModal from "../components/TaskModal";
import socket from "../socket";
import ActivityFeed from "../components/ActivityFeed";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      console.log("Res: ", res);
      setTasks(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const load = async () => {
      fetchTasks();
    };
    load();

    const handleCreate = (newTask) => {
      console.log("taskCreated", newTask);
      setTasks((prev) => [newTask, ...prev]);
    };

    const handleUpdate = (updatedTask) => {
      console.log("taskUpdated", updatedTask);
      setTasks((prev) =>
        prev.map((t) => (t._id === updatedTask._id ? updatedTask : t)),
      );
    };

    socket.on("taskCreated", handleCreate);
    socket.on("taskUpdated", handleUpdate);

    return () => {
      socket.off("taskCreated", handleCreate);
      socket.off("taskUpdated", handleUpdate);
    };
  }, []);

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Tasks</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Create Task
        </button>
      </div>

      <div className="flex gap-4">
        <div className="w-2/3">
          <TaskList tasks={tasks} refreshTasks={fetchTasks} />
        </div>
        <div className="w-1/3">
          <ActivityFeed />
        </div>
      </div>

      {showModal && (
        <TaskModal
          onClose={() => setShowModal(false)}
          refreshTasks={fetchTasks}
        />
      )}
    </div>
  );
};

export default Dashboard;
