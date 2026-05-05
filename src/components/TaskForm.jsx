import { useState } from "react";
import { createTask } from "../api/taskApi";
import toast from "react-hot-toast";

const TaskForm = ({ refreshTasks }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "todo",
    tags: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      toast.error("Title is required");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        ...form,
        tags: form.tags ? form.tags.split(",").map((t) => t.trim()) : [],
      };

      const res = await createTask(payload);

      if (!res.success) {
        throw new Error(res.message || "Failed to create task");
      }

      setForm({
        title: "",
        description: "",
        status: "todo",
        tags: "",
      });

      toast.success("Task created successfully!");

      if (refreshTasks) refreshTasks();
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">Create Task</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          name="title"
          placeholder="Title"
          className="border p-2 w-full"
          value={form.title}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          className="border p-2 w-full"
          value={form.description}
          onChange={handleChange}
        />

        <select
          name="status"
          className="border p-2 w-full"
          value={form.status}
          onChange={handleChange}
        >
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <input
          name="tags"
          placeholder="Tags (comma separated)"
          className="border p-2 w-full"
          value={form.tags}
          onChange={handleChange}
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded w-full"
        >
          {loading ? "Creating..." : "Create Task"}
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
