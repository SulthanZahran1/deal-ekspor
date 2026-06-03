import type { Deal } from '../types';

interface Props {
  deal: Deal;
  onClick: () => void;
}

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'Kontak hari ini';
  if (days === 1) return 'Kontak 1 hari lalu';
  return `Kontak ${days} hari lalu`;
}

export function DealCard({ deal, onClick }: Props) {
  return (
    <button className="deal-card" onClick={onClick}>
      <div className="deal-card__header">
        <span className="deal-card__buyer">{deal.buyer_name}</span>
        <span className={`deal-card__chip deal-card__chip--${deal.contact_method}`}>
          {deal.contact_method === 'wa' ? 'WA' : 'Email'}
        </span>
      </div>
      <div className="deal-card__meta">
        {deal.country} · {deal.commodity}
      </div>
      {deal.harga_nego && (
        <div className="deal-card__price">{deal.harga_nego}</div>
      )}
      <div className="deal-card__last-contact">
        {relativeTime(deal.last_contact)}
      </div>
    </button>
  );
}
