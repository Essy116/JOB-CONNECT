import { Link, NavLink } from "react-router-dom";
import { BriefcaseBusiness, Menu } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Find Jobs", path: "/jobs" },
  { label: "Companies", path: "/companies" },
  { label: "About Us", path: "/about" },
];

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <BriefcaseBusiness className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold">JobConnect</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-primary ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Authentication links */}
        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login" className={buttonVariants({ variant: "ghost" })}>
            Sign in
          </Link>
          <Link to="/register" className={buttonVariants()}>
            Register
          </Link>
        </div>

        {/* Mobile navigation */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" aria-label="Open navigation menu" />
              }
            >
              <Menu className="h-6 w-6" />
            </SheetTrigger>

            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>JobConnect</SheetTitle>
              </SheetHeader>

              <div className="mt-8 flex flex-col gap-5 px-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) =>
                      `text-sm font-medium ${
                        isActive ? "text-primary" : "text-muted-foreground"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}

                <div className="flex flex-col gap-3 border-t pt-5">
                  <Link to="/login" className={buttonVariants({ variant: "outline" })}>
                    Sign in
                  </Link>
                  <Link to="/register" className={buttonVariants()}>
                    Register
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;