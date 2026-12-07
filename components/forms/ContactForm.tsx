"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/validations/contact";
import { submitContactForm } from "@/lib/submitContact";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FormField, Input, Textarea } from "@/components/ui/FormField";

export function ContactForm() {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [websiteTrap, setWebsiteTrap] = useState("");
  const formStartedAtRef = useRef<number>(0);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  async function onSubmit(data: ContactFormValues) {
    setSubmitError(null);
    try {
      const response = await submitContactForm(data, {
        website: websiteTrap,
        formStartedAt: formStartedAtRef.current,
      });
      setSubmittedRef(response.referenceId);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to send your message right now."
      );
    }
  }

  if (submittedRef) {
    return (
      <Card padding="lg" className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-success-soft text-success dark:bg-[#4F9E72]/20 dark:text-[#74C69D]">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-4 text-xs font-medium uppercase tracking-[0.08em] text-accent">
          Message Sent • Ref {submittedRef}
        </p>
        <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy">
          Thank you for reaching out
        </h2>
        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-slate-text">
          We&apos;ve received your note and will respond within 1 business day.
          For urgent campaign queries, feel free to message us on WhatsApp.
        </p>
        <div className="mt-6">
          <Button
            variant="secondary"
            size="md"
            onClick={() => {
              reset();
              setWebsiteTrap("");
              formStartedAtRef.current = Date.now();
              setSubmittedRef(null);
            }}
          >
            Send another message
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card padding="lg">
      <div className="mb-6">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-navy">
          Send Us a Message
        </h2>
        <p className="mt-1 text-sm text-slate-text">
          Have a general question, press enquiry, or collaboration idea? Write
          to our team below.
        </p>
      </div>

      <form
        onSubmit={(event) => void handleSubmit(onSubmit)(event)}
        noValidate
        className="space-y-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            label="Your Name"
            htmlFor="contactName"
            required
            error={errors.name?.message}
          >
            <Input
              id="contactName"
              autoComplete="name"
              placeholder="Full name"
              hasError={Boolean(errors.name)}
              {...register("name")}
            />
          </FormField>

          <FormField
            label="Email Address"
            htmlFor="contactEmail"
            required
            error={errors.email?.message}
          >
            <Input
              id="contactEmail"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              hasError={Boolean(errors.email)}
              {...register("email")}
            />
          </FormField>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            label="Phone / WhatsApp"
            htmlFor="contactPhone"
            optionalLabel
            error={errors.phone?.message}
          >
            <Input
              id="contactPhone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              hasError={Boolean(errors.phone)}
              {...register("phone")}
            />
          </FormField>

          <FormField
            label="Subject"
            htmlFor="contactSubject"
            required
            error={errors.subject?.message}
          >
            <Input
              id="contactSubject"
              placeholder="How can we help?"
              hasError={Boolean(errors.subject)}
              {...register("subject")}
            />
          </FormField>
        </div>

        <FormField
          label="Message"
          htmlFor="contactMessage"
          required
          error={errors.message?.message}
        >
          <Textarea
            id="contactMessage"
            placeholder="Share your message here..."
            hasError={Boolean(errors.message)}
            {...register("message")}
          />
        </FormField>

        {submitError && (
          <div
            role="alert"
            className="rounded-xl border border-error/30 bg-error-soft px-4 py-3 text-sm text-error dark:border-[#F08A8A]/40 dark:bg-[#F08A8A]/14 dark:text-[#F08A8A]"
          >
            {submitError}
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full md:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>

        <div
          aria-hidden="true"
          className="pointer-events-none fixed -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0 !m-0"
        >
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={websiteTrap}
            onChange={(e) => setWebsiteTrap(e.target.value)}
          />
        </div>
      </form>
    </Card>
  );
}
