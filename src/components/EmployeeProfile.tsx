import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Phone, Calendar, Building, Briefcase } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import { getDepartmentColor } from "../utils/colorUtils";
import type { Employee } from "../types";

interface EmployeeProfileProps {
  employees: Employee[];
}

const EmployeeProfile: React.FC<EmployeeProfileProps> = ({ employees }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isDark } = useTheme();
  
  const employee = employees.find((emp) => emp.id === Number(id));
  const manager = employee?.managerId 
    ? employees.find((emp) => emp.id === employee.managerId)
    : null;
  const subordinates = employees.filter((emp) => emp.managerId === employee?.id);
  
  if (!employee) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
        }`}
      >
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Employee Not Found</h2>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const colorClass = getDepartmentColor(employee.department, isDark);

  return (
    <div
      className={`min-h-screen ${
        isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >

      <header className={`shadow-md ${isDark ? "bg-gray-800" : "bg-white"}`}>
        <div className="max-w-[95%] mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Logo" className="w-10 h-10 object-contain" />
            <h1 className="text-2xl font-bold">Employee Profile</h1>
          </div>
          <button
            onClick={() => navigate("/")}
            className={`flex items-center gap-2 px-4 py-2 rounded transition ${
              isDark
                ? "bg-gray-700 hover:bg-gray-600"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Organization Chart
          </button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">

        {/* Profile Card */}
        <div
          className={`rounded-lg shadow-lg overflow-hidden ${
            isDark ? "bg-gray-800" : "bg-white"
          }`}
        >

          <div className={`${colorClass} p-8 text-center`}>
            <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-5xl font-bold text-white">
                {employee.name.split(" ").map((n) => n[0]).join("")}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">
              {employee.name}
            </h1>
            <p className="text-xl text-white/90">{employee.role}</p>
          </div>

          {/* Details Section */}
          <div className="p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-8">

              <div className="flex items-start gap-3">
                <Building className="w-5 h-5 mt-1 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Department
                  </p>
                  <p className="text-lg font-semibold">{employee.department}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Briefcase className="w-5 h-5 mt-1 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Position
                  </p>
                  <p className="text-lg font-semibold">{employee.role}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 mt-1 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Email
                  </p>
                  <p className="text-lg font-semibold">
                    {employee.name.toLowerCase().replace(" ", ".")}@company.com
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 mt-1 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Phone
                  </p>
                  <p className="text-lg font-semibold">+1 (555) {1000 + employee.id}-{employee.id}000</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 mt-1 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Employee ID
                  </p>
                  <p className="text-lg font-semibold">EMP-{employee.id.toString().padStart(4, "0")}</p>
                </div>
              </div>
            </div>

            {manager && (
              <div className="mb-8">
                <h2 className="text-xl font-bold mb-4">Reports To</h2>
                <div
                  className={`p-4 rounded-lg border-2 cursor-pointer hover:shadow-md transition ${
                    isDark
                      ? "bg-gray-700 border-gray-600"
                      : "bg-gray-50 border-gray-200"
                  }`}
                  onClick={() => navigate(`/employee/${manager.id}`)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-lg">{manager.name}</h3>
                      <p className="text-sm opacity-75">{manager.role}</p>
                      <p className="text-xs opacity-60 mt-1">
                        {manager.department}
                      </p>
                    </div>
                    <ArrowLeft className="w-5 h-5 rotate-180" />
                  </div>
                </div>
              </div>
            )}


            {subordinates.length > 0 && (
              <div>
                <h2 className="text-xl font-bold mb-4">
                  Direct Reports ({subordinates.length})
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {subordinates.map((sub) => {
                    const subColorClass = getDepartmentColor(sub.department, isDark);
                    return (
                      <div
                        key={sub.id}
                        className={`p-4 rounded-lg border-2 cursor-pointer hover:shadow-md transition ${subColorClass}`}
                        onClick={() => navigate(`/employee/${sub.id}`)}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-bold">{sub.name}</h3>
                            <p className="text-sm opacity-90">{sub.role}</p>
                            <p className="text-xs opacity-75 mt-1">
                              {sub.department}
                            </p>
                          </div>
                          <ArrowLeft className="w-4 h-4 rotate-180" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {subordinates.length === 0 && !manager && (
              <div className="text-center py-8 text-gray-500">
                <p>No reporting relationships</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;

