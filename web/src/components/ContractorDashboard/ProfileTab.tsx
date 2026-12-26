import { countryOptions } from '../../data/countries';
import React, { useEffect, useState } from 'react';
import { Save, X } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import AvatarUpload from './AvatarUpload';
import { buildDisplayName, NameDisplay } from '../../lib/displayName';
import { formatPhone, phonePlaceholder } from '../../lib/phone';

interface ProfileTabProps {
  profile: any;
  onSaved: (profile: any) => void;
}

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9-]/g, '').replace(/\s+/g, '-');

export default function ProfileTab({ profile, onSaved }: ProfileTabProps) {
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    name_display: (profile.name_display ?? 'personal') as NameDisplay,
    contact_name: profile.contact_name ?? '',
    company: profile.company ?? '',
    email: '',
    phone: '',
    website: profile.website ?? '',
    bio: profile.bio ?? '',
    avatar_url: profile.avatar_url ?? '',
    country: profile.country ?? 'US',
    base_zip_code: profile.base_zip_code ?? '',
    business_address: profile.business_address ?? '',
    show_business_address: profile.show_business_address ?? false,
    username: profile.username ?? '',
    hourly_rate: profile.hourly_rate ?? '',
    rate_notes: profile.rate_notes ?? '',
    years_experience: profile.years_experience ?? '',
    license_number: profile.license_number ?? '',
    insured: profile.insured ?? false,
    is_published: profile.is_published ?? false,
    show_phone: profile.show_phone ?? false,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  // Contact details and the full legal name are in hire_contractor_private, so
  // don't write them back until we've read the existing values (owner-only row,
  // RLS permits).
  const [privateLoaded, setPrivateLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const { data, error: loadError } = await supabase
        .from('hire_contractor_private')
        .select('first_name,last_name,email,phone')
        .eq('contractor_id', profile.id)
        .maybeSingle();

      if (!cancelled && data) {
        setForm((prev) => ({
          ...prev,
          first_name: data.first_name ?? '',
          last_name: data.last_name ?? '',
          email: data.email ?? '',
          phone: data.phone ?? '',
        }));
      }
      // If the read failed, leave this false so a save can't blank the stored details.
      if (!cancelled && !loadError) setPrivateLoaded(true);
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [profile.id]);

  const update = (key: string, value: any) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSave = async () => {
    setError('');
    setSuccess('');
    setIsSaving(true);
    try {
      // display_name is derived, never typed: the public row must not carry a
      // full surname when the contractor chose the personal form.
      const publicName = buildDisplayName({
        mode: form.name_display,
        firstName: form.first_name,
        lastName: form.last_name,
        company: form.company,
      });

      const { data, error: saveError } = await supabase
        .from('hire_contractor_profiles')
        .update({
          display_name: publicName,
          contact_name: publicName,
          name_display: form.name_display,
          company: form.company || null,
          website: form.website || null,
          bio: form.bio || null,
          avatar_url: form.avatar_url || null,
          country: form.country,
          // Zipcodes only apply in the US.
          base_zip_code: form.country === 'US' ? form.base_zip_code || null : null,
          business_address: form.business_address || null,
          show_business_address: false, // private for now; never shown publicly
          username: form.username ? slugify(form.username) : null,
          hourly_rate: form.hourly_rate === '' ? null : Number(form.hourly_rate),
          rate_notes: form.rate_notes || null,
          years_experience: form.years_experience === '' ? null : Number(form.years_experience),
          license_number: form.license_number || null,
          insured: Boolean(form.insured),
          is_published: Boolean(form.is_published),
          // No number, no "Show phone number" button on the public profile.
          ...(privateLoaded ? { show_phone: form.show_phone && Boolean(form.phone.trim()) } : {}),
          published_at: form.is_published ? (profile.published_at ?? new Date().toISOString()) : null,
        })
        .eq('id', profile.id)
        .select()
        .single();

      if (saveError) throw saveError;

      if (privateLoaded) {
        const { error: privateError } = await supabase
          .from('hire_contractor_private')
          .upsert(
            {
              contractor_id: profile.id,
              first_name: form.first_name || null,
              last_name: form.last_name || null,
              email: form.email || null,
              phone: formatPhone(form.phone, form.country) || null,
              updated_at: new Date().toISOString(),
            },
            { onConflict: 'contractor_id' }
          );

        if (privateError) throw privateError;
      }

      setSuccess('Profile saved');
      onSaved(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to save profile');
    } finally {
      setIsSaving(false);
    }
  };

  const field = (
    label: string,
    key: keyof typeof form,
    props: { type?: string; placeholder?: string; onBlur?: () => void } = {}
  ) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={props.type ?? 'text'}
        value={String(form[key] ?? '')}
        onChange={(e) => update(key, e.target.value)}
        onBlur={props.onBlur}
        placeholder={props.placeholder}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Profile</h2>
        <p className="text-gray-600">This is what clients see when they find you in search.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {field('First name', 'first_name', { placeholder: 'Jane' })}
        {field('Last name', 'last_name', { placeholder: 'Doe' })}
        {field('Company', 'company')}
        {field('Email', 'email', { type: 'email' })}
        {field('Phone', 'phone', {
          type: 'tel',
          placeholder: phonePlaceholder(form.country),
          onBlur: () => update('phone', formatPhone(form.phone, form.country)),
        })}
        {field('Website', 'website', { placeholder: 'https://example.com' })}
        <AvatarUpload
          profileId={profile.id}
          value={form.avatar_url}
          label="Profile photo or logo"
          onChange={(url) => {
            update('avatar_url', url);
            onSaved({ ...profile, avatar_url: url || null });
          }}
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
          <select
            value={form.country}
            onChange={(e) => update('country', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            {countryOptions().map((c) => (
              <option key={c.code} value={c.code}>{c.name}</option>
            ))}
          </select>
        </div>
        {form.country === 'US' && field('Base zipcode', 'base_zip_code')}
        {field('Years of experience', 'years_experience', { type: 'number' })}
        {field('Hourly rate (USD)', 'hourly_rate', { type: 'number' })}
        {field('License number', 'license_number')}
      </div>

      {/* How the profile is presented publicly. The full name never leaves
          hire_contractor_private, so "my name" publishes as "Jane D." only. */}
      <div className="rounded-lg border border-gray-200 p-4">
        <p className="text-sm font-medium text-gray-700 mb-3">
          How should your profile appear to clients?
        </p>
        <div className="space-y-2">
          {(['personal', 'business'] as NameDisplay[]).map((mode) => (
            <label key={mode} className="flex items-start gap-2 text-sm text-gray-700">
              <input
                type="radio"
                name="name_display"
                checked={form.name_display === mode}
                onChange={() => update('name_display', mode)}
                className="mt-1"
              />
              <span>
                {mode === 'personal'
                  ? 'My name — first name and last initial'
                  : 'My business name'}
                {mode === 'business' && !form.company.trim() && (
                  <span className="block text-xs text-amber-700">
                    Add a company name above, or we&apos;ll fall back to your personal name.
                  </span>
                )}
              </span>
            </label>
          ))}
        </div>
        <p className="mt-3 text-sm text-gray-500">
          Clients will see:{' '}
          <span className="font-medium text-gray-900">
            {buildDisplayName({
              mode: form.name_display,
              firstName: form.first_name,
              lastName: form.last_name,
              company: form.company,
            }) || '—'}
          </span>
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Business address <span className="font-normal text-gray-400">(private, not shown on your profile)</span></label>
        <input
          value={form.business_address}
          onChange={(e) => update('business_address', e.target.value)}
          placeholder="123 Main St, Springfield, IL 62704"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
        <textarea
          value={form.bio}
          onChange={(e) => update('bio', e.target.value)}
          rows={4}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Describe your services and experience..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Rate notes</label>
        <input
          value={form.rate_notes}
          onChange={(e) => update('rate_notes', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="e.g., Free estimates, materials billed separately"
        />
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" checked={form.insured} onChange={(e) => update('insured', e.target.checked)} />
          Insured
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" checked={form.is_published} onChange={(e) => update('is_published', e.target.checked)} />
          Publish my profile in search
        </label>
        <label className={`flex items-center gap-2 text-sm ${form.phone.trim() ? 'text-gray-700' : 'text-gray-400'}`}>
          <input
            type="checkbox"
            checked={form.show_phone && Boolean(form.phone.trim())}
            disabled={!form.phone.trim()}
            onChange={(e) => update('show_phone', e.target.checked)}
          />
          {form.phone.trim() ? 'Let visitors tap to see my phone number' : 'Add a phone number to let visitors see it'}
        </label>
      </div>

      {error && <div role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-3 py-2">{error}</div>}
      {success && <div role="status" className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg px-3 py-2">{success}</div>}

      <div className="flex gap-3">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          {isSaving ? 'Saving...' : 'Save profile'}
        </button>
      </div>
    </div>
  );
}
