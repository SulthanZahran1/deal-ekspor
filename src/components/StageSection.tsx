import { useState } from 'react';
import type { Deal, Stage } from '../types';
import { DealCard } from './DealCard';

interface Props {
  stage: Stage;
  deals: Deal[];
  defaultOpen?: boolean;
  onDealClick: (deal: Deal) => void;
}

export function StageSection({ stage, deals, defaultOpen = true, onDealClick }: Props) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="stage-section" id={`stage-${stage.id}`}>
      <button
        className={`stage-section__header${open ? ' stage-section__header--open' : ''}`}
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
      >
        <span className="stage-section__num">{stage.id}</span>
        <span className="stage-section__info">
          <span className="stage-section__name">{stage.name}</span>
          <span className="stage-section__hint">{stage.hint}</span>
        </span>
        <span className="stage-section__count">{deals.length}</span>
        <span className="stage-section__chevron" aria-hidden>
          {open ? '▲' : '▼'}
        </span>
      </button>
      {open && (
        <div className="stage-section__cards">
          {deals.length === 0 ? (
            <p className="stage-section__empty">Belum ada deal di tahap ini</p>
          ) : (
            deals.map(deal => (
              <DealCard key={deal.id} deal={deal} onClick={() => onDealClick(deal)} />
            ))
          )}
        </div>
      )}
    </section>
  );
}
