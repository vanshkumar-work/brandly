"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  Pencil,
} from "lucide-react";
import {
  AGE_RANGE_OPTIONS,
  COLLABORATION_TYPE_OPTIONS,
  CREATOR_STEP_FIELDS,
  ENGAGEMENT_OPTIONS,
  EXPECTED_RATE_OPTIONS,
  FOLLOWER_RANGE_OPTIONS,
  GENDER_OPTIONS,
  LANGUAGE_OPTIONS,
  NICHE_OPTIONS,
  creatorSchema,
  type CreatorFormValues,
} from "@/lib/validations/creator";
import { submitCreatorForm } from "@/lib/submitCreator";
import { Card } from "@/components/ui/Card";
import { Button, ButtonLink } from "@/components/ui/Button";
import {
  FormField,
  Input,
  MultiSelectChips,
  Select,
  Textarea,
} from "@/components/ui/FormField";
import { WhatsAppCommunityCard } from "@/components/layout/WhatsAppCommunityCard";
import { cn } from "@/lib/cn";

const STEP_META = [
  { number: 1, title: "Basic Info", subtitle: "Who & where you are" },
  { number: 2, title: "Social Presence", subtitle: "Handles & reach" },
  { number: 3, title: "Preferences", subtitle: "Niches & collab style" },
  { number: 4, title: "Review & Submit", subtitle: "Confirm your details" },
];

interface CreatorRegistrationFormProps {
  initialNiche?: string;
}

