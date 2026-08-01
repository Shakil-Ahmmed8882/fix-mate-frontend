"use client";

import { type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useEscapeHandler } from "@/design-system/util/event/useEscapeHelper";
import { useScrollLock } from "@/design-system/util/scroll/useScrollLock";

type DrawerPosition = "left" | "right";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  position?: DrawerPosition;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
}

const POSITION_CLASS: Record<DrawerPosition, string> = {
  left: "inset-y-0 left-0",
  right: "inset-y-0 right-0",
};

const OFFSCREEN_X: Record<DrawerPosition, string> = {
  left: "-100%",
  right: "100%",
};

/**
 * Generic off-canvas drawer — slide + backdrop, no dashboard-specific code.
 * Reused by DashboardSidebar on small viewports; suitable for any off-canvas need.
 */
export function Drawer(props: DrawerProps) {
  const { isOpen, onClose, position = "right", children, className, ...rest } = props;

  useEscapeHandler(isOpen, false, onClose, onClose);
  useScrollLock(isOpen);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-foreground/30"
            aria-hidden="true"
          />
          <motion.div
            key="drawer-panel"
            role="dialog"
            aria-modal="true"
            initial={{ x: OFFSCREEN_X[position] }}
            animate={{ x: 0 }}
            exit={{ x: OFFSCREEN_X[position] }}
            transition={{ type: "tween", duration: 0.24, ease: "easeOut" }}
            className={cn(
              "fixed z-50 flex w-72 max-w-[80vw] flex-col bg-card shadow-card",
              POSITION_CLASS[position],
              className,
            )}
            {...rest}
          >
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
