"use client";

import { useForm } from "@tanstack/react-form";
import { Plus } from "lucide-react";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BaseButton } from "@/design-system/button/BaseButton";
import { ShowIf } from "@/design-system/guard/ShowIf";
import { MultipageModal } from "@/design-system/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/design-system/modal/multipage-modal/provider/MultipageModalContext";
import { Modal_Keys, successErrorModalPages } from "@/design-system/modal/multipage-modal/variations/successError";
import { useCategoryListQuery } from "@/modules/service/browse/services/queries/service.service.hooks";
import type { Service } from "@/modules/service/shared/types/service.types";
import {
  useCreateTechnicianServiceMutation,
  useUpdateTechnicianServiceMutation,
} from "../services/mutations/technician-dashboard.service.hooks";

const serviceFormSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  price: z.number().positive("Price must be greater than 0"),
  categoryId: z.string().min(1, "Choose a category"),
});

interface ServiceFormModalProps {
  service?: Service;
  accessToken: string;
  trigger?: (open: () => void) => React.ReactNode;
}

export function ServiceFormModal({ service, accessToken, trigger }: ServiceFormModalProps) {
  return (
    <MultipageModal initialPageId="service-form">
      <OpenFormButton trigger={trigger} />

      <MultipageModal.Page id="service-form" maxWidth="max-w-[520px]">
        <ServiceForm service={service} accessToken={accessToken} />
      </MultipageModal.Page>

      {successErrorModalPages()}
    </MultipageModal>
  );
}

function OpenFormButton({ trigger }: Pick<ServiceFormModalProps, "trigger">) {
  const { open } = useMultipageModalSelector();
  const handleOpen = () => open("service-form");

  if (trigger) return <>{trigger(handleOpen)}</>;

  return (
    <BaseButton size="sm" intent="primary" onClick={handleOpen}>
      <Plus className="size-4" aria-hidden="true" />
      Add Service
    </BaseButton>
  );
}

function ServiceForm({ service, accessToken }: Omit<ServiceFormModalProps, "trigger">) {
  const { close, goTo } = useMultipageModalSelector();
  const categoryQuery = useCategoryListQuery();
  const categories = categoryQuery.data?.data ?? [];

  const createMutation = useCreateTechnicianServiceMutation();
  const updateMutation = useUpdateTechnicianServiceMutation();
  const isPending = createMutation.isPending || updateMutation.isPending;

  const form = useForm({
    defaultValues: {
      title: service?.title ?? "",
      description: service?.description ?? "",
      price: service ? Number(service.price) : 0,
      categoryId: service?.category.id ?? "",
    },
    validators: { onSubmit: serviceFormSchema },
    onSubmit: async ({ value }) => {
      try {
        if (service) {
          await updateMutation.mutateAsync({ serviceId: service.id, payload: value, accessToken });
          goTo(Modal_Keys.success, { title: "Service updated" });
        } else {
          await createMutation.mutateAsync({ payload: value, accessToken });
          goTo(Modal_Keys.success, { title: "Service added" });
        }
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
          {service ? "Edit service" : "Add a service"}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {service
            ? "Update what you offer and how much it costs."
            : "List a new service for customers to book you for."}
        </p>
      </div>

      <form.Field name="title">
        {(field) => (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={field.name}>Title</Label>
            <Input
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              placeholder="Kitchen sink repair"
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
              placeholder="Fix leaks, clogs, and faucet issues"
              className="w-full resize-none rounded-md border border-border bg-input px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <ShowIf condition={field.state.meta.errors.length > 0}>
              <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
            </ShowIf>
          </div>
        )}
      </form.Field>

      <div className="grid grid-cols-2 gap-4">
        <form.Field name="price">
          {(field) => (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={field.name}>Price (USD)</Label>
              <NumberField
                id={field.name}
                min={0}
                step={0.01}
                value={field.state.value}
                onValueChange={(value) => field.handleChange(value ?? 0)}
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

        <form.Field name="categoryId">
          {(field) => (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={field.name}>Category</Label>
              <Select
                value={field.state.value || null}
                onValueChange={(value) => field.handleChange(value ?? "")}
                items={categories.map((category) => ({ value: category.id, label: category.name }))}
              >
                <SelectTrigger id={field.name} aria-invalid={field.state.meta.errors.length > 0}>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <ShowIf condition={field.state.meta.errors.length > 0}>
                <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
              </ShowIf>
            </div>
          )}
        </form.Field>
      </div>

      <div className="flex items-center justify-end gap-3">
        <BaseButton type="button" intent="outline" onClick={close} disabled={isPending}>
          Cancel
        </BaseButton>
        <BaseButton type="submit" isLoading={isPending}>
          {service ? "Save changes" : "Add service"}
        </BaseButton>
      </div>
    </form>
  );
}
