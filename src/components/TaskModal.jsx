import TaskForm from "./TaskForm";

const TaskModal = ({ onClose, refreshTasks }) => {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded shadow w-full max-w-md relative">
        
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500"
        >
          ✕
        </button>

        <TaskForm
          refreshTasks={() => {
            refreshTasks();
            onClose();
          }}
        />
      </div>
    </div>
  );
};

export default TaskModal;