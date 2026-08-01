import { useEffect } from "react";

/**
 * params:
 * - open: tells if the modal is currently open
 *
 * what we do with it:
 * - when open, lock the page scroll in place
 * - store current scroll position before locking
 * - freeze body so background cannot move
 * - only reserve the scrollbar gutter if the page already had one, so a
 *   short page that never scrolled doesn't gain a gutter it never had
 * - restore everything when modal closes
 * - bring user back to the exact scroll position
 *
 * what we return:
 * - nothing (this hook only controls page scroll behavior)
 */
export const useScrollLock = (open: boolean) => {
	useEffect(() => {
		if (!open) return;

		const scrollY = window.scrollY;
		// Did the page already have a vertical scrollbar? Only then do we need
		// to hold its gutter open — otherwise `position: fixed` alone is enough
		// to freeze scroll, and forcing `overflow-y: scroll` would introduce a
		// gutter the page never had, causing the exact shift this hook exists
		// to prevent.
		const hadScrollbar = document.documentElement.scrollHeight > window.innerHeight;

		document.body.style.position = "fixed";
		document.body.style.top = `-${scrollY}px`;
		document.body.style.left = "0";
		document.body.style.right = "0";
		if (hadScrollbar) document.body.style.overflowY = "scroll";

		return () => {
			const y = document.body.style.top;
			document.body.style.position = "";
			document.body.style.top = "";
			document.body.style.left = "";
			document.body.style.right = "";
			document.body.style.overflowY = "";
			window.scrollTo(0, parseInt(y || "0") * -1);
		};
	}, [open]);
};
