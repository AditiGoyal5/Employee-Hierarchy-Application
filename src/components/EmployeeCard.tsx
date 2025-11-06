import { memo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Box,
  Avatar,
} from "@mui/material";
import {
  MoreVert as MoreVertIcon,
  ArrowForward as ArrowForwardIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";
import type { Employee } from "../types";
import { useTheme } from "../hooks/useTheme";

interface EmployeeCardProps {
  employee: Employee;
  isHighlighted: boolean;
  cardRef: (el: HTMLDivElement | null) => void;
  level: number;
  onClick: (id: number) => void;
  subordinateCount: number;
  isExpanded: boolean;
  onAdd: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  isAdmin: boolean;
}

const EmployeeCard = memo<EmployeeCardProps>(
  ({
    employee,
    isHighlighted,
    cardRef,
    onClick,
    subordinateCount,
    onAdd,
    onEdit,
    onDelete,
    isAdmin,
  }) => {
    const { isDark } = useTheme();
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const menuOpen = Boolean(anchorEl);

    const handleViewProfile = (e: React.MouseEvent) => {
      e.stopPropagation();
      navigate(`/employee/${employee.id}`);
    };

    const handleMenuClick = (e: React.MouseEvent<HTMLElement>) => {
      e.stopPropagation();
      setAnchorEl(e.currentTarget);
    };

    const handleMenuClose = () => {
      setAnchorEl(null);
    };

    const handleMenuAction = (action: () => void) => {
      handleMenuClose();
      action();
    };

    // Extract background color from colorClass (Tailwind classes)
    const getCardStyles = () => {
      const baseStyles = {
        minWidth: 250,
        maxWidth: 250,
        cursor: "pointer",
        transition: "all 0.3s",
        border: "2px solid",
        ...(isHighlighted && {
          boxShadow: "0 0 0 4px rgba(59, 130, 246, 0.5)",
          transform: "scale(1.05)",
        }),
      };

      // Map department colors
      const departmentColors: { [key: string]: { bg: string; border: string; text: string } } = {
        Engineering: isDark 
          ? { bg: "#1e3a8a", border: "#3b82f6", text: "#fff" }
          : { bg: "#dbeafe", border: "#3b82f6", text: "#1e293b" },
        Design: isDark
          ? { bg: "#831843", border: "#ec4899", text: "#fff" }
          : { bg: "#fce7f3", border: "#ec4899", text: "#1e293b" },
        Marketing: isDark
          ? { bg: "#713f12", border: "#f59e0b", text: "#fff" }
          : { bg: "#fef3c7", border: "#f59e0b", text: "#1e293b" },
        Sales: isDark
          ? { bg: "#14532d", border: "#22c55e", text: "#fff" }
          : { bg: "#dcfce7", border: "#22c55e", text: "#1e293b" },
        HR: isDark
          ? { bg: "#581c87", border: "#a855f7", text: "#fff" }
          : { bg: "#f3e8ff", border: "#a855f7", text: "#1e293b" },
        Finance: isDark
          ? { bg: "#1e3a8a", border: "#3b82f6", text: "#fff" }
          : { bg: "#dbeafe", border: "#3b82f6", text: "#1e293b" },
        Operations: isDark
          ? { bg: "#7f1d1d", border: "#ef4444", text: "#fff" }
          : { bg: "#fee2e2", border: "#ef4444", text: "#1e293b" },
        Technology: isDark
          ? { bg: "#581c87", border: "#a855f7", text: "#fff" }
          : { bg: "#f3e8ff", border: "#a855f7", text: "#1e293b" },
        Executive: isDark
          ? { bg: "#9a3412", border: "#f97316", text: "#fff" }
          : { bg: "#fed7aa", border: "#f97316", text: "#1e293b" },
      };

      const colors = departmentColors[employee.department] || 
        (isDark 
          ? { bg: "#1f2937", border: "#4b5563", text: "#fff" }
          : { bg: "#f3f4f6", border: "#9ca3af", text: "#1e293b" });

      return {
        ...baseStyles,
        backgroundColor: colors.bg,
        borderColor: colors.border,
        color: colors.text,
      };
    };

    return (
      <Box display="flex" flexDirection="column" alignItems="center">
        <Card
          ref={cardRef}
          sx={getCardStyles()}
          onClick={() => onClick(employee.id)}
        >
          <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
            <Box display="flex" alignItems="center" justifyContent="space-between" mb={0.5}>
              <Typography variant="subtitle2" fontWeight="bold" sx={{ flex: 1 }}>
                {employee.name}
              </Typography>
              <Box display="flex" alignItems="center" gap={0.5}>
                {/* Admin Actions Menu */}
                {isAdmin && (
                  <>
                    <IconButton
                      size="small"
                      onClick={handleMenuClick}
                      title="Actions"
                      sx={{ p: 0.5 }}
                    >
                      <MoreVertIcon fontSize="small" />
                    </IconButton>
                    <Menu
                      anchorEl={anchorEl}
                      open={menuOpen}
                      onClose={handleMenuClose}
                      onClick={(e) => e.stopPropagation()}
                      anchorOrigin={{
                        vertical: "bottom",
                        horizontal: "right",
                      }}
                      transformOrigin={{
                        vertical: "top",
                        horizontal: "right",
                      }}
                    >
                      <MenuItem
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMenuAction(() => onAdd(employee.id));
                        }}
                      >
                        <AddIcon fontSize="small" sx={{ mr: 1 }} />
                        Add
                      </MenuItem>
                      <MenuItem
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMenuAction(() => onEdit(employee.id));
                        }}
                      >
                        <EditIcon fontSize="small" sx={{ mr: 1 }} />
                        Edit
                      </MenuItem>
                      <MenuItem
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMenuAction(() => onDelete(employee.id));
                        }}
                      >
                        <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
                        Delete
                      </MenuItem>
                    </Menu>
                  </>
                )}
                <IconButton
                  size="small"
                  onClick={handleViewProfile}
                  title="View Profile"
                  sx={{ p: 0.5 }}
                >
                  <ArrowForwardIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>
            <Typography variant="caption" display="block" sx={{ opacity: 0.9 }}>
              {employee.role}
            </Typography>
            <Typography variant="caption" display="block" sx={{ opacity: 0.75, mt: 0.5 }}>
              {employee.department}
            </Typography>
          </CardContent>
        </Card>

        {subordinateCount > 0 && (
          <Avatar
            sx={{
              width: 32,
              height: 32,
              mt: 1,
              fontSize: "0.75rem",
              fontWeight: "bold",
              bgcolor: isDark ? "#4b5563" : "#d1d5db",
              color: isDark ? "#fff" : "#1f2937",
            }}
          >
            {subordinateCount}
          </Avatar>
        )}
      </Box>
    );
  }
);

EmployeeCard.displayName = "EmployeeCard";

export default EmployeeCard;
