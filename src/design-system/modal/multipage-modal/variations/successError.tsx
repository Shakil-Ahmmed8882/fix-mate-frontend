"use client";

import { BaseButton } from "@/design-system/button/BaseButton";
import { MultipageModal } from "../MultipageModal";
import { useMultipageModalSelector } from "../provider/MultipageModalContext";

import { CheckIcon } from "./assets/CheckIcon";
import { CloseIcon } from "./assets/CloseIcon";

/** Page ids for the shared success/error result pages below. */
export const Modal_Keys = {
	success: "success",
	error: "error",
} as const;

/**
 * Optional overrides for the success/error pages. When the modal is opened as
 * a controlled component from outside its own tree (so no page payload can be
 * seeded), the caller passes title/message directly instead of via getPayload.
 */
type StatusModalProps = {
	title?: string;
	message?: string;
};

/**
 * Success page for the MultipageModal. Prefers explicit title/message props
 * (used when the modal is driven as a controlled component), then falls back
 * to the page payload keyed "success", then to generic copy. The success
 * illustration is a self-contained SVG (via `currentColor`) so it adapts to
 * both themes instead of a baked-in white-background asset.
 */
export function SuccessModal(props: StatusModalProps = {}) {
	const { close, getPayload } = useMultipageModalSelector();
	const successPayload = getPayload("success") as { message: string; title?: string } | undefined;
	const title = props.title ?? successPayload?.title;
	const message = props.message ?? successPayload?.message;

	return (
		<div className="flex flex-col items-center gap-6">
			<CheckIcon className="mt-6 text-success" />

			<div className="flex flex-col gap-3 items-center text-center w-full">
				<h2 className="font-display font-bold text-3xl leading-[1.2] text-card-foreground">
					{title || "Successful"}
				</h2>
				<p className="font-normal text-base leading-normal text-muted-foreground">
					{message || "You have successfully completed the action."}
				</p>
			</div>

			<BaseButton
				intent="secondary"
				onClick={close}
				size="lg"
				className="w-full rounded-full py-4 text-base font-semibold"
			>
				Close
			</BaseButton>
		</div>
	);
}

// ============================================================================
// Error Modal
// ============================================================================

export interface SubmitBidErrorPayload {
	message: string;
}

/**
 * Error page for the MultipageModal. Prefers explicit title/message props
 * (used when the modal is driven as a controlled component), then falls back
 * to the page payload keyed "error", then to generic copy. Shows a
 * self-contained inline close-circle icon so no external asset is required.
 */
export function ErrorModal(props: StatusModalProps = {}) {
	const { getPayload, close } = useMultipageModalSelector();
	const errorPayload = getPayload("error") as { message: string; title?: string } | undefined;
	const title = props.title ?? errorPayload?.title;
	const message = props.message ?? errorPayload?.message;

	return (
		<div className="flex flex-col items-center gap-6">
			<CloseIcon className="mt-6 text-danger" />

			<div className="flex flex-col gap-3 items-center text-center w-full">
				<h2 className="font-display font-bold text-3xl leading-[1.2] text-card-foreground">
					{title || "Failed"}
				</h2>
				<p className="font-normal text-base leading-normal text-muted-foreground">
					{message || "An error occurred while submitting your request."}
				</p>
			</div>

			<div className="flex gap-3 w-full">
				<BaseButton
					intent="secondary"
					onClick={close}
					size="lg"
					className="w-full rounded-full py-4 text-base font-semibold"
				>
					Close
				</BaseButton>
			</div>
		</div>
	);
}

// ============================================================================
// Success / Error result pages — shared fallback
// ============================================================================

/**
 * The common success + error result pages for ANY MultipageModal flow.
 * Called as a FUNCTION (not a component) so the Page nodes inline directly
 * into the parent MultipageModal's children and stay visible to getActivePage().
 *
 * Drop it inside any <MultipageModal> once, then from any action just
 * `goTo(Modal_Keys.success, { message })` / `goTo(Modal_Keys.error, { message })`.
 */
export function successErrorModalPages() {
	return (
		<>
			<MultipageModal.Page id={Modal_Keys.success} hideCloseButton maxWidth="max-w-[640px]">
				<SuccessModal />
			</MultipageModal.Page>

			<MultipageModal.Page
				id={Modal_Keys.error}
				backTitle="Back"
				hideCloseButton
				maxWidth="max-w-[640px]"
			>
				<ErrorModal />
			</MultipageModal.Page>
		</>
	);
}
