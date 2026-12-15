// Konfigurasi kredensial Supabase
const SUPABASE_URL = 'https://hjtcvavnyifkecglfbyy.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_cXz7i8OJc-X0MzZsAcH4yg_Sh4TxWs7';

const LOGO_PATH = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAQCAwMDAgQDAwMEBAQEBQkGBQUFBQsICAYJDQsNDQ0LDAwOEBQRDg8TDwwMEhgSExUWFxcXDhEZGxkWGhQWFxb/2wBDAQQEBAUFBQoGBgoWDwwPFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhb/wAARCAGQAZADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD7WooorwzsCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAoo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nUH8zX39WuJ+JGeH+FhRRRXMbhRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAVQ8UaLpniLw7e6FrNstzYahC0NxEe6nuPQg4IPYgVfooA+QfAPwT8U+A/2rPDkUlncX2hxX7XNtqscZMZiVGOJSPuOOAQep6Zr6+oz1Hr1oq51HO1yIwUdgoooqCwooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/2Q==';
const DP_AMOUNT = 50000;
const BANK_NAME = 'Bank BCA';
const BANK_ACCOUNT = '8820192834';
const BANK_OWNER = 'Cafe Sip Society';

const LS_TABLES_KEY = 'sip_society_tables_v1';
const LS_RESERVATIONS_KEY = 'sip_society_reservations_v1';
const LS_MY_CODES_KEY = 'sip_society_my_codes_v1';
const LS_ADMIN_AUTH_KEY = 'sip_society_admin_auth_v1';
const LS_ADMIN_SAVED_USER_KEY = 'sip_society_admin_user_v1';

const STATUS = {
  MENUNGGU_KONFIRMASI: 'Menunggu Konfirmasi',
  MENUNGGU_DP: 'Menunggu Pembayaran DP',
  VERIFIKASI_DP: 'Verifikasi DP',
  DP_TERVERIFIKASI: 'DP Terverifikasi',
  CHECKED_IN: 'Checked-in',
  SELESAI: 'Selesai',
  DITOLAK: 'Ditolak',
};

const BLOCKING_STATUSES = new Set([
  STATUS.MENUNGGU_KONFIRMASI,
  STATUS.MENUNGGU_DP,
  STATUS.VERIFIKASI_DP,
  STATUS.DP_TERVERIFIKASI,
  STATUS.CHECKED_IN,
]);

let db = null;
let realtimeChannel = null;
let isSupabaseMode = false;
let fallbackReason = '';

const state = {
  route: 'booking',
  isAdminAuthenticated:
    localStorage.getItem(LS_ADMIN_AUTH_KEY) === 'true' ||
    sessionStorage.getItem(LS_ADMIN_AUTH_KEY) === 'true',
  loading: true,
  tables: [],
  reservations: [],
  filter: {
    date: getTodayStr(),
    startTime: getDefaultStartTime(),
    duration: 2,
    guests: 2,
  },
  selectedTableId: null,
  statusSearchCode: '',
  activeReservationCode: '',
  pendingUploadBase64: '',
  pendingUploadMeta: '',
  isUploadingDP: false,
  adminTab: 'monitor',
  adminStatusFilter: 'ALL',
  adminDateFilter: 'ALL',
  adminSearch: '',
  isSubmittingBooking: false,
};

function getTodayStr() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDefaultStartTime() {
  const hour = new Date().getHours();
  const clamped = Math.min(21, Math.max(10, hour + 1));
  return `${String(clamped).padStart(2, '0')}:00`;
}

function timeToMinutes(timeStr) {
  if (!timeStr || !timeStr.includes(':')) return 0;
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + (m || 0);
}

function minutesToTime(mins) {
  const h = Math.floor(mins / 60) % 24;
  const m = mins % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function formatDurationHMS(totalSeconds) {
  const absSec = Math.max(0, Math.floor(Math.abs(totalSeconds)));
  const h = Math.floor(absSec / 3600);
  const m = Math.floor((absSec % 3600) / 60);
  const s = absSec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatDateIndo(dateStr) {
  if (!dateStr) return '-';
  try {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString('id-ID', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function generateBookingCode(dateStr) {
  const compactDate = (dateStr || getTodayStr()).replace(/-/g, '');
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `RSV-${compactDate}-${suffix}`;
}

function getCheckInMetrics(res) {
  if (!res || res.status !== STATUS.CHECKED_IN || !res.checked_in_at) {
    return { elapsedSec: 0, allowedSec: 0, remainingSec: 0, isOvertime: false, progressPct: 0 };
  }
  const elapsedSec = Math.max(0, Math.floor((Date.now() - Number(res.checked_in_at)) / 1000));
  const allowedSec = (Number(res.duration) || 1) * 3600;
  const remainingSec = allowedSec - elapsedSec;
  const isOvertime = remainingSec < 0;
  const progressPct = Math.min(100, Math.round((elapsedSec / allowedSec) * 100));
  return { elapsedSec, allowedSec, remainingSec, isOvertime, progressPct };
}

// Data awal untuk mode penyimpanan lokal (saat offline / tanpa koneksi Supabase)
function createSampleReceiptBase64() {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 300;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, 480, 300);
  ctx.fillStyle = '#0F4C81';
  ctx.fillRect(0, 0, 480, 58);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('BUKTI TRANSFER m-BCA', 24, 36);
  ctx.fillStyle = '#1E293B';
  ctx.font = '16px monospace';
  ctx.fillText('Tanggal   : ' + getTodayStr() + ' 11:24 WIB', 24, 98);
  ctx.fillText('Rek Tujuan: 8820192834 (Cafe Sip Society)', 24, 130);
  ctx.fillText('Nominal   : Rp 50.000', 24, 162);
  ctx.fillText('Berita    : DP Meja Cafe Sip Society', 24, 194);
  ctx.fillStyle = '#10B981';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('STATUS: BERHASIL', 24, 246);
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.strokeRect(4, 4, 472, 292);
  return canvas.toDataURL('image/jpeg', 0.75);
}

function getSeedTables() {
  return [
    { id: 'T-IN-01', name: 'Meja I-01', zone: 'Indoor AC', capacity: 2, shape: 'square', active: true },
    { id: 'T-IN-02', name: 'Meja I-02', zone: 'Indoor AC', capacity: 2, shape: 'square', active: true },
    { id: 'T-IN-03', name: 'Meja I-03', zone: 'Indoor AC', capacity: 4, shape: 'rectangle', active: true },
    { id: 'T-IN-04', name: 'Meja I-04', zone: 'Indoor AC', capacity: 4, shape: 'rectangle', active: true },
    { id: 'T-IN-05', name: 'Meja I-05', zone: 'Indoor AC', capacity: 6, shape: 'round', active: true },
    { id: 'T-OUT-01', name: 'Meja O-01', zone: 'Outdoor Terrace', capacity: 2, shape: 'square', active: true },
    { id: 'T-OUT-02', name: 'Meja O-02', zone: 'Outdoor Terrace', capacity: 4, shape: 'rectangle', active: true },
    { id: 'T-OUT-03', name: 'Meja O-03', zone: 'Outdoor Terrace', capacity: 4, shape: 'rectangle', active: true },
    { id: 'T-OUT-04', name: 'Meja O-04', zone: 'Outdoor Terrace', capacity: 6, shape: 'round', active: true },
    { id: 'T-OUT-05', name: 'Meja O-05', zone: 'Outdoor Terrace', capacity: 8, shape: 'round', active: true },
  ];
}

function getSeedReservations() {
  const today = getTodayStr();
  const compact = today.replace(/-/g, '');
  const now = Date.now();
  const defStart = getDefaultStartTime();
  const defHour = Number(defStart.split(':')[0]);
  const prevHourStr = `${String(Math.max(10, defHour - 1)).padStart(2, '0')}:00`;
  const prev2HourStr = `${String(Math.max(10, defHour - 2)).padStart(2, '0')}:00`;

  return [
    {
      code: `RSV-${compact}-LIVE1`,
      customer_name: 'Nadia Kusuma',
      whatsapp: '081234567890',
      notes: 'Dekat colokan listrik untuk kerja remote',
      table_id: 'T-IN-03',
      date: today,
      start_time: prevHourStr,
      duration: 2,
      guests: 3,
      status: STATUS.CHECKED_IN,
      proof_image: createSampleReceiptBase64(),
      checked_in_at: now - 38 * 60 * 1000,
      created_at: new Date(now - 7200000).toISOString(),
    },
    {
      code: `RSV-${compact}-OVT02`,
      customer_name: 'Bima Pratama',
      whatsapp: '081398765432',
      notes: 'Meeting tim kreatif',
      table_id: 'T-OUT-04',
      date: today,
      start_time: prev2HourStr,
      duration: 1,
      guests: 5,
      status: STATUS.CHECKED_IN,
      proof_image: createSampleReceiptBase64(),
      checked_in_at: now - 74 * 60 * 1000,
      created_at: new Date(now - 9800000).toISOString(),
    },
    {
      code: `RSV-${compact}-DP003`,
      customer_name: 'Clara Wijaya',
      whatsapp: '085611223344',
      notes: 'Ulang tahun kecil, mohon area tenang',
      table_id: 'T-IN-05',
      date: today,
      start_time: defStart,
      duration: 2,
      guests: 5,
      status: STATUS.MENUNGGU_DP,
      proof_image: '',
      checked_in_at: null,
      created_at: new Date(now - 1800000).toISOString(),
    },
    {
      code: `RSV-${compact}-VER04`,
      customer_name: 'Rafi Ramadhan',
      whatsapp: '082144556677',
      notes: 'Outdoor smoking area',
      table_id: 'T-OUT-02',
      date: today,
      start_time: defStart,
      duration: 2,
      guests: 4,
      status: STATUS.VERIFIKASI_DP,
      proof_image: createSampleReceiptBase64(),
      checked_in_at: null,
      created_at: new Date(now - 1200000).toISOString(),
    },
    {
      code: `RSV-${compact}-NEW05`,
      customer_name: 'Sinta Maharani',
      whatsapp: '087899001122',
      notes: 'Mohon meja yang tidak terkena matahari langsung',
      table_id: 'T-OUT-01',
      date: today,
      start_time: defStart,
      duration: 1,
      guests: 2,
      status: STATUS.MENUNGGU_KONFIRMASI,
      proof_image: '',
      checked_in_at: null,
      created_at: new Date(now - 400000).toISOString(),
    },
  ];
}

function ensureLocalSeed() {
  if (!localStorage.getItem(LS_TABLES_KEY)) {
    localStorage.setItem(LS_TABLES_KEY, JSON.stringify(getSeedTables()));
  }
  if (!localStorage.getItem(LS_RESERVATIONS_KEY)) {
    localStorage.setItem(LS_RESERVATIONS_KEY, JSON.stringify(getSeedReservations()));
  }
}

function resetLocalData() {
  localStorage.setItem(LS_TABLES_KEY, JSON.stringify(getSeedTables()));
  localStorage.setItem(LS_RESERVATIONS_KEY, JSON.stringify(getSeedReservations()));
  fetchAllData();
  showToast('Data penyimpanan lokal berhasil direset ke kondisi awal.', 'success');
}

// Koneksi Supabase + fallback localStorage
function isPlaceholderCredentials() {
  return (
    !SUPABASE_URL ||
    !SUPABASE_ANON_KEY ||
    SUPABASE_URL.includes('GANTI_DENGAN_PROJECT_URL_ANDA') ||
    SUPABASE_ANON_KEY.includes('GANTI_DENGAN_ANON_KEY_ANDA') ||
    !SUPABASE_URL.startsWith('http')
  );
}

function activateFallbackMode(reason) {
  isSupabaseMode = false;
  fallbackReason = reason || 'Kredensial Supabase belum diisi.';
  db = null;
  if (realtimeChannel) {
    try { realtimeChannel.unsubscribe(); } catch {}
    realtimeChannel = null;
  }
  ensureLocalSeed();
  const banner = document.getElementById('offline-banner');
  const reasonEl = document.getElementById('offline-banner-reason');
  if (banner && reasonEl) {
    reasonEl.textContent = fallbackReason;
    banner.classList.remove('hidden');
  }
}

async function initBackend() {
  if (isPlaceholderCredentials() || !window.supabase) {
    activateFallbackMode('Kredensial Supabase belum dikonfigurasi. Menggunakan penyimpanan localStorage.');
    await fetchAllData();
    return;
  }

  try {
    const cleanSupabaseUrl = SUPABASE_URL.trim().replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
    db = window.supabase.createClient(cleanSupabaseUrl, SUPABASE_ANON_KEY.trim());
    const { data: testTables, error } = await db.from('tables').select('*').order('id', { ascending: true });
    if (error) throw error;

    isSupabaseMode = true;
    document.getElementById('offline-banner')?.classList.add('hidden');

    state.tables = testTables || [];
    await fetchReservationsOnly();
    state.loading = false;
    renderApp();

    realtimeChannel = db
      .channel('sip-society-live')
      .on('postgres_changes', { event: '*', schema: 'public' }, () => {
        fetchAllData();
      })
      .subscribe();
  } catch (err) {
    console.warn('Koneksi Supabase gagal, beralih ke penyimpanan lokal:', err);
    activateFallbackMode('Gagal terhubung ke Supabase (' + (err?.message || 'cek URL/Key/RLS') + '). Beralih ke Penyimpanan Lokal.');
    await fetchAllData();
  }
}

async function fetchReservationsOnly() {
  if (!isSupabaseMode || !db) return;
  const { data, error } = await db
    .from('reservations')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  state.reservations = data || [];
}

async function fetchAllData() {
  try {
    if (isSupabaseMode && db) {
      const [tRes, rRes] = await Promise.all([
        db.from('tables').select('*').order('id', { ascending: true }),
        db.from('reservations').select('*').order('created_at', { ascending: false }),
      ]);
      if (tRes.error) throw tRes.error;
      if (rRes.error) throw rRes.error;
      state.tables = tRes.data || [];
      state.reservations = rRes.data || [];
    } else {
      ensureLocalSeed();
      state.tables = JSON.parse(localStorage.getItem(LS_TABLES_KEY) || '[]');
      state.reservations = JSON.parse(localStorage.getItem(LS_RESERVATIONS_KEY) || '[]');
    }
  } catch (err) {
    console.error('fetchAllData error:', err);
    if (isSupabaseMode) {
      activateFallbackMode('Koneksi Supabase terputus. Beralih ke Penyimpanan Lokal.');
      state.tables = JSON.parse(localStorage.getItem(LS_TABLES_KEY) || '[]');
      state.reservations = JSON.parse(localStorage.getItem(LS_RESERVATIONS_KEY) || '[]');
    }
  } finally {
    state.loading = false;
    renderApp();
  }
}

window.addEventListener('storage', (e) => {
  if (!isSupabaseMode && (e.key === LS_TABLES_KEY || e.key === LS_RESERVATIONS_KEY)) {
    fetchAllData();
  }
});

function formatSupabaseError(err, fallbackMsg) {
  if (err && (err.code === '42501' || (err.message || '').toLowerCase().includes('row-level security'))) {
    return 'Akses ditolak oleh RLS Supabase (42501). Jalankan isi file setup_supabase.sql di Supabase SQL Editor untuk mengaktifkan policy publik.';
  }
  return (err && err.message) ? err.message : (fallbackMsg || 'Terjadi kesalahan');
}

async function dbInsertReservation(payload) {
  if (isSupabaseMode && db) {
    const { error } = await db.from('reservations').insert([payload]);
    if (error) throw new Error(formatSupabaseError(error, 'Gagal menyimpan reservasi'));
    await fetchAllData();
  } else {
    const list = JSON.parse(localStorage.getItem(LS_RESERVATIONS_KEY) || '[]');
    list.unshift(payload);
    localStorage.setItem(LS_RESERVATIONS_KEY, JSON.stringify(list));
    await fetchAllData();
  }
  saveMyCode(payload.code);
}

async function dbUpdateReservation(code, updates) {
  if (isSupabaseMode && db) {
    const { error } = await db.from('reservations').update(updates).eq('code', code);
    if (error) throw new Error(formatSupabaseError(error, 'Gagal memperbarui reservasi'));
    await fetchAllData();
  } else {
    const list = JSON.parse(localStorage.getItem(LS_RESERVATIONS_KEY) || '[]');
    const idx = list.findIndex((r) => r.code === code);
    if (idx === -1) throw new Error('Reservasi tidak ditemukan.');
    list[idx] = { ...list[idx], ...updates };
    localStorage.setItem(LS_RESERVATIONS_KEY, JSON.stringify(list));
    await fetchAllData();
  }
}

async function dbInsertTable(tableObj) {
  if (isSupabaseMode && db) {
    const { error } = await db.from('tables').insert([tableObj]);
    if (error) throw new Error(formatSupabaseError(error, 'Gagal menambah meja'));
    await fetchAllData();
  } else {
    const list = JSON.parse(localStorage.getItem(LS_TABLES_KEY) || '[]');
    list.push(tableObj);
    localStorage.setItem(LS_TABLES_KEY, JSON.stringify(list));
    await fetchAllData();
  }
}

async function dbUpdateTable(id, updates) {
  if (isSupabaseMode && db) {
    const { error } = await db.from('tables').update(updates).eq('id', id);
    if (error) throw new Error(formatSupabaseError(error, 'Gagal mengubah status meja'));
    await fetchAllData();
  } else {
    const list = JSON.parse(localStorage.getItem(LS_TABLES_KEY) || '[]');
    const idx = list.findIndex((t) => t.id === id);
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...updates };
      localStorage.setItem(LS_TABLES_KEY, JSON.stringify(list));
    }
    await fetchAllData();
  }
}

async function dbDeleteTable(id) {
  const hasBlocking = state.reservations.some(
    (r) => r.table_id === id && BLOCKING_STATUSES.has(r.status)
  );
  if (hasBlocking) {
    throw new Error('Meja masih memiliki reservasi aktif. Selesaikan atau tolak reservasi terlebih dahulu.');
  }

  if (isSupabaseMode && db) {
    const { error } = await db.from('tables').delete().eq('id', id);
    if (error) throw new Error(formatSupabaseError(error, 'Gagal menghapus meja'));
    await fetchAllData();
  } else {
    const list = JSON.parse(localStorage.getItem(LS_TABLES_KEY) || '[]');
    const filtered = list.filter((t) => t.id !== id);
    localStorage.setItem(LS_TABLES_KEY, JSON.stringify(filtered));
    await fetchAllData();
  }
}

function saveMyCode(code) {
  try {
    const existing = JSON.parse(localStorage.getItem(LS_MY_CODES_KEY) || '[]');
    const next = [code, ...existing.filter((c) => c !== code)].slice(0, 5);
    localStorage.setItem(LS_MY_CODES_KEY, JSON.stringify(next));
  } catch {}
}

function getMyCodes() {
  try {
    return JSON.parse(localStorage.getItem(LS_MY_CODES_KEY) || '[]');
  } catch {
    return [];
  }
}

// Cek ketersediaan meja & bentrok jam reservasi
function findOverlappingReservation(tableId, date, startTime, duration) {
  const qStart = timeToMinutes(startTime);
  const qEnd = qStart + Number(duration) * 60;

  const matches = state.reservations.filter((r) => {
    if (r.table_id !== tableId) return false;
    if (r.date !== date) return false;
    if (!BLOCKING_STATUSES.has(r.status)) return false;

    const rStart = timeToMinutes(r.start_time);
    const rEnd = rStart + Number(r.duration) * 60;
    const timeOverlap = rStart < qEnd && rEnd > qStart;

    if (r.status === STATUS.CHECKED_IN && date === getTodayStr()) {
      return timeOverlap || true;
    }
    return timeOverlap;
  });

  if (matches.length === 0) return null;
  const priority = {
    [STATUS.CHECKED_IN]: 1,
    [STATUS.DP_TERVERIFIKASI]: 2,
    [STATUS.VERIFIKASI_DP]: 3,
    [STATUS.MENUNGGU_DP]: 4,
    [STATUS.MENUNGGU_KONFIRMASI]: 5,
  };
  matches.sort((a, b) => (priority[a.status] || 99) - (priority[b.status] || 99));
  return matches[0];
}

function getTableFloorState(table) {
  if (!table.active) {
    return {
      code: 'INACTIVE',
      label: 'Nonaktif',
      clickable: false,
      colorClass: 'border-gray-300 bg-gray-100/90 text-gray-500 opacity-75 cursor-not-allowed',
      badgeClass: 'bg-gray-200 text-gray-600',
      chairClass: 'bg-gray-300 border-gray-400',
      tableBodyClass: 'bg-gray-200 border-gray-400 text-gray-500',
      reservation: null,
    };
  }

  const overlap = findOverlappingReservation(
    table.id,
    state.filter.date,
    state.filter.startTime,
    state.filter.duration
  );

  if (overlap) {
    if (overlap.status === STATUS.CHECKED_IN) {
      return {
        code: 'CHECKED_IN',
        label: 'Checked-in',
        clickable: false,
        colorClass: 'border-red-300 bg-red-50/90 text-red-900 cursor-not-allowed',
        badgeClass: 'bg-red-500 text-white',
        chairClass: 'bg-red-200 border-red-400',
        tableBodyClass: 'bg-red-100 border-red-500 text-red-900',
        reservation: overlap,
      };
    }

    if (overlap.status === STATUS.DP_TERVERIFIKASI) {
      return {
        code: 'OCCUPIED',
        label: 'Terisi',
        clickable: false,
        colorClass: 'border-red-300 bg-red-50/80 text-red-900 cursor-not-allowed',
        badgeClass: 'bg-red-500 text-white',
        chairClass: 'bg-red-200 border-red-400',
        tableBodyClass: 'bg-red-100 border-red-400 text-red-900',
        reservation: overlap,
      };
    }

    return {
      code: 'PENDING',
      label: overlap.status === STATUS.MENUNGGU_KONFIRMASI ? 'Menunggu Konfirmasi' : overlap.status,
      clickable: false,
      colorClass: 'border-amber-300 bg-amber-50/90 text-amber-950 cursor-not-allowed',
      badgeClass: 'bg-amber-500 text-white',
      chairClass: 'bg-amber-200 border-amber-400',
      tableBodyClass: 'bg-amber-100 border-amber-500 text-amber-950',
      reservation: overlap,
    };
  }

  if (Number(table.capacity) < Number(state.filter.guests)) {
    return {
      code: 'LOW_CAPACITY',
      label: 'Kapasitas Kurang',
      clickable: false,
      colorClass: 'border-gray-300 bg-gray-100/80 text-gray-500 opacity-80 cursor-not-allowed',
      badgeClass: 'bg-gray-200 text-gray-600',
      chairClass: 'bg-gray-300 border-gray-400',
      tableBodyClass: 'bg-gray-200 border-gray-300 text-gray-500',
      reservation: null,
    };
  }

  if (state.selectedTableId === table.id) {
    return {
      code: 'SELECTED',
      label: 'Dipilih',
      clickable: true,
      colorClass: 'border-amber-500 bg-amber-50 text-amber-950 ring-2 ring-amber-400/60 cursor-pointer table-card-available',
      badgeClass: 'bg-amber-500 text-white',
      chairClass: 'bg-amber-300 border-amber-500',
      tableBodyClass: 'bg-amber-100 border-amber-600 text-amber-950',
      reservation: null,
    };
  }

  return {
    code: 'AVAILABLE',
    label: 'Tersedia',
    clickable: true,
    colorClass: 'border-emerald-300 bg-white hover:border-emerald-500 text-coffee-espresso cursor-pointer table-card-available',
    badgeClass: 'bg-emerald-500 text-white',
    chairClass: 'bg-emerald-100 border-emerald-400',
    tableBodyClass: 'bg-emerald-50 border-emerald-500 text-emerald-950',
    reservation: null,
  };
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const palette = {
    success: {
      bg: 'bg-emerald-950 text-emerald-50 border-emerald-700',
      icon: 'check-circle-2',
      iconColor: 'text-emerald-400',
    },
    error: {
      bg: 'bg-red-950 text-red-50 border-red-700',
      icon: 'alert-circle',
      iconColor: 'text-red-400',
    },
    warning: {
      bg: 'bg-amber-950 text-amber-50 border-amber-700',
      icon: 'alert-triangle',
      iconColor: 'text-amber-400',
    },
    info: {
      bg: 'bg-coffee-espresso text-amber-50 border-amber-900',
      icon: 'info',
      iconColor: 'text-amber-400',
    },
  }[type] || {
    bg: 'bg-coffee-espresso text-amber-50 border-amber-900',
    icon: 'info',
    iconColor: 'text-amber-400',
  };

  const toast = document.createElement('div');
  toast.className = `pointer-events-auto toast-enter flex items-start gap-3 px-4 py-3 rounded-xl border shadow-xl ${palette.bg}`;
  toast.innerHTML = `
    <i data-lucide="${palette.icon}" class="w-5 h-5 shrink-0 mt-0.5 ${palette.iconColor}"></i>
    <p class="text-sm font-medium leading-snug flex-1">${escapeHtml(message)}</p>
    <button onclick="this.parentElement.remove()" class="opacity-70 hover:opacity-100 cursor-pointer">
      <i data-lucide="x" class="w-4 h-4"></i>
    </button>
  `;

  container.appendChild(toast);
  if (window.lucide) lucide.createIcons({ nodes: [toast] });

  setTimeout(() => {
    toast.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    setTimeout(() => toast.remove(), 220);
  }, 3600);
}

async function copyText(text, successMsg = 'Berhasil disalin!') {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg, 'success');
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(successMsg, 'success');
  }
}

