import { useTheme } from "../hooks/useTheme";
import { AlertTriangle } from "lucide-react";
import type { Employee } from "../types";

interface DeleteConfirmationModalProps {
  employee: Employee;
  onClose: () => void;
  onConfirm: () => void;
  hasSubordinates: boolean;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({ 
  employee, 
  onClose, 
  onConfirm,
  hasSubordinates 
}) => {
  const { isDark } = useTheme();

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div
        className={`p-6 rounded-lg shadow-lg w-96 relative z-50 ${
          isDark ? "bg-gray-800 text-white" : "bg-white text-gray-900"
        }`}
      >
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="w-6 h-6 text-red-500" />
          <h3 className="text-lg font-bold">Delete Employee</h3>
        </div>

        <p className="mb-4">
          Are you sure you want to delete <strong>{employee.name}</strong>?
        </p>

        {hasSubordinates && (
          <div className={`p-3 rounded mb-4 ${
            isDark ? "bg-yellow-900/30 text-yellow-300" : "bg-yellow-100 text-yellow-800"
          }`}>
            <p className="text-sm">
               This employee has direct reports. Deleting them will also remove all subordinates from the hierarchy.
            </p>
          </div>
        )}

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;

