import { cn } from "@/lib/utils"

export type Role = "job-seeker" | "employer"

interface RoleSelectorProps {
  value: Role
  onChange: (role: Role) => void
}

const roles: { value: Role; label: string; description: string }[] = [
  { value: "job-seeker", label: "Find a job", description: "Apply and track" },
  { value: "employer", label: "Hire people", description: "Post openings" },
]

const RoleSelector = ({ value, onChange }: RoleSelectorProps) => {
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-medium">I want to</legend>

      <div className="grid grid-cols-2 gap-3">
        {roles.map((role) => {
          const selected = value === role.value

          return (
            <label
              key={role.value}
              className={cn(
                "flex cursor-pointer items-start gap-2 rounded-md border p-3 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                selected ? "border-primary bg-primary/5" : "hover:bg-muted"
              )}
            >
              <input
                type="radio"
                name="role"
                value={role.value}
                checked={selected}
                onChange={() => onChange(role.value)}
                className="mt-1 accent-primary"
              />
              <span>
                <span className="block font-medium">{role.label}</span>
                <span className="block text-xs text-muted-foreground">
                  {role.description}
                </span>
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export default RoleSelector