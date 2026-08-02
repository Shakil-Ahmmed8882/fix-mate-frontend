"use client";

import { type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, XCircle } from "lucide-react";
import { useScrollLock } from "@/design-system/util/scroll/useScrollLock";
import {
	MultipageModalProvider,
	useMultipageModalContextHelper,
} from "./provider/MultipageModalContext";
import type { MultipageModalPageProps } from "./types";
import { pageVariants } from "./util/animateVariants";
import { getActivePage } from "./util/getActivePage";
import { useEscapeHandler } from "@/design-system/util/event/useEscapeHelper";

type RootProps = {
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	initialPageId?: string;
	children: ReactNode;
	className?: string;
	/**
	 * Hide the close (×) button for the whole modal. Shown by default; pass false
	 * explicitly is the same as omitting. A page can still opt out on its own via
	 * <MultipageModal.Page hideCloseButton />; either flag hides it.
	 */
	hideCloseButton?: boolean;
	/**
	 * What a click on the overlay (outside the panel) does.
	 *
	 * - `"at-root"` (default) — closes only while the user is on the FIRST page.
	 *   Once they have navigated deeper (`canGoBack`), a stray click is IGNORED:
	 *   throwing away three steps of a wizard because of one mis-click is never
	 *   what the user meant. They can still leave via ×, Cancel, or Escape.
	 * - `"always"` — closes from any page (the old behaviour).
	 * - `"never"` — only the explicit controls close it.
	 */
	overlayDismiss?: "at-root" | "always" | "never";
};

// ── Page sub-component (marker — never renders on its own) ──────────────────
//
// Props are intentionally unread here: `getActivePage` inspects them off the
// React element and Root renders `props.children` for the matching page only.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function Page(props: MultipageModalPageProps) {
	return null;
}

// ── Root component ──────────────────────────────────────────────────────────
function Root(props: RootProps) {
	const {
		open,
		onOpenChange,
		initialPageId,
		children,
		className,
		hideCloseButton,
		overlayDismiss = "at-root",
	} = props;

	const controller = useMultipageModalContextHelper({ open, onOpenChange, initialPageId });
	const { isOpen, currentPageId, canGoBack, direction, goBack, close } = controller;

	// ── Scroll lock ──
	useScrollLock(isOpen);
	useEscapeHandler(isOpen, canGoBack, goBack, close);

	// Guard the overlay: deep in a flow, an outside click must not wipe out the
	// steps already taken. See `overlayDismiss` on RootProps.
	const canDismissOnOverlay =
		overlayDismiss === "always" || (overlayDismiss === "at-root" && !canGoBack);

	const handleOverlayClick = () => {
		if (!canDismissOnOverlay) return;
		close();
	};

	// ── Find the active page among children ──
	const activePage = getActivePage(children, currentPageId);

	// Non-Page children (e.g. trigger buttons) render in-place inside the
	// provider so they can call goTo/close via useMultipageModalSelector.
	// Only the overlay + panel are portalled to document.body.
	return (
		<MultipageModalProvider value={controller}>
			{/* Render non-Page children in-place (visible on screen) */}
			{children}

			{/* Portal: backdrop + animated panel — only visible when isOpen */}
			{typeof document !== "undefined"
				? createPortal(
						<>
							{/* Single backdrop */}
							<AnimatePresence>
								{isOpen && activePage && (
									<motion.div
										key="multipage-modal-backdrop"
										initial={{ opacity: 0 }}
										animate={{ opacity: 1 }}
										exit={{ opacity: 0 }}
										transition={{ duration: 0.2 }}
										className="fixed inset-0 z-[99999] bg-black/40"
										aria-hidden="true"
									/>
								)}
							</AnimatePresence>

							{/* Content layer */}
							<AnimatePresence>
								{isOpen && activePage && (
									<motion.div
										key="multipage-modal-container"
										initial={{ opacity: 0 }}
										animate={{ opacity: 1 }}
										exit={{ opacity: 0 }}
										className="fixed inset-0 z-[999999] overflow-hidden"
										onClick={handleOverlayClick}
									>
										<div className="flex h-full w-full items-center justify-center overflow-y-auto py-6 pointer-events-none">
											<AnimatePresence mode="wait" custom={direction}>
												<motion.div
													key={currentPageId}
													custom={direction}
													variants={pageVariants}
													initial="enter"
													animate="center"
													exit="exit"
													tabIndex={-1}
													className={`${className} relative w-full rounded-2xl p-3 md:py-9 md:px-8  bg-card shadow-2xl pointer-events-auto my-auto outline-none ${activePage.props.maxWidth ?? "max-w-[750px]"}`}
													onClick={(e: React.MouseEvent) => e.stopPropagation()}
												>
													{/* Close button — shown by default; hidden if either the modal-level
													    or the active page's hideCloseButton is set */}
													{!hideCloseButton && !activePage.props.hideCloseButton && (
														<button
															type="button"
															onClick={close}
															aria-label="Close"
															className="absolute right-3 top-2.5 text-danger z-10 cursor-pointer"
														>
															<XCircle className="size-6.5 " aria-hidden="true" />
														</button>
													)}

													{/* Back button — visible when there is history */}
													{canGoBack && activePage.props.backTitle && (
														<button
															type="button"
															onClick={goBack}
															className="z-10 mb-3 flex cursor-pointer items-center gap-1 rounded-pill bg-muted px-3 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted/70"
															aria-label="Go back"
														>
															<ChevronLeft className="size-3.5" />{" "}
															<span>{activePage.props.backTitle}</span>
														</button>
													)}

													{activePage.props.children}
												</motion.div>
											</AnimatePresence>
										</div>
									</motion.div>
								)}
							</AnimatePresence>
						</>,
						document.body,
					)
				: null}
		</MultipageModalProvider>
	);
}

