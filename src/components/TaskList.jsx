import TaskItem from "./TaskItem";

const TaskList = ({ tasks, refreshTasks }) => {
  console.log("Task: ", tasks);
  if (!tasks.length) {
    return <p className="text-gray-500">No tasks yet</p>;
  }

  return (
    <div className=" ">
      {/* Header */}
      <div className="flex p-3 border-b bg-gray-100 text-sm font-medium">
        <div className="w-1/4">Title</div>
        <div className="w-1/3">Description</div>
        <div className="w-1/6">Tags</div>
        <div className="w-1/6 text-right">Status</div>
      </div>

      {/* Rows */}
      {tasks.map((task) => (
        <TaskItem key={task._id} task={task} refreshTasks={refreshTasks} />
      ))}
    </div>
  );
};

export default TaskList;
