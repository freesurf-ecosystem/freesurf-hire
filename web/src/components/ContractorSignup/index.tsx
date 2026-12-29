import { countryOptions } from '../../data/countries';
import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from '../../lib/navigation-compat';
import { supabase } from '../../lib/supabase';
import { services } from '../../data/services';
import EmailVerificationPage from '../EmailVerificationPage';
import ServiceSuggestions from '../ServiceSuggestions';
import { searchServices } from '../../lib/serviceSearch';
import ContractorSignupStep1 from './ContractorSignupStep1';
import { CONSENT_DISCLOSURE_VERSION, CONTRACTOR_CONTACT_CONSENT_TEXT, CONTRACTOR_CONTACT_CONSENT_VERSION, TERMS_CHECKBOX_TEXT, logConsents, TERMS_OF_USE_URL, PRIVACY_POLICY_URL } from '../../config/consent';
import { FEEDFREE_DIGEST_URL, SIGNUP_NOTE_KEY, SUBSCRIPTION_DISCLOSURE, UPDATE_LISTS } from '../../config/subscriptions';
import { buildDisplayName } from '../../lib/displayName';
import { cleanPhoneInput, formatPhone, isPhoneLengthOk, phonePlaceholder } from '../../lib/phone';

const titleCase = (value: string) => value.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

