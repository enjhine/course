import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import type { Route } from "@/App";
import {
  ArrowLeft, Info, Mail, ShieldCheck, FileText, AlertTriangle, Scale,
  Cookie, Handshake, MessagesSquare, CheckCircle2, Send, Users, Globe,
} from "lucide-react";

interface Props {
  go: (r: Route) => void;
  page: string;
}

interface PageDef {
  title: string;
  subtitle: string;
  icon: typeof Info;
  tone: string;
  sections: { heading: string; body: string }[];
}

const PAGES: Record<string, PageDef> = {
  about: {
    title: "Tentang Kami",
    subtitle: "Mengenal Enjhine Online Courses lebih dekat.",
    icon: Info,
    tone: "bg-[#0A4A7E]/10 text-[#0A4A7E]",
    sections: [
      { heading: "Siapa Kami", body: "Enjhine Online Courses adalah platform pembelajaran daring yang menyediakan katalog kursus paling diminati di Indonesia, mencakup bidang teknologi, pemasaran digital, desain, vokasi, dan bahasa. Kami menghubungkan peserta dengan materi ajar berkualitas dan pengajar berpengalaman." },
      { heading: "Visi", body: "Menjadi platform e-course dan membership terdepan di Indonesia yang membuka akses pendidikan keterampilan berkualitas untuk semua kalangan, dari pelajar hingga profesional." },
      { heading: "Misi", body: "Menyediakan modul ajar lengkap dan bahan ajar siap unduh, memberikan akses materi gratis sebagai pintu masuk, serta menyelenggarakan kelas premium dengan verifikasi pembayaran yang transparan dan aman." },
      { heading: "Nilai Kami", body: "Transparansi harga, keamanan data peserta, kualitas materi, dan dukungan komunitas melalui forum diskusi serta program kemitraan." },
    ],
  },
  contact: {
    title: "Hubungi Kami",
    subtitle: "Tim kami siap membantu pertanyaan Anda.",
    icon: Mail,
    tone: "bg-[#F97316]/10 text-[#F97316]",
    sections: [
      { heading: "Email", body: "info@enjhine-courses.id — untuk pertanyaan umum, kerja sama, dan dukungan teknis." },
      { heading: "Telepon & WhatsApp", body: "+62 812-3456-7890 — tersedia Senin hingga Jumat, pukul 09.00–17.00 WIB." },
      { heading: "Alamat Kantor", body: "Jl. Pendidikan Digital No. 27, Jakarta Selatan, Indonesia." },
      { heading: "Waktu Respons", body: "Kami berusaha merespons setiap pertanyaan dalam 1×24 jam kerja. Untuk konfirmasi pembayaran, verifikasi dilakukan maksimal 2×24 jam." },
    ],
  },
  privacy: {
    title: "Kebijakan Privasi",
    subtitle: "Bagaimana kami melindungi data pribadi Anda.",
    icon: ShieldCheck,
    tone: "bg-emerald-50 text-emerald-700",
    sections: [
      { heading: "Data yang Kami Kumpulkan", body: "Nama lengkap, email, nomor HP, NIK, tempat & tanggal lahir, jenis kelamin, pekerjaan, alamat, instansi, program kursus, jadwal kelas, dan metode pembayaran yang Anda pilih saat registrasi." },
      { heading: "Penggunaan Data", body: "Data digunakan untuk keperluan administrasi peserta, verifikasi pembayaran, penyampaian materi ajar, dan komunikasi terkait kursus. Kami tidak menjual data Anda kepada pihak ketiga." },
      { heading: "Keamanan Data", body: "Kata sandi disimpan menggunakan PBKDF2 dengan SHA-256, 100.000 iterasi, dan salt acak 16 byte. Sesi login dilindungi cookie HttpOnly, Secure, SameSite=Strict, dan ditandatangani dengan HMAC-SHA256." },
      { heading: "Hak Anda", body: "Anda berhak mengakses, memperbarui, atau meminta penghapusan data pribadi Anda dengan menghubungi tim kami melalui halaman Kontak." },
    ],
  },
  terms: {
    title: "Syarat & Ketentuan",
    subtitle: "Aturan penggunaan layanan Enjhine Online Courses.",
    icon: FileText,
    tone: "bg-[#0A4A7E]/10 text-[#0A4A7E]",
    sections: [
      { heading: "Penerimaan Syarat", body: "Dengan mendaftar dan menggunakan layanan kami, Anda menyatakan telah membaca, memahami, dan menyetujui seluruh syarat dan ketentuan yang berlaku." },
      { heading: "Akun Peserta", body: "Anda bertanggung jawab menjaga kerahasiaan kredensial akun. Satu akun hanya untuk satu peserta dan tidak boleh dipindahtangankan tanpa persetujuan tertulis." },
      { heading: "Pembayaran & Verifikasi", body: "Peserta wajib mencantumkan Nomor Invoice pada catatan pembayaran. Status verifikasi berubah menjadi TERVERIFIKASI setelah admin menyetujui (ACC) konfirmasi pembayaran." },
      { heading: "Akses Materi", body: "Materi bertipe GRATIS terbuka untuk semua member. Materi bertipe PREMIUM hanya dapat diakses peserta dengan status TERVERIFIKASI. Tautan materi premium tidak boleh disebarluaskan." },
      { heading: "Penghentian Layanan", body: "Kami berhak menangguhkan atau menghentikan akun yang melanggar ketentuan, menyebarkan materi tanpa izin, atau melakukan tindakan yang merugikan platform dan peserta lain." },
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    subtitle: "Penafian tanggung jawab atas informasi dan materi.",
    icon: AlertTriangle,
    tone: "bg-amber-50 text-amber-700",
    sections: [
      { heading: "Informasi Umum", body: "Seluruh informasi pada situs ini disediakan untuk tujuan edukasi. Kami berupaya menjaga keakuratan, namun tidak menjamin bahwa semua konten bebas dari kesalahan atau selalu mutakhir." },
      { heading: "Hasil Pembelajaran", body: "Hasil belajar setiap peserta dapat berbeda tergantung usaha, latar belakang, dan konsistensi. Kami tidak menjamin hasil tertentu seperti pekerjaan atau penghasilan setelah menyelesaikan kursus." },
      { heading: "Tautan Pihak Ketiga", body: "Situs ini memuat tautan ke platform pembayaran pihak ketiga (PayPal, SociaBuzz, Saweria, Trakteer, Patreon, GitHub Sponsors). Kami tidak bertanggung jawab atas kebijakan atau konten platform tersebut." },
      { heading: "Batasan Tanggung Jawab", body: "Kami tidak bertanggung jawab atas kerugian langsung maupun tidak langsung yang timbul dari penggunaan informasi di situs ini." },
    ],
  },
  license: {
    title: "Lisensi",
    subtitle: "Ketentuan penggunaan materi dan konten.",
    icon: Scale,
    tone: "bg-[#0A4A7E]/10 text-[#0A4A7E]",
    sections: [
      { heading: "Hak Cipta Materi", body: "Seluruh modul ajar, bahan ajar, slide deck, worksheet, handout, dataset, dan template merupakan hak cipta Enjhine Online Courses dan pengajar terkait." },
      { heading: "Lisensi Penggunaan", body: "Peserta memperoleh lisensi terbatas, non-eksklusif, dan tidak dapat dipindahtangankan untuk menggunakan materi hanya untuk keperluan pembelajaran pribadi." },
      { heading: "Larangan", body: "Dilarang memperbanyak, menjual, menyebarluaskan, mengunggah ulang, atau mengklaim materi sebagai milik sendiri tanpa izin tertulis dari kami." },
      { heading: "Permintaan Izin", body: "Untuk penggunaan komersial, pelatihan internal perusahaan, atau kerja sama institusi, silakan hubungi tim kami melalui halaman Kontak." },
    ],
  },
  cookies: {
    title: "Kebijakan Cookies",
    subtitle: "Cara kami menggunakan cookie di situs ini.",
    icon: Cookie,
    tone: "bg-[#F97316]/10 text-[#F97316]",
    sections: [
      { heading: "Apa Itu Cookie", body: "Cookie adalah berkas kecil yang disimpan di peramban Anda untuk membantu situs mengingat preferensi dan status sesi." },
      { heading: "Cookie yang Kami Gunakan", body: "Cookie sesi (session) untuk menjaga status login, cookie preferensi untuk menyimpan pilihan tampilan, dan cookie analitik untuk memahami penggunaan situs secara agregat." },
      { heading: "Cookie Sesi Login", body: "Cookie sesi kami bersifat HttpOnly, Secure, Path=/, dan SameSite=Strict, ditandatangani dengan HMAC-SHA256 sehingga tidak dapat dibaca atau dimodifikasi oleh skrip pihak ketiga." },
      { heading: "Mengelola Cookie", body: "Anda dapat menghapus atau menolak cookie melalui pengaturan peramban. Menonaktifkan cookie sesi akan membuat Anda tidak dapat masuk ke dasbor member." },
    ],
  },
  partner: {
    title: "Program Kemitraan",
    subtitle: "Bergabung sebagai mitra Enjhine Online Courses.",
    icon: Handshake,
    tone: "bg-emerald-50 text-emerald-700",
    sections: [
      { heading: "Mitra Pengajar", body: "Punya keahlian di bidang teknologi, pemasaran, desain, vokasi, atau bahasa? Bergabunglah sebagai pengajar dan publikasikan modul ajar Anda bersama kami." },
      { heading: "Mitra Institusi", body: "Kami membuka kerja sama dengan sekolah, kampus, dan perusahaan untuk program pelatihan bersama, kelas korporat, serta sertifikasi kompetensi." },
      { heading: "Mitra Afiliasi", body: "Dapatkan komisi menarik dengan merekomendasikan kursus kami melalui tautan afiliasi Anda kepada komunitas dan jaringan Anda." },
      { heading: "Cara Mendaftar", body: "Kirimkan profil dan proposal kerja sama ke info@enjhine-courses.id dengan subjek 'Kemitraan'. Tim kami akan menindaklanjuti dalam 3 hari kerja." },
    ],
  },
  forum: {
    title: "Forum Diskusi",
    subtitle: "Ruang berbagi dan tanya jawab antar peserta.",
    icon: MessagesSquare,
    tone: "bg-[#0A4A7E]/10 text-[#0A4A7E]",
    sections: [
      { heading: "Tujuan Forum", body: "Forum ini menjadi tempat peserta berdiskusi, bertanya, berbagi pengalaman, dan berkolaborasi dalam menyelesaikan tugas serta proyek kursus." },
      { heading: "Kategori Diskusi", body: "Tersedia kategori untuk setiap bidang kursus: Teknologi & AI, Data Science, Web Development, Cloud & DevOps, Digital Marketing, SEO, UI/UX, Desain Grafis, Otomotif, dan Bahasa Inggris." },
      { heading: "Aturan Forum", body: "Gunakan bahasa yang sopan, hindari spam dan promosi tanpa izin, jangan membagikan tautan materi premium, dan hargai setiap pendapat peserta lain." },
      { heading: "Moderasi", body: "Setiap diskusi dimoderasi oleh tim pengajar dan admin. Pelanggaran aturan dapat berakibat peringatan hingga penangguhan akun." },
    ],
  },
};

export default function LegalPages({ go, page }: Props) {
  const def = PAGES[page] ?? PAGES.about;
  const Icon = def.icon;

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader go={go} />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <Button variant="ghost" className="mb-6 text-slate-600 hover:bg-slate-100" onClick={() => go({ name: "catalog" })}>
          <ArrowLeft className="mr-1 h-4 w-4" /> Kembali ke Katalog
        </Button>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-start gap-4">
              <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${def.tone}`}>
                <Icon className="h-7 w-7" />
              </div>
              <div>
                <Badge className="border-0 bg-[#0A4A7E]/10 text-[#0A4A7E]">Halaman Wajib</Badge>
                <h1 className="mt-2 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">{def.title}</h1>
                <p className="mt-1 text-sm text-muted-foreground">{def.subtitle}</p>
              </div>
            </div>

            <Card className="rounded-2xl border-slate-200 shadow-sm">
              <CardContent className="space-y-6 p-6">
                {def.sections.map((s, i) => (
                  <div key={s.heading} className="border-b border-slate-100 pb-5 last:border-0 last:pb-0">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#0A4A7E] text-xs font-bold text-white">
                        {i + 1}
                      </span>
                      <h2 className="font-serif text-lg font-bold text-slate-900">{s.heading}</h2>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.body}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {page === "contact" && (
              <Card className="rounded-2xl border-slate-200 shadow-sm">
                <CardContent className="space-y-4 p-6">
                  <h2 className="font-serif text-lg font-bold text-slate-900">Kirim Pesan</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="c-nama">Nama Lengkap</Label>
                      <Input id="c-nama" placeholder="Nama Anda" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="c-email">Email</Label>
                      <Input id="c-email" type="email" placeholder="email@contoh.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="c-subjek">Subjek</Label>
                    <Input id="c-subjek" placeholder="Contoh: Pertanyaan verifikasi pembayaran" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="c-pesan">Pesan</Label>
                    <Textarea id="c-pesan" rows={4} placeholder="Tuliskan pesan Anda..." />
                  </div>
                  <Button className="bg-[#0A4A7E] hover:bg-[#083a63]">
                    <Send className="mr-1 h-4 w-4" /> Kirim Pesan
                  </Button>
                </CardContent>
              </Card>
            )}

            {page === "forum" && (
              <Card className="rounded-2xl border-slate-200 shadow-sm">
                <CardContent className="space-y-4 p-6">
                  <h2 className="font-serif text-lg font-bold text-slate-900">Diskusi Terbaru</h2>
                  {[
                    { t: "Cara deploy model ML ke Cloudflare", u: "Rina S.", r: 12 },
                    { t: "Tips lolos verifikasi pembayaran cepat", u: "Budi P.", r: 8 },
                    { t: "Rekomendasi dataset untuk latihan SQL", u: "Sari W.", r: 15 },
                    { t: "Diskusi proyek akhir UI/UX", u: "Andi K.", r: 6 },
                  ].map((d) => (
                    <div key={d.t} className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{d.t}</p>
                        <p className="text-xs text-muted-foreground">oleh {d.u}</p>
                      </div>
                      <Badge className="border-0 bg-[#0A4A7E]/10 text-[#0A4A7E]">{d.r} balasan</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>

          <aside className="space-y-4">
            <Card className="rounded-2xl border-slate-200 shadow-sm">
              <CardContent className="p-5">
                <p className="font-serif text-base font-bold text-slate-900">Halaman Wajib</p>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {Object.entries(PAGES).map(([key, p]) => (
                    <li key={key}>
                      <button
                        onClick={() => go({ name: "legal", page: key })}
                        className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left transition ${
                          key === page ? "bg-[#0A4A7E] text-white" : "text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        <p.icon className="h-4 w-4" /> {p.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-0 bg-gradient-to-br from-[#0A4A7E] to-[#0d5c9c] text-white shadow-md">
              <CardContent className="p-5">
                <p className="flex items-center gap-2 font-serif text-base font-bold">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" /> Terverifikasi & Aman
                </p>
                <p className="mt-2 text-xs text-blue-100">
                  Data peserta dilindungi PBKDF2 + HMAC-SHA256. Akses materi premium hanya terbuka setelah
                  pembayaran disetujui admin.
                </p>
                <div className="mt-4 space-y-2 text-xs">
                  <p className="flex items-center gap-2"><Users className="h-3.5 w-3.5" /> 10 kursus tersedia</p>
                  <p className="flex items-center gap-2"><Globe className="h-3.5 w-3.5" /> 74 modul ajar lengkap</p>
                  <p className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5" /> 6 kanal pembayaran resmi</p>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>

      <SiteFooter go={go} />
    </div>
  );
}