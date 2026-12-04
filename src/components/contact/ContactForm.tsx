"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInput } from "@/lib/validation";
import { useInquirySubmit } from "@/hooks/useInquirySubmit";
import { FieldError, SubmitButton, FormError, SuccessCard, Honeypot } from "@/components/consultation/FormBits";

export function ContactForm({ phone }: { phone: string }) {
  const { register, handleSubmit, setError, formState: { errors } } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { website: "", phone: "" } as Partial<ContactInput>,
  });
  const { state, message, submit } = useInquirySubmit<ContactInput>("contact", setError);

  if (state === "success") {
    return <SuccessCard phone={phone} title="Thank you for your message." text="We’ve received your message and will get back to you as soon as we can." />;
  }
  const err = (k: keyof ContactInput) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `c-${k}-err` : undefined });

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="relative space-y-5" aria-label="Contact form">
      <Honeypot register={register("website")} />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="field-label">Name <span aria-hidden className="text-terra">*</span></label>
          <input id="c-name" autoComplete="name" className="field" {...register("name")} {...err("name")} />
          <FieldError id="c-name-err" msg={errors.name?.message} />
        </div>
        <div>
          <label htmlFor="c-email" className="field-label">Email <span aria-hidden className="text-terra">*</span></label>
          <input id="c-email" type="email" autoComplete="email" className="field" {...register("email")} {...err("email")} />
          <FieldError id="c-email-err" msg={errors.email?.message} />
        </div>
        <div>
          <label htmlFor="c-phone" className="field-label">Phone <span className="font-normal text-ink/60">(optional)</span></label>
          <input id="c-phone" type="tel" autoComplete="tel" className="field" {...register("phone")} {...err("phone")} />
          <FieldError id="c-phone-err" msg={errors.phone?.message} />
        </div>
        <div>
          <label htmlFor="c-subject" className="field-label">Subject <span aria-hidden className="text-terra">*</span></label>
          <input id="c-subject" className="field" {...register("subject")} {...err("subject")} />
          <FieldError id="c-subject-err" msg={errors.subject?.message} />
        </div>
      </div>
      <div>
        <label htmlFor="c-message" className="field-label">Message <span aria-hidden className="text-terra">*</span></label>
        <textarea id="c-message" rows={5} maxLength={1500} className="field resize-y" {...register("message")} {...err("message")} />
        <FieldError id="c-message-err" msg={errors.message?.message} />
        <p className="mt-2 text-xs text-ink/60">Please don’t include confidential or sensitive personal information.</p>
      </div>
      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-ink/85">
          <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-forest" {...register("consent")} aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? "c-consent-err" : undefined} />
          I agree to be contacted in response to this message. <span aria-hidden className="text-terra">*</span>
        </label>
        <FieldError id="c-consent-err" msg={errors.consent?.message} />
      </div>
      {state === "error" && <FormError msg={message} phone={phone} />}
      <SubmitButton busy={state === "submitting"} label="Send Message" />
    </form>
  );
}
