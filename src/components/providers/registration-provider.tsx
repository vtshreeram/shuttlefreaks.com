"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RegistrationModal } from "@/components/registration/registration-modal";

interface Ctx {
  openRegistration: (context?: { from?: string }) => void;
  closeRegistration: () => void;
}

const RegistrationCtx = React.createContext<Ctx | null>(null);

export function useRegistration() {
  const ctx = React.useContext(RegistrationCtx);
  if (!ctx)
    throw new Error("useRegistration must be used within RegistrationProvider");
  return ctx;
}

export function RegistrationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const [context, setContext] = React.useState<{ from?: string }>({});

  const value = React.useMemo<Ctx>(
    () => ({
      openRegistration: (ctx) => {
        setContext(ctx ?? {});
        setOpen(true);
      },
      closeRegistration: () => setOpen(false),
    }),
    [],
  );

  return (
    <RegistrationCtx.Provider value={value}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl p-0 overflow-hidden">
          <DialogHeader className="sr-only">
            <DialogTitle>Register on Shuttlefreaks</DialogTitle>
            <DialogDescription>
              Complete registration and unlock direct contacts.
            </DialogDescription>
          </DialogHeader>
          <RegistrationModal
            from={context.from}
            onDone={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </RegistrationCtx.Provider>
  );
}