import type { User, Employee } from "../types";

export const USERS_DATA: User[] = [
  {
    id: 1,
    username: "admin",
    password: "admin123",
    role: "admin",
    name: "Admin User",
  },
  {
    id: 2,
    username: "user",
    password: "user123",
    role: "user",
    name: "Regular User",
  },
];

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO",
    department: "Executive",
    managerId: null,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "CTO",
    department: "Technology",
    managerId: 1,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "CFO",
    department: "Finance",
    managerId: 1,
  },
  {
    id: 4,
    name: "David Kim",
    role: "Senior Developer",
    department: "Technology",
    managerId: 2,
  },
  {
    id: 5,
    name: "Jennifer Lee",
    role: "DevOps Engineer",
    department: "Technology",
    managerId: 2,
  },
  {
    id: 6,
    name: "Robert Taylor",
    role: "Financial Analyst",
    department: "Finance",
    managerId: 3,
  },
  {
    id: 7,
    name: "Lisa Anderson",
    role: "Accountant",
    department: "Finance",
    managerId: 3,
  },
  {
    id: 8,
    name: "James Wilson",
    role: "Junior Developer",
    department: "Technology",
    managerId: 4,
  },
  {
    id: 9,
    name: "Maria Garcia",
    role: "UI/UX Designer",
    department: "Technology",
    managerId: 2,
  },
  {
    id: 10,
    name: "John Smith",
    role: "VP of Sales",
    department: "Sales",
    managerId: 1,
  },
  {
    id: 11,
    name: "Anna Brown",
    role: "Sales Manager",
    department: "Sales",
    managerId: 10,
  },
  {
    id: 12,
    name: "Tom Davis",
    role: "Sales Representative",
    department: "Sales",
    managerId: 11,
  },
];

