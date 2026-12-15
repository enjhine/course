import generatedPrograms from "@/lib/generated-programs.json";

export const PROGRAMS = [
  "Digital Marketing & Social Media",
  "Web Development Fullstack",
  "Data Analytics & Excel Lanjutan",
  "Desain Grafis & UI/UX",
  "Public Speaking & MC Profesional",
  "Kewirausahaan Digital",
  ...generatedPrograms,
];

export const JADWAL = [
  "Senin & Rabu, 19.00 - 21.00 WIB",
  "Selasa & Kamis, 19.00 - 21.00 WIB",
  "Sabtu, 09.00 - 12.00 WIB",
  "Minggu, 13.00 - 16.00 WIB",
];

export interface PayChannel {
  id: string;
  label: string;
  url: string;
  note: string;
}

export const PAY_CHANNELS: PayChannel[] = [
  { id: "paypal", label: "PayPal", url: "https://paypal.me/wahyudi9kdl", note: "Kartu & saldo PayPal" },
  { id: "sociabuzz", label: "SociaBuzz Tribe", url: "https://sociabuzz.com/awdev/tribe", note: "QRIS / VA / E-Wallet" },
  { id: "saweria", label: "Saweria", url: "https://saweria.co/awdev", note: "QRIS / GoPay / OVO / DANA" },
  { id: "trakteer", label: "Trakteer", url: "https://trakteer.id/awfanspage/rewards?t=1797256750575", note: "Reward & dukungan" },
  { id: "patreon", label: "Patreon", url: "https://www.patreon.com/checkout/awdev?rid=20909128", note: "Langganan bulanan" },
  { id: "github", label: "GitHub Sponsors", url: "https://github.com/sponsors/alhikmah-my-id/sponsorships?tier_id=678215", note: "Sponsorship tier" },
];

export interface UserRow {
  id: number;
  tanggal_daftar: string;
  nama_lengkap: string;
  email: string;
  no_hp: string;
  nik: string;
  tempat_tanggal_lahir: string;
  jenis_kelamin: string;
  pekerjaan: string;
  alamat_lengkap: string;
  instansi: string;
  program_kursus: string;
  jadwal_kelas: string;
  metode_bayar: string;
  kode_promo: string;
  status_verifikasi: "PENDING" | "TERVERIFIKASI";
  role: "member" | "admin";
}

export interface MateriRow {
  id: number;
  program_kursus: string;
  judul: string;
  deskripsi: string;
  tipe_akses: "GRATIS" | "PREMIUM";
  link: string | null;
}

export interface PembayaranRow {
  id: number;
  order_id: string;
  user_id: number;
  program_kursus: string;
  nominal: string;
  metode: string;
  akun_pengirim_atau_txid: string;
  status_bayar: "BELUM_BAYAR" | "MENUNGGU_CEK_ADMIN" | "LUNAS" | "DITOLAK";
  tanggal_konfirmasi: string | null;
}

const LS_USERS = "enjhine_users";
const LS_MATERI = "enjhine_materi";
const LS_BAYAR = "enjhine_pembayaran";
const LS_SESSION = "enjhine_session";
const memoryStorage = new Map<string, string>();

function getStoredValue(key: string): string | null {
  if (memoryStorage.has(key)) return memoryStorage.get(key) ?? null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function setStoredValue(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
    memoryStorage.delete(key);
  } catch {
    memoryStorage.set(key, value);
  }
}

