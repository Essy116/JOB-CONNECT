
import { BriefcaseBusiness, Building2 } from "lucide-react";

interface RoleSelectorProps {
  value: "job-seeker" | "employer";
  onChange: (role: "job-seeker" | "employer") => void;
}

const roles = [
  {
    value: "job-seeker" as const,
    label: "Job Seeker",
    description: "Find jobs and manage your applications.",
    icon: BriefcaseBusiness,
  },
  {
    value: "employer" as const,
    label: "Employer",
    description: "Post jobs and find qualified candidates.",
    icon: Building2,
  },
];

const RoleSelector = ({ value, onChange }: RoleSelectorProps) => {
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium">I want to join as</p>

      <div className="grid grid-cols-2 gap-3">
        {roles.map((role) => {
          const Icon = role.icon;
          const isSelected = value === role.value;

          return (
            <button
              key={role.value}
              type="button"
              onClick={() => onChange(role.value)}
              aria-pressed={isSelected}
              className={`rounded-lg border p-4 text-left transition-colors ${
                isSelected
                  ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <Icon className="mb-3 h-6 w-6 text-primary" />

              <h3 className="text-sm font-semibold">{role.label}</h3>

              <p className="mt-1 text-xs text-muted-foreground">
                {role.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default RoleSelector;