// Ilustrasi visual bentuk meja dan kursi
function renderTableIllustration(table, chairClass, tableBodyClass) {
  const cap = Number(table.capacity) || 2;
  const shape = table.shape || 'rectangle';

  if (shape === 'square') {
    return `
      <div class="flex flex-col items-center justify-center py-1.5 sm:py-2 scale-[0.86] sm:scale-100 origin-center">
        <div class="w-7 h-2.5 rounded-t-md border ${chairClass} mb-1"></div>
        <div class="flex items-center gap-1.5">
          ${cap > 2 ? `<div class="w-2.5 h-7 rounded-l-md border ${chairClass}"></div>` : ''}
          <div class="w-14 h-12 rounded-lg border-2 ${tableBodyClass} flex items-center justify-center shadow-inner">
            <span class="text-xs font-bold">${cap}P</span>
          </div>
          ${cap > 3 ? `<div class="w-2.5 h-7 rounded-r-md border ${chairClass}"></div>` : ''}
        </div>
        <div class="w-7 h-2.5 rounded-b-md border ${chairClass} mt-1"></div>
      </div>
    `;
  }

  if (shape === 'round') {
    const seatCount = Math.min(8, Math.max(4, cap));
    let seatsHtml = '';
    for (let i = 0; i < seatCount; i++) {
      const angle = (i / seatCount) * Math.PI * 2 - Math.PI / 2;
      const rx = 38;
      const ry = 34;
      const x = Math.round(50 + Math.cos(angle) * rx);
      const y = Math.round(50 + Math.sin(angle) * ry);
      seatsHtml += `<div class="absolute w-3.5 h-3.5 rounded-full border ${chairClass} -translate-x-1/2 -translate-y-1/2" style="left:${x}%; top:${y}%"></div>`;
    }
    return `
      <div class="relative w-24 h-20 sm:w-28 sm:h-24 mx-auto flex items-center justify-center scale-[0.88] sm:scale-100 origin-center">
        ${seatsHtml}
        <div class="w-14 h-14 rounded-full border-2 ${tableBodyClass} flex items-center justify-center shadow-inner z-10">
          <span class="text-xs font-bold">${cap}P</span>
        </div>
      </div>
    `;
  }

  const topBottomPairs = Math.max(2, Math.ceil(Math.min(cap, 6) / 2));
  const topChairs = Array(topBottomPairs)
    .fill(`<div class="w-5 h-2.5 rounded-t-md border ${chairClass}"></div>`)
    .join('');
  const bottomChairs = Array(topBottomPairs)
    .fill(`<div class="w-5 h-2.5 rounded-b-md border ${chairClass}"></div>`)
    .join('');

  return `
    <div class="flex flex-col items-center justify-center py-1.5 sm:py-2 scale-[0.86] sm:scale-100 origin-center">
      <div class="flex items-center justify-center gap-2 mb-1">${topChairs}</div>
      <div class="flex items-center gap-1.5">
        ${cap >= 6 ? `<div class="w-2.5 h-6 rounded-l-md border ${chairClass}"></div>` : ''}
        <div class="w-20 h-11 rounded-lg border-2 ${tableBodyClass} flex items-center justify-center shadow-inner">
          <span class="text-xs font-bold">${cap}P</span>
        </div>
        ${cap >= 7 ? `<div class="w-2.5 h-6 rounded-r-md border ${chairClass}"></div>` : ''}
      </div>
      <div class="flex items-center justify-center gap-2 mt-1">${bottomChairs}</div>
    </div>
  `;
}

function generateDeterministicQRSvg(seedStr, darkColor = '#291509', lightColor = '#FFFFFF') {
  if (typeof window.qrcode === 'function') {
    try {
      const qr = window.qrcode(0, 'M');
      qr.addData(String(seedStr));
      qr.make();
      const count = qr.getModuleCount();
      const pad = 2;
      const total = count + pad * 2;
      let rects = '';
      for (let r = 0; r < count; r++) {
        for (let c = 0; c < count; c++) {
          if (qr.isDark(r, c)) {
            rects += `<rect x="${c + pad}" y="${r + pad}" width="1" height="1" fill="${darkColor}" />`;
          }
        }
      }
      return `
        <svg viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges" class="w-full h-full rounded-lg" style="background:${lightColor}">
          ${rects}
        </svg>
      `;
    } catch (err) {
      console.warn('QR generator fallback:', err);
    }
  }

  const size = 21;
  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinder = (r, c) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= size - 7;
    const inBottomLeft = r >= size - 7 && c < 7;
    if (!inTopLeft && !inTopRight && !inBottomLeft) return null;

    const lr = r >= size - 7 ? r - (size - 7) : r;
    const lc = c >= size - 7 ? c - (size - 7) : c;
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  let rects = '';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const finder = isFinder(r, c);
      let filled = false;
      if (finder !== null) {
        filled = finder;
      } else if (r === 7 || c === 7) {
        filled = false;
      } else {
        const v = Math.imul(hash ^ (r * 31 + c * 17), 2654435761) >>> 0;
        filled = (v & 3) !== 0 && ((v >> 2) % 2 === 0);
      }
      if (filled) {
        rects += `<rect x="${c}" y="${r}" width="1" height="1" fill="${darkColor}" />`;
      }
    }
  }

  return `
    <svg viewBox="0 0 ${size} ${size}" class="w-full h-full rounded-lg" style="background:${lightColor}">
      ${rects}
    </svg>
  `;
}

