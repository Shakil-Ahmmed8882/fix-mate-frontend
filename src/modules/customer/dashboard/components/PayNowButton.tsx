"use client";

import { useState } from "react";
import { BaseButton } from "@/design-system/button/BaseButton";
import { useCreatePaymentMutation } from "@/modules/payment/customer/services/mutations/customer-payment.service.hooks";

interface PayNowButtonProps {
  bookingId: string;
  accessToken: string;
}

export function PayNowButton({ bookingId, accessToken }: PayNowButtonProps) {
  const [error, setError] = useState<string | null>(null);
  const mutation = useCreatePaymentMutation();

  function handlePay() {
    setError(null);
    mutation.mutate(
      { bookingId, accessToken },
      {
        onSuccess: (result) => {
          window.location.href = result.checkoutUrl;
        },
        onError: (mutationError) => setError(mutationError.message),
      },
    );
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <BaseButton size="sm" intent="primary" isLoading={mutation.isPending} onClick={handlePay}>
        Pay now
      </BaseButton>
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  );
}
