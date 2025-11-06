import React from "react";
import type { Employee } from "../types";
import EmployeeCard from "./EmployeeCard";

interface HorizontalTreeProps {
  employees: Employee[];
  parentId: number | null;
  highlightedId: number | null;
  employeeRefs: React.MutableRefObject<{ [key: number]: HTMLDivElement }>;
  level: number;
  expandedIds: number[];
  toggleExpand: (id: number) => void;
  onAdd: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  isAdmin: boolean;
}

const HorizontalTree: React.FC<HorizontalTreeProps> = ({
  employees,
  parentId,
  highlightedId,
  employeeRefs,
  level,
  expandedIds,
  toggleExpand,
  onAdd,
  onEdit,
  onDelete,
  isAdmin,
}) => {
  const subordinates = employees.filter((emp) => emp.managerId === parentId);

  if (subordinates.length === 0) return null;

  const isSingleChild = subordinates.length === 1;

  return (
    <div className="flex flex-col items-center">
      {/* Vertical line from parent */}
      <div className="w-0.5 h-12 bg-black dark:bg-gray-500"></div>

      {/* Horizontal connector and children container */}
      <div className="relative">
        <div className="flex items-start justify-center gap-8 relative">
          {subordinates.map((employee, index) => {
            const directReports = employees.filter(
              (e) => e.managerId === employee.id
            );
            const isExpanded = expandedIds.includes(employee.id);
            const isFirst = index === 0;
            const isLast = index === subordinates.length - 1;

            return (
              <div 
                key={employee.id} 
                className="flex flex-col items-center relative min-w-[250px]"
              >
                <div className="relative w-full h-12 flex justify-center">
                  {/* Vertical line from horizontal connector to card */}
                  <div className="w-0.5 h-full bg-black dark:bg-gray-500 relative z-10"></div>
                  
                  {/* Horizontal line segments extending left and right */}
                  {!isSingleChild && (
                    <>
                      {!isFirst && (
                        <div 
                          className="absolute h-0.5 bg-black dark:bg-gray-500"
                          style={{
                            top: 0,
                            right: '50%',
                            width: 'calc(100% + 2rem)',
                          }}
                        ></div>
                      )}
                      {!isLast && (
                        <div 
                          className="absolute h-0.5 bg-black dark:bg-gray-500"
                          style={{
                            top: 0,
                            left: '50%',
                            width: 'calc(100% + 2rem)',
                          }}
                        ></div>
                      )}
                    </>
                  )}
                </div>
                
                <EmployeeCard
                  employee={employee}
                  isHighlighted={highlightedId === employee.id}
                  cardRef={(el) => {
                    if (el) employeeRefs.current[employee.id] = el;
                  }}
                  level={level}
                  onClick={toggleExpand}
                  subordinateCount={directReports.length}
                  isExpanded={isExpanded}
                  onAdd={onAdd}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  isAdmin={isAdmin}
                />

                {/* Render children only if expanded */}
                {isExpanded && directReports.length > 0 && (
                  <HorizontalTree
                    employees={employees}
                    parentId={employee.id}
                    highlightedId={highlightedId}
                    employeeRefs={employeeRefs}
                    level={level + 1}
                    expandedIds={expandedIds}
                    toggleExpand={toggleExpand}
                    onAdd={onAdd}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    isAdmin={isAdmin}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HorizontalTree;
