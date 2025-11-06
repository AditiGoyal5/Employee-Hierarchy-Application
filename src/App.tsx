import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./hooks/useAuth";
import LoginPage from "./components/Login";
import Dashboard from "./components/Dashboard";
import EmployeeProfile from "./components/EmployeeProfile";
import { useState, useEffect } from "react";
import { INITIAL_EMPLOYEES } from "./constants/mockData";
import type { Employee } from "./types";

// Main App Component
function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

// App Content - handles routing based on authentication
function AppContent() {
  const { user, loading } = useAuth();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [employeesLoading, setEmployeesLoading] = useState(true);

  // Load employees data
  useEffect(() => {
    const fetchEmployees = async () => {
      setEmployeesLoading(true);
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800));
      setEmployees(INITIAL_EMPLOYEES);
      setEmployeesLoading(false);
    };
    if (user) {
      fetchEmployees();
    }
  }, [user]);
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <div className="text-2xl">Initializing...</div>
      </div>
    );
  }
  
  if (!user) {
    return <LoginPage />;
  }

  return (
    <Routes>
      <Route 
        path="/" 
        element={
          <Dashboard 
            employees={employees} 
            setEmployees={setEmployees}
            loading={employeesLoading}
          />
        } 
      />
      <Route 
        path="/employee/:id" 
        element={<EmployeeProfile employees={employees} />} 
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
