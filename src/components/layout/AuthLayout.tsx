
import type { ReactNode } from "react";
import { BriefcaseBusiness, CheckCircle } from "lucide-react";

interface AuthLayoutProps {
  children: ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <main className="min-h-screen grid lg:grid-cols-2">

      {/* Branding Section */}
      <section className="hidden lg:flex flex-col justify-between bg-primary p-12 text-primary-foreground">

        <div className="flex items-center gap-3">
          <BriefcaseBusiness size={32} />
          <span className="text-2xl font-bold">
            JobConnect
          </span>
        </div>

        <div className="max-w-lg space-y-6">
          <h1 className="text-4xl font-bold leading-tight">
            Build your future with the right opportunity.
          </h1>

          <p className="text-primary-foreground/80">
            Connect with employers, discover opportunities
            and take the next step in your career.
          </p>

          <div className="space-y-4">
            {[
              "Discover opportunities",
              "Manage your applications",
              "Connect with employers",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle size={20} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm text-primary-foreground/70">
          © {new Date().getFullYear()} JobConnect. All rights reserved.
        </p>

      </section>

      {/* Authentication Content */}
      <section className="flex items-center justify-center bg-background p-6">

        <div className="w-full max-w-md">

          {/* Mobile Branding */}
          <div className="mb-8 flex items-center justify-center gap-2 lg:hidden">
            <BriefcaseBusiness size={28} />
            <span className="text-xl font-bold">
              JobConnect
            </span>
          </div>

          {children}

        </div>

      </section>

    </main>
  );
};

export default AuthLayout;