function removeStoredValue(key: string) {
  memoryStorage.delete(key);
  try {
    window.localStorage.removeItem(key);
  } catch {
    // The in-memory fallback has already been cleared.
  }
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = getStoredValue(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  setStoredValue(key, JSON.stringify(value));
}

interface StoredUser extends UserRow {
  password: string;
}

function seed() {
  if (getStoredValue(LS_USERS) === null) {
    const users: StoredUser[] = [
      {
        id: 1,
        tanggal_daftar: new Date().toISOString(),
        nama_lengkap: "Administrator Enjhine",
        email: "admin@enjhine.xyz",
        no_hp: "081200000000",
        nik: "3170000000000001",
        tempat_tanggal_lahir: "Jakarta, 1 Januari 1990",
        jenis_kelamin: "Laki-laki",
        pekerjaan: "Founder",
        alamat_lengkap: "Jakarta, Indonesia",
        instansi: "Enjhine Online Courses",
        program_kursus: PROGRAMS[0],
        jadwal_kelas: JADWAL[0],
        metode_bayar: PAY_CHANNELS[0].label,
        kode_promo: "",
        status_verifikasi: "TERVERIFIKASI",
        role: "admin",
        password: "admin123",
      },
      {
        id: 2,
        tanggal_daftar: new Date().toISOString(),
        nama_lengkap: "Budi Santoso",
        email: "member@enjhine.xyz",
        no_hp: "081211112222",
        nik: "3170000000000002",
        tempat_tanggal_lahir: "Bandung, 12 Maret 1998",
        jenis_kelamin: "Laki-laki",
        pekerjaan: "Mahasiswa",
        alamat_lengkap: "Bandung, Jawa Barat",
        instansi: "Universitas Contoh",
        program_kursus: PROGRAMS[1],
        jadwal_kelas: JADWAL[1],
        metode_bayar: PAY_CHANNELS[2].label,
        kode_promo: "",
        status_verifikasi: "PENDING",
        role: "member",
        password: "member123",
      },
    ];
    write(LS_USERS, users);
  }

  if (getStoredValue(LS_MATERI) === null) {
    const materi: MateriRow[] = [
      { id: 1, program_kursus: PROGRAMS[0], judul: "Pengantar Digital Marketing", deskripsi: "Dasar-dasar pemasaran digital dan funnel.", tipe_akses: "GRATIS", link: "https://enjhine.xyz/materi/pengantar-digital-marketing" },
      { id: 2, program_kursus: PROGRAMS[0], judul: "Strategi Iklan Berbayar", deskripsi: "Meta Ads & Google Ads tingkat lanjut.", tipe_akses: "PREMIUM", link: "https://enjhine.xyz/materi/strategi-iklan-berbayar" },
      { id: 3, program_kursus: PROGRAMS[1], judul: "HTML & CSS Fundamental", deskripsi: "Membangun halaman web pertama Anda.", tipe_akses: "GRATIS", link: "https://enjhine.xyz/materi/html-css-fundamental" },
      { id: 4, program_kursus: PROGRAMS[1], judul: "React & API Integration", deskripsi: "Membangun aplikasi fullstack modern.", tipe_akses: "PREMIUM", link: "https://enjhine.xyz/materi/react-api-integration" },
      { id: 5, program_kursus: PROGRAMS[2], judul: "Dasar Analisis Data", deskripsi: "Statistik deskriptif dengan Excel.", tipe_akses: "GRATIS", link: "https://enjhine.xyz/materi/dasar-analisis-data" },
      { id: 6, program_kursus: PROGRAMS[3], judul: "Prinsip Desain Visual", deskripsi: "Teori warna, tipografi, dan layout.", tipe_akses: "PREMIUM", link: "https://enjhine.xyz/materi/prinsip-desain-visual" },
    ];
    write(LS_MATERI, materi);
  }

  if (getStoredValue(LS_BAYAR) === null) {
    const bayar: PembayaranRow[] = [
      {
        id: 1,
        order_id: "ENJ-2024-0002",
        user_id: 2,
        program_kursus: PROGRAMS[1],
        nominal: "Rp750.000",
        metode: PAY_CHANNELS[2].label,
        akun_pengirim_atau_txid: "",
        status_bayar: "BELUM_BAYAR",
        tanggal_konfirmasi: null,
      },
    ];
    write(LS_BAYAR, bayar);
  }
}

seed();

function nextId<T extends { id: number }>(rows: T[]): number {
  return rows.reduce((m, r) => Math.max(m, r.id), 0) + 1;
}

function publicUser(u: StoredUser): UserRow {
  const { password: _pw, ...rest } = u;
  return rest;
}

function currentUser(): StoredUser | null {
  const id = read<number | null>(LS_SESSION, null);
  if (!id) return null;
  const users = read<StoredUser[]>(LS_USERS, []);
  return users.find((u) => u.id === id) ?? null;
}

export const api = {
  async me(): Promise<UserRow | null> {
    const u = currentUser();
    return u ? publicUser(u) : null;
  },

  async login(email: string, password: string): Promise<UserRow> {
    const users = read<StoredUser[]>(LS_USERS, []);
    const u = users.find((x) => x.email.toLowerCase() === email.toLowerCase());
    if (!u || u.password !== password) throw new Error("Email atau password salah.");
    write(LS_SESSION, u.id);
    return publicUser(u);
  },

  async logout(): Promise<void> {
    removeStoredValue(LS_SESSION);
  },

  async register(input: Omit<UserRow, "id" | "tanggal_daftar" | "status_verifikasi" | "role"> & { password: string }): Promise<UserRow> {
    const users = read<StoredUser[]>(LS_USERS, []);
    if (users.some((u) => u.email.toLowerCase() === input.email.toLowerCase())) {
      throw new Error("Email sudah terdaftar.");
    }
    const id = nextId(users);
    const user: StoredUser = {
      id,
      tanggal_daftar: new Date().toISOString(),
      nama_lengkap: input.nama_lengkap,
      email: input.email,
      no_hp: input.no_hp,
      nik: input.nik,
      tempat_tanggal_lahir: input.tempat_tanggal_lahir,
      jenis_kelamin: input.jenis_kelamin,
      pekerjaan: input.pekerjaan,
      alamat_lengkap: input.alamat_lengkap,
      instansi: input.instansi,
      program_kursus: input.program_kursus,
      jadwal_kelas: input.jadwal_kelas,
      metode_bayar: input.metode_bayar,
      kode_promo: input.kode_promo,
      status_verifikasi: "PENDING",
      role: "member",
      password: input.password,
    };
    users.push(user);
    write(LS_USERS, users);

    const bayar = read<PembayaranRow[]>(LS_BAYAR, []);
    bayar.push({
      id: nextId(bayar),
      order_id: `ENJ-${new Date().getFullYear()}-${String(id).padStart(4, "0")}`,
      user_id: id,
      program_kursus: input.program_kursus,
      nominal: "Rp750.000",
      metode: input.metode_bayar,
      akun_pengirim_atau_txid: "",
      status_bayar: "BELUM_BAYAR",
      tanggal_konfirmasi: null,
    });
    write(LS_BAYAR, bayar);

    write(LS_SESSION, id);
    return publicUser(user);
  },

  async myMateri(): Promise<MateriRow[]> {
    const u = currentUser();
    const materi = read<MateriRow[]>(LS_MATERI, []);
    const verified = u?.status_verifikasi === "TERVERIFIKASI";
    return materi.map((m) => ({
      ...m,
      link: m.tipe_akses === "PREMIUM" && !verified ? null : m.link,
    }));
  },

  async myPembayaran(): Promise<PembayaranRow | null> {
    const u = currentUser();
    if (!u) return null;
    const bayar = read<PembayaranRow[]>(LS_BAYAR, []);
    return bayar.filter((b) => b.user_id === u.id).sort((a, b) => b.id - a.id)[0] ?? null;
  },

  async konfirmasiPembayaran(metodeId: string, akun: string): Promise<void> {
    const u = currentUser();
    if (!u) throw new Error("Sesi berakhir.");
    const channel = PAY_CHANNELS.find((c) => c.id === metodeId);
    const bayar = read<PembayaranRow[]>(LS_BAYAR, []);
    const idx = bayar.findIndex((b) => b.user_id === u.id);
    if (idx === -1) throw new Error("Tagihan tidak ditemukan.");
    bayar[idx] = {
      ...bayar[idx],
      metode: channel?.label ?? metodeId,
      akun_pengirim_atau_txid: akun,
      status_bayar: "MENUNGGU_CEK_ADMIN",
      tanggal_konfirmasi: new Date().toISOString(),
    };
    write(LS_BAYAR, bayar);
  },

  async listMateri(): Promise<MateriRow[]> {
    return read<MateriRow[]>(LS_MATERI, []);
  },

  async saveMateri(input: Partial<MateriRow> & { tipe_akses: "GRATIS" | "PREMIUM" }): Promise<void> {
    const materi = read<MateriRow[]>(LS_MATERI, []);
    if (input.id) {
      const idx = materi.findIndex((m) => m.id === input.id);
      if (idx !== -1) materi[idx] = { ...materi[idx], ...input } as MateriRow;
    } else {
      materi.push({
        id: nextId(materi),
        program_kursus: input.program_kursus ?? PROGRAMS[0],
        judul: input.judul ?? "",
        deskripsi: input.deskripsi ?? "",
        tipe_akses: input.tipe_akses,
        link: input.link ?? "",
      });
    }
    write(LS_MATERI, materi);
  },

  async deleteMateri(id: number): Promise<void> {
    write(LS_MATERI, read<MateriRow[]>(LS_MATERI, []).filter((m) => m.id !== id));
  },

  async listPeserta(): Promise<(UserRow & { order_id: string; status_bayar: string })[]> {
    const users = read<StoredUser[]>(LS_USERS, []);
    const bayar = read<PembayaranRow[]>(LS_BAYAR, []);
    return users.map((u) => {
      const b = bayar.filter((x) => x.user_id === u.id).sort((a, c) => c.id - a.id)[0];
      return { ...publicUser(u), order_id: b?.order_id ?? "-", status_bayar: b?.status_bayar ?? "-" };
    });
  },

  async addPeserta(input: { nama_lengkap: string; email: string }): Promise<void> {
    const users = read<StoredUser[]>(LS_USERS, []);
    const id = nextId(users);
    users.push({
      id,
      tanggal_daftar: new Date().toISOString(),
      nama_lengkap: input.nama_lengkap,
      email: input.email,
      no_hp: "-",
      nik: "-",
      tempat_tanggal_lahir: "-",
      jenis_kelamin: "Laki-laki",
      pekerjaan: "",
      alamat_lengkap: "-",
      instansi: "",
      program_kursus: PROGRAMS[0],
      jadwal_kelas: JADWAL[0],
      metode_bayar: PAY_CHANNELS[0].label,
      kode_promo: "",
      status_verifikasi: "PENDING",
      role: "member",
      password: "password",
    });
    write(LS_USERS, users);
  },

  async deletePeserta(id: number): Promise<void> {
    write(LS_USERS, read<StoredUser[]>(LS_USERS, []).filter((u) => u.id !== id));
    write(LS_BAYAR, read<PembayaranRow[]>(LS_BAYAR, []).filter((b) => b.user_id !== id));
  },

  async listPembayaran(): Promise<(PembayaranRow & { nama_peserta: string; email: string })[]> {
    const users = read<StoredUser[]>(LS_USERS, []);
    const bayar = read<PembayaranRow[]>(LS_BAYAR, []);
    return bayar
      .map((b) => {
        const u = users.find((x) => x.id === b.user_id);
        return { ...b, nama_peserta: u?.nama_lengkap ?? "-", email: u?.email ?? "-" };
      })
      .sort((a, b) => b.id - a.id);
  },

  async accPembayaran(id: number): Promise<void> {
    const bayar = read<PembayaranRow[]>(LS_BAYAR, []);
    const idx = bayar.findIndex((b) => b.id === id);
    if (idx === -1) return;
    bayar[idx] = { ...bayar[idx], status_bayar: "LUNAS", tanggal_konfirmasi: new Date().toISOString() };
    write(LS_BAYAR, bayar);

    const users = read<StoredUser[]>(LS_USERS, []);
    const uIdx = users.findIndex((u) => u.id === bayar[idx].user_id);
    if (uIdx !== -1) users[uIdx] = { ...users[uIdx], status_verifikasi: "TERVERIFIKASI" };
    write(LS_USERS, users);
  },

  async tolakPembayaran(id: number): Promise<void> {
    const bayar = read<PembayaranRow[]>(LS_BAYAR, []);
    const idx = bayar.findIndex((b) => b.id === id);
    if (idx === -1) return;
    bayar[idx] = { ...bayar[idx], status_bayar: "DITOLAK", tanggal_konfirmasi: new Date().toISOString() };
    write(LS_BAYAR, bayar);
  },
};