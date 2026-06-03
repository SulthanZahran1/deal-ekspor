export interface Deal {
  id: string;
  buyer_name: string;
  country: string;
  commodity: string;
  stage: number;
  harga_nego: string;
  itpc_notes: string;
  contact_method: 'wa' | 'email';
  last_contact: string;
  created_at: string;
  updated_at: string;
}

export interface ContactLog {
  id: string;
  deal_id: string;
  note: string;
  logged_at: string;
}

export interface Stage {
  id: number;
  name: string;
  hint: string;
}

export interface NewDeal {
  buyer_name: string;
  country: string;
  commodity: string;
  stage: number;
  harga_nego?: string;
  itpc_notes?: string;
  contact_method?: 'wa' | 'email';
}
