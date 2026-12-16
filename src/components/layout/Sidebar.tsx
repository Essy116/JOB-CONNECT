
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  BriefcaseBusiness,
  Search,
  Bookmark,
  FileText,
  UserRound,
  Settings,
  Building2,
  Users,
  ClipboardList,
  ChartNoAxesCombined,
  PlusCircle,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";

type UserRole = "job-seeker" | "employer" | "admin";

interface SidebarProps {
  role: UserRole;
  open?: boolean;
  onClose?: () => void;
}

const navigationItems = {
  "job-seeker": [
    { label: "Dashboard", path: "/job-seeker/dashboard", icon: LayoutDashboard },
    { label: "Find Jobs", path: "/jobs", icon: Search },
    { label: "My Applications", path: "/job-seeker/applications", icon: FileText },
    { label: "Saved Jobs", path: "/job-seeker/saved-jobs", icon: Bookmark },
    { label: "My Profile", path: "/job-seeker/profile", icon: UserRound },
    { label: "Settings", path: "/job-seeker/settings", icon: Settings },
  ],

  employer: [
    { label: "Dashboard", path: "/employer/dashboard", icon: LayoutDashboard },
    { label: "My Jobs", path: "/employer/jobs", icon: BriefcaseBusiness },
    { label: "Post a Job", path: "/employer/jobs/create", icon: PlusCircle },
    { label: "Applicants", path: "/employer/applicants", icon: Users },
    { label: "Company Profile", path: "/employer/company", icon: Building2 },
    { label: "Settings", path: "/employer/settings", icon: Settings },
  ],

  admin: [
    { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Users", path: "/admin/users", icon: Users },
    { label: "Employers", path: "/admin/employers", icon: Building2 },
    { label: "Job Management", path: "/admin/jobs", icon: ClipboardList },
    { label: "Reports", path: "/admin/reports", icon: ChartNoAxesCombined },
    { label: "Settings", path: "/admin/settings", icon: Settings },
  ],
};

const roleLabels: Record<UserRole, string> = {
  "job-seeker": "Job Seeker",
  employer: "Employer",
  admin: "Administrator",
};

const Sidebar = ({ role, open = false, onClose }: SidebarProps) => {
  const items = navigationItems[role];

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-64 flex-col
          border-r bg-background transition-transform duration-300
          lg:static lg:z-auto lg:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Sidebar Header */}
        <div className="flex h-16 items-center justify-between border-b px-5">
          <div className="flex items-center gap-2">
            <BriefcaseBusiness className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold">JobConnect</span>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* User Role */}
        <div className="border-b px-5 py-4">
          <p className="text-xs text-muted-foreground">
            ACCOUNT TYPE
          </p>

          <p className="mt-1 font-semibold">
            {roleLabels[role]}
          </p>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Menu
          </p>

          {items.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t p-4">
          <p className="text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} JobConnect
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
