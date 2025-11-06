import { useState } from "react";
import { useTheme } from "../hooks/useTheme";

interface AddMemberModalProps {
  onClose: () => void;
  onSave: (employee: { name: string; role: string; department: string }) => void;
}

const AddMemberModal: React.FC<AddMemberModalProps> = ({ onClose, onSave }) => {
  const { isDark } = useTheme();
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    role: "",
    department: "",
  });

  const handleSave = () => {
    if (newEmployee.name && newEmployee.role && newEmployee.department) {
      onSave(newEmployee);
      setNewEmployee({ name: "", role: "", department: "" });
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div
        className={`p-6 rounded-lg shadow-lg w-96 relative z-50 ${
          isDark ? "bg-gray-800 text-white" : "bg-white text-gray-900"
        }`}
      >
        <h3 className="text-lg font-bold mb-4">Add Employee</h3>

        <input
          type="text"
          placeholder="Name"
          value={newEmployee.name}
          onChange={(e) =>
            setNewEmployee({ ...newEmployee, name: e.target.value })
          }
          className={`w-full mb-3 px-3 py-2 border rounded ${
            isDark
              ? "bg-gray-700 border-gray-600 text-white"
              : "bg-white border-gray-300 text-gray-900"
          }`}
        />
        <input
          type="text"
          placeholder="Role"
          value={newEmployee.role}
          onChange={(e) =>
            setNewEmployee({ ...newEmployee, role: e.target.value })
          }
          className={`w-full mb-3 px-3 py-2 border rounded ${
            isDark
              ? "bg-gray-700 border-gray-600 text-white"
              : "bg-white border-gray-300 text-gray-900"
          }`}
        />
        <input
          type="text"
          placeholder="Department"
          value={newEmployee.department}
          onChange={(e) =>
            setNewEmployee({ ...newEmployee, department: e.target.value })
          }
          className={`w-full mb-3 px-3 py-2 border rounded ${
            isDark
              ? "bg-gray-700 border-gray-600 text-white"
              : "bg-white border-gray-300 text-gray-900"
          }`}
        />

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddMemberModal;