export default function ContractorSignup() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showEmailVerification, setShowEmailVerification] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [hasConsented, setHasConsented] = useState(false);
  // Optional texts/calls consent (TCPA). Never required to sign up.
  const [contactConsent, setContactConsent] = useState(false);

  const [formData, setFormData] = useState({
    // Step 1: account
    email: '',
    password: '',
    confirmPassword: '',
    // Notification opt-ins. These live on the profile step (not the account
    // step) because social sign-in skips account creation entirely, so anything
    // asked there would be lost.
    ecosystemUpdates: false,
    feedfreeDigest: false,
    // Step 2: profile
    firstName: '',
    lastName: '',
    company: '',
    phone: '',
    showPhone: true,
    country: 'US',
    baseZipCode: '',
    // Optional. Only ever shown publicly when the contractor opts in below.
    businessAddress: '',
    showBusinessAddress: false,
    bio: '',
    website: '',
    yearsExperience: '' as string | number,
  });

  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [serviceQuery, setServiceQuery] = useState('');
  const [showServiceList, setShowServiceList] = useState(false);

  const filteredServices = useMemo(
    () => searchServices(serviceQuery, selectedServices),
    [serviceQuery, selectedServices]
  );

  // If a session already exists, the account is done — go straight to the
  // profile step. This covers two returns:
  //   * OAuth (Google / Apple / Facebook) — supabase-js exchanges the ?code= and
  //     creates the session automatically (detectSessionInUrl).
  //   * an email-confirmation link.
  // Previously this only fired when the URL contained #access_token, which OAuth
  // (PKCE, ?code=) never does — so social sign-in landed back on Step 1 and the
  // account questions were effectively lost.
  useEffect(() => {
    let cancelled = false;

    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (cancelled || !data?.session) return;

      const email = data.session.user?.email;
      if (email) {
        setFormData((prev) => ({ ...prev, email }));
      }
      setCurrentStep(2);
    };

    checkSession();
    return () => {
      cancelled = true;
    };
  }, []);

  const addService = (slug: string) => {
    setSelectedServices((prev) => [...prev, slug]);
    setServiceQuery('');
    setShowServiceList(false);
  };
  const removeService = (slug: string) => setSelectedServices((prev) => prev.filter((s) => s !== slug));

  const handleSubmit = async () => {
    setError('');
    if (!formData.firstName.trim()) {
      setError('Please enter your first name');
      return;
    }
    if (!formData.lastName.trim()) {
      setError('Please enter your last name');
      return;
    }
    if (!isPhoneLengthOk(formData.phone, formData.country)) {
      setError('That phone number looks too short or too long. If it is from another country, start it with + and the country code.');
      return;
    }
    if (selectedServices.length === 0) {
      setError(
        serviceQuery.trim()
          ? 'Please choose your service from the list that appears as you type'
          : 'Please select at least one service'
      );
      return;
    }
    if (!hasConsented) {
      setError('Please agree to the Terms of Use to continue');
      return;
    }

    setIsLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Please create your account first');

      const { data: profile, error: profileError } = await supabase
        .from('hire_contractor_profiles')
        .upsert(
          {
            user_id: user.id,
            // The public row carries only the derived name. First/last go to
            // hire_contractor_private below. New profiles default to the
            // personal form ("Jane D.") - the dashboard can switch to the
            // business name later.
            display_name: buildDisplayName({
              mode: 'personal',
              firstName: formData.firstName,
              lastName: formData.lastName,
              company: formData.company,
            }),
            contact_name: buildDisplayName({
              mode: 'personal',
              firstName: formData.firstName,
              lastName: formData.lastName,
              company: formData.company,
            }),
            name_display: 'personal',
            company: formData.company.trim() || null,
            website: formData.website.trim() || null,
            bio: formData.bio.trim() || null,
            country: formData.country,
            // Zipcodes only apply in the US.
            base_zip_code: formData.country === 'US' ? formData.baseZipCode.trim() || null : null,
            business_address: formData.businessAddress.trim() || null,
            // Kept private for now (future citations); never shown publicly.
            show_business_address: false,
            show_phone: formData.showPhone && Boolean(formData.phone.trim()),
            years_experience: formData.yearsExperience === '' ? null : Number(formData.yearsExperience),
            service_slugs: selectedServices,
            // Service area is edited from the dashboard - the profile starts out
            // findable in the contractor's own base zipcode and nowhere else.
            service_zips: formData.country === 'US' && formData.baseZipCode.trim() ? [formData.baseZipCode.trim()] : [],
            is_published: true,
            is_searchable: true,
            published_at: new Date().toISOString(),
            terms_consent_date: new Date().toISOString(),
            tcpa_consent: contactConsent,
            consent_disclosure_version: CONSENT_DISCLOSURE_VERSION,
          },
          { onConflict: 'user_id' }
        )
        .select('id')
        .single();

      if (profileError) throw profileError;

      // Contact details and the full legal name live in a separate table with no
      // public access, so they can't be harvested from the search payload.
      const { error: privateError } = await supabase
        .from('hire_contractor_private')
        .upsert(
          {
            contractor_id: profile.id,
            first_name: formData.firstName.trim() || null,
            last_name: formData.lastName.trim() || null,
            email: user.email ?? formData.email ?? null,
            phone: formatPhone(formData.phone, formData.country) || null,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'contractor_id' }
        );

      if (privateError) throw privateError;

      // Audit log: Terms acceptance always, texts/calls only if ticked. Tied to
      // the auth user id (verified server-side) with the contractor id alongside.
      const { data: sessionData } = await supabase.auth.getSession();
      await logConsents({
        context: 'contractor_signup',
        accessToken: sessionData.session?.access_token,
        metadata: { contractor_id: profile.id },
        records: [
          { type: 'terms_of_use', version: CONSENT_DISCLOSURE_VERSION, text: TERMS_CHECKBOX_TEXT },
          ...(contactConsent
            ? [{ type: 'tcpa_sms_calls' as const, version: CONTRACTOR_CONTACT_CONSENT_VERSION, text: CONTRACTOR_CONTACT_CONSENT_TEXT }]
            : []),
        ],
      });

      // Notification opt-ins. Recorded here because this step is reached on both
      // the email and social sign-in paths.
      const lists = [
        ...(formData.ecosystemUpdates ? [UPDATE_LISTS.ECOSYSTEM] : []),
      ];

      if (lists.length > 0 && user.email) {
        void fetch('/api/subscribe/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: user.email,
            lists,
            source: 'contractor_signup',
          }),
        }).catch(() => {});
      }

      // The Feedfree Digest is a separate double opt-in list managed by the
      // feedless app, so it goes through their function (same Supabase project).
      // "Summary of Topics" is the default digest topic, matching the website form.
      // Collected in a local so it can be handed to the dashboard - setting state
      // here would not be visible before we navigate away.
      let signupNote = '';
      if (formData.feedfreeDigest && user.email) {
        try {
          const { data: digestData, error: digestError } = await supabase.functions.invoke(
            'feedfree-create-signup',
            { body: { email: user.email, topics: ['summary-of-topics'] } }
          );
          if (digestError || digestData?.ok === false) {
            signupNote = 'We could not subscribe you to the Feedfree Digest — you can join at feedfree.tech.';
          }
        } catch {
          signupNote = 'We could not subscribe you to the Feedfree Digest — you can join at feedfree.tech.';
        }
      }

      // No interstitial success page: the dashboard is where the profile gets
      // finished (service zipcodes), so send them straight there.
      if (signupNote) {
        try {
          window.localStorage.setItem(SIGNUP_NOTE_KEY, signupNote);
        } catch {
          // Private mode / storage disabled - the note is a nicety, not critical.
        }
      }
      navigate('/dashboard?welcome=1');
    } catch (err: any) {
      setError(err?.message || 'Failed to create your profile');
    } finally {
      setIsLoading(false);
    }
  };

  if (showEmailVerification) {
    return (
      <EmailVerificationPage
        email={formData.email}
        onBack={() => setShowEmailVerification(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Join FreeSurf as a Contractor</h1>
          <p className="text-gray-600 mt-2">
            {currentStep === 1 && 'Step 1 of 2 — Create your account'}
            {currentStep === 2 && 'Step 2 of 2 — Build your profile'}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          {currentStep === 1 && (
            <ContractorSignupStep1
              formData={formData}
              setFormData={setFormData}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
              error={error}
              setError={setError}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              showConfirmPassword={showConfirmPassword}
              setShowConfirmPassword={setShowConfirmPassword}
              onNextStep={() => setCurrentStep(2)}
              onShowEmailVerification={() => setShowEmailVerification(true)}
            />
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First name *</label>
                  <input
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last name *</label>
                  <input
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                  <input
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                  <select
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value, baseZipCode: e.target.value === 'US' ? formData.baseZipCode : '' })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    {countryOptions().map((c) => (
                      <option key={c.code} value={c.code}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: cleanPhoneInput(e.target.value) })}
                    onBlur={() => setFormData((prev) => ({ ...prev, phone: formatPhone(prev.phone, prev.country) }))}
                    placeholder={phonePlaceholder(formData.country)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <label className="mt-2 flex items-start gap-2 text-xs text-gray-600">
                    <input
                      type="checkbox"
                      checked={formData.showPhone}
                      onChange={(e) => setFormData({ ...formData, showPhone: e.target.checked })}
                      className="mt-0.5 h-3.5 w-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span>
                      Show my phone number to visitors (they tap to reveal it — it isn&apos;t
                      listed publicly)
                    </span>
                  </label>
                </div>
                {formData.country === 'US' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Base zipcode</label>
                  <input
                    inputMode="numeric"
                    value={formData.baseZipCode}
                    onChange={(e) => setFormData({ ...formData, baseZipCode: e.target.value.replace(/[^0-9]/g, '').slice(0, 5) })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                  <input
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Years of experience</label>
                  <input
                    type="number"
                    value={formData.yearsExperience}
                    onChange={(e) => setFormData({ ...formData, yearsExperience: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                <textarea
                  rows={3}
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Services */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Services you offer *</label>
                <p className="mb-2 text-xs text-gray-500">
                  Just pick the main ones for now — you can add, remove or change these any time
                  from your dashboard.
                </p>
                <div className="relative">
                  <input
                    value={serviceQuery}
                    onChange={(e) => {
                      setServiceQuery(e.target.value);
                      setShowServiceList(true);
                    }}
                    onFocus={() => setShowServiceList(true)}
                    onBlur={() => setTimeout(() => setShowServiceList(false), 150)}
                    placeholder="Search services to add..."
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {showServiceList && serviceQuery.trim() && (
                    <div className="absolute left-0 right-0 top-full mt-1 max-h-64 overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-xl z-20">
                      {filteredServices.length === 0 ? (
                        <p className="px-3 py-2 text-sm text-gray-500">No matching services.</p>
                      ) : (
                        filteredServices.map((s) => (
                          <button
                            key={s.slug}
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => addService(s.slug)}
                            className="w-full flex items-center justify-between px-3 py-2 text-left text-sm hover:bg-blue-50"
                          >
                            <span className="text-gray-900">{s.name}</span>
                            <span className="text-[10px] uppercase tracking-wide text-gray-400">{s.scope}</span>
                          </button>
                        ))
                      )}
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {selectedServices.map((slug) => (
                    <span key={slug} className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-3 py-1 text-sm text-gray-700">
                      {services.find((s) => s.slug === slug)?.name || titleCase(slug)}
                      <button type="button" onClick={() => removeService(slug)} className="text-gray-400 hover:text-red-600">×</button>
                    </span>
                  ))}
                </div>
                <ServiceSuggestions selected={selectedServices} onAdd={addService} />
              </div>

              {/* Business address is optional and private: kept for future
                  listings/citations, never shown on the public profile. */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Business address
                </label>
                <input
                  value={formData.businessAddress}
                  onChange={(e) => setFormData({ ...formData, businessAddress: e.target.value })}
                  placeholder="123 Main St, Springfield, IL 62704"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Notification opt-ins. On this step (not the account step) so
                  social sign-in doesn't skip them, and styled as plain rows so
                  they sit at the same width as the terms agreement below. */}
              <div className="space-y-3">
                <p className="text-sm font-medium text-gray-700">Email preferences</p>

                <label className="flex items-start gap-2 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    checked={formData.ecosystemUpdates}
                    onChange={(e) => setFormData({ ...formData, ecosystemUpdates: e.target.checked })}
                    className="mt-1"
                  />
                  <span>
                    Email me FreeSurf ecosystem updates.{' '}
                    <span>
                      Occasional product news across FreeSurf's free tools. {SUBSCRIPTION_DISCLOSURE}
                    </span>
                  </span>
                </label>

                <label className="flex items-start gap-2 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    checked={formData.feedfreeDigest}
                    onChange={(e) => setFormData({ ...formData, feedfreeDigest: e.target.checked })}
                    className="mt-1"
                  />
                  <span>
                    Subscribe to the{' '}
                    <a
                      href={FEEDFREE_DIGEST_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      FeedFree Digest
                    </a>
                    .{' '}
                    <span>
                      Curated long-form social posts covering AI, SEO and marketing.
                    </span>
                  </span>
                </label>
              </div>

              <label className="flex items-start gap-2 text-sm text-gray-600">
                <input type="checkbox" checked={hasConsented} onChange={(e) => setHasConsented(e.target.checked)} className="mt-1" />
                <span>
                  I agree to the{' '}
                  <a href={TERMS_OF_USE_URL} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Terms of Use</a>{' '}
                  and have read the{' '}
                  <a href={PRIVACY_POLICY_URL} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Privacy Policy</a>.{' '}
                  <span className="text-gray-400">(Required)</span>
                </span>
              </label>

              <label className="flex items-start gap-2 text-sm text-gray-600">
                <input type="checkbox" checked={contactConsent} onChange={(e) => setContactConsent(e.target.checked)} className="mt-1" />
                <span>{CONTRACTOR_CONTACT_CONSENT_TEXT}</span>
              </label>

              {/* Next to the button: at the top of this long form it went unseen. */}
              {error && (
                <div role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-3 py-2">{error}</div>
              )}

              <button
                type="button"
                onClick={handleSubmit}
                disabled={isLoading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isLoading ? 'Creating profile...' : 'Create my profile'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
