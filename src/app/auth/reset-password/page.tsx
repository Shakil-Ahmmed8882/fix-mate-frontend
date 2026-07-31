import { Suspense } from "react";
import { ResetPasswordHomeLayout } from "@/modules/auth/reset-password/ResetPasswordHomeLayout";

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPasswordHomeLayout />
    </Suspense>
  );
}
