import React, { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { suggestServices } from '../lib/serviceSearch';

/** "Do you want to add X as well?" under a contractor's chosen skills. */
export default function ServiceSuggestions({ selected, onAdd }: { selected: string[]; onAdd: (slug: string) => void }) {
  // "No thanks" hides the prompt until the list of skills changes.
  const [hiddenFor, setHiddenFor] = useState('');
  const key = selected.join(',');
  const suggestions = useMemo(() => suggestServices(selected), [key]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!suggestions.length || hiddenFor === key) return null;

  return (
    <div className="mt-3 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2">
      <p className="text-sm text-gray-700">
        {suggestions.length === 1
          ? `Do you want to add "${suggestions[0].name}" as well?`
          : 'Do you want to add any of these as well?'}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        {suggestions.map((s) => (
          <button
            key={s.slug}
            type="button"
            onClick={() => onAdd(s.slug)}
            className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-white px-3 py-1 text-sm text-blue-700 hover:bg-blue-100"
          >
            <Plus className="h-3.5 w-3.5" />
            {s.name}
          </button>
        ))}
        <button type="button" onClick={() => setHiddenFor(key)} className="px-2 py-1 text-sm text-gray-500 hover:text-gray-700">
          No thanks
        </button>
      </div>
    </div>
  );
}