export function CreatorRegistrationForm({
  initialNiche,
}: CreatorRegistrationFormProps) {
  const validInitialNiche =
    initialNiche &&
    (NICHE_OPTIONS as readonly string[]).includes(initialNiche)
      ? [initialNiche]
      : [];

  const [step, setStep] = useState(0);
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
    trigger,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreatorFormValues>({
    resolver: zodResolver(creatorSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      city: "",
      gender: "",
      ageRange: "",
      instagramHandle: "",
      youtubeLink: "",
      otherPlatformLinks: "",
      followerRange: "",
      averageEngagement: "",
      languages: ["English"],
      niches: validInitialNiche,
      collaborationType: "Both",
      expectedRateRange: "",
      previousCollaborations: "",
      consent: false,
    },
  });

  async function handleNextStep() {
    const fieldsToValidate = CREATOR_STEP_FIELDS[step];
    const isStepValid = await trigger(fieldsToValidate, { shouldFocus: true });
    if (isStepValid) {
      setStep((prev) => Math.min(prev + 1, STEP_META.length - 1));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handlePrevStep() {
    setStep((prev) => Math.max(prev - 1, 0));
  }

  async function onSubmit(data: CreatorFormValues) {
    setSubmitError(null);
    try {
      const response = await submitCreatorForm(data, {
        website: websiteTrap,
        formStartedAt: formStartedAtRef.current,
      });
      setSubmittedRef(response.referenceId);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to submit your application right now."
      );
    }
  }

  if (submittedRef) {
    return (
      <Card padding="lg" className="mx-auto max-w-2xl">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-success-soft text-success dark:bg-[#4F9E72]/20 dark:text-[#74C69D]">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="mt-4 text-xs font-medium uppercase tracking-[0.08em] text-accent">
            Application Received • Ref {submittedRef}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy">
            Welcome to the Brandly Creator Roster
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-text sm:text-base">
            Thank you for registering! Our talent team reviews new creator
            profiles within 3–5 business days and reaches out via WhatsApp or
            email as matching paid and barter briefs open up.
          </p>
        </div>

        <div className="mt-8">
          <WhatsAppCommunityCard variant="card" />
        </div>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 border-t border-border-warm pt-6 dark:border-[#22304A] sm:flex-row">
          <ButtonLink href="/" variant="secondary" size="md">
            Back to Home
          </ButtonLink>
          <Button
            variant="ghost"
            size="md"
            onClick={() => {
              reset();
              setWebsiteTrap("");
              formStartedAtRef.current = Date.now();
              setSubmittedRef(null);
              setStep(0);
            }}
          >
            Submit another profile
          </Button>
        </div>
      </Card>
    );
  }

  const values = getValues();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Progress bar & step indicator */}
      <Card padding="sm" className="bg-surface dark:border-[#22304A] dark:bg-[#131C2E]">
        <div className="mb-3 flex items-center justify-between gap-3 text-sm font-medium text-slate-muted dark:text-[#A8B3C7] md:text-xs">
          <span>
            Step {step + 1} of {STEP_META.length}
            <span className="hidden md:inline">:</span>{" "}
            <strong className="block text-navy md:inline">{STEP_META[step].title}</strong>
          </span>
          <span className="shrink-0">{Math.round(((step + 1) / STEP_META.length) * 100)}% complete</span>
        </div>

        <div
          className="h-2 w-full overflow-hidden rounded-full bg-surface-muted dark:bg-[#22304A] md:h-1.5"
          role="progressbar"
          aria-valuenow={step + 1}
          aria-valuemin={1}
          aria-valuemax={STEP_META.length}
        >
          <div
            className="h-full rounded-full bg-accent transition-all duration-300 dark:bg-[#E08A6B]"
            style={{ width: `${((step + 1) / STEP_META.length) * 100}%` }}
          />
        </div>

        <ol className="hidden md:mt-4 md:grid md:grid-cols-4 md:gap-2">
          {STEP_META.map((item, idx) => {
            const isCurrent = idx === step;
            const isCompleted = idx < step;
            return (
              <li key={item.number}>
                <button
                  type="button"
                  disabled={idx > step}
                  onClick={() => idx < step && setStep(idx)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-colors",
                    isCurrent
                      ? "border-btn-primary bg-btn-primary text-btn-primary-text dark:border-[#E08A6B] dark:bg-[#1E2C47] dark:text-[#F1EEE9]"
                      : isCompleted
                        ? "border-border-strong bg-surface-warm text-navy hover:border-navy/40 cursor-pointer dark:border-[#34496E] dark:bg-[#0F172A] dark:text-[#F1EEE9] dark:hover:border-[#E08A6B]/60 dark:hover:bg-[#1A2438]"
                        : "border-border-warm bg-bg text-slate-muted opacity-70 cursor-not-allowed dark:border-[#22304A] dark:bg-[#0B1220] dark:text-[#8794AB] dark:opacity-100"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                      isCurrent
                        ? "bg-btn-primary-text/15 text-btn-primary-text dark:bg-[#E08A6B] dark:text-[#0B1220]"
                        : isCompleted
                          ? "bg-success-soft text-success dark:bg-[#4F9E72]/20 dark:text-[#74C69D]"
                          : "bg-surface-muted text-slate-muted dark:bg-[#1A2438] dark:text-[#8794AB]"
                    )}
                  >
                    {isCompleted ? <Check className="h-3.5 w-3.5" /> : item.number}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold">{item.title}</p>
                    <p
                      className={cn(
                        "hidden truncate text-[10px] sm:block",
                        isCurrent
                          ? "text-btn-primary-text/75 dark:text-[#A8B3C7]"
                          : "text-slate-muted dark:text-[#8794AB]"
                      )}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </Card>

      {/* Main form card */}
      <Card padding="lg">
        <form
          onSubmit={(event) => void handleSubmit(onSubmit)(event)}
          noValidate
          className="space-y-6"
        >
          {/* STEP 1: Basic info */}
          {step === 0 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-navy">
                  Basic Information
                </h2>
                <p className="mt-1 text-sm text-slate-text">
                  Tell us how to reach you for matching brand briefs and barter
                  deliveries.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  label="Full Name"
                  htmlFor="fullName"
                  required
                  error={errors.fullName?.message}
                >
                  <Input
                    id="fullName"
                    autoComplete="name"
                    placeholder="e.g. Riya Sharma"
                    hasError={Boolean(errors.fullName)}
                    {...register("fullName")}
                  />
                </FormField>

                <FormField
                  label="Email Address"
                  htmlFor="email"
                  required
                  error={errors.email?.message}
                >
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    hasError={Boolean(errors.email)}
                    {...register("email")}
                  />
                </FormField>

                <FormField
                  label="Phone / WhatsApp Number"
                  htmlFor="phone"
                  required
                  hint="Include country code if outside India"
                  error={errors.phone?.message}
                >
                  <Input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    hasError={Boolean(errors.phone)}
                    {...register("phone")}
                  />
                </FormField>

                <FormField
                  label="City"
                  htmlFor="city"
                  required
                  error={errors.city?.message}
                >
                  <Input
                    id="city"
                    autoComplete="address-level2"
                    placeholder="e.g. Mumbai, Bengaluru, Delhi"
                    hasError={Boolean(errors.city)}
                    {...register("city")}
                  />
                </FormField>

                <FormField
                  label="Gender"
                  htmlFor="gender"
                  optionalLabel
                  error={errors.gender?.message}
                >
                  <Select id="gender" {...register("gender")}>
                    <option value="">Select gender (optional)</option>
                    {GENDER_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </Select>
                </FormField>

                <FormField
                  label="Age Range"
                  htmlFor="ageRange"
                  required
                  error={errors.ageRange?.message}
                >
                  <Select
                    id="ageRange"
                    hasError={Boolean(errors.ageRange)}
                    {...register("ageRange")}
                  >
                    <option value="">Select age range</option>
                    {AGE_RANGE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </Select>
                </FormField>
              </div>
            </div>
          )}

          {/* STEP 2: Social presence */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-navy">
                  Social Presence
                </h2>
                <p className="mt-1 text-sm text-slate-text">
                  Share your primary channels and audience scale so we can vet
                  and match your profile accurately.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  label="Instagram Handle"
                  htmlFor="instagramHandle"
                  required
                  hint="Example: @yourhandle or full profile URL"
                  error={errors.instagramHandle?.message}
                >
                  <Input
                    id="instagramHandle"
                    placeholder="@yourhandle"
                    hasError={Boolean(errors.instagramHandle)}
                    {...register("instagramHandle")}
                  />
                </FormField>

                <FormField
                  label="YouTube Channel Link"
                  htmlFor="youtubeLink"
                  optionalLabel
                  error={errors.youtubeLink?.message}
                >
                  <Input
                    id="youtubeLink"
                    type="url"
                    autoComplete="url"
                    placeholder="https://youtube.com/@yourchannel"
                    hasError={Boolean(errors.youtubeLink)}
                    {...register("youtubeLink")}
                  />
                </FormField>

                <FormField
                  label="Follower Count Range"
                  htmlFor="followerRange"
                  required
                  error={errors.followerRange?.message}
                >
                  <Select
                    id="followerRange"
                    hasError={Boolean(errors.followerRange)}
                    {...register("followerRange")}
                  >
                    <option value="">Select follower tier</option>
                    {FOLLOWER_RANGE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </Select>
                </FormField>

                <FormField
                  label="Average Engagement Rate (Optional)"
                  htmlFor="averageEngagement"
                  error={errors.averageEngagement?.message}
                >
                  <Select
                    id="averageEngagement"
                    hasError={Boolean(errors.averageEngagement)}
                    {...register("averageEngagement")}
                  >
                    <option value="">Select engagement range (optional)</option>
                    {ENGAGEMENT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </Select>
                </FormField>
              </div>

              <FormField
                label="Other Platform Links"
                htmlFor="otherPlatformLinks"
                optionalLabel
                hint="LinkedIn, X, Pinterest, or portfolio link"
                error={errors.otherPlatformLinks?.message}
              >
                <Input
                  id="otherPlatformLinks"
                  placeholder="https://linkedin.com/in/yourprofile"
                  {...register("otherPlatformLinks")}
                />
              </FormField>

              <FormField
                label="Content Language(s)"
                htmlFor="languages-group"
                required
                hint="Select all languages you actively create content in"
                error={errors.languages?.message}
              >
                <Controller
                  control={control}
                  name="languages"
                  render={({ field }) => (
                    <MultiSelectChips
                      options={LANGUAGE_OPTIONS}
                      value={field.value}
                      onChange={field.onChange}
                      hasError={Boolean(errors.languages)}
                    />
                  )}
                />
              </FormField>
            </div>
          )}

          {/* STEP 3: Collaboration preferences */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-navy">
                  Collaboration Preferences
                </h2>
                <p className="mt-1 text-sm text-slate-text">
                  Help us send only relevant paid sponsorships and curated barter
                  kits.
                </p>
              </div>

              <FormField
                label="Content Niche / Category"
                htmlFor="niches-group"
                required
                hint="Pick all categories that represent your content"
                error={errors.niches?.message}
              >
                <Controller
                  control={control}
                  name="niches"
                  render={({ field }) => (
                    <MultiSelectChips
                      options={NICHE_OPTIONS}
                      value={field.value}
                      onChange={field.onChange}
                      hasError={Boolean(errors.niches)}
                    />
                  )}
                />
              </FormField>

              <FormField
                label="Collaboration Type"
                htmlFor="collaborationType"
                required
                error={errors.collaborationType?.message}
              >
                <Controller
                  control={control}
                  name="collaborationType"
                  render={({ field }) => (
                    <div className="grid gap-3 sm:grid-cols-3">
                      {COLLABORATION_TYPE_OPTIONS.map((option) => {
                        const selected = field.value === option;
                        const sub =
                          option === "Paid"
                            ? "Monetary sponsorships"
                            : option === "Barter"
                              ? "Product-for-promotion"
                              : "Open to Paid & Barter";
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => field.onChange(option)}
                            aria-pressed={selected}
                            className={cn(
                              "rounded-xl border p-3.5 text-left transition-colors cursor-pointer",
                              selected
                                ? "border-btn-primary bg-btn-primary text-btn-primary-text dark:border-[#E08A6B] dark:bg-[#E08A6B]/18 dark:text-[#F1EEE9]"
                                : "border-border-strong bg-surface hover:bg-surface-warm dark:border-[#22304A] dark:bg-[#0F172A] dark:text-[#F1EEE9] dark:hover:border-[#34496E] dark:hover:bg-[#1A2438]"
                            )}
                          >
                            <p className="text-sm font-semibold">{option}</p>
                            <p
                              className={cn(
                                "mt-0.5 text-xs",
                                selected
                                  ? "text-btn-primary-text/80 dark:text-[#F1EEE9]/85"
                                  : "text-slate-muted dark:text-[#8794AB]"
                              )}
                            >
                              {sub}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  )}
                />
              </FormField>

              <FormField
                label="Expected Rate Range (Per Reel / Deliverable)"
                htmlFor="expectedRateRange"
                optionalLabel
                error={errors.expectedRateRange?.message}
              >
                <Select
                  id="expectedRateRange"
                  {...register("expectedRateRange")}
                >
                  <option value="">Select expected range (optional)</option>
                  {EXPECTED_RATE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </Select>
              </FormField>

              <FormField
                label="Previous Brand Collaborations"
                htmlFor="previousCollaborations"
                optionalLabel
                hint="Mention 2–3 brands or share links to standout past Reels/videos"
                error={errors.previousCollaborations?.message}
              >
                <Textarea
                  id="previousCollaborations"
                  placeholder="e.g. Worked with Kora Botanics on a skincare Reel, Hearth Pantry recipe series..."
                  hasError={Boolean(errors.previousCollaborations)}
                  {...register("previousCollaborations")}
                />
              </FormField>
            </div>
          )}

          {/* STEP 4: Review and submit */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-navy">
                  Review &amp; Submit
                </h2>
                <p className="mt-1 text-sm text-slate-text">
                  Double-check your details below before submitting your creator
                  application.
                </p>
              </div>

              <div className="space-y-4">
                <ReviewBlock
                  title="Basic Information"
                  onEdit={() => setStep(0)}
                  items={[
                    { label: "Full Name", value: values.fullName },
                    { label: "Email", value: values.email },
                    { label: "Phone / WhatsApp", value: values.phone },
                    { label: "City", value: values.city },
                    { label: "Age Range", value: values.ageRange },
                    {
                      label: "Gender",
                      value: values.gender || "Not specified",
                    },
                  ]}
                />

                <ReviewBlock
                  title="Social Presence"
                  onEdit={() => setStep(1)}
                  items={[
                    { label: "Instagram", value: values.instagramHandle },
                    {
                      label: "YouTube",
                      value: values.youtubeLink || "Not provided",
                    },
                    {
                      label: "Other Platforms",
                      value: values.otherPlatformLinks || "Not provided",
                    },
                    { label: "Followers", value: values.followerRange },
                    {
                      label: "Engagement",
                      value: values.averageEngagement || "Not specified",
                    },
                    {
                      label: "Languages",
                      value: values.languages.join(", "),
                    },
                  ]}
                />

                <ReviewBlock
                  title="Collaboration Preferences"
                  onEdit={() => setStep(2)}
                  items={[
                    { label: "Niches", value: values.niches.join(", ") },
                    {
                      label: "Collaboration Type",
                      value: values.collaborationType,
                    },
                    {
                      label: "Expected Rate",
                      value: values.expectedRateRange || "Flexible / Not set",
                    },
                    {
                      label: "Past Collabs",
                      value:
                        values.previousCollaborations || "None listed",
                    },
                  ]}
                />
              </div>

              <div className="rounded-2xl border border-border-warm bg-surface-warm p-4 dark:border-[#22304A] dark:bg-[#0F172A]">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 rounded border-border-strong text-navy focus:ring-navy dark:border-[#34496E] dark:bg-[#0B1220] dark:accent-[#E08A6B] dark:focus:ring-[#E08A6B]"
                    {...register("consent")}
                  />
                  <span className="text-sm leading-relaxed text-slate-text">
                    I confirm the details above are accurate and consent to
                    Brandly reviewing my profile for paid and barter brand
                    collaborations in accordance with the{" "}
                    <Link
                      href="/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-navy underline underline-offset-2 hover:text-accent"
                    >
                      Privacy Policy
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/terms"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-navy underline underline-offset-2 hover:text-accent"
                    >
                      Terms of Service
                    </Link>
                    .
                  </span>
                </label>
                {errors.consent?.message && (
                  <p role="alert" className="mt-2 text-xs font-medium text-error">
                    {errors.consent.message}
                  </p>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-xl border border-error/30 bg-error-soft px-4 py-3 text-sm text-error dark:border-[#F08A8A]/40 dark:bg-[#F08A8A]/14 dark:text-[#F08A8A]"
                >
                  {submitError}
                </div>
              )}
            </div>
          )}

          {/* Navigation controls */}
          <div className="flex flex-col-reverse gap-3 border-t border-border-warm pt-6 dark:border-[#22304A] md:flex-row md:items-center md:justify-between">
            <div>
              {step > 0 && (
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={handlePrevStep}
                  disabled={isSubmitting}
                  className="w-full md:w-auto"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </Button>
              )}
            </div>

            <div>
              {step < STEP_META.length - 1 ? (
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={handleNextStep}
                  className="w-full md:w-auto"
                >
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full md:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Submitting application...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Creator Profile</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none fixed -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0 !m-0"
          >
            <label htmlFor="creator-website">Website</label>
            <input
              id="creator-website"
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
    </div>
  );
}

function ReviewBlock({
  title,
  onEdit,
  items,
}: {
  title: string;
  onEdit: () => void;
  items: Array<{ label: string; value: string }>;
}) {
  return (
    <div className="rounded-2xl border border-border-warm bg-bg p-5 dark:border-[#22304A] dark:bg-[#0F172A]">
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-border-warm pb-2.5 dark:border-[#22304A]">
        <h3 className="font-heading text-base font-bold tracking-tight text-navy">{title}</h3>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-accent-hover cursor-pointer"
        >
          <Pencil className="h-3 w-3" aria-hidden="true" />
          <span>Edit</span>
        </button>
      </div>
      <dl className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.label}>
            <dt className="text-[11px] font-medium uppercase tracking-wider text-slate-muted dark:text-[#8794AB]">
              {item.label}
            </dt>
            <dd className="mt-0.5 break-words text-sm font-medium text-navy dark:text-[#F1EEE9]">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
