import assert from 'node:assert/strict';
import test from 'node:test';
import { zodResolver } from '@hookform/resolvers/zod';
import { createEnquirySchema } from '../src/lib/enquiry-validation.ts';
import { buildEnquiryMessage, INDUSTRY_KEYS } from '../src/lib/enquiry-message.ts';
import { dictionaries } from '../src/i18n/translations.ts';

const valid = {
  fullName: ' Test Person ',
  businessName: ' Example Business ',
  email: 'person+test@example.com',
  website: '',
  industry: 'wellness',
  challenges: 'We need more qualified enquiries.',
  goals: 'We would like more bookings.',
  companyUrl: '',
};
const options = { shouldUseNativeValidation: false, fields: {}, criteriaMode: 'firstError' };

for (const locale of ['en', 'fr', 'ar']) {
  const copy = dictionaries[locale].contact;
  const resolve = zodResolver(createEnquirySchema(copy));
  test(`${locale}: empty fields return localized errors, never throw`, async () => {
    const input = Object.fromEntries(Object.keys(valid).map(key => [key, '']));
    const result = await resolve(input, {}, options);
    for (const key of ['fullName', 'businessName', 'email', 'industry', 'challenges', 'goals']) {
      assert.equal(result.errors[key].message, copy.errors[key]);
    }
    assert.equal(result.errors.website, undefined);
    assert.deepEqual(result.values, {});
  });

  test(`${locale}: screenshot's invalid website and short descriptions show field errors`, async () => {
    const result = await resolve({ ...valid, website: 'not-a-url', challenges: 'short', goals: 'short' }, {}, options);
    for (const key of ['website', 'challenges', 'goals']) {
      assert.equal(result.errors[key].message, copy.errors[key]);
    }
  });

  test(`${locale}: corrected fields clear errors and keep every WhatsApp detail`, async () => {
    const input = {
      ...valid, fullName: ' Test équipe اختبار ', businessName: 'Example & Co',
      website: 'https://example.com/?a=1&b=2',
      challenges: 'A challenge with accents é & العربية\nSecond line',
    };
    const { values, errors } = await resolve(input, {}, options);
    assert.deepEqual(errors, {});
    assert.equal(values.fullName, input.fullName.trim());
    for (const industry of INDUSTRY_KEYS) {
      const message = buildEnquiryMessage({ ...values, industry }, copy);
      const url = new URL(`https://wa.me/212680375613?text=${encodeURIComponent(message)}`);
      assert.equal(url.searchParams.get('text'), message);
      for (const key of ['fullName', 'businessName', 'email', 'website', 'challenges', 'goals']) {
        assert.ok(message.includes(`${copy.fields[key]}:\n${values[key]}`));
      }
      assert.ok(message.includes(copy.industryOptions[INDUSTRY_KEYS.indexOf(industry)]));
      assert.ok(!message.includes('companyUrl'));
    }
  });

  test(`${locale}: limits and honeypot return errors without crashing`, async () => {
    const result = await resolve({ ...valid, fullName: 'x'.repeat(161), companyUrl: 'spam' }, {}, options);
    assert.equal(result.errors.fullName.message, copy.errors.tooLong);
    assert.equal(result.errors.companyUrl.message, copy.errors.tooLong);
  });
}
