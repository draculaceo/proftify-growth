import { useEffect, useMemo } from 'react';
import { useForm, type UseFormReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, ChevronDown, Loader2 } from 'lucide-react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useLocale, whatsappUrl } from '@/i18n/locale';
import { track } from '@/lib/analytics';
import { buildEnquiryMessage, INDUSTRY_KEYS } from '@/lib/enquiry-message';
import { createEnquirySchema, type EnquiryValues } from '@/lib/enquiry-validation';

const field =
  'w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[15px] text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-primary/70 focus:bg-white/[0.05] focus:ring-4 focus:ring-primary/15 aria-[invalid=true]:border-destructive/70';

export function EnquiryForm() {
  const { t, locale } = useLocale();
  const c = t.contact;

  const schema = useMemo(() => createEnquirySchema(c), [c]);
  const defaults: EnquiryValues = { fullName: '', businessName: '', email: '', website: '', industry: '', challenges: '', goals: '', companyUrl: '' };
  const form = useForm<EnquiryValues>({ resolver: zodResolver(schema), defaultValues: defaults, mode: 'onTouched' });

  useEffect(() => {
    // Refresh existing validation messages when the visitor changes language.
    if (Object.keys(form.formState.errors).length > 0) void form.trigger();
  }, [locale, form]);

  const onSubmit = (v: EnquiryValues) => {
    const url = whatsappUrl(buildEnquiryMessage(v, c));
    track('enquiry_whatsapp_open', { language: locale, industry: v.industry });
    // Same-tab navigation avoids popup blockers after asynchronous validation.
    // Keep the form values intact; opening WhatsApp is not proof of delivery.
    window.location.assign(url);
  };

  const pending = form.formState.isSubmitting;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5" data-testid="form-enquiry" aria-busy={pending}>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField name="fullName" label={c.fields.fullName} ph={c.fields.namePh} auto="name" form={form} />
          <TextField name="businessName" label={c.fields.businessName} ph={c.fields.businessPh} auto="organization" form={form} />
          <TextField name="email" label={c.fields.email} ph={c.fields.emailPh} auto="email" type="email" form={form} ltr />
          <TextField name="website" label={`${c.fields.website}`} optional={c.fields.optional} ph={c.fields.websitePh} auto="url" type="url" form={form} ltr />
        </div>
        <FormField
          control={form.control}
          name="industry"
          render={({ field: f }) => (
            <FormItem>
              <FormLabel className="text-sm text-foreground/85">{c.fields.industry}</FormLabel>
              <div className="relative">
                <FormControl>
                  <select {...f} className={`${field} appearance-none pe-10 ${f.value ? '' : 'text-muted-foreground/70'}`} data-testid="select-industry">
                    <option value="" disabled>{c.fields.industryPlaceholder}</option>
                    {c.industryOptions.map((o, index) => <option key={index} value={INDUSTRY_KEYS[index]} className="bg-card text-foreground">{o}</option>)}
                  </select>
                </FormControl>
                <ChevronDown className="pointer-events-none absolute end-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              </div>
              <FormMessage className="text-destructive" />
            </FormItem>
          )}
        />
        <AreaField name="challenges" label={c.fields.challenges} ph={c.fields.challengesPh} form={form} />
        <AreaField name="goals" label={c.fields.goals} ph={c.fields.goalsPh} form={form} />

        {/* Honeypot: hidden from people and assistive tech */}
        <div aria-hidden="true" className="absolute -start-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Company URL
            <input tabIndex={-1} autoComplete="off" {...form.register('companyUrl')} />
          </label>
        </div>

        <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">{c.privacy}</p>
          <button
            type="submit"
            disabled={pending}
            data-testid="button-enquiry-submit"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-px hover:bg-primary/90 disabled:translate-y-0 disabled:opacity-70"
          >
            {pending ? <><Loader2 className="h-4 w-4 animate-spin" />{c.sending}</> : <>{c.submit}<ArrowRight className="h-4 w-4 rtl-flip transition-transform group-hover:translate-x-0.5" /></>}
          </button>
        </div>
        <p className="sr-only" aria-live="polite">{pending ? c.sending : ''}</p>
      </form>
    </Form>
  );
}

function TextField({ name, label, ph, auto, type = 'text', form, ltr, optional }: { name: keyof EnquiryValues; label: string; ph: string; auto: string; type?: string; form: UseFormReturn<EnquiryValues>; ltr?: boolean; optional?: string }) {
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field: f }) => (
        <FormItem>
          <FormLabel className="text-sm text-foreground/85">
            {label}
            {optional && <span className="ms-1.5 text-xs font-normal text-muted-foreground">({optional})</span>}
          </FormLabel>
          <FormControl>
            <input {...f} type={type} placeholder={ph} autoComplete={auto} dir={ltr ? 'ltr' : undefined} className={`${field} rtl:text-right`} data-testid={`input-${name}`} />
          </FormControl>
          <FormMessage className="text-destructive" />
        </FormItem>
      )}
    />
  );
}

function AreaField({ name, label, ph, form }: { name: keyof EnquiryValues; label: string; ph: string; form: UseFormReturn<EnquiryValues> }) {
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field: f }) => (
        <FormItem>
          <FormLabel className="text-sm text-foreground/85">{label}</FormLabel>
          <FormControl>
            <textarea {...f} rows={4} placeholder={ph} className={`${field} resize-y min-h-[112px]`} data-testid={`input-${name}`} />
          </FormControl>
          <FormMessage className="text-destructive" />
        </FormItem>
      )}
    />
  );
}
