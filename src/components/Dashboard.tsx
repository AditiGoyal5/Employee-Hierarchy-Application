import { useState, useEffect, useRef } from "react";
import { Search, Moon, Sun, LogOut } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";
import type { Employee } from "../types";
import EmployeeCard from "./EmployeeCard";
import HorizontalTree from "./HorizontalTree";
import AddMemberModal from "./AddMemberModal";
import EditEmployeeModal from "./EditEmployeeModal";
import DeleteConfirmationModal from "./DeleteConfirmationModal";

interface DashboardProps {
  employees: Employee[];
  setEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;
  loading: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ employees, setEmployees, loading }) => {
  const { user, logout } = useAuth();
  const { isDark, dispatch } = useTheme();
  const [searchTerm, setSearchTerm] = useState("");
  const [highlightedId, setHighlightedId] = useState<number | null>(null);
  const employeeRefs = useRef<{ [key: number]: HTMLDivElement }>({});
  const [expandedIds, setExpandedIds] = useState<number[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [managerForNew, setManagerForNew] = useState<number | null>(null);
  const [employeeToEdit, setEmployeeToEdit] = useState<Employee | null>(null);
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null);
  const [filteredEmployeeIds, setFilteredEmployeeIds] = useState<number[] | null>(null);

  useEffect(() => {
    if (employees.length > 0 && expandedIds.length === 0) {
      // Expand all employees with subordinates
      const employeesWithSubordinates = employees
        .filter((emp) => employees.some((e) => e.managerId === emp.id))
        .map((emp) => emp.id);
      setExpandedIds(employeesWithSubordinates);
    }
  }, [employees, expandedIds.length]);

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  // Build management chain from employee to CEO
  const getManagementChain = (employeeId: number): number[] => {
    const chain: number[] = [employeeId];
    let currentEmployee = employees.find((emp) => emp.id === employeeId);
    
    while (currentEmployee?.managerId) {
      chain.push(currentEmployee.managerId);
      currentEmployee = employees.find((emp) => emp.id === currentEmployee?.managerId);
    }
    
    return chain;
  };

  // Clear search and show all employees
  const handleClearSearch = () => {
    setSearchTerm("");
    setFilteredEmployeeIds(null);
    setHighlightedId(null);
    const employeesWithSubordinates = employees
      .filter((emp) => employees.some((e) => e.managerId === emp.id))
      .map((emp) => emp.id);
    setExpandedIds(employeesWithSubordinates);
  };

  // Search and filter to show only employee and their management chain
  const handleSearch = () => {
    if (!searchTerm.trim()) {
      handleClearSearch();
      return;
    }

    const found = employees.find((emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    if (found) {
      // Get the management chain
      const chain = getManagementChain(found.id);
      setFilteredEmployeeIds(chain);
      setHighlightedId(found.id);
      
      // Expand all managers in the chain
      setExpandedIds(chain.filter(id => id !== found.id));
      
      setTimeout(() => {
        if (employeeRefs.current[found.id]) {
          employeeRefs.current[found.id].scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }
      }, 100);
    } else {
      alert("Employee not found");
    }
  };

  const handleAddEmployee = (newEmployeeData: {
    name: string;
    role: string;
    department: string;
  }) => {
    if (managerForNew) {
      const newId = Math.max(...employees.map((e) => e.id)) + 1;
      setEmployees([
        ...employees,
        {
          id: newId,
          name: newEmployeeData.name,
          role: newEmployeeData.role,
          department: newEmployeeData.department,
          managerId: managerForNew,
        },
      ]);
      setShowAddModal(false);
      setManagerForNew(null);
    }
  };

  const handleEditEmployee = (employeeData: {
    id: number;
    name: string;
    role: string;
    department: string;
  }) => {
    setEmployees((prevEmployees) =>
      prevEmployees.map((emp) =>
        emp.id === employeeData.id
          ? {
              ...emp,
              name: employeeData.name,
              role: employeeData.role,
              department: employeeData.department,
            }
          : emp
      )
    );
    setShowEditModal(false);
    setEmployeeToEdit(null);
  };

  const handleDeleteEmployee = () => {
    if (employeeToDelete) {
      // Get all employee IDs to delete (including subordinates)
      const getSubordinateIds = (empId: number): number[] => {
        const directReports = employees.filter((e) => e.managerId === empId);
        const allIds = [empId];
        directReports.forEach((report) => {
          allIds.push(...getSubordinateIds(report.id));
        });
        return allIds;
      };

      const idsToDelete = getSubordinateIds(employeeToDelete.id);
      setEmployees((prevEmployees) =>
        prevEmployees.filter((emp) => !idsToDelete.includes(emp.id))
      );
      setShowDeleteModal(false);
      setEmployeeToDelete(null);
    }
  };

  // Filter employees if search is active
  const displayedEmployees = filteredEmployeeIds
    ? employees.filter((emp) => filteredEmployeeIds.includes(emp.id))
    : employees;

  const ceoEmployee = displayedEmployees.find((emp) => emp.managerId === null);

  if (loading) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
        }`}
      >
        <div className="text-center">
          <div className="text-2xl mb-2">Loading Employee Data...</div>
          <div className="text-sm text-gray-500">
            Fetching organization structure
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        className={`min-h-screen ${
          isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
        }`}
      >
        <header className={`shadow-md ${isDark ? "bg-gray-800" : "bg-white"}`}>
          <div className="max-w-[95%] mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="Logo" className="w-10 h-10 object-contain" />
              <h1 className="text-2xl font-bold">Employee Hierarchy</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm">
                {user?.name}{" "}
                <span
                  className={`px-2 py-1 rounded text-xs ${
                    user?.role === "admin"
                      ? "bg-purple-600 text-white"
                      : "bg-blue-600 text-white"
                  }`}
                >
                  {user?.role.toUpperCase()}
                </span>
              </span>
              <button
                onClick={() => dispatch({ type: "TOGGLE_THEME" })}
                className={`p-2 rounded-full ${
                  isDark
                    ? "bg-gray-700 hover:bg-gray-600"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {isDark ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
              <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-[95%] mx-auto px-4 py-8">
          <div
            className={`mb-6 p-4 rounded-lg shadow ${
              isDark ? "bg-gray-800" : "bg-white"
            }`}
          >
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search employees..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className={`w-full pl-10 pr-4 py-2 rounded border ${
                    isDark
                      ? "bg-gray-700 border-gray-600 text-white"
                      : "bg-white border-gray-300 text-gray-900"
                  }`}
                />
              </div>
              <button
                onClick={handleSearch}
                className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              >
                Search
              </button>
              {filteredEmployeeIds && (
                <button
                  onClick={handleClearSearch}
                  className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <div
            className={`py-6 px-2 rounded-lg shadow overflow-x-auto ${
              isDark ? "bg-gray-800" : "bg-white"
            }`}
          >
            <h2 className="text-xl font-bold mb-4 text-center">
              Organization Structure
            </h2>
            {ceoEmployee && (
              <div className="flex flex-col items-center py-8 px-4 min-w-fit">
                <EmployeeCard
                  employee={ceoEmployee}
                  isHighlighted={highlightedId === ceoEmployee.id}
                  cardRef={(el) => {
                    if (el) employeeRefs.current[ceoEmployee.id] = el;
                  }}
                  level={0}
                  onClick={toggleExpand}
                  subordinateCount={
                    displayedEmployees.filter((e) => e.managerId === ceoEmployee.id)
                      .length
                  }
                  isExpanded={expandedIds.includes(ceoEmployee.id)}
                  onAdd={(id) => {
                    setManagerForNew(id);
                    setShowAddModal(true);
                  }}
                  onEdit={(id) => {
                    const emp = employees.find((e) => e.id === id);
                    if (emp) {
                      setEmployeeToEdit(emp);
                      setShowEditModal(true);
                    }
                  }}
                  onDelete={(id) => {
                    const emp = employees.find((e) => e.id === id);
                    if (emp) {
                      setEmployeeToDelete(emp);
                      setShowDeleteModal(true);
                    }
                  }}
                  isAdmin={user?.role === "admin"}
                />
                {expandedIds.includes(ceoEmployee.id) && (
                  <HorizontalTree
                    employees={displayedEmployees}
                    parentId={ceoEmployee.id}
                    highlightedId={highlightedId}
                    employeeRefs={employeeRefs}
                    level={1}
                    expandedIds={expandedIds}
                    toggleExpand={toggleExpand}
                    onAdd={(id) => {
                      setManagerForNew(id);
                      setShowAddModal(true);
                    }}
                    onEdit={(id) => {
                      const emp = employees.find((e) => e.id === id);
                      if (emp) {
                        setEmployeeToEdit(emp);
                        setShowEditModal(true);
                      }
                    }}
                    onDelete={(id) => {
                      const emp = employees.find((e) => e.id === id);
                      if (emp) {
                        setEmployeeToDelete(emp);
                        setShowDeleteModal(true);
                      }
                    }}
                    isAdmin={user?.role === "admin"}
                  />
                )}
              </div>
            )}
          </div>
        </main>
      </div>
      {showAddModal && (
        <AddMemberModal
          onClose={() => {
            setShowAddModal(false);
            setManagerForNew(null);
          }}
          onSave={handleAddEmployee}
        />
      )}
      {showEditModal && employeeToEdit && (
        <EditEmployeeModal
          employee={employeeToEdit}
          onClose={() => {
            setShowEditModal(false);
            setEmployeeToEdit(null);
          }}
          onSave={handleEditEmployee}
        />
      )}
      {showDeleteModal && employeeToDelete && (
        <DeleteConfirmationModal
          employee={employeeToDelete}
          hasSubordinates={employees.some((e) => e.managerId === employeeToDelete.id)}
          onClose={() => {
            setShowDeleteModal(false);
            setEmployeeToDelete(null);
          }}
          onConfirm={handleDeleteEmployee}
        />
      )}
    </>
  );
};

export default Dashboard;
