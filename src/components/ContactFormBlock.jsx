"use client";

import { useEffect } from "react";
import { useForm as useFormspree } from "@formspree/react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { motion, useReducedMotion } from "motion/react";
import { AlertCircle, Check, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { normalizeFormspreeId } from "@/lib/format";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name should be under 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a short note (at least 10 characters).")
    .max(3000, "Message should be under 3,000 characters."),
});

function zodFieldResolver(values) {
  const parsed = contactSchema.safeParse(values);
  if (parsed.success) {
    return { values: parsed.data, errors: {} };
  }
  const errors = {};
  for (const issue of parsed.error.issues) {
    const fieldName = issue.path?.[0];
    if (fieldName && !errors[fieldName]) {
      errors[fieldName] = {
        type: issue.code || "validation",
        message: issue.message,
      };
    }
  }
  return { values: {}, errors };
}

function ActiveFormspreeForm({ formId, idPrefix = "contact" }) {
  const [formspreeState, sendToFormspree, resetFormspree] = useFormspree(formId);
  const reduced = useReducedMotion();

  const {
    register,
    handleSubmit,
    reset: resetFields,
    formState: { errors },
  } = useForm({
    defaultValues: { name: "", email: "", message: "" },
    resolver: async (values) => zodFieldResolver(values),
  });

  useEffect(() => {
    if (formspreeState.succeeded) {
      toast.success("Message delivered!", {
        description: "Thanks for reaching out — I'll respond shortly.",
      });
    }
  }, [formspreeState.succeeded]);

  const handleReset = () => {
    resetFormspree();
    resetFields();
  };

  if (formspreeState.succeeded) {
    return (
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        role="status"
        className="flex flex-col gap-3 rounded-xl border border-emerald-700/30 bg-emerald-500/10 p-6"
      >
        <div className="flex items-center gap-2 font-semibold text-emerald-700 dark:text-emerald-400">
          <Check className="h-5 w-5" aria-hidden="true" />
          <span>Message sent</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Thanks for reaching out — I&apos;ll get back to you as soon as I can.
        </p>
        <div>
          <button
            type="button"
            onClick={handleReset}
            className="rounded text-sm font-medium text-brand transition-colors hover:text-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Send another message
          </button>
        </div>
      </motion.div>
    );
  }

  const formspreeErrors = formspreeState.errors?.getFormErrors?.() ?? [];

  const onValidSubmit = async (validData) => {
    await sendToFormspree(validData);
  };

  return (
    <form onSubmit={handleSubmit(onValidSubmit)} className="flex flex-col gap-4">
      {formspreeErrors.length > 0 && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{formspreeErrors.map((e) => e.message).join(" ")}</span>
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-name`} className="text-sm font-medium">
          Name
        </label>
        <Input
          id={`${idPrefix}-name`}
          type="text"
          autoComplete="name"
          placeholder="Your name"
          aria-invalid={errors.name ? "true" : undefined}
          className="h-10 bg-background px-3.5 transition-shadow focus-visible:border-brand focus-visible:ring-brand/25"
          {...register("name")}
        />
        {errors.name && (
          <p className="text-xs text-destructive" role="alert">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-email`} className="text-sm font-medium">
          Email
        </label>
        <Input
          id={`${idPrefix}-email`}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={errors.email ? "true" : undefined}
          className="h-10 bg-background px-3.5 transition-shadow focus-visible:border-brand focus-visible:ring-brand/25"
          {...register("email")}
        />
        {errors.email && (
          <p className="text-xs text-destructive" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-message`} className="text-sm font-medium">
          Message
        </label>
        <Textarea
          id={`${idPrefix}-message`}
          rows={4}
          placeholder="Tell me about your project, role, or idea..."
          aria-invalid={errors.message ? "true" : undefined}
          className="min-h-28 resize-y bg-background px-3.5 py-2.5 transition-shadow focus-visible:border-brand focus-visible:ring-brand/25"
          {...register("message")}
        />
        {errors.message && (
          <p className="text-xs text-destructive" role="alert">
            {errors.message.message}
          </p>
        )}
      </div>

      <div>
        <button
          type="submit"
          disabled={formspreeState.submitting}
          className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {formspreeState.submitting ? "Sending..." : "Send message"}
        </button>
      </div>
    </form>
  );
}

function UnconfiguredFormPreview({ idPrefix = "preview" }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-lg border border-dashed border-border bg-muted/50 px-4 py-3 text-xs text-muted-foreground">
        Contact form endpoint pending setup (<code className="font-mono">NEXT_PUBLIC_FORMSPREE_ID</code>).
        Fields below show the live layout.
      </div>

      <div className="flex flex-col gap-1.5 opacity-80">
        <label htmlFor={`${idPrefix}-name`} className="text-sm font-medium">
          Name
        </label>
        <Input id={`${idPrefix}-name`} disabled placeholder="Your name" className="h-10" />
      </div>

      <div className="flex flex-col gap-1.5 opacity-80">
        <label htmlFor={`${idPrefix}-email`} className="text-sm font-medium">
          Email
        </label>
        <Input id={`${idPrefix}-email`} type="email" disabled placeholder="you@example.com" className="h-10" />
      </div>

      <div className="flex flex-col gap-1.5 opacity-80">
        <label htmlFor={`${idPrefix}-message`} className="text-sm font-medium">
          Message
        </label>
        <Textarea
          id={`${idPrefix}-message`}
          rows={4}
          disabled
          placeholder="Tell me about your project, role or idea..."
          className="min-h-28 resize-none"
        />
      </div>

      <div>
        <button
          type="button"
          disabled
          className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg bg-brand/50 px-5 py-2.5 text-sm font-medium text-brand-foreground"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          Send message
        </button>
      </div>
    </div>
  );
}

/**
 * ContactFormBlock — reusable DRY Formspree form validated with React Hook Form + Zod.
 * Automatically normalizes env IDs even if supplied as full Formspree endpoint URLs.
 */
export function ContactFormBlock({ formspreeId, idPrefix = "contact" }) {
  const normalizedId = normalizeFormspreeId(formspreeId);
  if (!normalizedId) {
    return <UnconfiguredFormPreview idPrefix={`${idPrefix}-preview`} />;
  }
  return <ActiveFormspreeForm formId={normalizedId} idPrefix={idPrefix} />;
}
