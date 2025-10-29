import React, { useEffect, useState } from "react";
import { DEFAULT_TASK } from "../assets/dummy";
import { PlusCircle, Save } from "lucide-react";

const API_BASE = "http://localhost:4000/api/tasks";

const TaskModal = ({ isOpen, onClose, tasktoEdit, onSave, onLogout }) => {
  const [taskData, setTaskData] = useState(DEFAULT_TASK);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    if (!isOpen) return;
    if (tasktoEdit) {
      const normalized =
        tasktoEdit.completed === "Yes" || tasktoEdit.completed === true
          ? "Yes"
          : "No";
      setTaskData({
        ...DEFAULT_TASK,
        title: tasktoEdit.title || "",
        description: tasktoEdit.description || "",
        priority: tasktoEdit.priority || "Low",
        dueDate: tasktoEdit.dueDate?.split("T")[0] || "",
        completed: normalized,
        id: tasktoEdit._id,
      });
    } else {
      setTaskData(DEFAULT_TASK);
    }
    setError(null);
  }, [isOpen, tasktoEdit]);

  return (
    <div className="fixed inset-0 backdrop-blur-sm bg-black/20 z-50 flex items-center justify-center p-4">
      <div className="bg-white border border-purple-100 rounded-xl max-w-md w-full shadow-lg relative p-6 animate-fadeIn">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            {taskData.id ? (
              <Save className="text-purple-500 w-5 h-5" />
            ) : (
              <PlusCircle className="text-purple-500 w-5 h-5" />
            )}
            {taskData.id ? "Edit Task" : "Create New Task"}
          </h2>
          <button onClick={onClose} className="p-2 hover"></button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
