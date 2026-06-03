import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../supabase';
import type { Deal, ContactLog, NewDeal } from '../types';
import { SEED_DEALS } from '../constants';

// Module-level flag survives StrictMode double-invoke
let seedAttempted = false;

export function useDeals() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDeals = useCallback(async () => {
    const { data, error } = await supabase
      .from('deals')
      .select('*')
      .order('created_at', { ascending: true });
    if (error) {
      setError(error.message);
    } else {
      setDeals(data ?? []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchDeals();
  }, [fetchDeals]);

  const seedIfEmpty = useCallback(async () => {
    if (seedAttempted) return;
    seedAttempted = true;
    const { count } = await supabase.from('deals').select('*', { count: 'exact', head: true });
    if ((count ?? 0) === 0) {
      const now = new Date().toISOString();
      const rows = SEED_DEALS.map(d => ({ ...d, last_contact: now }));
      await supabase.from('deals').insert(rows);
      fetchDeals();
    }
  }, [fetchDeals]);

  useEffect(() => {
    seedIfEmpty();
  }, [seedIfEmpty]);

  const addDeal = useCallback(async (deal: NewDeal) => {
    const { data, error } = await supabase
      .from('deals')
      .insert({
        buyer_name: deal.buyer_name,
        country: deal.country,
        commodity: deal.commodity,
        stage: deal.stage,
        harga_nego: deal.harga_nego ?? '',
        itpc_notes: deal.itpc_notes ?? '',
        contact_method: deal.contact_method ?? 'email',
        last_contact: new Date().toISOString(),
      })
      .select()
      .single();
    if (error) throw error;
    setDeals(prev => [...prev, data]);
    return data as Deal;
  }, []);

  const updateDeal = useCallback(async (id: string, updates: Partial<Deal>) => {
    const { data, error } = await supabase
      .from('deals')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    setDeals(prev => prev.map(d => d.id === id ? data as Deal : d));
    return data as Deal;
  }, []);

  const moveDeal = useCallback(async (id: string, newStage: number) => {
    return updateDeal(id, { stage: newStage });
  }, [updateDeal]);

  return { deals, loading, error, addDeal, updateDeal, moveDeal, refetch: fetchDeals };
}

export function useContactLogs(dealId: string | null) {
  const [logs, setLogs] = useState<ContactLog[]>([]);

  useEffect(() => {
    if (!dealId) { setLogs([]); return; }
    supabase
      .from('contact_logs')
      .select('*')
      .eq('deal_id', dealId)
      .order('logged_at', { ascending: false })
      .then(({ data }) => setLogs(data ?? []));
  }, [dealId]);

  const addLog = useCallback(async (dealId: string, note: string) => {
    const { data, error } = await supabase
      .from('contact_logs')
      .insert({ deal_id: dealId, note })
      .select()
      .single();
    if (error) throw error;
    setLogs(prev => [data as ContactLog, ...prev]);
    await supabase.from('deals').update({ last_contact: new Date().toISOString() }).eq('id', dealId);
  }, []);

  return { logs, addLog };
}
