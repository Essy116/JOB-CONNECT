
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Menu, LogOut, Settings, User } from "lucide-react";

import NotificationBell from "@/components/common/NotificationBell";

interface DashboardHeaderProps {
  userName: string;
  userEmail: string;
  userImage?: string;
  unreadCount?: number;
  onProfileClick?: () => void;
  onSettingsClick?: () => void;
  onLogout?: () => void;
  onMenuClick?: () => void;
}

const DashboardHeader = ({
  userName,
  userEmail,
  userImage,
  unreadCount = 0,
  onProfileClick,
  onSettingsClick,
  onLogout,
  onMenuClick,
}: DashboardHeaderProps) => {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-background px-4 md:px-6">

      {/* Left Section */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-md p-2 hover:bg-muted lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1 className="text-lg font-semibold">
            Welcome, {userName}
          </h1>

          <p className="hidden text-xs text-muted-foreground sm:block">
            Welcome back to JobConnect.
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">

        <NotificationBell unreadCount={unreadCount} />

        <DropdownMenu>
          <DropdownMenuTrigger className="rounded-full outline-none">
            <Avatar className="h-9 w-9">
              <AvatarImage src={userImage} alt={userName} />
              <AvatarFallback>
                {userName.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56">

            <DropdownMenuLabel>
              <div className="flex flex-col gap-1">
                <span>{userName}</span>
                <span className="text-xs font-normal text-muted-foreground">
                  {userEmail}
                </span>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuItem onClick={onProfileClick}>
              <User className="mr-2 h-4 w-4" />
              My Profile
            </DropdownMenuItem>

            <DropdownMenuItem onClick={onSettingsClick}>
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={onLogout}
              className="text-destructive focus:text-destructive"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </DropdownMenuItem>

          </DropdownMenuContent>
        </DropdownMenu>

      </div>
    </header>
  );
};

export default DashboardHeader;
