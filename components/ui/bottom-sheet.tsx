"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import { motionDurations, motionEase, motionSprings } from "@/config/motion";
import { cn } from "@/lib/utils/cn";

export function BottomSheet({
  open,
  onClose,
  title,
  children,
  className
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close sheet"
            className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: motionDurations.fast, ease: motionEase.standard }}
            onClick={onClose}
          />
          <motion.div
            className={cn(
              "safe-pb fixed inset-x-0 bottom-0 z-50 flex max-h-[min(84dvh,42rem)] flex-col overflow-hidden rounded-t-[28px] border border-white/10 bg-slate-950/95 p-5 shadow-shell backdrop-blur-2xl",
              className
            )}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={motionSprings.sheet}
          >
            <div className="mx-auto mb-4 h-1.5 w-14 rounded-full bg-white/10" />
            <div className="mb-4 flex items-center justify-between gap-4">
              <h3 className="text-base sm:text-lg">{title}</h3>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
              {children}
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
