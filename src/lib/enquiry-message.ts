export const INDUSTRY_KEYS = [
  'healthcare', 'hospitality', 'wellness', 'real-estate',
  'ecommerce', 'professional-services', 'other',
] as const;

const ENQUIRY_FIELDS = [
  'fullName', 'businessName', 'email', 'website', 'industry', 'challenges', 'goals',
] as const;

type EnquiryField = typeof ENQUIRY_FIELDS[number];

/** Keep every visitor-provided field in the message, with localized labels. */
export function buildEnquiryMessage(
  values: Record<EnquiryField, string>,
  copy: {
    eyebrow: string;
    fields: Record<EnquiryField, string>;
    industryOptions: readonly string[];
  },
): string {
  const industryIndex = INDUSTRY_KEYS.findIndex(key => key === values.industry);
  const industry = copy.industryOptions[industryIndex] ?? values.industry;
  return [
    `PROFTIFY — ${copy.eyebrow}`,
    ...ENQUIRY_FIELDS.map(key => (
      `${copy.fields[key]}:\n${(key === 'industry' ? industry : values[key]).trim() || '—'}`
    )),
  ].join('\n\n');
}
