import { useState, useEffect, useRef } from 'react';
import type { Deal } from '../types';
import { STAGES } from '../constants';
import { useContactLogs } from '../hooks/useDeals';

interface Props {
  deal: Deal;
  onClose: () => void;
  onUpdate: (id: string, updates: Partial<Deal>) => Promise<Deal>;
  onMove: (id: string, newStage: number) => Promise<Deal>;
}

function EditableField({
  label, value, multiline, onSave,
}: {
  label: string;
  value: string;
  multiline?: boolean;
  onSave: (v: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const ref = useRef<HTMLTextAreaElement & HTMLInputElement>(null);

  useEffect(() => { if (editing) ref.current?.focus(); }, [editing]);

  const commit = () => { onSave(draft); setEditing(false); };

  if (editing) {
    return (
      <div className="editable-field editable-field--editing">
        <label className="editable-field__label">{label}</label>
        {multiline ? (
          <textarea
            ref={ref as React.RefObject<HTMLTextAreaElement>}
            className="editable-field__input editable-field__input--textarea"
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={e => e.key === 'Escape' && setEditing(false)}
            rows={3}
          />
        ) : (
          <input
            ref={ref as React.RefObject<HTMLInputElement>}
            className="editable-field__input"
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={e => { if (e.key === 'Enter') commit(); if (e.key === 'Escape') setEditing(false); }}
          />
        )}
      </div>
    );
  }

  return (
    <button className="editable-field" onClick={() => { setDraft(value); setEditing(true); }}>
      <span className="editable-field__label">{label}</span>
      <span className="editable-field__value">{value || <em className="editable-field__placeholder">Ketuk untuk mengisi</em>}</span>
      <span className="editable-field__edit-icon" aria-hidden>✎</span>
    </button>
  );
}

export function DetailSheet({ deal, onClose, onUpdate, onMove }: Props) {
  const { logs, addLog } = useContactLogs(deal.id);
  const [contactNote, setContactNote] = useState('');
  const [moving, setMoving] = useState(false);

  const currentStage = STAGES.find(s => s.id === deal.stage)!;
  const nextStage = STAGES.find(s => s.id === deal.stage + 1);
  const prevStage = STAGES.find(s => s.id === deal.stage - 1);

  const handleMove = async (targetStage: number) => {
    setMoving(true);
    try {
      await onMove(deal.id, targetStage);
      onClose();
      // scroll to target stage
      requestAnimationFrame(() => {
        document.getElementById(`stage-${targetStage}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } finally {
      setMoving(false);
    }
  };

  const handleLogContact = async () => {
    if (!contactNote.trim()) return;
    await addLog(deal.id, contactNote.trim());
    setContactNote('');
    await onUpdate(deal.id, { last_contact: new Date().toISOString() });
  };

  return (
    <>
      <div className="sheet-backdrop" onClick={onClose} />
      <div className="sheet" role="dialog" aria-modal aria-label={deal.buyer_name}>
        <div className="sheet__handle" />

        <div className="sheet__content">
          <div className="sheet__top-row">
            <h2 className="sheet__title">{deal.buyer_name}</h2>
            <button className="sheet__close" onClick={onClose} aria-label="Tutup">✕</button>
          </div>
          <p className="sheet__subtitle">{deal.country} · {deal.commodity}</p>
          <p className="sheet__stage-label">Tahap {deal.stage} / 7 — {currentStage.name}</p>

          <div className="sheet__fields">
            <EditableField
              label="Harga nego"
              value={deal.harga_nego}
              onSave={v => onUpdate(deal.id, { harga_nego: v })}
            />
            <EditableField
              label="Metode kontak"
              value={deal.contact_method === 'wa' ? 'WhatsApp' : 'Email'}
              onSave={v => onUpdate(deal.id, { contact_method: v.toLowerCase().includes('wa') ? 'wa' : 'email' })}
            />
            <EditableField
              label="Catatan ITPC"
              value={deal.itpc_notes}
              multiline
              onSave={v => onUpdate(deal.id, { itpc_notes: v })}
            />
          </div>

          <div className="contact-logger">
            <label className="contact-logger__label">Catat kontak baru</label>
            <div className="contact-logger__row">
              <input
                className="contact-logger__input"
                placeholder="Ringkasan percakapan..."
                value={contactNote}
                onChange={e => setContactNote(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleLogContact()}
              />
              <button className="contact-logger__btn" onClick={handleLogContact}>Catat</button>
            </div>
            {logs.length > 0 && (
              <ul className="contact-log-list">
                {logs.slice(0, 5).map(log => (
                  <li key={log.id} className="contact-log-list__item">
                    <span className="contact-log-list__note">{log.note}</span>
                    <span className="contact-log-list__time">
                      {new Date(log.logged_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="sheet__actions">
            {nextStage && (
              <button
                className="btn btn--primary"
                onClick={() => handleMove(nextStage.id)}
                disabled={moving}
              >
                Pindah ke: {nextStage.name} →
              </button>
            )}
            {prevStage && (
              <button
                className="btn btn--ghost"
                onClick={() => handleMove(prevStage.id)}
                disabled={moving}
              >
                ← Kembali ke {prevStage.name}
              </button>
            )}
            {!prevStage && !nextStage && (
              <p className="sheet__done-label">Deal sudah di tahap akhir ✓</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
