"use client";

import { useForm } from "@tanstack/react-form";
import { Plus } from "lucide-react";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BaseButton } from "@/design-system/button/BaseButton";
import { ShowIf } from "@/design-system/guard/ShowIf";
import { MultipageModal } from "@/design-system/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/design-system/modal/multipage-modal/provider/MultipageModalContext";
import { Modal_Keys, successErrorModalPages } from "@/design-system/modal/multipage-modal/variations/successError";
import { useCreateAdminCategoryMutation } from "../services/mutations/admin-category.service.hooks";

const categoryFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
});

interface AddCategoryModalProps {
  accessToken: string;
}

export function AddCategoryModal({ accessToken }: AddCategoryModalProps) {
  return (
    <MultipageModal initialPageId="add-category">
      <OpenCategoryModalButton />

      <MultipageModal.Page id="add-category" maxWidth="max-w-[480px]">
        <CategoryForm accessToken={accessToken} />
      </MultipageModal.Page>

      {successErrorModalPages()}
    </MultipageModal>
  );
}

function OpenCategoryModalButton() {
  const { open } = useMultipageModalSelector();

  return (
    <BaseButton intent="primary" size="md" onClick={() => open("add-category")}>
      <Plus className="size-4" aria-hidden="true" />
      Add category
    </BaseButton>
  );
}

function CategoryForm({ accessToken }: AddCategoryModalProps) {
  const { close, goTo } = useMultipageModalSelector();
  const mutation = useCreateAdminCategoryMutation();

  const form = useForm({
    defaultValues: { name: "", description: "" },
    validators: { onSubmit: categoryFormSchema },
    onSubmit: async ({ value }) => {
      try {
        await mutation.mutateAsync({ ...value, accessToken });
        goTo(Modal_Keys.success, { title: "Category added" });
      } catch (error) {
        goTo(Modal_Keys.error, { message: (error as Error).message });
      }
    },
  });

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
          Add a category
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Create a new service category customers can browse by.
        </p>
      </div>

      <form.Field name="name">
        {(field) => (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={field.name}>Name</Label>
            <Input
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              placeholder="Plumbing"
              aria-invalid={field.state.meta.errors.length > 0}
            />
            <ShowIf condition={field.state.meta.errors.length > 0}>
              <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
            </ShowIf>
          </div>
        )}
      </form.Field>

      <form.Field name="description">
        {(field) => (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={field.name}>Description</Label>
            <textarea
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              rows={3}
              placeholder="Pipe, sink, and drain repair"
              className="w-full resize-none rounded-md border border-border bg-input px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <ShowIf condition={field.state.meta.errors.length > 0}>
              <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
            </ShowIf>
          </div>
        )}
      </form.Field>

      <div className="flex items-center justify-end gap-3">
        <BaseButton type="button" intent="outline" onClick={close} disabled={mutation.isPending}>
          Cancel
        </BaseButton>
        <BaseButton type="submit" isLoading={mutation.isPending}>
          Add category
        </BaseButton>
      </div>
    </form>
  );
}
