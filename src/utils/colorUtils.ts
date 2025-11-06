export const getDepartmentColor = (department: string, isDark: boolean): string => {
  const colors: { [key: string]: { light: string; dark: string } } = {
    Executive: {
      light: "bg-orange-200 border-orange-400",
      dark: "bg-orange-800 border-orange-600",
    },
    Technology: {
      light: "bg-purple-200 border-purple-400",
      dark: "bg-purple-800 border-purple-600",
    },
    Engineering: {
      light: "bg-blue-200 border-blue-400",
      dark: "bg-blue-800 border-blue-600",
    },
    Design: {
      light: "bg-pink-200 border-pink-400",
      dark: "bg-pink-800 border-pink-600",
    },
    Marketing: {
      light: "bg-amber-200 border-amber-400",
      dark: "bg-amber-800 border-amber-600",
    },
    Sales: {
      light: "bg-green-200 border-green-400",
      dark: "bg-green-800 border-green-600",
    },
    HR: {
      light: "bg-violet-200 border-violet-400",
      dark: "bg-violet-800 border-violet-600",
    },
    Finance: {
      light: "bg-blue-200 border-blue-400",
      dark: "bg-blue-800 border-blue-600",
    },
    Operations: {
      light: "bg-red-200 border-red-400",
      dark: "bg-red-800 border-red-600",
    },
  };
  
  return isDark
    ? colors[department]?.dark || "bg-gray-800 border-gray-600"
    : colors[department]?.light || "bg-gray-200 border-gray-400";
};

