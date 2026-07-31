import { Alert } from "@/design-system/feedback/alert/Alert";

interface FormErrorProps {
  message?: string | null;
}

export function FormError({ message }: FormErrorProps) {
  if (!message) return null;
  return (
    <Alert tone="danger" className="mb-5">
      {message}
    </Alert>
  );
}
