"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldAlert } from "lucide-react";
import { consultationSchema, type ConsultationInput } from "@/lib/validation";
import { INTERESTS, QUOTE_PACKAGES, TIMEZONES } from "@/config/site";
import { useInquirySubmit } from "@/hooks/useInquirySubmit";
import { FieldError, SubmitButton, FormError, SuccessCard, Honeypot } from "./FormBits";

export function QuoteForm({ phone, defaultPackage, defaultInterest }: { phone: string; defaultPackage?: string; defaultInterest?: string }) {
  const { register, handleSubmit, setError, formState: { errors } } = useForm<ConsultationInput>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      package: QUOTE_PACKAGES.some((p) => p.value === defaultPackage) ? defaultPackage : "",
      interest: INTERESTS.some((p) => p.value === defaultInterest) ? defaultInterest : "",
      contactMethod: "phone",
      message: "",
      website: "",
    } as Partial<ConsultationInput>,
  });
  const { state, message, submit } = useInquirySubmit<ConsultationInput>("consultation", setError);

  if (state === "success") {
    return (
      <SuccessCard
        phone={phone}
        title="Thank you — your request has been received."
        text="We will be in touch using your preferred contact method to discuss next steps. Please note this is a request only and not a confirmed appointment."
      />
    );
  }

  const err = (k: keyof ConsultationInput) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="relative space-y-6" aria-label="Consultation request form">
      <Honeypot register={register("website")} />
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="name" className="field-label">Full Name <span aria-hidden className="text-terra">*</span></label>
          <input id="name" autoComplete="name" className="field" {...register("name")} {...err("name")} />
          <FieldError id="name-err" msg={errors.name?.message} />
        </div>
        <div>
          <label htmlFor="email" className="field-label">Email Address <span aria-hidden className="text-terra">*</span></label>
          <input id="email" type="email" autoComplete="email" className="field" {...register("email")} {...err("email")} />
          <FieldError id="email-err" msg={errors.email?.message} />
        </div>
        <div>
          <label htmlFor="phone" className="field-label">Phone Number <span aria-hidden className="text-terra">*</span></label>
          <input id="phone" type="tel" autoComplete="tel" className="field" {...register("phone")} {...err("phone")} />
          <FieldError id="phone-err" msg={errors.phone?.message} />
        </div>
        <div>
          <label htmlFor="interest" className="field-label">Service Preference <span aria-hidden className="text-terra">*</span></label>
          <select id="interest" className="field" {...register("interest")} {...err("interest")}>
            <option value="">Select an option</option>
            {INTERESTS.map((i) => <option key={i.value} value={i.value}>{i.label}</option>)}
          </select>
          <FieldError id="interest-err" msg={errors.interest?.message} />
        </div>
        <div>
          <label htmlFor="package" className="field-label">Preferred Option <span aria-hidden className="text-terra">*</span></label>
          <select id="package" className="field" {...register("package")} {...err("package")}>
            <option value="">Select an option</option>
            {QUOTE_PACKAGES.map((i) => <option key={i.value} value={i.value}>{i.label}</option>)}
          </select>
          <FieldError id="package-err" msg={errors.package?.message} />
        </div>
      </div>

      <div>
        <label htmlFor="timezone" className="field-label">Your Time Zone <span aria-hidden className="text-terra">*</span></label>
        <select id="timezone" className="field" {...register("timezone")} {...err("timezone")}>
          <option value="">Select your time zone</option>
          {TIMEZONES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        <FieldError id="timezone-err" msg={errors.timezone?.message} />
      </div>

      <fieldset aria-describedby={errors.sessionType ? "sessionType-err" : undefined}>
        <legend className="field-label">Sessions Are For <span aria-hidden className="text-terra">*</span></legend>
        <div className="grid grid-cols-3 gap-3">
          <label className="choice"><input type="radio" value="individual" className="accent-forest" {...register("sessionType")} />Me</label>
          <label className="choice"><input type="radio" value="couple" className="accent-forest" {...register("sessionType")} />Couple</label>
          <label className="choice"><input type="radio" value="family" className="accent-forest" {...register("sessionType")} />Family</label>
        </div>
        <FieldError id="sessionType-err" msg={errors.sessionType?.message} />
      </fieldset>

      <fieldset>
        <legend className="field-label">Preferred Contact Method <span aria-hidden className="text-terra">*</span></legend>
        <div className="grid grid-cols-3 gap-3">
          <label className="choice"><input type="radio" value="phone" className="accent-forest" {...register("contactMethod")} />Phone</label>
          <label className="choice"><input type="radio" value="text" className="accent-forest" {...register("contactMethod")} />Text</label>
          <label className="choice"><input type="radio" value="email" className="accent-forest" {...register("contactMethod")} />Email</label>
        </div>
        <FieldError id="contactMethod-err" msg={errors.contactMethod?.message} />
      </fieldset>

      <div>
        <label htmlFor="message" className="field-label">Brief Message <span className="font-normal text-ink/60">(optional)</span></label>
        <textarea id="message" rows={4} maxLength={600} className="field resize-y" placeholder="e.g. best times to reach you, or the general kind of support you’re looking for." {...register("message")} {...err("message")} />
        <FieldError id="message-err" msg={errors.message?.message} />
      </div>

      <p className="flex gap-3 rounded-2xl bg-beige/70 p-4 text-sm leading-relaxed text-ink/80">
        <ShieldAlert className="h-5 w-5 shrink-0 text-terra" aria-hidden />
        Please don’t include confidential or sensitive information (such as health details or personal relationship history) in this form. We’ll discuss your situation privately once we connect.
      </p>

      <details className="rounded-2xl border border-forest/15 bg-white p-4 text-sm leading-relaxed text-ink/80" open>
        <summary className="cursor-pointer font-semibold text-forest">Acknowledgment of Scope of Practice</summary>
        <p className="mt-3">By booking a session with Dave Gravis Counselling or Two of Us Coaching, I understand and acknowledge the following:</p>
        <ul className="mt-3 space-y-2">
          <li><strong className="text-forest">Non-clinical services:</strong> All sessions consist solely of faith-based spiritual counselling and relationship/life coaching. Neither Dave Gravis nor Marni Oswald provides psychotherapy, clinical counselling, or medical/mental health diagnosis or treatment.</li>
          <li><strong className="text-forest">Client responsibility &amp; crisis support:</strong> Coaching and spiritual guidance are not a substitute for professional medical, psychiatric, or psychological care. If I am experiencing a mental health crisis or require clinical therapy, I agree to seek support from a licensed healthcare provider or local crisis service (call 911, or call or text 9-8-8).</li>
        </ul>
      </details>

      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-ink/85">
          <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-forest" {...register("consent")} aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? "consent-err" : undefined} />
          I have read, understood, and agree to the Scope of Practice above. I agree to be contacted about my request and understand that submitting this form does not confirm an appointment. <span aria-hidden className="text-terra">*</span>
        </label>
        <FieldError id="consent-err" msg={errors.consent?.message} />
      </div>

      {state === "error" && <FormError msg={message} phone={phone} />}
      <SubmitButton busy={state === "submitting"} label="Submit Consultation Request" />
    </form>
  );
}
