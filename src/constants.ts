import type { Stage } from './types';

export const STAGES: Stage[] = [
  { id: 1, name: 'Prospek', hint: 'Calon pembeli diidentifikasi' },
  { id: 2, name: 'Kontak Awal', hint: 'Sudah dihubungi, menunggu respons' },
  { id: 3, name: 'Negosiasi', hint: 'Sedang diskusi harga & syarat' },
  { id: 4, name: 'Penawaran', hint: 'Penawaran formal dikirim' },
  { id: 5, name: 'PO', hint: 'Purchase Order diterima' },
  { id: 6, name: 'Pengiriman', hint: 'Barang sedang dikirim' },
  { id: 7, name: 'Selesai', hint: 'Deal tuntas' },
];

export const SEED_DEALS = [
  { buyer_name: 'PT Makassar Spice Co', country: 'Malaysia', commodity: 'Pala', stage: 1, contact_method: 'wa' as const, harga_nego: '', itpc_notes: '' },
  { buyer_name: 'Hanoi Agro Trading', country: 'Vietnam', commodity: 'Kopi Arabika', stage: 2, contact_method: 'email' as const, harga_nego: 'USD 4.200/ton', itpc_notes: '' },
  { buyer_name: 'Amsterdam Botanics', country: 'Belanda', commodity: 'Vanili', stage: 2, contact_method: 'email' as const, harga_nego: 'USD 380/kg', itpc_notes: '' },
  { buyer_name: 'GoldenEast Foods Ltd', country: 'Tiongkok', commodity: 'CPO', stage: 3, contact_method: 'email' as const, harga_nego: 'USD 890/ton', itpc_notes: 'ITPC Beijing: reputasi baik' },
  { buyer_name: 'Tokyo Natural Import', country: 'Jepang', commodity: 'Kakao Fermentasi', stage: 4, contact_method: 'email' as const, harga_nego: 'USD 2.800/ton', itpc_notes: 'ITPC Osaka: sertifikat halal diperlukan' },
  { buyer_name: 'Seoul Fresh Co', country: 'Korea Selatan', commodity: 'Kelapa Muda', stage: 5, contact_method: 'wa' as const, harga_nego: 'USD 0,45/biji', itpc_notes: '' },
  { buyer_name: 'Dalian Sea Products', country: 'Tiongkok', commodity: 'Udang Vannamei', stage: 6, contact_method: 'email' as const, harga_nego: 'USD 7.200/ton', itpc_notes: 'ITPC Shanghai: dokumen karantina beres' },
  { buyer_name: 'Riyadh Agrifoods', country: 'Arab Saudi', commodity: 'Beras Premium', stage: 7, contact_method: 'wa' as const, harga_nego: 'USD 520/ton', itpc_notes: 'Deal selesai, pembayaran diterima' },
];
