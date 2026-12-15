// Canonical consent disclosure text + versioning for FreeSurf.
//
// Every place a user clicks "I agree" must use one of the helpers below so the
// exact wording they saw can be reconstructed for audits or regulator requests.
// The version string is what gets written to the database alongside the
// snapshotted text — bump it whenever the wording changes.

export const CONSENT_DISCLOSURE_VERSION = '2026.09.17.v1';

// The canonical legal pages are served at /terms, /privacy and /eula. They are
// static HTML in web/public, ported verbatim from the links repo (the single
// source of truth for legal wording) and mapped by rewrites in next.config.mjs.
// Legacy /terms-of-use and /privacy-policy routes redirect here.
export const TERMS_OF_USE_URL = 'https://freesurf.tools/terms';
export const PRIVACY_POLICY_URL = 'https://freesurf.tools/privacy';

/**
 * localStorage key remembering a visitor's Terms acceptance, so the gate
 * interrupts once per browser per version rather than on every card.
 */
export const TERMS_STORAGE_KEY = 'freesurf.terms.accepted';

/**
 * The Terms line. This is the *contract* half of the pair, so it is phrased as
 * affirmative agreement — and it is what gets logged (with IP + timestamp) to
 * `hire_terms_acceptances` when someone accepts.
 */
export const TERMS_ACCEPTANCE_TEXT = 'I agree to the Terms of Use';

/**
 * The Privacy line. A privacy policy is a *notice*, not a contract: we inform,
 * the visitor acknowledges. Keeping it out of the "I agree" matters under GDPR —
 * consent must be freely given and unbundled, and bundling privacy acceptance
 * with contract acceptance is a common way to invalidate it.
 */
export const PRIVACY_ACKNOWLEDGEMENT_TEXT =
  'See how we handle your information in the Privacy Policy';

/**
 * Client request consent disclosure. Returned as a single plain-text string so
 * it can be rendered next to the consent checkbox and stored verbatim on the
 * request row for legal recordkeeping.
 */
export function getClientConsentDisclosure(contractorLabel: string): string {
  return [
    `By submitting this form, I consent to being contacted by ${contractorLabel} about my request.`,
    `${TERMS_ACCEPTANCE_TEXT}.`,
    `${PRIVACY_ACKNOWLEDGEMENT_TEXT}.`,
    `Message and data rates may apply.`,
  ].join(' ');
}

/**
 * Contractor signup: optional, separate consent to texts and calls (TCPA).
 * Kept apart from the Terms checkbox so it is never a condition of signing up.
 * Covers emails too. Stored as
 * hire_contractor_profiles.tcpa_consent; bump the version if the wording changes.
 */
export const CONTRACTOR_CONTACT_CONSENT_VERSION = '2026.12.15.v2';

/** Quote form: the client agrees the contractor may text or call them. Optional. */
export const CLIENT_CONTACT_CONSENT_VERSION = '2026.12.15.v1';
export function getClientContactConsentText(contractorLabel: string): string {
  return `I consent to receive text messages (SMS) and phone calls from ${contractorLabel} about this request at the number I provided. Message frequency varies. Message and data rates may apply. Reply STOP to opt out at any time.`;
}

/** Plain-text Terms line logged with each acceptance. */
export const TERMS_CHECKBOX_TEXT = 'I agree to the Terms of Use and have read the Privacy Policy.';

/** Best-effort log to the shared consents table (IP and time added server-side). */
export async function logConsents(params: {
  context: string;
  records: { type: 'terms_of_use' | 'tcpa_sms_calls'; version: string; text: string }[];
  accessToken?: string;
  sessionId?: string;
  metadata?: Record<string, unknown>;
}): Promise<void> {
  try {
    await fetch('/api/consent/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(params.accessToken ? { Authorization: `Bearer ${params.accessToken}` } : {}),
      },
      body: JSON.stringify({
        context: params.context,
        records: params.records,
        sessionId: params.sessionId,
        metadata: params.metadata,
      }),
    });
  } catch {
    // Never block the user on the audit log.
  }
}
export const CONTRACTOR_CONTACT_CONSENT_TEXT =
  'I consent to receive text messages (SMS), phone calls and emails from FreeSurf regarding my account and incoming client requests. Message frequency varies. Message and data rates may apply. Reply STOP to opt out at any time.';
