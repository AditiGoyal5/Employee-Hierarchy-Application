import { useState } from "react";
import { useTheme } from "../hooks/useTheme";
import type { Employee } from "../types";

interface EditEmployeeModalProps {
  employee: Employee;
  onClose: () => void;
  onSave: (employeeData: { id: number; name: string; role: string; department: string }) => void;
}

const EditEmployeeModal: React.FC<EditEmployeeModalProps> = ({ employee, onClose, onSave }) => {
  const { isDark } = useTheme();
  const [editedEmployee, setEditedEmployee] = useState({
    name: employee.name,
    role: employee.role,
    department: employee.department,
  });

  const handleSave = () => {
    if (editedEmployee.name && editedEmployee.role && editedEmployee.department) {
      onSave({
        id: employee.id,
        ...editedEmployee,
      });
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div
        className={`p-6 rounded-lg shadow-lg w-96 relative z-50 ${
          isDark ? "bg-gray-800 text-white" : "bg-white text-gray-900"
        }`}
      >
        <h3 className="text-lg font-bold mb-4">Edit Employee</h3>

        <input
          type="text"
          placeholder="Name"
          value={editedEmployee.name}
          onChange={(e) =>
            setEditedEmployee({ ...editedEmployee, name: e.target.value })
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
          value={editedEmployee.role}
          onChange={(e) =>
            setEditedEmployee({ ...editedEmployee, role: e.target.value })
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
          value={editedEmployee.department}
          onChange={(e) =>
            setEditedEmployee({ ...editedEmployee, department: e.target.value })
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
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditEmployeeModal;

