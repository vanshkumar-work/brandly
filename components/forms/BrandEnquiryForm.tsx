"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import {
  BUDGET_RANGE_OPTIONS,
  PLATFORM_OPTIONS,
  brandEnquirySchema,
  type BrandEnquiryValues,
} from "@/lib/validations/brand";
import { submitBrandEnquiry } from "@/lib/submitBrand";
import { getWhatsAppUrl } from "@/config/site";
import { Card } from "@/components/ui/Card";
import { Button, ButtonLink } from "@/components/ui/Button";
import {
  FormField,
  Input,
  MultiSelectChips,
  Select,
  Textarea,
} from "@/components/ui/FormField";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function BrandEnquiryForm() {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [websiteTrap, setWebsiteTrap] = useState("");
  const formStartedAtRef = useRef<number>(0);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BrandEnquiryValues>({
    resolver: zodResolver(brandEnquirySchema),
    mode: "onTouched",
    defaultValues: {
      companyName: "",
      contactPerson: "",
      email: "",
      phone: "",
      budgetRange: "",
      preferredPlatforms: ["Instagram Reels & Stories"],
      message: "",
    },
  });

  async function onSubmit(data: BrandEnquiryValues) {
    setSubmitError(null);
    try {
      const response = await submitBrandEnquiry(data, {
        website: websiteTrap,
        formStartedAt: formStartedAtRef.current,
      });
      setSubmittedRef(response.referenceId);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to send your enquiry right now."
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
          Brief Received • Ref {submittedRef}
        </p>
        <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy">
          We&apos;re preparing your creator shortlist
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-text">
          Our campaign partnerships lead will review your brief and respond
          within 1 business day with suggested paid/barter creator options.
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink
            href={getWhatsAppUrl(
              `Hi Brandly, I just submitted brand enquiry ${submittedRef} and would love to discuss our campaign.`
            )}
            variant="whatsapp"
            size="md"
            external
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Chat on WhatsApp</span>
          </ButtonLink>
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
            Send another brief
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card padding="lg">
      <div className="mb-6">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-navy">
          Share Your Campaign Brief
        </h2>
        <p className="mt-1 text-sm text-slate-text">
          Tell us about your brand and goals—we&apos;ll recommend a curated
          paid, barter, or hybrid creator plan.
        </p>
      </div>

      <form
        onSubmit={(event) => void handleSubmit(onSubmit)(event)}
        noValidate
        className="space-y-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            label="Company / Brand Name"
            htmlFor="companyName"
            required
            error={errors.companyName?.message}
          >
            <Input
              id="companyName"
              autoComplete="organization"
              placeholder="e.g. Kora Botanics"
              hasError={Boolean(errors.companyName)}
              {...register("companyName")}
            />
          </FormField>

          <FormField
            label="Contact Person"
            htmlFor="contactPerson"
            required
            error={errors.contactPerson?.message}
          >
            <Input
              id="contactPerson"
              autoComplete="name"
              placeholder="Your full name"
              hasError={Boolean(errors.contactPerson)}
              {...register("contactPerson")}
            />
          </FormField>

          <FormField
            label="Work Email"
            htmlFor="brandEmail"
            required
            error={errors.email?.message}
          >
            <Input
              id="brandEmail"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              hasError={Boolean(errors.email)}
              {...register("email")}
            />
          </FormField>

          <FormField
            label="Phone / WhatsApp"
            htmlFor="brandPhone"
            required
            error={errors.phone?.message}
          >
            <Input
              id="brandPhone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              hasError={Boolean(errors.phone)}
              {...register("phone")}
            />
          </FormField>
        </div>

        <FormField
          label="Estimated Budget Range"
          htmlFor="budgetRange"
          required
          error={errors.budgetRange?.message}
        >
          <Select
            id="budgetRange"
            hasError={Boolean(errors.budgetRange)}
            {...register("budgetRange")}
          >
            <option value="">Select budget range</option>
            {BUDGET_RANGE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField
          label="Preferred Platforms"
          htmlFor="preferredPlatforms"
          required
          error={errors.preferredPlatforms?.message}
        >
          <Controller
            control={control}
            name="preferredPlatforms"
            render={({ field }) => (
              <MultiSelectChips
                options={PLATFORM_OPTIONS}
                value={field.value}
                onChange={field.onChange}
                hasError={Boolean(errors.preferredPlatforms)}
              />
            )}
          />
        </FormField>

        <FormField
          label="Campaign Details & Timeline"
          htmlFor="brandMessage"
          required
          hint="Include product link, target cities/languages, or ideal launch window"
          error={errors.message?.message}
        >
          <Textarea
            id="brandMessage"
            placeholder="We are launching a new daily sunscreen next month and want 20 barter seeding reels plus 5 paid skincare creators..."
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
          className="w-full"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending enquiry...</span>
            </>
          ) : (
            <>
              <span>Request Creator Shortlist</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>

        <div
          aria-hidden="true"
          className="pointer-events-none fixed -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0 !m-0"
        >
          <label htmlFor="brand-website">Company Website</label>
          <input
            id="brand-website"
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
