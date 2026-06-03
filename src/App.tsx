import { useState } from 'react';
import './App.css';
import { useDeals } from './hooks/useDeals';
import { StageSection } from './components/StageSection';
import { DetailSheet } from './components/DetailSheet';
import { AddDealModal } from './components/AddDealModal';
import { STAGES } from './constants';
import type { Deal } from './types';

export default function App() {
  const { deals, loading, error, addDeal, updateDeal, moveDeal } = useDeals();
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const dealsByStage = (stageId: number) => deals.filter(d => d.stage === stageId);

  if (loading) {
    return (
      <div className="app-loading">
        <div className="app-loading__spinner" />
        <p>Memuat pipeline...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-error">
        <p>Gagal memuat data: {error}</p>
        <p className="app-error__hint">Periksa konfigurasi Supabase di file .env</p>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__inner">
          <h1 className="app-header__title">Deal Ekspor</h1>
          <span className="app-header__count">{deals.length} deal aktif</span>
        </div>
      </header>

      <main className="pipeline">
        {STAGES.map(stage => (
          <StageSection
            key={stage.id}
            stage={stage}
            deals={dealsByStage(stage.id)}
            defaultOpen={dealsByStage(stage.id).length > 0}
            onDealClick={setSelectedDeal}
          />
        ))}
      </main>

      <button
        className="fab"
        onClick={() => setShowAdd(true)}
        aria-label="Tambah deal baru"
      >
        <span className="fab__icon">+</span>
        <span className="fab__label">Tambah deal</span>
      </button>

      {selectedDeal && (
        <DetailSheet
          deal={selectedDeal}
          onClose={() => setSelectedDeal(null)}
          onUpdate={async (id, updates) => {
            const updated = await updateDeal(id, updates);
            setSelectedDeal(updated);
            return updated;
          }}
          onMove={async (id, stage) => {
            const updated = await moveDeal(id, stage);
            setSelectedDeal(null);
            return updated;
          }}
        />
      )}

      {showAdd && (
        <AddDealModal
          onClose={() => setShowAdd(false)}
          onAdd={async (deal) => { await addDeal(deal); }}
        />
      )}
    </div>
  );
}
