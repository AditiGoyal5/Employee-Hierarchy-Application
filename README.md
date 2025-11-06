# Employee Hierarchy Visualization Application

A React-based employee hierarchy visualization application that displays an organization's structure with authentication, theme management, and interactive features.

## Features Implemented

### 1. **Authentication System**
- Custom `useAuth` hook for login/logout functionality
- Protected routes - users must log in to access the organization chart
- Persistent authentication using localStorage
- Role-based access (admin/user)
- Demo credentials available on login page

### 2. **Employee Hierarchy Visualization**
- Dynamic employee data loading (simulated API fetch)
- Hierarchical tree structure (CEO → Managers → Employees)
- Interactive employee cards showing Name, Role, and Department
- Expand/collapse functionality for viewing subordinates
- Visual subordinate count indicators

### 3. **Search & Focus**
- Search bar to find employees by name
- `useRef` hook usage to scroll and focus on searched employee
- Visual highlighting of search results
- Smooth scroll behavior

### 4. **Theme Management**
- Global dark/light theme toggle
- Theme state managed using Redux-like pattern with `useReducer`
- Persistent theme across all components via Context API
- Department-specific color coding that adapts to theme

### 5. **Performance Optimization**
- Employee cards memoized with `React.memo` to prevent unnecessary re-renders
- Efficient re-rendering strategy

### 6. **Admin Features**
- Add new employees to the hierarchy (admin users only)
- Role-based UI elements
- Modal-based employee addition form

## Project Structure

```
src/
├── components/           # React Components
│   ├── AddMemberModal.tsx   # Modal for adding new employees
│   ├── Dashboard.tsx        # Main dashboard with hierarchy
│   ├── EmployeeCard.tsx     # Memoized employee card component
│   ├── HorizontalTree.tsx   # Recursive tree component
│   └── Login.tsx            # Login page component
├── context/             # React Context Providers
│   ├── AuthContext.tsx      # Authentication context & provider
│   └── ThemeContext.tsx     # Theme context & provider (with useReducer)
├── hooks/               # Custom React Hooks
│   ├── useAuth.ts           # Custom authentication hook
│   └── useTheme.ts          # Custom theme hook
├── types/               # TypeScript Type Definitions
│   └── index.ts             # All interfaces and types
├── constants/           # Constants & Mock Data
│   └── mockData.ts          # Users and employees data
├── utils/               # Utility Functions
│   └── colorUtils.ts        # Department color mapping
├── App.tsx              # Main App component with providers
├── main.tsx             # Application entry point
└── index.css            # Global styles & Tailwind imports
```

## Technologies Used

- **React 18** - Functional components with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Context API + useReducer** - State management

## React Skills Demonstrated

### Required Hooks & Patterns:

1. **useState** 
   - Location: `Dashboard.tsx`, `Login.tsx`, `AddMemberModal.tsx`
   - Usage: Managing employees list, search term, expanded nodes, form inputs

2. **useEffect**
   - Location: `Dashboard.tsx` (lines 28-35), `AuthContext.tsx` (lines 11-17)
   - Usage: Simulating async API fetch, loading persisted auth state from localStorage

3. **useContext**
   - Location: `hooks/useAuth.ts`, `hooks/useTheme.ts`
   - Usage: Accessing global authentication and theme state

4. **useReducer**
   - Location: `context/ThemeContext.tsx` (lines 6-15)
   - Usage: Managing theme state with Redux-like pattern (TOGGLE_THEME action)

5. **useRef**
   - Location: `Dashboard.tsx` (line 18)
   - Usage: Storing references to employee DOM elements for scroll-to functionality (lines 48-56)

6. **Custom Hooks**
   - Location: `hooks/useAuth.ts`, `hooks/useTheme.ts`
   - Usage: Encapsulating authentication and theme logic for reusability

7. **React.memo (Pure Components)**
   - Location: `components/EmployeeCard.tsx` (line 18)
   - Usage: Memoizing employee cards to avoid unnecessary re-renders

8. **Context API**
   - Location: `context/AuthContext.tsx`, `context/ThemeContext.tsx`
   - Usage: Global state management for authentication and theme

## Styling

- **Tailwind CSS** for responsive layout and utility classes
- Dynamic color schemes based on department
- Theme-aware components (dark/light mode)
- Responsive design for various screen sizes

## 🏃‍♂️ How to Run the Project

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository** (or extract the project)
   ```bash
   cd "Employee Hierarchy Application"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173` (or the URL shown in terminal)

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Demo Credentials

**Admin User:**
- Username: `admin`
- Password: `admin123`
- Can add new employees to the hierarchy

**Regular User:**
- Username: `user`
- Password: `user123`
- View-only access

## Key Features Locations

| Feature | Primary Location | Demonstrates |
|---------|-----------------|--------------|
| Authentication | `context/AuthContext.tsx`, `hooks/useAuth.ts` | Custom hooks, useContext, useEffect, localStorage |
| Theme Toggle | `context/ThemeContext.tsx`, `hooks/useTheme.ts` | useReducer, useContext, global state |
| Search & Focus | `Dashboard.tsx` (lines 48-56) | useRef, DOM manipulation |
| Async Data Loading | `Dashboard.tsx` (lines 28-35) | useEffect, async operations, loading states |
| Memoization | `EmployeeCard.tsx` (line 18) | React.memo, performance optimization |
| Recursive Components | `HorizontalTree.tsx` | Component composition, recursion |
| Conditional Rendering | Throughout all components | React patterns |
| Form Handling | `Login.tsx`, `AddMemberModal.tsx` | useState, controlled components |

## Architecture Highlights

### Modular Design
- Separated concerns: components, contexts, hooks, types, utilities
- Reusable custom hooks for cross-cutting concerns
- Type-safe TypeScript interfaces

### State Management Strategy
- **Local State**: useState for component-specific state
- **Global State**: Context API for authentication and theme
- **Reducer Pattern**: useReducer for complex state transitions (theme)

### Component Hierarchy
```
App (Providers)
└── AppContent (Route Logic)
    ├── LoginPage (Unauthenticated)
    └── Dashboard (Authenticated)
        ├── EmployeeCard (Memoized)
        └── HorizontalTree (Recursive)
            └── EmployeeCard (Memoized)
        └── AddMemberModal (Conditional)
```

## Notes

- All components use functional components with hooks (no class components)
- Type-safe implementation with TypeScript
- Clean code structure with separation of concerns
- Responsive design that works on desktop and mobile
- Accessibility features (keyboard navigation, semantic HTML)