function downloadTicketQR(code) {
  if (typeof window.qrcode !== 'function') {
    showToast('Generator QR belum siap, silakan muat ulang halaman.', 'warning');
    return;
  }
  const qr = window.qrcode(0, 'M');
  qr.addData(String(code));
  qr.make();
  const count = qr.getModuleCount();
  const cellSize = 12;
  const pad = 28;
  const qrPx = count * cellSize;
  const canvas = document.createElement('canvas');
  canvas.width = qrPx + pad * 2;
  canvas.height = qrPx + pad * 2 + 44;

  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#111827';
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (qr.isDark(r, c)) {
        ctx.fillRect(pad + c * cellSize, pad + r * cellSize, cellSize, cellSize);
      }
    }
  }

  ctx.fillStyle = '#451A03';
  ctx.font = 'bold 16px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(code, canvas.width / 2, qrPx + pad + 26);

  ctx.fillStyle = '#78716C';
  ctx.font = '12px sans-serif';
  ctx.fillText('Cafe Sip Society — Tiket Check-in', canvas.width / 2, qrPx + pad + 44);

  const link = document.createElement('a');
  link.download = `QR-${code}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('Gambar QR Tiket berhasil diunduh.', 'success');
}

// Navigasi & render halaman utama
function navigate(route, extra = {}) {
  state.route = route;
  if (extra.code) {
    state.statusSearchCode = extra.code;
    state.activeReservationCode = extra.code;
    state.pendingUploadBase64 = '';
    state.pendingUploadMeta = '';
  }
  if (route === 'staff_login' && state.isAdminAuthenticated) {
    state.route = 'admin';
  }
  if (route === 'admin' && !state.isAdminAuthenticated) {
    state.route = 'staff_login';
  }
  closeModal();
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderApp() {
  const app = document.getElementById('app');
  if (!app) return;

  if (state.route === 'staff_login') {
    app.innerHTML = renderStaffLoginView();
  } else if (state.route === 'admin') {
    app.innerHTML = renderAdminView();
  } else {
    app.innerHTML = `
      ${renderPublicHeader()}
      <main class="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
        ${state.route === 'status' ? renderCustomerStatusView() : renderCustomerFloorPlanView()}
      </main>
      ${renderPublicFooter()}
    `;
  }

  if (window.lucide) {
    lucide.createIcons();
  }
}

function renderPublicHeader() {
  const isBooking = state.route === 'booking';
  const isStatus = state.route === 'status';

  return `
    <header class="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-coffee-border shadow-sm">
      <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-0 sm:h-[72px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-4">
        <div class="flex items-center justify-between gap-2">
          <button onclick="navigate('booking')" class="flex items-center gap-2.5 sm:gap-3 text-left group cursor-pointer min-w-0">
            <img
              src="${LOGO_PATH}"
              alt="Logo Cafe Sip Society"
              class="w-10 h-10 sm:w-11 sm:h-11 rounded-xl object-cover border border-amber-200 shadow-sm group-hover:scale-105 transition-transform bg-[#F2EDD7] shrink-0"
            />
            <div class="min-w-0">
              <h1 class="text-base sm:text-lg font-extrabold tracking-tight text-coffee-espresso leading-tight truncate">
                Cafe Sip Society
              </h1>
              <p class="text-[11px] text-stone-500 font-medium truncate">
                Specialty Coffee &amp; Table Reservation
              </p>
            </div>
          </button>
        </div>

        <nav class="grid grid-cols-2 sm:flex items-center gap-1.5 sm:gap-2 bg-coffee-bg sm:bg-transparent p-1 sm:p-0 rounded-xl border border-coffee-border sm:border-0">
          <button
            onclick="navigate('booking')"
            class="px-2.5 sm:px-4 py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
              isBooking
                ? 'bg-coffee-espresso text-white shadow-sm'
                : 'text-coffee-roast hover:bg-amber-50 hover:text-coffee-espresso'
            }">
            <i data-lucide="layout-grid" class="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"></i>
            <span>1. Reservasi Meja</span>
          </button>
          <button
            onclick="navigate('status')"
            class="px-2.5 sm:px-4 py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
              isStatus
                ? 'bg-coffee-espresso text-white shadow-sm'
                : 'text-coffee-roast hover:bg-amber-50 hover:text-coffee-espresso'
            }">
            <i data-lucide="timer" class="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"></i>
            <span class="sm:hidden">2. Cek Status</span>
            <span class="hidden sm:inline">2. Cek Status &amp; Live Durasi</span>
          </button>
        </nav>
      </div>
    </header>
  `;
}

function renderPublicFooter() {
  return `
    <footer class="mt-auto border-t border-coffee-border bg-white/80">
      <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-5 flex items-center justify-between text-xs text-stone-500">
        <span>© 2026 Cafe Sip Society</span>
        <button
          onclick="navigate('staff_login')"
          class="text-stone-400 hover:text-coffee-espresso transition-colors font-medium cursor-pointer py-1">
          Staff Portal
        </button>
      </div>
    </footer>
  `;
}

// Halaman denah meja pelanggan
function renderCustomerFloorPlanView() {
  const indoorTables = state.tables.filter((t) => t.zone === 'Indoor AC');
  const outdoorTables = state.tables.filter((t) => t.zone === 'Outdoor Terrace');

  const timeOptions = [];
  for (let h = 10; h <= 21; h++) {
    const val = `${String(h).padStart(2, '0')}:00`;
    timeOptions.push(`<option value="${val}" ${state.filter.startTime === val ? 'selected' : ''}>${val} WIB</option>`);
  }

  const guestOptions = [];
  for (let g = 1; g <= 8; g++) {
    guestOptions.push(`<option value="${g}" ${Number(state.filter.guests) === g ? 'selected' : ''}>${g} Orang</option>`);
  }

  return `
    <div class="space-y-4 sm:space-y-6">
      <section class="bg-white rounded-2xl border border-coffee-border p-4 sm:p-6 shadow-sm">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-4 mb-4 sm:mb-5">
          <div>
            <div class="flex items-center justify-between gap-2 flex-wrap mb-2">
              <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] sm:text-xs font-semibold">
                <i data-lucide="calendar-check" class="w-3.5 h-3.5"></i>
                <span>Reservasi Online Tanpa DP di Awal</span>
              </div>
              <div class="flex lg:hidden items-center gap-1.5 text-[11px] font-medium text-stone-500 bg-coffee-bg px-2.5 py-1 rounded-full border border-coffee-border">
                <span class="w-2 h-2 rounded-full ${isSupabaseMode ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}"></span>
                <span>${isSupabaseMode ? 'Live Sync' : 'Lokal'}</span>
              </div>
            </div>
            <h2 class="text-lg sm:text-2xl font-extrabold text-coffee-espresso tracking-tight">
              Pilih Jadwal &amp; Meja Favorit Anda
            </h2>
            <p class="text-xs sm:text-sm text-stone-500 mt-1 leading-relaxed">
              Atur waktu kedatangan untuk melihat ketersediaan meja secara real-time di Zona Indoor AC maupun Outdoor Terrace.
            </p>
          </div>
          <div class="hidden lg:flex items-center gap-2 text-xs font-medium text-stone-500 bg-coffee-bg px-3 py-2 rounded-xl border border-coffee-border shrink-0">
            <span class="w-2 h-2 rounded-full ${isSupabaseMode ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}"></span>
            <span>${isSupabaseMode ? 'Live Sync Supabase Aktif' : 'Mode Lokal'}</span>
          </div>
        </div>

        <form onsubmit="handleFilterSubmit(event)" class="grid grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-3.5">
          <div class="col-span-2 lg:col-span-1">
            <label class="block text-xs font-semibold text-coffee-roast mb-1">Tanggal</label>
            <input
              id="filter-date"
              type="date"
              value="${escapeHtml(state.filter.date)}"
              min="${getTodayStr()}"
              required
              class="w-full px-3 sm:px-3.5 py-2.5 rounded-xl border border-coffee-border bg-coffee-bg/60 text-base sm:text-sm font-medium text-coffee-espresso focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label class="block text-xs font-semibold text-coffee-roast mb-1">Jam Mulai</label>
            <select
              id="filter-start"
              class="w-full px-3 sm:px-3.5 py-2.5 rounded-xl border border-coffee-border bg-coffee-bg/60 text-base sm:text-sm font-medium text-coffee-espresso focus:outline-none focus:ring-2 focus:ring-amber-500">
              ${timeOptions.join('')}
            </select>
          </div>

          <div>
            <label class="block text-xs font-semibold text-coffee-roast mb-1">Durasi</label>
            <select
              id="filter-duration"
              class="w-full px-3 sm:px-3.5 py-2.5 rounded-xl border border-coffee-border bg-coffee-bg/60 text-base sm:text-sm font-medium text-coffee-espresso focus:outline-none focus:ring-2 focus:ring-amber-500">
              <option value="1" ${Number(state.filter.duration) === 1 ? 'selected' : ''}>1 Jam</option>
              <option value="2" ${Number(state.filter.duration) === 2 ? 'selected' : ''}>2 Jam</option>
              <option value="3" ${Number(state.filter.duration) === 3 ? 'selected' : ''}>3 Jam</option>
            </select>
          </div>

          <div>
            <label class="block text-xs font-semibold text-coffee-roast mb-1">Jumlah Tamu</label>
            <select
              id="filter-guests"
              class="w-full px-3 sm:px-3.5 py-2.5 rounded-xl border border-coffee-border bg-coffee-bg/60 text-base sm:text-sm font-medium text-coffee-espresso focus:outline-none focus:ring-2 focus:ring-amber-500">
              ${guestOptions.join('')}
            </select>
          </div>

          <div class="flex items-end">
            <button
              type="submit"
              class="w-full min-h-[44px] py-2.5 px-3 sm:px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer">
              <i data-lucide="search" class="w-4 h-4 shrink-0"></i>
              <span>Cek Meja</span>
            </button>
          </div>
        </form>
      </section>

      <section class="bg-white rounded-2xl border border-coffee-border p-3.5 sm:p-5 shadow-sm space-y-3 sm:space-y-4">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 sm:gap-3">
          <div class="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] sm:text-xs font-semibold">
            <div class="flex items-center gap-1.5">
              <span class="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded bg-[#10B981] inline-block shrink-0"></span>
              <span>Tersedia</span>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded bg-[#F59E0B] inline-block shrink-0"></span>
              <span>Proses / DP</span>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded bg-[#EF4444] inline-block shrink-0"></span>
              <span>Checked-in / Terisi</span>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded bg-[#9CA3AF] inline-block shrink-0"></span>
              <span>Kapasitas Kurang</span>
            </div>
          </div>
          <div class="text-[11px] sm:text-xs text-stone-500 font-medium bg-coffee-bg/70 sm:bg-transparent px-2.5 py-1.5 sm:p-0 rounded-lg">
            Slot: <strong class="text-coffee-espresso">${formatDateIndo(state.filter.date)}</strong> •
            <strong class="text-coffee-espresso">${escapeHtml(state.filter.startTime)}–${minutesToTime(timeToMinutes(state.filter.startTime) + state.filter.duration * 60)} WIB</strong> •
            <strong class="text-coffee-espresso">${state.filter.guests} Tamu</strong>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-1.5 sm:gap-2.5 pt-2.5 sm:pt-3 border-t border-coffee-border">
          <div class="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 px-1.5 sm:px-3 rounded-xl bg-amber-50/70 border border-amber-200/80 text-coffee-espresso text-[9px] sm:text-xs font-bold tracking-wider uppercase text-center">
            <i data-lucide="door-open" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-700 shrink-0"></i>
            <span>PINTU MASUK</span>
          </div>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 px-1.5 sm:px-3 rounded-xl bg-coffee-espresso text-amber-300 text-[9px] sm:text-xs font-bold tracking-wider uppercase shadow-sm text-center">
            <i data-lucide="coffee" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0"></i>
            <span>COFFEE BAR &amp; KASIR</span>
          </div>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 px-1.5 sm:px-3 rounded-xl bg-stone-100 border border-stone-200 text-stone-700 text-[9px] sm:text-xs font-bold tracking-wider uppercase text-center">
            <i data-lucide="map-pin" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-stone-500 shrink-0"></i>
            <span>TOILET &amp; MUSHOLA</span>
          </div>
        </div>
      </section>

      ${state.loading ? renderLoadingSkeleton() : `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <section class="bg-white rounded-2xl border border-coffee-border p-3.5 sm:p-5 shadow-sm flex flex-col">
            <div class="flex items-center justify-between gap-2 pb-3 sm:pb-4 mb-3 sm:mb-4 border-b border-coffee-border">
              <div class="flex items-center gap-2.5 min-w-0">
                <div class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center shrink-0">
                  <i data-lucide="wind" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0">
                  <h3 class="font-bold text-coffee-espresso text-sm sm:text-base truncate">Zona Indoor (AC &amp; Non-Smoking)</h3>
                  <p class="text-[11px] sm:text-xs text-stone-500 truncate">Sejuk, tenang, cocok untuk kerja &amp; diskusi</p>
                </div>
              </div>
              <span class="text-[11px] sm:text-xs font-semibold px-2 sm:px-2.5 py-1 rounded-full bg-stone-100 text-stone-600 shrink-0">
                ${indoorTables.length} Meja
              </span>
            </div>

            <div class="grid grid-cols-2 gap-2.5 sm:gap-4">
              ${indoorTables.length ? indoorTables.map(renderCustomerTableCard).join('') : '<p class="text-sm text-stone-400 col-span-2 py-6 text-center">Belum ada meja di zona ini.</p>'}
            </div>
          </section>

          <section class="bg-white rounded-2xl border border-coffee-border p-3.5 sm:p-5 shadow-sm flex flex-col">
            <div class="flex items-center justify-between gap-2 pb-3 sm:pb-4 mb-3 sm:mb-4 border-b border-coffee-border">
              <div class="flex items-center gap-2.5 min-w-0">
                <div class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center shrink-0">
                  <i data-lucide="sun" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0">
                  <h3 class="font-bold text-coffee-espresso text-sm sm:text-base truncate">Zona Outdoor Terrace (Smoking)</h3>
                  <p class="text-[11px] sm:text-xs text-stone-500 truncate">Teras terbuka semi-garden, santai &amp; lega</p>
                </div>
              </div>
              <span class="text-[11px] sm:text-xs font-semibold px-2 sm:px-2.5 py-1 rounded-full bg-stone-100 text-stone-600 shrink-0">
                ${outdoorTables.length} Meja
              </span>
            </div>

            <div class="grid grid-cols-2 gap-2.5 sm:gap-4">
              ${outdoorTables.length ? outdoorTables.map(renderCustomerTableCard).join('') : '<p class="text-sm text-stone-400 col-span-2 py-6 text-center">Belum ada meja di zona ini.</p>'}
            </div>
          </section>
        </div>
      `}
    </div>
  `;
}

function renderCustomerTableCard(table) {
  const st = getTableFloorState(table);
  const clickAttr = st.clickable ? `onclick="openBookingFormModal('${escapeHtml(table.id)}')"` : '';

  let liveTimerHtml = '';
  if (st.code === 'CHECKED_IN' && st.reservation) {
    const metrics = getCheckInMetrics(st.reservation);
    liveTimerHtml = `
      <div class="mt-1.5 sm:mt-2 pt-1.5 sm:pt-2 border-t border-red-200 flex items-center justify-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-bold text-red-600 font-mono-code">
        <span class="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-red-500 animate-ping shrink-0"></span>
        <span class="truncate"><span class="hidden sm:inline">Berjalan: </span><span data-timer-code="${escapeHtml(st.reservation.code)}" data-timer-type="elapsed">${formatDurationHMS(metrics.elapsedSec)}</span></span>
      </div>
    `;
  } else if (st.reservation) {
    const endT = minutesToTime(timeToMinutes(st.reservation.start_time) + Number(st.reservation.duration) * 60);
    liveTimerHtml = `
      <div class="mt-1.5 sm:mt-2 pt-1.5 sm:pt-2 border-t border-black/10 text-[10px] sm:text-[11px] font-medium opacity-80 text-center truncate">
        ${escapeHtml(st.reservation.start_time)}–${endT} WIB
      </div>
    `;
  }

  return `
    <div
      ${clickAttr}
      class="rounded-xl sm:rounded-2xl border-2 p-2.5 sm:p-3.5 flex flex-col justify-between transition-all min-w-0 ${st.colorClass}">
      <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-2">
        <div class="min-w-0">
          <h4 class="font-bold text-xs sm:text-sm text-coffee-espresso truncate">${escapeHtml(table.name)}</h4>
          <p class="text-[10px] sm:text-[11px] text-stone-500 font-medium truncate">${table.capacity} Kursi</p>
        </div>
        <span class="px-1.5 sm:px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold tracking-wide shrink-0 self-start truncate max-w-full ${st.badgeClass}">
          ${escapeHtml(st.label)}
        </span>
      </div>

      <div class="my-0.5 sm:my-1">
        ${renderTableIllustration(table, st.chairClass, st.tableBodyClass)}
      </div>

      ${liveTimerHtml || `
        <div class="mt-1 pt-1.5 sm:pt-2 border-t border-stone-100 flex items-center justify-between gap-1 text-[10px] sm:text-[11px] font-semibold">
          <span class="text-stone-500 capitalize truncate hidden sm:inline">${table.shape === 'square' ? 'Persegi' : table.shape === 'round' ? 'Bundar' : 'Persegi Panjang'}</span>
          ${st.clickable ? '<span class="text-emerald-600 flex items-center gap-0.5 ml-auto">Pilih Meja <i data-lucide="chevron-right" class="w-3 h-3 sm:w-3.5 sm:h-3.5"></i></span>' : `<span class="text-stone-400 truncate ml-auto">${escapeHtml(st.label)}</span>`}
        </div>
      `}
    </div>
  `;
}

function renderLoadingSkeleton() {
  return `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="h-72 rounded-2xl bg-white border border-coffee-border animate-pulse p-6"></div>
      <div class="h-72 rounded-2xl bg-white border border-coffee-border animate-pulse p-6"></div>
    </div>
  `;
}

function handleFilterSubmit(e) {
  e.preventDefault();
  state.filter.date = document.getElementById('filter-date').value || getTodayStr();
  state.filter.startTime = document.getElementById('filter-start').value;
  state.filter.duration = Number(document.getElementById('filter-duration').value);
  state.filter.guests = Number(document.getElementById('filter-guests').value);
  state.selectedTableId = null;
  renderApp();
  showToast('Ketersediaan meja diperbarui sesuai jadwal pilihan.', 'info');
}

// Modal pengajuan reservasi dan tiket E-Booking
function openBookingFormModal(tableId) {
  const table = state.tables.find((t) => t.id === tableId);
  if (!table) return;

  const st = getTableFloorState(table);
  if (!st.clickable) {
    showToast('Maaf, meja ini tidak tersedia untuk jadwal atau jumlah tamu tersebut.', 'warning');
    return;
  }

  state.selectedTableId = tableId;
  renderApp();

  const endTime = minutesToTime(timeToMinutes(state.filter.startTime) + state.filter.duration * 60);
  const modalRoot = document.getElementById('modal-root');
  modalRoot.classList.remove('hidden');
  modalRoot.innerHTML = `
    <div class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div class="modal-enter bg-white rounded-2xl border border-coffee-border max-w-lg w-full shadow-2xl overflow-hidden my-auto max-h-[92dvh] flex flex-col">
        <div class="bg-coffee-espresso text-white px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between shrink-0">
          <div class="flex items-center gap-2.5 min-w-0">
            <i data-lucide="calendar-check" class="w-5 h-5 text-amber-400 shrink-0"></i>
            <div class="min-w-0">
              <h3 class="font-bold text-sm sm:text-base truncate">Pengajuan Reservasi Meja</h3>
              <p class="text-[11px] sm:text-xs text-amber-200/80 truncate">Lengkapi data diri Anda untuk verifikasi admin</p>
            </div>
          </div>
          <button onclick="closeBookingModal()" class="p-1.5 rounded-lg hover:bg-white/10 text-amber-100 cursor-pointer shrink-0">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <form onsubmit="submitReservationForm(event, '${escapeHtml(table.id)}')" class="p-4 sm:p-6 space-y-3.5 sm:space-y-4 overflow-y-auto">
          <div class="bg-coffee-bg rounded-xl border border-coffee-border p-3.5 sm:p-4 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-stone-500">Ringkasan Terkunci</span>
              <span class="text-[11px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">${escapeHtml(table.zone)}</span>
            </div>
            <div class="grid grid-cols-2 gap-2 sm:gap-2.5 text-xs sm:text-sm pt-1">
              <div>
                <p class="text-[10px] sm:text-[11px] text-stone-500">Meja Dipilih</p>
                <p class="font-bold text-coffee-espresso">${escapeHtml(table.name)} (${table.capacity} Kursi)</p>
              </div>
              <div>
                <p class="text-[10px] sm:text-[11px] text-stone-500">Tanggal</p>
                <p class="font-bold text-coffee-espresso">${formatDateIndo(state.filter.date)}</p>
              </div>
              <div>
                <p class="text-[10px] sm:text-[11px] text-stone-500">Waktu &amp; Durasi</p>
                <p class="font-bold text-coffee-espresso">${escapeHtml(state.filter.startTime)}–${endTime} (${state.filter.duration} Jam)</p>
              </div>
              <div>
                <p class="text-[10px] sm:text-[11px] text-stone-500">Jumlah Tamu</p>
                <p class="font-bold text-coffee-espresso">${state.filter.guests} Orang</p>
              </div>
            </div>
          </div>

          <div class="flex items-start gap-2.5 sm:gap-3 p-3 sm:p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950">
            <i data-lucide="info" class="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 shrink-0 mt-0.5"></i>
            <p class="text-[11px] sm:text-xs leading-relaxed font-medium">
              <strong>Tanpa DP di Awal:</strong> DP <strong>Rp 50.000</strong> baru dibayarkan setelah Admin menyetujui ketersediaan meja. Anda dapat memantau status di menu <em>Cek Status &amp; Live Durasi</em>.
            </p>
          </div>

          <div>
            <label class="block text-xs font-bold text-coffee-roast mb-1">Nama Lengkap <span class="text-red-500">*</span></label>
            <input
              id="res-name"
              type="text"
              required
              placeholder="Contoh: Andi Wijaya"
              class="w-full px-3.5 py-2.5 rounded-xl border border-coffee-border text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-coffee-roast mb-1">Nomor WhatsApp <span class="text-red-500">*</span></label>
            <input
              id="res-wa"
              type="tel"
              required
              placeholder="Contoh: 081234567890"
              class="w-full px-3.5 py-2.5 rounded-xl border border-coffee-border text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-coffee-roast mb-1">Catatan Khusus (Opsional)</label>
            <textarea
              id="res-notes"
              rows="2"
              placeholder="Contoh: Dekat stop kontak, bawa bayi, dll."
              class="w-full px-3.5 py-2.5 rounded-xl border border-coffee-border text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            ></textarea>
          </div>

          <div class="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2 sm:gap-2.5 pt-2">
            <button
              type="button"
              onclick="closeBookingModal()"
              class="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-coffee-border text-sm font-semibold text-stone-600 hover:bg-stone-50 cursor-pointer">
              Batal
            </button>
            <button
              id="btn-submit-booking"
              type="submit"
              class="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold shadow-sm flex items-center justify-center gap-2 cursor-pointer">
              <i data-lucide="send" class="w-4 h-4"></i>
              <span>Ajukan Reservasi Sekarang</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
  if (window.lucide) lucide.createIcons({ nodes: [modalRoot] });
}

function closeBookingModal() {
  state.selectedTableId = null;
  closeModal();
  renderApp();
}

let activeQrScanner = null;

async function stopQrScanner() {
  const readerEl = document.getElementById('qr-reader');
  if (readerEl) {
    readerEl.querySelectorAll('video').forEach((vid) => {
      if (vid.srcObject && typeof vid.srcObject.getTracks === 'function') {
        vid.srcObject.getTracks().forEach((track) => track.stop());
      }
    });
  }
  if (activeQrScanner) {
    try {
      if (activeQrScanner.isScanning) {
        await activeQrScanner.stop();
      }
      activeQrScanner.clear();
    } catch {}
    activeQrScanner = null;
  }
}

function closeModal() {
  stopQrScanner();
  const modalRoot = document.getElementById('modal-root');
  if (modalRoot) {
    modalRoot.classList.add('hidden');
    modalRoot.innerHTML = '';
  }
}

async function submitReservationForm(e, tableId) {
  e.preventDefault();
  if (state.isSubmittingBooking) return;

  const customerName = document.getElementById('res-name').value.trim();
  const whatsapp = document.getElementById('res-wa').value.trim();
  const notes = document.getElementById('res-notes').value.trim();

  if (!customerName || !whatsapp) {
    showToast('Nama lengkap dan nomor WhatsApp wajib diisi.', 'warning');
    return;
  }

  const overlap = findOverlappingReservation(
    tableId,
    state.filter.date,
    state.filter.startTime,
    state.filter.duration
  );
  if (overlap) {
    showToast('Maaf, meja baru saja diajukan tamu lain pada jam tersebut.', 'error');
    closeBookingModal();
    return;
  }

  state.isSubmittingBooking = true;
  const btn = document.getElementById('btn-submit-booking');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<span>Mengirim Pengajuan...</span>';
  }

  try {
    const code = generateBookingCode(state.filter.date);
    const newReservation = {
      code,
      customer_name: customerName,
      whatsapp,
      notes,
      table_id: tableId,
      date: state.filter.date,
      start_time: state.filter.startTime,
      duration: Number(state.filter.duration),
      guests: Number(state.filter.guests),
      status: STATUS.MENUNGGU_KONFIRMASI,
      proof_image: '',
      checked_in_at: null,
      created_at: new Date().toISOString(),
    };

    await dbInsertReservation(newReservation);
    state.selectedTableId = null;
    showToast('Reservasi berhasil diajukan! Simpan kode booking Anda.', 'success');
    openETicketModal(newReservation);
  } catch (err) {
    console.error(err);
    showToast('Gagal menyimpan reservasi: ' + (err?.message || 'Error'), 'error');
  } finally {
    state.isSubmittingBooking = false;
  }
}

function openETicketModal(res) {
  const table = state.tables.find((t) => t.id === res.table_id);
  const endTime = minutesToTime(timeToMinutes(res.start_time) + Number(res.duration) * 60);
  const qrSvg = generateDeterministicQRSvg(res.code, '#291509', '#FFFBEB');

  const modalRoot = document.getElementById('modal-root');
  modalRoot.classList.remove('hidden');
  modalRoot.innerHTML = `
    <div class="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div class="modal-enter max-w-md w-full rounded-3xl overflow-hidden shadow-2xl border border-[#F59E0B]/40 bg-[#291509] text-amber-50 my-auto max-h-[92dvh] overflow-y-auto">
        <div class="p-4 sm:p-6 pb-4 sm:pb-5 border-b border-dashed border-[#F59E0B]/30 ticket-divider relative">
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider sm:tracking-widest text-[#F59E0B]">
              <img src="${LOGO_PATH}" alt="Logo" class="w-7 h-7 rounded-lg object-cover border border-[#F59E0B]/40 bg-[#F2EDD7] shrink-0" />
              <span>Cafe Sip Society</span>
            </span>
            <span class="px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/40 shrink-0">
              E-BOOKING TICKET
            </span>
          </div>

          <h3 class="text-lg sm:text-xl font-extrabold text-white">Pengajuan Terkirim!</h3>
          <p class="text-xs text-amber-200/80 mt-1">
            Status saat ini: <strong class="text-[#F59E0B]">${escapeHtml(res.status)}</strong>. Admin akan segera memverifikasi meja Anda.
          </p>

          <div class="mt-3.5 sm:mt-4 bg-black/30 rounded-2xl p-3 sm:p-3.5 border border-[#F59E0B]/30 flex items-center justify-between gap-2.5">
            <div class="min-w-0">
              <p class="text-[10px] uppercase tracking-wider text-amber-200/70 font-semibold">Kode Booking Anda</p>
              <p class="text-sm sm:text-xl font-bold font-mono-code text-[#F59E0B] tracking-wide truncate">${escapeHtml(res.code)}</p>
            </div>
            <button
              onclick="copyText('${escapeHtml(res.code)}', 'Kode booking berhasil disalin!')"
              class="px-2.5 sm:px-3 py-2 rounded-xl bg-[#F59E0B] hover:bg-amber-400 text-[#291509] font-bold text-xs flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors">
              <i data-lucide="copy" class="w-3.5 h-3.5"></i>
              <span>Salin Kode</span>
            </button>
          </div>
        </div>

        <div class="p-4 sm:p-6 pt-4 sm:pt-5 space-y-4 sm:space-y-5">
          <div class="flex items-center gap-3.5 sm:gap-4">
            <div class="flex flex-col items-center gap-1.5 shrink-0">
              <div class="w-20 h-20 sm:w-24 sm:h-24 p-1.5 sm:p-2 rounded-2xl bg-amber-50 shadow-md border-2 border-[#F59E0B]/50">
                ${qrSvg}
              </div>
              <button
                type="button"
                onclick="downloadTicketQR('${escapeHtml(res.code)}')"
                class="text-[11px] font-bold text-[#F59E0B] hover:text-amber-300 flex items-center gap-1 cursor-pointer">
                <i data-lucide="download" class="w-3 h-3"></i>
                <span>Unduh QR</span>
              </button>
            </div>
            <div class="space-y-1.5 text-xs flex-1 min-w-0">
              <div>
                <span class="text-amber-200/60 block text-[10px] uppercase">Tamu</span>
                <span class="font-bold text-white text-sm truncate block">${escapeHtml(res.customer_name)}</span>
              </div>
              <div>
                <span class="text-amber-200/60 block text-[10px] uppercase">Meja &amp; Zona</span>
                <span class="font-semibold text-amber-100 block">${escapeHtml(table ? table.name : res.table_id)} • ${escapeHtml(table ? table.zone : '')}</span>
              </div>
              <div>
                <span class="text-amber-200/60 block text-[10px] uppercase">Jadwal</span>
                <span class="font-semibold text-amber-100 block">${formatDateIndo(res.date)}, ${escapeHtml(res.start_time)}–${endTime} (${res.guests} Tamu)</span>
              </div>
            </div>
          </div>

          <div class="text-[11px] text-amber-200/75 bg-white/5 rounded-xl p-3 border border-white/10 leading-relaxed">
            Tunjukkan QR Check-in atau Kode Booking ini kepada kasir saat tiba di cafe setelah pembayaran DP terverifikasi.
          </div>

          <div class="flex flex-col-reverse sm:flex-row gap-2.5">
            <button
              onclick="closeModal()"
              class="flex-1 py-2.5 px-4 rounded-xl border border-amber-200/25 text-amber-100 hover:bg-white/10 text-xs font-bold cursor-pointer">
              Tutup
            </button>
            <button
              onclick="navigate('status', { code: '${escapeHtml(res.code)}' })"
              class="flex-1 py-2.5 px-4 rounded-xl bg-[#F59E0B] hover:bg-amber-400 text-[#291509] text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-lg cursor-pointer transition-colors">
              <span>Cek Status Sekarang →</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
  if (window.lucide) lucide.createIcons({ nodes: [modalRoot] });
}

// Halaman cek status, upload bukti DP, dan monitor durasi live
function renderCustomerStatusView() {
  const targetCode = (state.activeReservationCode || '').trim().toUpperCase();
  const reservation = targetCode
    ? state.reservations.find((r) => r.code.toUpperCase() === targetCode)
    : null;

  const myCodes = getMyCodes();
  const fallbackHints = !isSupabaseMode ? state.reservations.slice(0, 4).map((r) => r.code) : [];
  const quickCodes = Array.from(new Set([...myCodes, ...fallbackHints])).slice(0, 5);

  return `
    <div class="max-w-3xl mx-auto space-y-4 sm:space-y-6">
      <section class="bg-white rounded-2xl border border-coffee-border p-4 sm:p-6 shadow-sm">
        <h2 class="text-lg sm:text-2xl font-extrabold text-coffee-espresso tracking-tight">
          Cek Status Reservasi &amp; Live Durasi
        </h2>
        <p class="text-xs sm:text-sm text-stone-500 mt-1">
          Masukkan Kode Booking untuk memantau persetujuan admin, mengunggah bukti transfer DP, atau memantau timer meja saat check-in.
        </p>

        <form onsubmit="handleSearchReservation(event)" class="mt-3.5 sm:mt-4 flex flex-col sm:flex-row gap-2.5">
          <div class="relative flex-1">
            <i data-lucide="search" class="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
            <input
              id="status-search-input"
              type="text"
              value="${escapeHtml(state.statusSearchCode)}"
              placeholder="Contoh: RSV-20261213-ABCD"
              class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-coffee-border bg-coffee-bg/60 font-mono-code text-base sm:text-sm font-semibold text-coffee-espresso uppercase focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
          <button
            type="submit"
            class="px-5 py-2.5 rounded-xl bg-coffee-espresso hover:bg-amber-900 text-white font-bold text-sm shadow-sm cursor-pointer transition-colors min-h-[44px]">
            Lacak Reservasi
          </button>
        </form>

        ${quickCodes.length ? `
          <div class="mt-3 flex flex-wrap items-center gap-2">
            <span class="text-[11px] font-semibold text-stone-400">Riwayat Perangkat Ini:</span>
            ${quickCodes.map((c) => `
              <button
                onclick="selectQuickStatusCode('${escapeHtml(c)}')"
                class="px-2.5 py-1 rounded-lg text-[11px] font-mono-code font-semibold border transition-colors cursor-pointer ${
                  c.toUpperCase() === targetCode
                    ? 'bg-amber-100 border-amber-400 text-amber-950'
                    : 'bg-coffee-bg border-coffee-border text-stone-600 hover:border-amber-400'
                }">
                ${escapeHtml(c)}
              </button>
            `).join('')}
          </div>
        ` : ''}
      </section>

      ${targetCode && !reservation ? `
        <section class="bg-white rounded-2xl border border-red-200 p-8 text-center shadow-sm">
          <div class="w-12 h-12 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-3">
            <i data-lucide="search-x" class="w-6 h-6"></i>
          </div>
          <h3 class="font-bold text-coffee-espresso text-base">Kode Booking Tidak Ditemukan</h3>
          <p class="text-sm text-stone-500 mt-1">
            Tidak ada reservasi dengan kode <span class="font-mono-code font-bold text-red-600">${escapeHtml(targetCode)}</span>. Periksa kembali penulisan kode Anda.
          </p>
        </section>
      ` : ''}

      ${reservation ? renderReservationDetailPanel(reservation) : (!targetCode ? `
        <section class="bg-white/70 rounded-2xl border border-dashed border-coffee-border p-10 text-center">
          <div class="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-3">
            <i data-lucide="ticket" class="w-6 h-6"></i>
          </div>
          <h3 class="font-bold text-coffee-espresso text-base">Belum Ada Kode Dipilih</h3>
          <p class="text-sm text-stone-500 mt-1 max-w-md mx-auto">
            Masukkan kode booking Anda di atas untuk melihat progres 4 tahap reservasi, instruksi pembayaran DP, dan live timer meja.
          </p>
        </section>
      ` : '')}
    </div>
  `;
}

function handleSearchReservation(e) {
  e.preventDefault();
  const val = (document.getElementById('status-search-input')?.value || '').trim().toUpperCase();
  if (!val) {
    showToast('Masukkan kode booking terlebih dahulu.', 'warning');
    return;
  }
  state.statusSearchCode = val;
  state.activeReservationCode = val;
  state.pendingUploadBase64 = '';
  state.pendingUploadMeta = '';
  renderApp();
}

function selectQuickStatusCode(code) {
  state.statusSearchCode = code;
  state.activeReservationCode = code;
  state.pendingUploadBase64 = '';
  state.pendingUploadMeta = '';
  renderApp();
}

function renderReservationDetailPanel(res) {
  const table = state.tables.find((t) => t.id === res.table_id);
  const endTime = minutesToTime(timeToMinutes(res.start_time) + Number(res.duration) * 60);
  const isRejected = res.status === STATUS.DITOLAK;

  const steps = [
    { num: 1, title: 'Pengajuan Data' },
    { num: 2, title: 'Konfirmasi Admin' },
    { num: 3, title: 'Pembayaran DP' },
    { num: 4, title: 'Check-in & Selesai' },
  ];

  let completedUpTo = 1;
  let activeStep = 2;
  if (res.status === STATUS.MENUNGGU_KONFIRMASI) {
    completedUpTo = 1;
    activeStep = 2;
  } else if (res.status === STATUS.MENUNGGU_DP || res.status === STATUS.VERIFIKASI_DP) {
    completedUpTo = 2;
    activeStep = 3;
  } else if (res.status === STATUS.DP_TERVERIFIKASI || res.status === STATUS.CHECKED_IN) {
    completedUpTo = 3;
    activeStep = 4;
  } else if (res.status === STATUS.SELESAI) {
    completedUpTo = 4;
    activeStep = 5;
  } else if (isRejected) {
    completedUpTo = 1;
    activeStep = 2;
  }

  return `
    <section class="bg-white rounded-2xl border border-coffee-border p-4 sm:p-6 shadow-sm space-y-5 sm:space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-coffee-border">
        <div class="min-w-0">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="font-mono-code font-bold text-base sm:text-lg text-coffee-espresso">${escapeHtml(res.code)}</span>
            ${renderStatusBadge(res.status)}
          </div>
          <p class="text-xs sm:text-sm text-stone-600 mt-1">
            Atas nama <strong class="text-coffee-espresso">${escapeHtml(res.customer_name)}</strong> (${escapeHtml(res.whatsapp)})
          </p>
        </div>
        <div class="text-left sm:text-right text-xs text-stone-500 bg-coffee-bg/60 sm:bg-transparent p-2.5 sm:p-0 rounded-xl">
          <p class="font-bold text-coffee-espresso text-xs sm:text-sm">${escapeHtml(table ? table.name : res.table_id)} (${escapeHtml(table ? table.zone : '')})</p>
          <p>${formatDateIndo(res.date)} • ${escapeHtml(res.start_time)}–${endTime} (${res.duration} Jam, ${res.guests} Tamu)</p>
        </div>
      </div>

      <div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          ${steps.map((s) => {
            const isDone = s.num <= completedUpTo;
            const isCurrent = s.num === activeStep;
            const rejectedHere = isRejected && s.num === 2;

            let boxClass = 'border-stone-200 bg-stone-50 text-stone-400';
            let circleClass = 'bg-stone-200 text-stone-600';
            if (rejectedHere) {
              boxClass = 'border-red-300 bg-red-50 text-red-900';
              circleClass = 'bg-red-500 text-white';
            } else if (isDone) {
              boxClass = 'border-emerald-300 bg-emerald-50 text-emerald-950';
              circleClass = 'bg-emerald-500 text-white';
            } else if (isCurrent) {
              boxClass = 'border-amber-400 bg-amber-50 text-amber-950 ring-2 ring-amber-200';
              circleClass = 'bg-amber-500 text-white';
            }

            return `
              <div class="rounded-xl border p-3 flex items-center gap-2.5 ${boxClass}">
                <div class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${circleClass}">
                  ${isDone ? '<i data-lucide="check" class="w-4 h-4"></i>' : rejectedHere ? '<i data-lucide="x" class="w-4 h-4"></i>' : s.num}
                </div>
                <div class="min-w-0">
                  <p class="text-[10px] uppercase tracking-wider opacity-70 font-semibold">Tahap ${s.num}</p>
                  <p class="text-xs font-bold leading-tight">${escapeHtml(s.title)}</p>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      ${renderAdaptiveStatusContent(res)}
    </section>
  `;
}

function renderAdaptiveStatusContent(res) {
  if (res.status === STATUS.MENUNGGU_KONFIRMASI) {
    return `
      <div class="rounded-2xl bg-amber-50/70 border border-amber-200 p-5 space-y-4">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <i data-lucide="clock" class="w-5 h-5"></i>
          </div>
          <div>
            <h4 class="font-bold text-coffee-espresso">Sedang Diverifikasi Admin</h4>
            <p class="text-sm text-stone-600 mt-1">
              Pengajuan meja Anda telah diterima. Mohon tunggu persetujuan Admin/Kasir terlebih dahulu sebelum melakukan pembayaran DP.
            </p>
          </div>
        </div>
        <div class="rounded-xl bg-white/80 border border-stone-200 p-4 flex items-center gap-3 text-stone-400">
          <i data-lucide="lock" class="w-5 h-5 shrink-0"></i>
          <span class="text-xs font-semibold">Panel Unggah Bukti DP Terkunci — Akan otomatis terbuka setelah Admin menyetujui pengajuan Anda.</span>
        </div>
      </div>
    `;
  }

  if (res.status === STATUS.DITOLAK) {
    return `
      <div class="rounded-2xl bg-red-50 border border-red-200 p-5 flex items-start gap-3">
        <div class="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
          <i data-lucide="ban" class="w-5 h-5"></i>
        </div>
        <div>
          <h4 class="font-bold text-red-900">Pengajuan Reservasi Ditolak</h4>
          <p class="text-sm text-red-700 mt-1">
            Mohon maaf, meja atau jadwal yang Anda ajukan tidak dapat dipenuhi. Silakan ajukan jadwal atau meja lain di halaman Reservasi Meja.
          </p>
          <button onclick="navigate('booking')" class="mt-3 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer">
            Pilih Meja Lain
          </button>
        </div>
      </div>
    `;
  }

  if (res.status === STATUS.MENUNGGU_DP) {
    const qrisSvg = generateDeterministicQRSvg('QRIS-CAFE-SIP-SOCIETY-8820192834', '#1E293B', '#FFFFFF');
    return `
      <div class="space-y-5">
        <div class="rounded-2xl bg-amber-50 border border-amber-300 p-5">
          <div class="flex items-start gap-3 mb-4">
            <div class="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
              <i data-lucide="credit-card" class="w-5 h-5"></i>
            </div>
            <div>
              <h4 class="font-bold text-coffee-espresso">Meja Disetujui! Silakan Transfer DP Rp 50.000</h4>
              <p class="text-xs text-stone-600 mt-0.5">Transfer sesuai nominal DP untuk mengamankan meja Anda, lalu unggah bukti transfer di bawah ini.</p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-white rounded-xl border border-amber-200 p-4 flex flex-col justify-between">
              <div>
                <span class="text-[11px] font-bold uppercase tracking-wider text-stone-400">Transfer Bank</span>
                <p class="text-base font-extrabold text-coffee-espresso mt-1">${BANK_NAME}</p>
                <p class="font-mono-code text-xl font-bold text-amber-700 mt-1 tracking-wide">${BANK_ACCOUNT}</p>
                <p class="text-xs font-semibold text-stone-600 mt-0.5">a.n. ${BANK_OWNER}</p>
              </div>
              <div class="mt-3 pt-3 border-t border-stone-100 flex items-center justify-between">
                <span class="text-xs font-bold text-coffee-espresso">Nominal: Rp 50.000</span>
                <button
                  type="button"
                  onclick="copyText('${BANK_ACCOUNT}', 'Nomor rekening BCA berhasil disalin!')"
                  class="px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold flex items-center gap-1 cursor-pointer">
                  <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                  <span>Salin Rek</span>
                </button>
              </div>
            </div>

            <div class="bg-white rounded-xl border border-amber-200 p-4 flex flex-col sm:flex-row items-center text-center sm:text-left gap-3 sm:gap-4">
              <div class="w-24 h-24 p-1.5 rounded-xl border border-stone-200 bg-white shrink-0">
                ${qrisSvg}
              </div>
              <div>
                <span class="inline-block px-2 py-0.5 rounded bg-coffee-espresso text-amber-300 text-[10px] font-bold tracking-wider">QRIS OFFICIAL</span>
                <p class="font-bold text-sm text-coffee-espresso mt-1.5">Cafe Sip Society</p>
                <p class="text-[11px] text-stone-500 mt-0.5">Scan menggunakan GoPay, OVO, DANA, ShopeePay, atau Mobile Banking.</p>
                <p class="text-xs font-bold text-amber-700 mt-1">Rp 50.000</p>
              </div>
            </div>
          </div>
        </div>

        <div class="rounded-2xl border border-coffee-border bg-coffee-bg/50 p-5 space-y-4">
          <div>
            <h4 class="font-bold text-sm text-coffee-espresso">Unggah Bukti Transfer DP</h4>
            <p class="text-xs text-stone-500 mt-0.5">Gambar akan otomatis dikompres (maks lebar 800px, JPEG 0.7) agar cepat tersimpan.</p>
          </div>

          <label class="flex flex-col items-center justify-center w-full border-2 border-dashed border-amber-300 hover:border-amber-500 rounded-2xl p-5 bg-white cursor-pointer transition-colors">
            <i data-lucide="upload" class="w-7 h-7 text-amber-600 mb-2"></i>
            <span class="text-sm font-bold text-coffee-espresso">Pilih Foto / Screenshot Bukti Transfer</span>
            <span class="text-xs text-stone-400 mt-0.5">Format JPG, PNG, atau WEBP</span>
            <input
              type="file"
              accept="image/*"
              onchange="handleProofFileSelected(event)"
              class="hidden"
            />
          </label>

          ${state.pendingUploadBase64 ? `
            <div class="bg-white rounded-xl border border-coffee-border p-3.5 space-y-3">
              <div class="flex items-center justify-between text-xs">
                <span class="font-bold text-emerald-700 flex items-center gap-1.5">
                  <i data-lucide="check-circle-2" class="w-4 h-4"></i>
                  Siap Dikirim (${escapeHtml(state.pendingUploadMeta)})
                </span>
                <button onclick="clearPendingProof()" class="text-red-500 hover:underline font-semibold cursor-pointer">Hapus</button>
              </div>
              <img src="${state.pendingUploadBase64}" alt="Pratinjau Bukti Transfer" class="max-h-64 rounded-xl mx-auto border border-stone-200 object-contain" />
            </div>
          ` : ''}

          <button
            type="button"
            onclick="submitProofOfPayment('${escapeHtml(res.code)}')"
            ${!state.pendingUploadBase64 || state.isUploadingDP ? 'disabled' : ''}
            class="w-full py-3 px-4 rounded-xl font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors ${
              state.pendingUploadBase64 && !state.isUploadingDP
                ? 'bg-amber-600 hover:bg-amber-700 text-white cursor-pointer'
                : 'bg-stone-200 text-stone-400 cursor-not-allowed'
            }">
            <i data-lucide="send" class="w-4 h-4"></i>
            <span>${state.isUploadingDP ? 'Mengirim Bukti...' : 'Kirim Bukti Transfer'}</span>
          </button>
        </div>
      </div>
    `;
  }

  if (res.status === STATUS.VERIFIKASI_DP || res.status === STATUS.DP_TERVERIFIKASI) {
    const isVerified = res.status === STATUS.DP_TERVERIFIKASI;
    const checkInQrSvg = isVerified ? generateDeterministicQRSvg(res.code, '#291509', '#FFFFFF') : '';
    return `
      <div class="rounded-2xl border p-5 space-y-4 ${isVerified ? 'bg-emerald-50/70 border-emerald-300' : 'bg-amber-50/70 border-amber-300'}">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isVerified ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'}">
            <i data-lucide="${isVerified ? 'shield-check' : 'hourglass'}" class="w-5 h-5"></i>
          </div>
          <div>
            <h4 class="font-bold text-coffee-espresso">
              ${isVerified ? 'DP Terverifikasi — Meja Siap Menyambut Anda!' : 'Bukti Transfer Sedang Diverifikasi Kasir'}
            </h4>
            <p class="text-sm text-stone-600 mt-1">
              ${isVerified
                ? 'Pembayaran DP Rp 50.000 telah dikonfirmasi lunas. Tunjukkan QR Check-in di bawah ini kepada kasir saat tiba di cafe.'
                : 'Terima kasih! Kasir sedang memeriksa bukti transfer yang Anda unggah. Status akan diperbarui otomatis secara real-time.'}
            </p>
          </div>
        </div>

        ${isVerified ? `
          <div class="bg-[#291509] text-amber-50 rounded-2xl p-4 border border-[#F59E0B]/40 flex flex-col sm:flex-row items-center gap-4">
            <div class="w-28 h-28 p-2 rounded-2xl bg-white shrink-0 shadow-md">
              ${checkInQrSvg}
            </div>
            <div class="text-center sm:text-left space-y-2 flex-1">
              <span class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/40 uppercase tracking-wider">
                QR Check-in Resmi
              </span>
              <p class="font-mono-code text-lg font-bold text-[#F59E0B]">${escapeHtml(res.code)}</p>
              <p class="text-xs text-amber-200/80">Tunjukkan QR ini ke kasir untuk scan check-in meja secara instan.</p>
              <button
                type="button"
                onclick="downloadTicketQR('${escapeHtml(res.code)}')"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F59E0B] hover:bg-amber-400 text-[#291509] text-xs font-bold cursor-pointer transition-colors">
                <i data-lucide="download" class="w-3.5 h-3.5"></i>
                <span>Unduh QR Check-in</span>
              </button>
            </div>
          </div>
        ` : `
          <div class="rounded-xl bg-white/85 border border-amber-200 p-3.5 flex items-center gap-3 text-amber-900">
            <i data-lucide="qr-code" class="w-5 h-5 text-amber-600 shrink-0"></i>
            <span class="text-xs font-medium">
              <strong>QR Check-in Menunggu Verifikasi:</strong> Barcode/QR Check-in resmi akan otomatis muncul di sini setelah Admin mengonfirmasi bukti DP Anda lunas.
            </span>
          </div>
        `}

        ${res.proof_image ? `
          <div class="bg-white rounded-xl border border-coffee-border p-4">
            <p class="text-xs font-bold text-stone-500 mb-2">Pratinjau Bukti Transfer Anda</p>
            <img src="${res.proof_image}" alt="Bukti Transfer DP" class="max-h-72 rounded-xl mx-auto border border-stone-200 object-contain" />
          </div>
        ` : ''}
      </div>
    `;
  }

  if (res.status === STATUS.CHECKED_IN) {
    const metrics = getCheckInMetrics(res);
    return `
      <div class="rounded-2xl border-2 p-5 sm:p-6 space-y-5 ${metrics.isOvertime ? 'bg-red-50 border-red-400' : 'bg-[#291509] text-white border-amber-700'}" data-timer-card="${escapeHtml(res.code)}">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full ${metrics.isOvertime ? 'bg-red-500 animate-ping' : 'bg-emerald-400 animate-pulse'}"></span>
            <span class="text-xs font-bold uppercase tracking-widest ${metrics.isOvertime ? 'text-red-700' : 'text-amber-300'}">
              Live Monitor Durasi Sesi
            </span>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold ${metrics.isOvertime ? 'bg-red-600 text-white' : 'bg-white/10 text-amber-200'}">
            Paket Durasi: ${res.duration} Jam
          </span>
        </div>

        <div class="grid grid-cols-2 gap-2.5 sm:gap-4">
          <div class="rounded-2xl p-3.5 sm:p-4 ${metrics.isOvertime ? 'bg-white border border-red-200 text-red-950' : 'bg-black/30 border border-white/10'}">
            <p class="text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold ${metrics.isOvertime ? 'text-red-600' : 'text-amber-200/70'}">Waktu Berjalan</p>
            <p class="text-xl sm:text-4xl font-extrabold font-mono-code mt-1 tracking-tight" data-timer-code="${escapeHtml(res.code)}" data-timer-type="elapsed">
              ${formatDurationHMS(metrics.elapsedSec)}
            </p>
          </div>

          <div class="rounded-2xl p-3.5 sm:p-4 ${metrics.isOvertime ? 'bg-red-600 text-white' : 'bg-black/30 border border-white/10'}">
            <p class="text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold ${metrics.isOvertime ? 'text-red-100' : 'text-amber-200/70'}" data-timer-code="${escapeHtml(res.code)}" data-timer-type="remaining-label">
              ${metrics.isOvertime ? 'Overtime / Lewat Waktu' : 'Sisa Waktu'}
            </p>
            <p class="text-xl sm:text-4xl font-extrabold font-mono-code mt-1 tracking-tight ${metrics.isOvertime ? 'text-white' : 'text-emerald-400'}" data-timer-code="${escapeHtml(res.code)}" data-timer-type="remaining">
              ${metrics.isOvertime ? '+' + formatDurationHMS(Math.abs(metrics.remainingSec)) : formatDurationHMS(metrics.remainingSec)}
            </p>
          </div>
        </div>

        <div class="space-y-1.5">
          <div class="flex items-center justify-between text-xs font-semibold ${metrics.isOvertime ? 'text-red-800' : 'text-amber-200/80'}">
            <span>Progres Penggunaan Meja</span>
            <span data-timer-code="${escapeHtml(res.code)}" data-timer-type="pct">${metrics.progressPct}%</span>
          </div>
          <div class="w-full h-3 rounded-full overflow-hidden ${metrics.isOvertime ? 'bg-red-200' : 'bg-white/15'}">
            <div
              data-timer-code="${escapeHtml(res.code)}"
              data-timer-type="bar"
              class="h-full transition-all duration-500 ${metrics.isOvertime ? 'bg-red-600 animate-pulse' : 'bg-amber-400'}"
              style="width: ${metrics.progressPct}%">
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-2">
      <div class="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center mx-auto">
        <i data-lucide="check-circle-2" class="w-6 h-6"></i>
      </div>
      <h4 class="font-bold text-coffee-espresso text-base">Sesi Reservasi Selesai</h4>
      <p class="text-sm text-stone-600 max-w-md mx-auto">
        Terima kasih telah berkunjung ke <strong>Cafe Sip Society</strong>. Kami tunggu kehadiran Anda kembali!
      </p>
    </div>
  `;
}

// Kompresi bukti transfer lewat canvas sebelum disimpan ke database
function handleProofFileSelected(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  if (!file.type.startsWith('image/')) {
    showToast('Mohon pilih file gambar (JPG, PNG, atau WEBP).', 'warning');
    return;
  }

  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const maxWidth = 800;
      let targetW = img.width;
      let targetH = img.height;
      if (targetW > maxWidth) {
        targetH = Math.round((img.height * maxWidth) / img.width);
        targetW = maxWidth;
      }

      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, targetW, targetH);

      const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
      const kb = Math.round((compressedBase64.length * 3) / 4 / 1024);
      state.pendingUploadBase64 = compressedBase64;
      state.pendingUploadMeta = `${targetW}x${targetH}px • ~${kb} KB`;
      renderApp();
      showToast('Gambar berhasil dikompres dan siap dikirim.', 'success');
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function clearPendingProof() {
  state.pendingUploadBase64 = '';
  state.pendingUploadMeta = '';
  renderApp();
}

async function submitProofOfPayment(code) {
  if (!state.pendingUploadBase64 || state.isUploadingDP) return;
  state.isUploadingDP = true;
  renderApp();

  try {
    await dbUpdateReservation(code, {
      proof_image: state.pendingUploadBase64,
      status: STATUS.VERIFIKASI_DP,
    });
    state.pendingUploadBase64 = '';
    state.pendingUploadMeta = '';
    showToast('Bukti transfer berhasil dikirim! Menunggu verifikasi kasir.', 'success');
  } catch (err) {
    console.error(err);
    showToast('Gagal mengunggah bukti transfer: ' + (err?.message || 'Error'), 'error');
  } finally {
    state.isUploadingDP = false;
    renderApp();
  }
}

// Portal login staf
function renderStaffLoginView() {
  const savedUsername = localStorage.getItem(LS_ADMIN_SAVED_USER_KEY) || '';
  return `
    <div class="min-h-screen flex flex-col justify-center items-center px-4 py-10 bg-coffee-bg">
      <div class="max-w-md w-full bg-white rounded-3xl border border-coffee-border shadow-xl overflow-hidden">
        <div class="bg-[#291509] text-white p-6 text-center space-y-2.5">
          <img
            src="${LOGO_PATH}"
            alt="Logo Cafe Sip Society"
            class="w-16 h-16 rounded-2xl object-cover mx-auto border-2 border-amber-400/50 shadow-md bg-[#F2EDD7]"
          />
          <div>
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[11px] font-bold tracking-widest uppercase">
              <i data-lucide="shield-alert" class="w-3.5 h-3.5"></i>
              AUTHORIZED PERSONNEL ONLY
            </span>
          </div>
          <h2 class="text-xl font-extrabold">Staff Portal — Cafe Sip Society</h2>
          <p class="text-xs text-amber-200/75">Masuk sebagai Admin atau Kasir untuk mengelola reservasi &amp; denah meja.</p>
        </div>

        <form onsubmit="handleStaffLogin(event)" class="p-6 space-y-4">
          <div>
            <label class="block text-xs font-bold text-coffee-roast mb-1.5">Username Staf</label>
            <input
              id="staff-username"
              type="text"
              value="${escapeHtml(savedUsername)}"
              required
              autocomplete="username"
              placeholder="Masukkan username"
              class="w-full px-3.5 py-2.5 rounded-xl border border-coffee-border text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-coffee-roast mb-1.5">Kata Sandi</label>
            <input
              id="staff-password"
              type="password"
              required
              autocomplete="current-password"
              placeholder="Masukkan kata sandi"
              class="w-full px-3.5 py-2.5 rounded-xl border border-coffee-border text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <label class="flex items-center gap-2.5 text-xs font-medium text-coffee-roast cursor-pointer select-none pt-1">
            <input
              id="staff-remember"
              type="checkbox"
              checked
              class="w-4 h-4 rounded border-coffee-border text-amber-600 focus:ring-amber-500 cursor-pointer"
            />
            <span>Simpan akun &amp; tetap masuk di perangkat ini</span>
          </label>

          <button
            type="submit"
            class="w-full py-3 px-4 rounded-xl bg-coffee-espresso hover:bg-amber-900 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors">
            <i data-lucide="log-in" class="w-4 h-4"></i>
            <span>Masuk ke Dashboard Admin</span>
          </button>

          <button
            type="button"
            onclick="navigate('booking')"
            class="w-full py-2.5 px-4 rounded-xl border border-coffee-border text-stone-600 hover:bg-stone-50 font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer">
            <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i>
            <span>Kembali ke Halaman Pelanggan</span>
          </button>
        </form>
      </div>
    </div>
  `;
}

function handleStaffLogin(e) {
  e.preventDefault();
  const u = (document.getElementById('staff-username')?.value || '').trim();
  const p = (document.getElementById('staff-password')?.value || '').trim();
  const remember = Boolean(document.getElementById('staff-remember')?.checked);

  if (u === 'admin' && p === 'admin123') {
    state.isAdminAuthenticated = true;
    sessionStorage.setItem(LS_ADMIN_AUTH_KEY, 'true');
    if (remember) {
      localStorage.setItem(LS_ADMIN_AUTH_KEY, 'true');
      localStorage.setItem(LS_ADMIN_SAVED_USER_KEY, u);
    } else {
      localStorage.removeItem(LS_ADMIN_AUTH_KEY);
      localStorage.removeItem(LS_ADMIN_SAVED_USER_KEY);
    }
    state.route = 'admin';
    renderApp();
    showToast('Selamat datang di Dashboard Admin Cafe Sip Society.', 'success');
  } else {
    showToast('Username atau kata sandi salah.', 'error');
  }
}

function handleStaffLogout() {
  state.isAdminAuthenticated = false;
  sessionStorage.removeItem(LS_ADMIN_AUTH_KEY);
  localStorage.removeItem(LS_ADMIN_AUTH_KEY);
  navigate('booking');
  showToast('Anda telah keluar dari Staff Portal.', 'info');
}

// Dashboard Admin & Kasir
function renderAdminView() {
  const pendingNewCount = state.reservations.filter((r) => r.status === STATUS.MENUNGGU_KONFIRMASI).length;
  const waitingDpCount = state.reservations.filter(
    (r) => r.status === STATUS.MENUNGGU_DP || r.status === STATUS.VERIFIKASI_DP
  ).length;
  const checkedInList = state.reservations.filter((r) => r.status === STATUS.CHECKED_IN);
  const checkedInCount = checkedInList.length;
  const overtimeCount = checkedInList.filter((r) => getCheckInMetrics(r).isOvertime).length;

  return `
    <header class="sticky top-0 z-30 bg-[#291509] text-white border-b border-amber-900 shadow-md">
      <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 md:py-0 md:h-16 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 md:gap-3">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <img
              src="${LOGO_PATH}"
              alt="Logo Cafe Sip Society"
              class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-cover border border-amber-400/50 bg-[#F2EDD7] shrink-0"
            />
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <h1 class="font-extrabold text-sm sm:text-base tracking-tight truncate">Dashboard Kasir &amp; Admin</h1>
                <span class="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${isSupabaseMode ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}">
                  <span class="w-1.5 h-1.5 rounded-full ${isSupabaseMode ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}"></span>
                  ${isSupabaseMode ? 'Realtime Sync' : 'Mode Lokal'}
                </span>
              </div>
              <p class="text-[11px] text-amber-200/70 truncate">Cafe Sip Society Operations</p>
            </div>
          </div>

          <div class="flex md:hidden items-center gap-1.5 shrink-0">
            <button
              onclick="navigate('booking')"
              title="Lihat Tampilan Pelanggan"
              class="p-2 rounded-xl border border-white/20 text-amber-100 hover:bg-white/10 cursor-pointer">
              <i data-lucide="external-link" class="w-4 h-4"></i>
            </button>
            <button
              onclick="handleStaffLogout()"
              class="px-2.5 py-2 rounded-xl bg-red-600/90 hover:bg-red-600 text-white text-xs font-bold flex items-center gap-1 cursor-pointer">
              <i data-lucide="log-out" class="w-3.5 h-3.5"></i>
              <span>Keluar</span>
            </button>
          </div>
        </div>

        <div class="grid grid-cols-3 md:flex items-center gap-1.5 md:gap-2">
          <button
            onclick="openQrCheckInModal()"
            class="px-2 md:px-3 py-2 md:py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] md:text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm cursor-pointer transition-colors whitespace-nowrap">
            <i data-lucide="qr-code" class="w-3.5 h-3.5 shrink-0"></i>
            <span class="hidden sm:inline">Scan QR Check-in</span>
            <span class="sm:hidden">Scan QR</span>
          </button>
          <button
            onclick="state.adminTab='monitor'; renderApp();"
            class="px-2 md:px-3 py-2 md:py-1.5 rounded-xl text-[11px] md:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap text-center ${state.adminTab === 'monitor' ? 'bg-amber-500 text-[#291509]' : 'bg-white/5 md:bg-transparent text-amber-100 hover:bg-white/10'}">
            <span class="md:hidden">Monitor</span>
            <span class="hidden md:inline">Monitor &amp; Reservasi</span>
          </button>
          <button
            onclick="state.adminTab='tables'; renderApp();"
            class="px-2 md:px-3 py-2 md:py-1.5 rounded-xl text-[11px] md:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap text-center ${state.adminTab === 'tables' ? 'bg-amber-500 text-[#291509]' : 'bg-white/5 md:bg-transparent text-amber-100 hover:bg-white/10'}">
            Master Meja
          </button>
          <button
            onclick="navigate('booking')"
            title="Lihat Tampilan Pelanggan"
            class="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-xl border border-white/20 text-xs font-semibold text-amber-100 hover:bg-white/10 cursor-pointer">
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
            <span>Sisi Pelanggan</span>
          </button>
          <button
            onclick="handleStaffLogout()"
            class="hidden md:flex px-3 py-1.5 rounded-xl bg-red-600/90 hover:bg-red-600 text-white text-xs font-bold items-center gap-1.5 cursor-pointer">
            <i data-lucide="log-out" class="w-3.5 h-3.5"></i>
            <span>Keluar</span>
          </button>
        </div>
      </div>
    </header>

    <main class="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-4 sm:space-y-6">
      <section class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        <div class="bg-white rounded-2xl border border-coffee-border p-3 sm:p-4 shadow-sm flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="text-[11px] sm:text-xs font-semibold text-stone-500 truncate">Pengajuan Baru</p>
            <p class="text-2xl sm:text-3xl font-extrabold text-amber-600 mt-0.5 sm:mt-1">${pendingNewCount}</p>
            <p class="text-[10px] sm:text-[11px] text-stone-400 mt-0.5 truncate">Perlu konfirmasi</p>
          </div>
          <div class="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <i data-lucide="bell-ring" class="w-4 h-4 sm:w-5 sm:h-5"></i>
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-coffee-border p-3 sm:p-4 shadow-sm flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="text-[11px] sm:text-xs font-semibold text-stone-500 truncate">Menunggu DP</p>
            <p class="text-2xl sm:text-3xl font-extrabold text-coffee-espresso mt-0.5 sm:mt-1">${waitingDpCount}</p>
            <p class="text-[10px] sm:text-[11px] text-stone-400 mt-0.5 truncate">Transfer / bukti</p>
          </div>
          <div class="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-amber-50 text-coffee-espresso flex items-center justify-center shrink-0">
            <i data-lucide="wallet" class="w-4 h-4 sm:w-5 sm:h-5"></i>
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-coffee-border p-3 sm:p-4 shadow-sm flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="text-[11px] sm:text-xs font-semibold text-stone-500 truncate">Tamu Check-in</p>
            <p class="text-2xl sm:text-3xl font-extrabold text-emerald-600 mt-0.5 sm:mt-1">${checkedInCount}</p>
            <p class="text-[10px] sm:text-[11px] text-stone-400 mt-0.5 truncate">Menempati meja</p>
          </div>
          <div class="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <i data-lucide="users" class="w-4 h-4 sm:w-5 sm:h-5"></i>
          </div>
        </div>

        <div class="bg-white rounded-2xl border ${overtimeCount > 0 ? 'border-red-400 bg-red-50/40' : 'border-coffee-border'} p-3 sm:p-4 shadow-sm flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="text-[11px] sm:text-xs font-semibold truncate ${overtimeCount > 0 ? 'text-red-700' : 'text-stone-500'}">Overtime</p>
            <p class="text-2xl sm:text-3xl font-extrabold text-red-600 mt-0.5 sm:mt-1">${overtimeCount}</p>
            <p class="text-[10px] sm:text-[11px] text-stone-400 mt-0.5 truncate">Lewat durasi</p>
          </div>
          <div class="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-red-100 text-red-600 flex items-center justify-center shrink-0 ${overtimeCount > 0 ? 'animate-pulse' : ''}">
            <i data-lucide="alarm-clock" class="w-4 h-4 sm:w-5 sm:h-5"></i>
          </div>
        </div>
      </section>

      ${state.adminTab === 'monitor' ? renderAdminMonitorAndTableSection() : renderAdminMasterTablesSection()}
    </main>
  `;
}

function renderAdminMonitorAndTableSection() {
  const today = getTodayStr();
  const filteredReservations = state.reservations.filter((r) => {
    if (state.adminStatusFilter !== 'ALL' && r.status !== state.adminStatusFilter) return false;
    if (state.adminDateFilter === 'TODAY' && r.date !== today) return false;
    if (state.adminSearch) {
      const q = state.adminSearch.toLowerCase();
      const tbl = state.tables.find((t) => t.id === r.table_id);
      const hay = `${r.code} ${r.customer_name} ${r.whatsapp} ${r.table_id} ${tbl ? tbl.name : ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return `
    <div class="space-y-4 sm:space-y-6">
      <section class="bg-white rounded-2xl border border-coffee-border p-3.5 sm:p-5 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2.5 mb-3.5 sm:mb-4">
          <div>
            <h2 class="text-base sm:text-lg font-extrabold text-coffee-espresso flex items-center gap-2">
              <i data-lucide="layout-grid" class="w-5 h-5 text-amber-600 shrink-0"></i>
              <span>Live Floor Monitor</span>
            </h2>
            <p class="text-[11px] sm:text-xs text-stone-500">Pantau status meja real-time. Kartu berkedip merah menandakan tamu melewati batas durasi (Overtime).</p>
          </div>
          <div class="flex items-center gap-2 w-full sm:w-auto">
            <button onclick="openQrCheckInModal()" class="flex-1 sm:flex-initial px-3 py-2 sm:py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-sm">
              <i data-lucide="scan-line" class="w-3.5 h-3.5"></i>
              <span>Scan QR Check-in</span>
            </button>
            <button onclick="fetchAllData(); showToast('Data disinkronkan.', 'info')" class="px-3 py-2 sm:py-1.5 rounded-xl border border-coffee-border hover:bg-stone-50 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer">
              <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i>
              <span>Refresh</span>
            </button>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3">
          ${state.tables.map(renderAdminFloorCard).join('')}
        </div>
      </section>

      <section class="bg-white rounded-2xl border border-coffee-border p-3.5 sm:p-5 shadow-sm space-y-4">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h2 class="text-base sm:text-lg font-extrabold text-coffee-espresso">Manajemen Reservasi Pelanggan</h2>
            <p class="text-[11px] sm:text-xs text-stone-500">Setujui pengajuan, verifikasi bukti transfer DP, check-in, hingga perpanjangan waktu.</p>
          </div>

          <div class="grid grid-cols-2 lg:flex lg:flex-wrap items-center gap-2 w-full lg:w-auto">
            <div class="relative col-span-2 lg:col-span-1">
              <i data-lucide="search" class="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
              <input
                type="text"
                value="${escapeHtml(state.adminSearch)}"
                oninput="handleAdminSearch(this.value)"
                placeholder="Cari kode / nama / WA..."
                class="w-full lg:w-56 pl-8 pr-3 py-2 rounded-xl border border-coffee-border text-base sm:text-xs font-medium bg-coffee-bg/60 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <select
              onchange="state.adminDateFilter=this.value; renderApp();"
              class="w-full lg:w-auto px-3 py-2 rounded-xl border border-coffee-border text-xs font-semibold bg-coffee-bg/60 focus:outline-none focus:ring-2 focus:ring-amber-500">
              <option value="ALL" ${state.adminDateFilter === 'ALL' ? 'selected' : ''}>Semua Tanggal</option>
              <option value="TODAY" ${state.adminDateFilter === 'TODAY' ? 'selected' : ''}>Hari Ini (${today})</option>
            </select>

            <select
              onchange="state.adminStatusFilter=this.value; renderApp();"
              class="w-full lg:w-auto px-3 py-2 rounded-xl border border-coffee-border text-xs font-semibold bg-coffee-bg/60 focus:outline-none focus:ring-2 focus:ring-amber-500">
              <option value="ALL" ${state.adminStatusFilter === 'ALL' ? 'selected' : ''}>Semua Status</option>
              ${Object.values(STATUS).map((st) => `
                <option value="${escapeHtml(st)}" ${state.adminStatusFilter === st ? 'selected' : ''}>${escapeHtml(st)}</option>
              `).join('')}
            </select>
          </div>
        </div>

        <div class="md:hidden space-y-3">
          ${filteredReservations.length ? filteredReservations.map(renderAdminReservationCard).join('') : `
            <div class="py-10 text-center text-stone-400 text-xs font-medium border border-dashed border-coffee-border rounded-xl">
              Tidak ada data reservasi yang cocok dengan filter saat ini.
            </div>
          `}
        </div>

        <div class="hidden md:block overflow-x-auto rounded-xl border border-coffee-border">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-coffee-bg text-coffee-roast border-b border-coffee-border uppercase tracking-wider text-[11px]">
                <th class="py-3 px-3.5 font-bold">Kode &amp; Tamu</th>
                <th class="py-3 px-3.5 font-bold">Meja &amp; Jadwal</th>
                <th class="py-3 px-3.5 font-bold">Status</th>
                <th class="py-3 px-3.5 font-bold">Catatan</th>
                <th class="py-3 px-3.5 font-bold text-right">Aksi Kasir / Admin</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-coffee-border bg-white">
              ${filteredReservations.length ? filteredReservations.map(renderAdminReservationRow).join('') : `
                <tr>
                  <td colspan="5" class="py-10 text-center text-stone-400 font-medium">
                    Tidak ada data reservasi yang cocok dengan filter saat ini.
                  </td>
                </tr>
              `}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function renderAdminFloorCard(table) {
  const activeCheckedIn = state.reservations.find(
    (r) => r.table_id === table.id && r.status === STATUS.CHECKED_IN
  );
  const todayPending = !activeCheckedIn
    ? state.reservations.find(
        (r) =>
          r.table_id === table.id &&
          r.date === getTodayStr() &&
          BLOCKING_STATUSES.has(r.status)
      )
    : null;

  if (!table.active) {
    return `
      <div class="rounded-xl border border-gray-300 bg-gray-100 p-2.5 sm:p-3 text-gray-500 opacity-75 min-w-0">
        <div class="flex items-center justify-between gap-1">
          <span class="font-bold text-xs truncate">${escapeHtml(table.name)}</span>
          <span class="text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full bg-gray-200 text-gray-600 whitespace-nowrap shrink-0">Nonaktif</span>
        </div>
        <p class="text-[11px] mt-1 truncate">${escapeHtml(table.zone)} • ${table.capacity}P</p>
      </div>
    `;
  }

  if (activeCheckedIn) {
    const m = getCheckInMetrics(activeCheckedIn);
    return `
      <div
        data-admin-floor-code="${escapeHtml(activeCheckedIn.code)}"
        class="rounded-xl border-2 p-2.5 sm:p-3 transition-all min-w-0 ${
          m.isOvertime
            ? 'border-red-500 bg-red-50 text-red-950 animate-pulse shadow-md shadow-red-200'
            : 'border-red-300 bg-red-50/70 text-red-950'
        }">
        <div class="flex items-center justify-between gap-1">
          <span class="font-bold text-xs truncate">${escapeHtml(table.name)}</span>
          <span
            data-timer-code="${escapeHtml(activeCheckedIn.code)}"
            data-timer-type="admin-badge"
            class="text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full whitespace-nowrap shrink-0 ${m.isOvertime ? 'bg-red-600 text-white' : 'bg-red-500 text-white'}">
            ${m.isOvertime ? 'OVERTIME' : 'Checked-in'}
          </span>
        </div>
        <p class="text-[11px] font-semibold truncate mt-1">${escapeHtml(activeCheckedIn.customer_name)}</p>
        <div class="mt-1.5 pt-1.5 border-t border-red-200 font-mono-code text-[11px] font-bold flex items-center justify-between gap-1">
          <span>${m.isOvertime ? 'Lewat:' : 'Sisa:'}</span>
          <span data-timer-code="${escapeHtml(activeCheckedIn.code)}" data-timer-type="remaining">
            ${m.isOvertime ? '+' + formatDurationHMS(Math.abs(m.remainingSec)) : formatDurationHMS(m.remainingSec)}
          </span>
        </div>
      </div>
    `;
  }

  if (todayPending) {
    return `
      <div class="rounded-xl border border-amber-300 bg-amber-50/80 p-2.5 sm:p-3 text-amber-950 min-w-0">
        <div class="flex items-center justify-between gap-1">
          <span class="font-bold text-xs truncate">${escapeHtml(table.name)}</span>
          <span class="text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full bg-amber-500 text-white whitespace-nowrap shrink-0">Booked</span>
        </div>
        <p class="text-[11px] font-semibold truncate mt-1">${escapeHtml(todayPending.customer_name)}</p>
        <p class="text-[10px] text-amber-800 mt-1 truncate">${escapeHtml(todayPending.start_time)} WIB • ${escapeHtml(todayPending.status)}</p>
      </div>
    `;
  }

  return `
    <div class="rounded-xl border border-emerald-300 bg-emerald-50/50 p-2.5 sm:p-3 text-emerald-950 min-w-0">
      <div class="flex items-center justify-between gap-1">
        <span class="font-bold text-xs truncate">${escapeHtml(table.name)}</span>
        <span class="text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full bg-emerald-500 text-white whitespace-nowrap shrink-0">Tersedia</span>
      </div>
      <p class="text-[11px] text-stone-500 mt-1 truncate">${escapeHtml(table.zone)} • ${table.capacity} Kursi</p>
      <p class="text-[10px] text-emerald-700 font-semibold mt-1">Siap ditempati</p>
    </div>
  `;
}

function buildAdminActionButtons(r, isMobile = false) {
  const wrapClass = isMobile
    ? 'grid grid-cols-2 gap-2 pt-2 border-t border-coffee-border'
    : 'flex items-center justify-end gap-1.5 flex-wrap';
  const btnPad = isMobile ? 'py-2 px-3 text-xs text-center justify-center' : 'px-2.5 py-1.5';

  if (r.status === STATUS.MENUNGGU_KONFIRMASI) {
    return `
      <div class="${wrapClass}">
        <button
          onclick="adminApproveForDP('${escapeHtml(r.code)}')"
          class="${btnPad} rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold cursor-pointer">
          Setujui &amp; Minta DP
        </button>
        <button
          onclick="adminRejectReservation('${escapeHtml(r.code)}')"
          class="${btnPad} rounded-lg bg-red-100 hover:bg-red-200 text-red-700 font-bold cursor-pointer">
          Tolak
        </button>
      </div>
    `;
  }

  if (r.status === STATUS.VERIFIKASI_DP) {
    return `
      <div class="${wrapClass}">
        <button
          onclick="openProofPreviewModal('${escapeHtml(r.code)}')"
          class="${btnPad} rounded-lg bg-stone-100 hover:bg-stone-200 text-coffee-espresso font-bold flex items-center gap-1 cursor-pointer">
          <i data-lucide="eye" class="w-3.5 h-3.5"></i>
          <span>Lihat Bukti</span>
        </button>
        <button
          onclick="adminConfirmDPPaid('${escapeHtml(r.code)}')"
          class="${btnPad} rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer">
          Konfirmasi Lunas
        </button>
      </div>
    `;
  }

  if (r.status === STATUS.MENUNGGU_DP) {
    return `
      <div class="${wrapClass}">
        <span class="${isMobile ? 'col-span-1 py-2 px-2.5 text-[11px] text-center' : 'px-2 py-1'} rounded-lg bg-amber-50 text-amber-800 border border-amber-200 font-medium">Menunggu Upload DP</span>
        <button
          onclick="adminRejectReservation('${escapeHtml(r.code)}')"
          class="${btnPad} rounded-lg bg-red-50 hover:bg-red-100 text-red-600 font-bold cursor-pointer">
          Batalkan
        </button>
      </div>
    `;
  }

  if (r.status === STATUS.DP_TERVERIFIKASI) {
    return `
      <div class="${wrapClass}">
        ${r.proof_image ? `
          <button
            onclick="openProofPreviewModal('${escapeHtml(r.code)}')"
            class="${btnPad} rounded-lg bg-stone-100 hover:bg-stone-200 text-coffee-espresso font-bold cursor-pointer">
            Bukti
          </button>
        ` : ''}
        <button
          onclick="adminCheckInCustomer('${escapeHtml(r.code)}')"
          class="${isMobile && !r.proof_image ? 'col-span-2 ' : ''}${btnPad} rounded-lg bg-coffee-espresso hover:bg-amber-900 text-white font-bold cursor-pointer">
          Check-in Tamu
        </button>
      </div>
    `;
  }

  if (r.status === STATUS.CHECKED_IN) {
    return `
      <div class="${wrapClass}">
        <button
          onclick="adminExtendDuration('${escapeHtml(r.code)}', ${Number(r.duration)})"
          class="${btnPad} rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold cursor-pointer">
          Perpanjang (+1 Jam)
        </button>
        <button
          onclick="adminFinishSession('${escapeHtml(r.code)}')"
          class="${btnPad} rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer">
          Selesai
        </button>
      </div>
    `;
  }

  return isMobile ? '' : '<span class="text-stone-400 italic">Tidak ada aksi</span>';
}

function renderAdminReservationCard(r) {
  const table = state.tables.find((t) => t.id === r.table_id);
  const endT = minutesToTime(timeToMinutes(r.start_time) + Number(r.duration) * 60);

  let timerInline = '';
  if (r.status === STATUS.CHECKED_IN) {
    const m = getCheckInMetrics(r);
    timerInline = `
      <div class="mt-2 px-2.5 py-1.5 rounded-lg font-mono-code text-xs font-bold flex items-center justify-between ${m.isOvertime ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}">
        <span><span data-timer-code="${escapeHtml(r.code)}" data-timer-type="elapsed">${formatDurationHMS(m.elapsedSec)}</span> / ${r.duration}j</span>
        <span>Sisa: <span data-timer-code="${escapeHtml(r.code)}" data-timer-type="remaining">${m.isOvertime ? '+' + formatDurationHMS(Math.abs(m.remainingSec)) : formatDurationHMS(m.remainingSec)}</span></span>
      </div>
    `;
  }

  return `
    <div class="rounded-xl border border-coffee-border p-3.5 bg-white shadow-sm space-y-2.5">
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <p class="font-mono-code font-bold text-xs text-coffee-espresso">${escapeHtml(r.code)}</p>
          <p class="font-bold text-sm text-coffee-roast truncate mt-0.5">${escapeHtml(r.customer_name)}</p>
          <p class="text-xs text-stone-500">${escapeHtml(r.whatsapp)}</p>
        </div>
        <div class="shrink-0">${renderStatusBadge(r.status)}</div>
      </div>

      <div class="bg-coffee-bg/70 rounded-lg p-2.5 text-xs flex flex-wrap items-center justify-between gap-1.5">
        <span class="font-bold text-coffee-espresso">${escapeHtml(table ? table.name : r.table_id)}</span>
        <span class="text-stone-600">${formatDateIndo(r.date)} • ${escapeHtml(r.start_time)}–${endT} (${r.guests} tamu)</span>
      </div>

      ${r.notes ? `<p class="text-xs text-stone-600"><span class="font-semibold text-stone-400">Catatan:</span> ${escapeHtml(r.notes)}</p>` : ''}
      ${timerInline}
      ${buildAdminActionButtons(r, true)}
    </div>
  `;
}

function renderAdminReservationRow(r) {
  const table = state.tables.find((t) => t.id === r.table_id);
  const endT = minutesToTime(timeToMinutes(r.start_time) + Number(r.duration) * 60);

  let timerInline = '';
  if (r.status === STATUS.CHECKED_IN) {
    const m = getCheckInMetrics(r);
    timerInline = `
      <div class="mt-1 font-mono-code text-[11px] font-bold ${m.isOvertime ? 'text-red-600' : 'text-emerald-700'}">
        <span data-timer-code="${escapeHtml(r.code)}" data-timer-type="elapsed">${formatDurationHMS(m.elapsedSec)}</span>
        / ${r.duration}j
        (<span data-timer-code="${escapeHtml(r.code)}" data-timer-type="remaining">${m.isOvertime ? '+' + formatDurationHMS(Math.abs(m.remainingSec)) : formatDurationHMS(m.remainingSec)}</span>)
      </div>
    `;
  }

  return `
    <tr class="hover:bg-coffee-bg/40 transition-colors">
      <td class="py-3.5 px-3.5 align-top">
        <p class="font-mono-code font-bold text-coffee-espresso">${escapeHtml(r.code)}</p>
        <p class="font-bold text-sm text-coffee-roast mt-0.5">${escapeHtml(r.customer_name)}</p>
        <p class="text-stone-500">${escapeHtml(r.whatsapp)}</p>
      </td>
      <td class="py-3.5 px-3.5 align-top">
        <p class="font-bold text-coffee-espresso">${escapeHtml(table ? table.name : r.table_id)}</p>
        <p class="text-stone-500">${formatDateIndo(r.date)}</p>
        <p class="font-semibold text-coffee-roast">${escapeHtml(r.start_time)}–${endT} (${r.duration}j • ${r.guests} tamu)</p>
      </td>
      <td class="py-3.5 px-3.5 align-top">
        ${renderStatusBadge(r.status)}
        ${timerInline}
      </td>
      <td class="py-3.5 px-3.5 align-top max-w-[180px]">
        <p class="text-stone-600 break-words">${r.notes ? escapeHtml(r.notes) : '<span class="text-stone-300">-</span>'}</p>
      </td>
      <td class="py-3.5 px-3.5 align-top text-right">
        ${buildAdminActionButtons(r, false)}
      </td>
    </tr>
  `;
}

function renderStatusBadge(status) {
  let cls = 'bg-stone-100 text-stone-700';
  if (status === STATUS.DP_TERVERIFIKASI || status === STATUS.SELESAI) {
    cls = 'bg-[#10B981]/15 text-[#047857] border border-[#10B981]/40';
  } else if (
    status === STATUS.MENUNGGU_KONFIRMASI ||
    status === STATUS.MENUNGGU_DP ||
    status === STATUS.VERIFIKASI_DP
  ) {
    cls = 'bg-[#F59E0B]/15 text-[#B45309] border border-[#F59E0B]/40';
  } else if (status === STATUS.CHECKED_IN || status === STATUS.DITOLAK) {
    cls = 'bg-[#EF4444]/15 text-[#B91C1C] border border-[#EF4444]/40';
  }
  return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${cls}">${escapeHtml(status)}</span>`;
}

function handleAdminSearch(val) {
  state.adminSearch = val;
  const activeEl = document.activeElement;
  const selStart = activeEl ? activeEl.selectionStart : null;
  renderApp();
  const input = document.querySelector('input[oninput^="handleAdminSearch"]');
  if (input) {
    input.focus();
    if (selStart !== null) input.setSelectionRange(selStart, selStart);
  }
}

async function adminApproveForDP(code) {
  try {
    await dbUpdateReservation(code, { status: STATUS.MENUNGGU_DP });
    showToast(`${code} disetujui. Pelanggan kini dapat mengunggah bukti DP.`, 'success');
  } catch (err) {
    showToast('Gagal memperbarui status: ' + err.message, 'error');
  }
}

async function adminRejectReservation(code) {
  try {
    await dbUpdateReservation(code, { status: STATUS.DITOLAK });
    showToast(`Reservasi ${code} ditolak.`, 'warning');
  } catch (err) {
    showToast('Gagal menolak reservasi: ' + err.message, 'error');
  }
}

async function adminConfirmDPPaid(code) {
  try {
    await dbUpdateReservation(code, { status: STATUS.DP_TERVERIFIKASI });
    closeModal();
    showToast(`DP untuk ${code} dikonfirmasi lunas!`, 'success');
  } catch (err) {
    showToast('Gagal konfirmasi DP: ' + err.message, 'error');
  }
}

async function adminCheckInCustomer(code) {
  try {
    await dbUpdateReservation(code, {
      status: STATUS.CHECKED_IN,
      checked_in_at: Date.now(),
    });
    showToast(`Tamu ${code} berhasil Check-in! Timer berjalan.`, 'success');
  } catch (err) {
    showToast('Gagal check-in tamu: ' + err.message, 'error');
  }
}

async function adminExtendDuration(code, currentDuration) {
  try {
    await dbUpdateReservation(code, { duration: Number(currentDuration) + 1 });
    showToast(`Durasi ${code} diperpanjang +1 Jam.`, 'success');
  } catch (err) {
    showToast('Gagal memperpanjang durasi: ' + err.message, 'error');
  }
}

async function adminFinishSession(code) {
  try {
    await dbUpdateReservation(code, { status: STATUS.SELESAI });
    showToast(`Sesi meja ${code} selesai. Meja kembali tersedia.`, 'success');
  } catch (err) {
    showToast('Gagal menyelesaikan sesi: ' + err.message, 'error');
  }
}

function openQrCheckInModal() {
  stopQrScanner();
  const modalRoot = document.getElementById('modal-root');
  modalRoot.classList.remove('hidden');
  modalRoot.innerHTML = `
    <div class="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div class="modal-enter bg-white rounded-2xl border border-coffee-border max-w-lg w-full shadow-2xl overflow-hidden my-auto max-h-[92dvh] flex flex-col">
        <div class="bg-[#291509] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between shrink-0">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center shrink-0">
              <i data-lucide="qr-code" class="w-4 h-4"></i>
            </div>
            <div class="min-w-0">
              <h3 class="font-bold text-sm truncate">Scan QR Check-in Tamu</h3>
              <p class="text-[11px] text-amber-200/80 truncate">Pindai QR Tiket E-Booking via kamera, gambar, atau kode</p>
            </div>
          </div>
          <button onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer shrink-0">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>

        <div class="p-4 sm:p-5 space-y-4 overflow-y-auto">
          <!-- Area Kamera -->
          <div id="qr-camera-section" class="space-y-3">
            <div id="qr-reader-wrap" class="rounded-2xl overflow-hidden border border-coffee-border bg-stone-900 min-h-[210px] flex flex-col items-center justify-center relative">
              <div id="qr-reader" class="w-full"></div>
              <div id="qr-camera-placeholder" class="p-6 text-center space-y-3">
                <div class="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
                  <i data-lucide="camera" class="w-6 h-6"></i>
                </div>
                <div>
                  <p class="text-sm font-bold text-white">Kamera Pemindai QR</p>
                  <p class="text-xs text-stone-400 mt-0.5">Klik tombol di bawah untuk mengaktifkan kamera HP/Webcam.</p>
                </div>
                <button
                  type="button"
                  onclick="startLiveQrCamera()"
                  class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#291509] text-xs font-extrabold cursor-pointer inline-flex items-center gap-1.5">
                  <i data-lucide="video" class="w-3.5 h-3.5"></i>
                  <span>Aktifkan Kamera</span>
                </button>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row gap-2">
              <label class="flex-1 flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-coffee-border bg-coffee-bg hover:bg-amber-50 text-coffee-espresso text-xs font-bold cursor-pointer transition-colors">
                <i data-lucide="image" class="w-4 h-4 text-amber-600"></i>
                <span>Scan dari Gambar / Screenshot</span>
                <input type="file" accept="image/*" onchange="handleQrImageUpload(event)" class="hidden" />
              </label>
              <button
                type="button"
                id="btn-stop-camera"
                onclick="stopQrScannerAndResetUI()"
                class="hidden px-3.5 py-2.5 rounded-xl border border-red-200 bg-red-50 text-red-700 text-xs font-bold cursor-pointer">
                Hentikan Kamera
              </button>
            </div>

            <form onsubmit="handleManualQrSubmit(event)" class="flex gap-2 pt-1 border-t border-coffee-border">
              <input
                id="qr-manual-code"
                type="text"
                placeholder="Atau ketik kode: RSV-20261213-XXXX"
                class="flex-1 min-w-0 px-3 sm:px-3.5 py-2 rounded-xl border border-coffee-border font-mono-code text-base sm:text-xs uppercase focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                type="submit"
                class="px-4 py-2 rounded-xl bg-coffee-espresso hover:bg-amber-900 text-white text-xs font-bold cursor-pointer shrink-0">
                Cari
              </button>
            </form>
          </div>

          <div id="qr-reader-file-tmp" class="hidden"></div>

          <!-- Area Hasil Scan -->
          <div id="qr-scan-result" class="hidden"></div>
        </div>
      </div>
    </div>
  `;
  if (window.lucide) lucide.createIcons({ nodes: [modalRoot] });
}

async function stopQrScannerAndResetUI() {
  await stopQrScanner();
  document.getElementById('qr-camera-placeholder')?.classList.remove('hidden');
  document.getElementById('btn-stop-camera')?.classList.add('hidden');
}

async function startLiveQrCamera() {
  if (typeof window.Html5Qrcode !== 'function') {
    showToast('Library scanner QR belum termuat. Gunakan upload gambar atau input kode.', 'warning');
    return;
  }

  const placeholder = document.getElementById('qr-camera-placeholder');
  const stopBtn = document.getElementById('btn-stop-camera');

  try {
    await stopQrScanner();
    if (placeholder) placeholder.classList.add('hidden');
    if (stopBtn) stopBtn.classList.remove('hidden');

    activeQrScanner = new window.Html5Qrcode('qr-reader');
    await activeQrScanner.start(
      { facingMode: 'environment' },
      { fps: 10, qrbox: { width: 210, height: 210 } },
      (decodedText) => {
        handleQrDecoded(decodedText);
      },
      () => {}
    );
  } catch (err) {
    console.warn('Camera start error:', err);
    await stopQrScannerAndResetUI();
    showToast('Kamera tidak tersedia atau izin ditolak. Gunakan Scan dari Gambar atau ketik kode.', 'warning');
  }
}

async function handleQrImageUpload(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  if (typeof window.Html5Qrcode !== 'function') {
    showToast('Library scanner QR belum termuat.', 'warning');
    return;
  }

  try {
    await stopQrScannerAndResetUI();
    const fileScanner = new window.Html5Qrcode('qr-reader-file-tmp');
    const decodedText = await fileScanner.scanFile(file, false);
    fileScanner.clear();
    handleQrDecoded(decodedText);
  } catch (err) {
    console.warn('QR image decode failed:', err);
    showToast('QR Code tidak terbaca pada gambar tersebut. Pastikan gambar jelas & tidak terpotong.', 'error');
  } finally {
    e.target.value = '';
  }
}

function handleManualQrSubmit(e) {
  e.preventDefault();
  const val = (document.getElementById('qr-manual-code')?.value || '').trim();
  if (!val) {
    showToast('Masukkan kode booking terlebih dahulu.', 'warning');
    return;
  }
  handleQrDecoded(val);
}

async function handleQrDecoded(rawText) {
  await stopQrScannerAndResetUI();
  const cleaned = String(rawText || '').trim().toUpperCase();
  const match = cleaned.match(/RSV-[A-Z0-9-]+/);
  const code = match ? match[0] : cleaned;

  const res = state.reservations.find((r) => r.code.toUpperCase() === code);
  const camSec = document.getElementById('qr-camera-section');
  const resBox = document.getElementById('qr-scan-result');
  if (!resBox) return;

  if (camSec) camSec.classList.add('hidden');
  resBox.classList.remove('hidden');

  if (!res) {
    resBox.innerHTML = `
      <div class="rounded-2xl border border-red-200 bg-red-50 p-5 text-center space-y-3">
        <div class="w-11 h-11 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto">
          <i data-lucide="search-x" class="w-6 h-6"></i>
        </div>
        <div>
          <h4 class="font-bold text-red-900">Tiket Tidak Ditemukan</h4>
          <p class="text-xs text-red-700 mt-1">Kode hasil pindai: <span class="font-mono-code font-bold">${escapeHtml(code)}</span></p>
        </div>
        <button onclick="resetQrModalToScan()" class="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer">
          Scan Ulang
        </button>
      </div>
    `;
    if (window.lucide) lucide.createIcons({ nodes: [resBox] });
    return;
  }

  const table = state.tables.find((t) => t.id === res.table_id);
  const endT = minutesToTime(timeToMinutes(res.start_time) + Number(res.duration) * 60);
  const canCheckIn = res.status === STATUS.DP_TERVERIFIKASI;
  const alreadyIn = res.status === STATUS.CHECKED_IN;

  let statusActionHtml = '';
  if (canCheckIn) {
    statusActionHtml = `
      <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center gap-2">
        <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600 shrink-0"></i>
        <span>DP terverifikasi lunas. Tamu siap untuk Check-in meja!</span>
      </div>
      <div class="flex gap-2">
        <button onclick="resetQrModalToScan()" class="flex-1 py-2.5 px-4 rounded-xl border border-coffee-border text-xs font-bold text-stone-600 hover:bg-stone-50 cursor-pointer">
          Scan Lainnya
        </button>
        <button onclick="confirmQrCheckIn('${escapeHtml(res.code)}')" class="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm cursor-pointer">
          Konfirmasi Check-in Sekarang
        </button>
      </div>
    `;
  } else if (alreadyIn) {
    const m = getCheckInMetrics(res);
    statusActionHtml = `
      <div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs font-semibold">
        Tamu sudah berstatus <strong>Checked-in</strong> (Berjalan: <span class="font-mono-code">${formatDurationHMS(m.elapsedSec)}</span>).
      </div>
      <button onclick="resetQrModalToScan()" class="w-full py-2.5 px-4 rounded-xl bg-coffee-espresso text-white text-xs font-bold cursor-pointer">
        Scan Tiket Lainnya
      </button>
    `;
  } else {
    statusActionHtml = `
      <div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs">
        Belum bisa Check-in karena status saat ini masih <strong>${escapeHtml(res.status)}</strong>. Pastikan DP telah dikonfirmasi lunas terlebih dahulu.
      </div>
      <div class="flex gap-2">
        <button onclick="resetQrModalToScan()" class="flex-1 py-2.5 px-4 rounded-xl border border-coffee-border text-xs font-bold text-stone-600 hover:bg-stone-50 cursor-pointer">
          Scan Ulang
        </button>
        ${res.status === STATUS.VERIFIKASI_DP ? `
          <button onclick="openProofPreviewModal('${escapeHtml(res.code)}')" class="flex-1 py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer">
            Lihat Bukti DP
          </button>
        ` : ''}
      </div>
    `;
  }

  resBox.innerHTML = `
    <div class="space-y-4">
      <div class="rounded-2xl border border-coffee-border bg-coffee-bg p-4 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono-code font-bold text-sm text-coffee-espresso">${escapeHtml(res.code)}</span>
          ${renderStatusBadge(res.status)}
        </div>
        <div class="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-coffee-border/70">
          <div>
            <span class="text-stone-400 block text-[10px] uppercase">Tamu</span>
            <strong class="text-coffee-espresso">${escapeHtml(res.customer_name)}</strong>
          </div>
          <div>
            <span class="text-stone-400 block text-[10px] uppercase">Meja</span>
            <strong class="text-coffee-espresso">${escapeHtml(table ? table.name : res.table_id)} (${escapeHtml(table ? table.zone : '')})</strong>
          </div>
          <div>
            <span class="text-stone-400 block text-[10px] uppercase">Jadwal</span>
            <strong class="text-coffee-espresso">${formatDateIndo(res.date)}</strong>
          </div>
          <div>
            <span class="text-stone-400 block text-[10px] uppercase">Jam &amp; Tamu</span>
            <strong class="text-coffee-espresso">${escapeHtml(res.start_time)}–${endT} (${res.guests} org)</strong>
          </div>
        </div>
      </div>
      ${statusActionHtml}
    </div>
  `;
  if (window.lucide) lucide.createIcons({ nodes: [resBox] });
}

function resetQrModalToScan() {
  document.getElementById('qr-scan-result')?.classList.add('hidden');
  document.getElementById('qr-camera-section')?.classList.remove('hidden');
}

async function confirmQrCheckIn(code) {
  await adminCheckInCustomer(code);
  closeModal();
}

function openProofPreviewModal(code) {
  const res = state.reservations.find((r) => r.code === code);
  if (!res) return;

  const modalRoot = document.getElementById('modal-root');
  modalRoot.classList.remove('hidden');
  modalRoot.innerHTML = `
    <div class="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div class="modal-enter bg-white rounded-2xl border border-coffee-border max-w-lg w-full shadow-2xl overflow-hidden my-auto max-h-[92dvh] flex flex-col">
        <div class="bg-coffee-espresso text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between shrink-0">
          <div class="min-w-0">
            <h3 class="font-bold text-sm truncate">Bukti Transfer DP — ${escapeHtml(res.code)}</h3>
            <p class="text-xs text-amber-200/80 truncate">${escapeHtml(res.customer_name)} (${escapeHtml(res.whatsapp)})</p>
          </div>
          <button onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer shrink-0">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>
        <div class="p-4 sm:p-5 space-y-4 overflow-y-auto">
          ${res.proof_image
            ? `<img src="${res.proof_image}" alt="Bukti Transfer Customer" class="max-h-[60vh] w-full object-contain rounded-xl border border-stone-200 bg-stone-50" />`
            : `<p class="text-sm text-stone-500 text-center py-8">Belum ada gambar bukti transfer yang tersimpan.</p>`
          }
          <div class="flex items-center justify-end gap-2 pt-2 border-t border-coffee-border">
            <button onclick="closeModal()" class="px-4 py-2 rounded-xl border border-coffee-border text-xs font-bold text-stone-600 hover:bg-stone-50 cursor-pointer">
              Tutup
            </button>
            ${res.status === STATUS.VERIFIKASI_DP ? `
              <button onclick="adminConfirmDPPaid('${escapeHtml(res.code)}')" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer">
                Konfirmasi Lunas
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    </div>
  `;
  if (window.lucide) lucide.createIcons({ nodes: [modalRoot] });
}

// Pengelolaan data master meja
function renderAdminMasterTablesSection() {
  return `
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
      <div class="lg:col-span-5 bg-white rounded-2xl border border-coffee-border p-4 sm:p-6 shadow-sm">
        <div class="flex items-center gap-2.5 pb-4 mb-4 border-b border-coffee-border">
          <div class="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
            <i data-lucide="plus" class="w-5 h-5"></i>
          </div>
          <div>
            <h2 class="font-extrabold text-base text-coffee-espresso">Tambah Meja Baru</h2>
            <p class="text-xs text-stone-500">Meja baru otomatis tampil di denah pelanggan</p>
          </div>
        </div>

        <form onsubmit="handleAddMasterTable(event)" class="space-y-4">
          <div>
            <label class="block text-xs font-bold text-coffee-roast mb-1.5">Nomor / Nama Meja <span class="text-red-500">*</span></label>
            <input
              id="new-table-name"
              type="text"
              required
              placeholder="Contoh: Meja I-06 atau VIP-01"
              class="w-full px-3.5 py-2.5 rounded-xl border border-coffee-border text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-coffee-roast mb-1.5">Zona Ruangan</label>
            <select
              id="new-table-zone"
              class="w-full px-3.5 py-2.5 rounded-xl border border-coffee-border text-base sm:text-sm bg-coffee-bg/50 focus:outline-none focus:ring-2 focus:ring-amber-500">
              <option value="Indoor AC">Indoor AC (Non-Smoking)</option>
              <option value="Outdoor Terrace">Outdoor Terrace (Smoking Area)</option>
            </select>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-coffee-roast mb-1.5">Kapasitas Kursi</label>
              <input
                id="new-table-capacity"
                type="number"
                min="1"
                max="12"
                value="4"
                required
                class="w-full px-3.5 py-2.5 rounded-xl border border-coffee-border text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label class="block text-xs font-bold text-coffee-roast mb-1.5">Bentuk Visual</label>
              <select
                id="new-table-shape"
                class="w-full px-3.5 py-2.5 rounded-xl border border-coffee-border text-base sm:text-sm bg-coffee-bg/50 focus:outline-none focus:ring-2 focus:ring-amber-500">
                <option value="square">Square (2 Kursi)</option>
                <option value="rectangle" selected>Rectangle (4 Kursi)</option>
                <option value="round">Round (6-8 Kursi)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            class="w-full py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors">
            <i data-lucide="plus-circle" class="w-4 h-4"></i>
            <span>Simpan Meja Baru</span>
          </button>
        </form>
      </div>

      <div class="lg:col-span-7 bg-white rounded-2xl border border-coffee-border p-4 sm:p-6 shadow-sm space-y-4">
        <div class="flex items-center justify-between pb-3 border-b border-coffee-border">
          <div>
            <h2 class="font-extrabold text-base text-coffee-espresso">Daftar Master Meja (${state.tables.length})</h2>
            <p class="text-xs text-stone-500">Nonaktifkan sementara untuk maintenance atau hapus meja permanen.</p>
          </div>
        </div>

        <div class="space-y-2.5">
          ${state.tables.map((t) => `
            <div class="rounded-xl border border-coffee-border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${t.active ? 'bg-white' : 'bg-stone-50 opacity-80'}">
              <div class="flex items-center gap-3">
                <div class="w-11 h-11 rounded-xl border flex items-center justify-center font-bold text-xs shrink-0 ${t.active ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-gray-200 border-gray-300 text-gray-500'}">
                  ${t.capacity}P
                </div>
                <div>
                  <div class="flex items-center gap-2">
                    <h4 class="font-bold text-sm text-coffee-espresso">${escapeHtml(t.name)}</h4>
                    <span class="font-mono-code text-[10px] text-stone-400">${escapeHtml(t.id)}</span>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${t.active ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-600'}">
                      ${t.active ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </div>
                  <p class="text-xs text-stone-500 mt-0.5">
                    ${escapeHtml(t.zone)} • Bentuk: <span class="capitalize">${escapeHtml(t.shape)}</span>
                  </p>
                </div>
              </div>

              <div class="flex items-center gap-2 self-end sm:self-auto">
                <button
                  onclick="handleToggleTableActive('${escapeHtml(t.id)}', ${!t.active})"
                  class="px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                    t.active
                      ? 'bg-amber-100 hover:bg-amber-200 text-amber-900'
                      : 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800'
                  }">
                  <i data-lucide="power" class="w-3.5 h-3.5"></i>
                  <span>${t.active ? 'Nonaktifkan' : 'Aktifkan'}</span>
                </button>
                <button
                  onclick="handleDeleteMasterTable('${escapeHtml(t.id)}')"
                  class="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors">
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                  <span>Hapus</span>
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

async function handleAddMasterTable(e) {
  e.preventDefault();
  const name = document.getElementById('new-table-name').value.trim();
  const zone = document.getElementById('new-table-zone').value;
  const capacity = Number(document.getElementById('new-table-capacity').value);
  const shape = document.getElementById('new-table-shape').value;

  if (!name || capacity < 1) {
    showToast('Lengkapi nama meja dan kapasitas kursi.', 'warning');
    return;
  }

  const prefix = zone === 'Indoor AC' ? 'T-IN-' : 'T-OUT-';
  const randSuffix = String(Math.floor(100 + Math.random() * 900));
  const newTable = {
    id: prefix + randSuffix,
    name,
    zone,
    capacity,
    shape,
    active: true,
  };

  try {
    await dbInsertTable(newTable);
    showToast(`${name} berhasil ditambahkan dan tersinkron ke denah!`, 'success');
  } catch (err) {
    showToast('Gagal menambah meja: ' + (err?.message || 'Error'), 'error');
  }
}

async function handleToggleTableActive(id, nextActive) {
  try {
    await dbUpdateTable(id, { active: nextActive });
    showToast(`Status meja ${id} diubah menjadi ${nextActive ? 'Aktif' : 'Nonaktif'}.`, 'info');
  } catch (err) {
    showToast('Gagal mengubah status meja: ' + (err?.message || 'Error'), 'error');
  }
}

async function handleDeleteMasterTable(id) {
  try {
    await dbDeleteTable(id);
    showToast(`Meja ${id} berhasil dihapus.`, 'success');
  } catch (err) {
    showToast(err?.message || 'Gagal menghapus meja.', 'error');
  }
}

// Pembaruan timer setiap detik tanpa me-render ulang input yang sedang aktif
function tickLiveTimers() {
  const checkedInReservations = state.reservations.filter(
    (r) => r.status === STATUS.CHECKED_IN && r.checked_in_at
  );

  for (const res of checkedInReservations) {
    const m = getCheckInMetrics(res);

    document.querySelectorAll(`[data-timer-code="${res.code}"]`).forEach((el) => {
      const type = el.getAttribute('data-timer-type');
      if (type === 'elapsed') {
        el.textContent = formatDurationHMS(m.elapsedSec);
      } else if (type === 'remaining') {
        el.textContent = m.isOvertime
          ? '+' + formatDurationHMS(Math.abs(m.remainingSec))
          : formatDurationHMS(m.remainingSec);
        if (m.isOvertime && el.classList.contains('text-emerald-400')) {
          el.classList.remove('text-emerald-400');
          el.classList.add('text-white');
        }
      } else if (type === 'remaining-label') {
        el.textContent = m.isOvertime ? 'Overtime / Lewat Waktu' : 'Sisa Waktu';
      } else if (type === 'pct') {
        el.textContent = `${m.progressPct}%`;
      } else if (type === 'bar') {
        el.style.width = `${m.progressPct}%`;
        if (m.isOvertime) {
          el.className = 'h-full transition-all duration-500 bg-red-600 animate-pulse';
        }
      } else if (type === 'admin-badge') {
        el.textContent = m.isOvertime ? 'OVERTIME' : 'Checked-in';
        el.className = `text-[10px] font-bold px-2 py-0.5 rounded-full ${m.isOvertime ? 'bg-red-600 text-white' : 'bg-red-500 text-white'}`;
      }
    });

    const adminFloorCard = document.querySelector(`[data-admin-floor-code="${res.code}"]`);
    if (adminFloorCard && m.isOvertime && !adminFloorCard.classList.contains('animate-pulse')) {
      adminFloorCard.classList.add('animate-pulse', 'border-red-500', 'shadow-md', 'shadow-red-200');
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderApp();
  initBackend();
  setInterval(tickLiveTimers, 1000);
});
