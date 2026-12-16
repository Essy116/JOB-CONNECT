
import type { ReactNode } from "react";

import Sidebar from "@/components/layout/Sidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";

interface DashboardLayoutProps {
  children: ReactNode;
  role: "job-seeker" | "employer" | "admin";
  userName: string;
  userEmail: string;
  userImage?: string;
  unreadCount?: number;
  sidebarOpen: boolean;
  onSidebarToggle: () => void;
  onProfileClick: () => void;
  onSettingsClick: () => void;
  onLogout: () => void;
}

const DashboardLayout = ({
  children,
  role,
  userName,
  userEmail,
  userImage,
  unreadCount = 0,
  sidebarOpen,
  onSidebarToggle,
  onProfileClick,
  onSettingsClick,
  onLogout,
}: DashboardLayoutProps) => {
  return (
    <div className="flex min-h-screen bg-muted/30">

      {/* Sidebar */}
      <Sidebar
        role={role}
        open={sidebarOpen}
        onClose={onSidebarToggle}
      />

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">

        <DashboardHeader
          userName={userName}
          userEmail={userEmail}
          userImage={userImage}
          unreadCount={unreadCount}
          onProfileClick={onProfileClick}
          onSettingsClick={onSettingsClick}
          onLogout={onLogout}
          onMenuClick={onSidebarToggle}
        />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          {children}
        </main>

      </div>
    </div>
  );
};

export default DashboardLayout;