// ── Compound export ─────────────────────────────────────────────────────────

export const MultipageModal = Object.assign(Root, { Page });

/**
 * ─────────────────────────────────────────────────────────────
 * MultipageModal — Usage Guide (Reusable System)
 * ─────────────────────────────────────────────────────────────
 *
 * This is a "mini-router inside a modal".
 * Each page is identified by a string id.
 * Navigation + state is fully internal (history-based).
 *
 * ─────────────────────────────────────────────────────────────
 * STEP 1 — OPEN THE MODAL
 * ─────────────────────────────────────────────────────────────
 *
 * 1. <MultipageModal open={isOpen} onOpenChange={setIsOpen} />
 *
 * 2. Programmatic open:
 *    controller.open("page-id", payload?)
 *
 * What happens:
 * - Modal becomes visible
 * - History starts with initialPageId OR provided pageId
 *
 * Payload (optional):
 * - You can pass data while opening a page
 * - Stored per page id internally
 *
 * Example:
 *    open("single-schedule-create", { shiftId: 10 })
 *
 * ─────────────────────────────────────────────────────────────
 * STEP 2 — NAVIGATION FUNCTIONS
 * ─────────────────────────────────────────────────────────────
 *
 * All navigation is history-based (like browser routing).
 *
 * 1. goTo(pageId, payload?)
 *    - Push new page into history
 *    - Never closes modal
 *    - Can attach payload for that page
 *
 *    Example:
 *      goTo("shift-running", { abcd: "conflict-123" })
 *
 *
 * 2. goBack()
 *    - Pops last page from history
 *    - If only 1 page left → modal closes
 *
 *    Think: browser back button inside modal
 *
 *
 * 3. close()
 *    - Hard reset
 *    - Clears history completely
 *    - Closes modal
 *
 *
 * 4. open(pageId, payload?)
 *    - Resets modal + opens fresh
 *    - Replaces history root
 *
 * ─────────────────────────────────────────────────────────────
 * STEP 3 — PAYLOAD SYSTEM
 * ─────────────────────────────────────────────────────────────
 *
 * Payload = per-page memory slot.
 *
 * When you do:
 *    goTo("shift-running", { abcd: "X" })
 *
 * Internally:
 * - Stored as:
 *     payloads["shift-running"] = { abcd: "X" }
 *
 * How to read it:
 *
 *    const payload = useMultipageModalPayload("shift-running")
 *
 * Use case:
 * - Passing API context between pages
 * - Avoid prop drilling
 * - Keep modal steps independent
 *
 * Rule:
 * - Payload is tied to PAGE ID, not navigation stack index
 *
 * ─────────────────────────────────────────────────────────────
 * STEP 4 — HOW PAGES WORK
 * ─────────────────────────────────────────────────────────────
 *
 * Pages are NOT components in normal sense.
 * They are "route slots".
 *
 * Required structure:
 *
 *    <MultipageModal>
 *      <MultipageModal.Page id="A" />
 *      <MultipageModal.Page id="B" />
 *    </MultipageModal>
 *
 * Rules:
 * - Page must be DIRECT child of MultipageModal
 * - id must be unique
 * - Only active page renders
 *
 * Internally:
 * - currentPageId = top of history stack
 * - system selects matching Page by id
 *
 * ─────────────────────────────────────────────────────────────
 * THINKING MODEL
 * ─────────────────────────────────────────────────────────────
 *
 * Treat this like:
 *
 *   "React Router inside a modal"
 *
 * but:
 * - local scope
 * - history-based
 * - payload-aware
 * - portal-rendered
 *
 * ─────────────────────────────────────────────────────────────
 * HARD RULES (DON’T BREAK THESE)
 * ─────────────────────────────────────────────────────────────
 *
 * ❌ Don’t wrap <MultipageModal.Page> inside other components
 * ❌ Don’t reuse same page id twice
 * ❌ Don’t treat payload as global state (it is page-scoped)
 *
 * ✔ Always think in:
 *    Page ID + Navigation + Payload
 */
