import { parsePhoneNumberFromString, getCountryCallingCode, type CountryCode } from 'libphonenumber-js/min';

// Phone numbers for contractors in any country. A number starting with + is read
// as international; anything else is read in the contractor's own country.

const parse = (value: string, country: string) =>
  parsePhoneNumberFromString(value, country as CountryCode);

/** Keeps what people type in phone numbers, and nothing else. */
export const cleanPhoneInput = (value: string) => value.replace(/[^\d+()\-.\s]/g, '').slice(0, 30);

/** "(555) 123-4567" for the US and Canada, "+44 20 7946 0958" elsewhere. Left as typed if unsure. */
export function formatPhone(value: string, country: string): string {
  const phone = parse(value, country);
  if (!phone?.isValid()) return value.trim();
  return phone.countryCallingCode === '1' ? phone.formatNational() : phone.formatInternational();
}

/** Only catches numbers of the wrong length, so unusual but real ones get through. */
export function isPhoneLengthOk(value: string, country: string): boolean {
  return !value.trim() || Boolean(parse(value, country)?.isPossible());
}

export function phonePlaceholder(country: string): string {
  try {
    const code = getCountryCallingCode(country as CountryCode);
    return code === '1' ? '(555) 123-4567' : `+${code} ...`;
  } catch {
    return '+ country code and number';
  }
}
