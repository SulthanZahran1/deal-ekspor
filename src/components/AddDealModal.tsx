import { useState } from 'react';
import { STAGES } from '../constants';
import type { NewDeal } from '../types';

interface Props {
  onClose: () => void;
  onAdd: (deal: NewDeal) => Promise<void>;
}

export function AddDealModal({ onClose, onAdd }: Props) {
  const [form, setForm] = useState<NewDeal>({
    buyer_name: '',
    country: '',
    commodity: '',
    stage: 1,
    contact_method: 'email',
  });
  const [saving, setSaving] = useState(false);

  const set = <K extends keyof NewDeal>(key: K, value: NewDeal[K]) =>
    setForm(prev => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.buyer_name.trim()) return;
    setSaving(true);
    try {
      await onAdd(form);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="sheet-backdrop" onClick={onClose} />
      <div className="sheet" role="dialog" aria-modal aria-label="Tambah deal baru">
        <div className="sheet__handle" />
        <div className="sheet__content">
          <div className="sheet__top-row">
            <h2 className="sheet__title">Tambah deal baru</h2>
            <button className="sheet__close" onClick={onClose} aria-label="Tutup">✕</button>
          </div>

          <form className="add-form" onSubmit={handleSubmit}>
            <label className="add-form__label">
              Nama pembeli *
              <input
                className="add-form__input"
                placeholder="PT / nama perusahaan"
                value={form.buyer_name}
                onChange={e => set('buyer_name', e.target.value)}
                autoFocus
                required
              />
            </label>

            <label className="add-form__label">
              Negara
              <input
                className="add-form__input"
                placeholder="Mis. Jepang, Malaysia..."
                value={form.country}
                onChange={e => set('country', e.target.value)}
              />
            </label>

            <label className="add-form__label">
              Komoditas
              <input
                className="add-form__input"
                placeholder="Mis. Kopi Arabika, CPO..."
                value={form.commodity}
                onChange={e => set('commodity', e.target.value)}
              />
            </label>

            <label className="add-form__label">
              Metode kontak
              <div className="add-form__radio-group">
                {(['email', 'wa'] as const).map(m => (
                  <label key={m} className={`add-form__radio${form.contact_method === m ? ' add-form__radio--selected' : ''}`}>
                    <input
                      type="radio"
                      name="contact_method"
                      value={m}
                      checked={form.contact_method === m}
                      onChange={() => set('contact_method', m)}
                    />
                    {m === 'wa' ? 'WhatsApp' : 'Email'}
                  </label>
                ))}
              </div>
            </label>

            <label className="add-form__label">
              Mulai di tahap
              <select
                className="add-form__select"
                value={form.stage}
                onChange={e => set('stage', Number(e.target.value))}
              >
                {STAGES.map(s => (
                  <option key={s.id} value={s.id}>{s.id}. {s.name}</option>
                ))}
              </select>
            </label>

            <button className="btn btn--primary btn--full" type="submit" disabled={saving || !form.buyer_name.trim()}>
              {saving ? 'Menyimpan...' : 'Tambah deal'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
