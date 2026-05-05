import { updateTaskStatus } from "../api/taskApi";
import toast from "react-hot-toast";

const TaskItem = ({ task, refreshTasks }) => {
  const handleChange = async (e) => {
    try {
      const res = await updateTaskStatus(task._id, e.target.value);

      if (!res.success) throw new Error();

      toast.success("Updated");
      refreshTasks();
    } catch (err) {
      console.log("Error: ", err);
      toast.error("Failed");
    }
  };

  return (
    <div className="flex p-3 text-sm items-center">
      <div className="w-1/4 truncate font-medium">{task.title}</div>

      <div className="w-1/3 truncate text-gray-600">
        {task.description || "-"}
      </div>

      <div className="w-1/6 truncate text-gray-500">
        {task.tags?.join(", ") || "-"}
      </div>

      <div className="w-1/6 text-right">
        <select
          value={task.status}
          onChange={handleChange}
          className="border px-2 py-1 rounded"
        >
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>
    </div>
  );
};

export default TaskItem;
