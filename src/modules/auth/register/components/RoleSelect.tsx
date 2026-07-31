"use client";

import { HardHat, User } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import type { AuthRole } from "@/modules/auth/shared/types/auth.types";

const ROLE_OPTIONS: Array<{ value: AuthRole; label: string; hint: string; Icon: typeof User }> = [
  { value: "CUSTOMER", label: "I need a job done", hint: "Book technicians", Icon: User },
  { value: "TECHNICIAN", label: "I do the work", hint: "Get hired for jobs", Icon: HardHat },
];

interface RoleSelectProps {
  value: AuthRole | "";
  onChange: (role: AuthRole) => void;
  error?: string;
}

export function RoleSelect({ value, onChange, error }: RoleSelectProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-foreground">I&apos;m signing up as</span>
      <RadioGroup
        value={value}
        onValueChange={(next) => onChange(next as AuthRole)}
        className="grid grid-cols-2 gap-3"
      >
        {ROLE_OPTIONS.map(({ value: roleValue, label, hint, Icon }) => {
          const isSelected = value === roleValue;
          return (
            <label
              key={roleValue}
              className={cn(
                "flex cursor-pointer flex-col gap-2 rounded-lg border px-3.5 py-3 transition-colors",
                isSelected
                  ? "border-primary bg-primary/10"
                  : "border-border hover:border-primary/50",
              )}
            >
              <span className="flex items-center justify-between">
                <Icon
                  className={cn("size-4.5", isSelected ? "text-primary" : "text-muted-foreground")}
                  aria-hidden="true"
                />
                <RadioGroupItem value={roleValue} aria-label={label} />
              </span>
              <span className="text-sm font-medium text-foreground">{label}</span>
              <span className="text-xs text-muted-foreground">{hint}</span>
            </label>
          );
        })}
      </RadioGroup>
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  );
}
