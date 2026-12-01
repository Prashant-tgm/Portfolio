"use client";

import { useTheme } from "next-themes";
import { Toaster } from "sonner";

export function SonnerToaster() {
  const { resolvedTheme } = useTheme();

  return (
    <Toaster
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast:
            "bg-card text-foreground border border-border shadow-md rounded-xl font-sans",
          description: "text-muted-foreground text-xs",
          actionButton: "bg-brand text-brand-foreground",
        },
      }}
    />
  );
}
