"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { X } from "lucide-react";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@/components/ui/number-field";
import { BaseButton } from "@/design-system/button/BaseButton";
import { ShowIf } from "@/design-system/guard/ShowIf";
import { MultipageModal } from "@/design-system/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/design-system/modal/multipage-modal/provider/MultipageModalContext";
import { Modal_Keys, successErrorModalPages } from "@/design-system/modal/multipage-modal/variations/successError";
import type { TechnicianDetail } from "@/modules/technician/shared/types/technician.types";
import {
  useUpdateTechnicianProfileMutation,
  useUpdateUserProfileMutation,
} from "../services/mutations/technician-dashboard.service.hooks";

const profileFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z.string().min(1, "Phone is required"),
  bio: z.string(),
  address: z.string(),
  experienceYears: z.number().min(0, "Must be 0 or more"),
});

interface ProfileEditModalProps {
  technician: TechnicianDetail;
  accessToken: string;
}

export function ProfileEditModal({ technician, accessToken }: ProfileEditModalProps) {
  return (
    <MultipageModal initialPageId="edit-profile">
      <OpenEditModalButton />

      <MultipageModal.Page id="edit-profile" maxWidth="max-w-[560px]">
        <ProfileEditForm technician={technician} accessToken={accessToken} />
      </MultipageModal.Page>

      {successErrorModalPages()}
    </MultipageModal>
  );
}

function OpenEditModalButton() {
  const { open } = useMultipageModalSelector();

  return (
    <BaseButton size="sm" intent="outline" className="shrink-0" onClick={() => open("edit-profile")}>
      Edit Profile
    </BaseButton>
  );
}

function ProfileEditForm({ technician, accessToken }: ProfileEditModalProps) {
  const { close, goTo } = useMultipageModalSelector();
  const [skills, setSkills] = useState<string[]>(technician.technicianProfile?.skills ?? []);
  const [skillDraft, setSkillDraft] = useState("");

  const updateUserProfile = useUpdateUserProfileMutation();
  const updateTechnicianProfile = useUpdateTechnicianProfileMutation();
  const isPending = updateUserProfile.isPending || updateTechnicianProfile.isPending;

  const form = useForm({
    defaultValues: {
      name: technician.name,
      phone: technician.phone,
      bio: technician.profile?.bio ?? "",
      address: technician.profile?.address ?? "",
      experienceYears: technician.technicianProfile?.experienceYears ?? 0,
    },
    validators: { onSubmit: profileFormSchema },
    onSubmit: async ({ value }) => {
      try {
        await updateUserProfile.mutateAsync({
          payload: {
            name: value.name,
            phone: value.phone,
            bio: value.bio,
            address: value.address,
          },
          accessToken,
        });
        await updateTechnicianProfile.mutateAsync({
          payload: { skills, experienceYears: value.experienceYears },
          accessToken,
        });
        goTo(Modal_Keys.success, { title: "Profile updated" });
      } catch (error) {
        goTo(Modal_Keys.error, { message: (error as Error).message });
      }
    },
  });

  function addSkill() {
    const next = skillDraft.trim();
    if (!next || skills.includes(next)) return;
    setSkills((current) => [...current, next]);
    setSkillDraft("");
  }

  function removeSkill(skill: string) {
    setSkills((current) => current.filter((item) => item !== skill));
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        form.handleSubmit();
      }}
      noValidate
      className="flex flex-col gap-5"
    >
      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight text-card-foreground">
          Edit profile
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Keep your contact info and expertise up to date for customers.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <form.Field name="name">
          {(field) => (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={field.name}>Name</Label>
              <Input
                id={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                aria-invalid={field.state.meta.errors.length > 0}
              />
              <ShowIf condition={field.state.meta.errors.length > 0}>
                <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
              </ShowIf>
            </div>
          )}
        </form.Field>

        <form.Field name="phone">
          {(field) => (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={field.name}>Phone</Label>
              <Input
                id={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                aria-invalid={field.state.meta.errors.length > 0}
              />
              <ShowIf condition={field.state.meta.errors.length > 0}>
                <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
              </ShowIf>
            </div>
          )}
        </form.Field>
      </div>

      <form.Field name="address">
        {(field) => (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={field.name}>Address</Label>
            <Input
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
            />
          </div>
        )}
      </form.Field>

      <form.Field name="bio">
        {(field) => (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={field.name}>Bio</Label>
            <textarea
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              rows={3}
              placeholder="Tell customers about your experience and specialties."
              className="w-full resize-none rounded-md border border-border bg-input px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        )}
      </form.Field>

      <form.Field name="experienceYears">
        {(field) => (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={field.name}>Years of experience</Label>
            <NumberField
              id={field.name}
              min={0}
              value={field.state.value}
              onValueChange={(value) => field.handleChange(value ?? 0)}
              className="max-w-40"
            >
              <NumberFieldGroup>
                <NumberFieldDecrement />
                <NumberFieldInput
                  onBlur={field.handleBlur}
                  aria-invalid={field.state.meta.errors.length > 0}
                />
                <NumberFieldIncrement />
              </NumberFieldGroup>
            </NumberField>
            <ShowIf condition={field.state.meta.errors.length > 0}>
              <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
            </ShowIf>
          </div>
        )}
      </form.Field>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="skill-draft">Skills</Label>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1.5 rounded-pill bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
            >
              {skill}
              <button
                type="button"
                onClick={() => removeSkill(skill)}
                aria-label={`Remove ${skill}`}
                className="cursor-pointer text-muted-foreground transition-colors hover:text-danger"
              >
                <X className="size-3" aria-hidden="true" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            id="skill-draft"
            value={skillDraft}
            onChange={(event) => setSkillDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key !== "Enter") return;
              event.preventDefault();
              addSkill();
            }}
            placeholder="Add a skill and press Enter"
          />
          <BaseButton type="button" size="sm" intent="secondary" onClick={addSkill}>
            Add
          </BaseButton>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3">
        <BaseButton type="button" intent="outline" onClick={close} disabled={isPending}>
          Cancel
        </BaseButton>
        <BaseButton type="submit" isLoading={isPending}>
          Save changes
        </BaseButton>
      </div>
    </form>
  );
}
