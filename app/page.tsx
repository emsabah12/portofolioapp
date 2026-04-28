import { getPortfolioData } from './actions/portfolio';

export default async function Home() {
  // Ambil data menggunakan Server Action
  const data = await getPortfolioData();

  // Proteksi jika data gagal diambil agar build tidak error
  if (!data) {
    return <div class="p-8 text-center">Gagal memuat data portfolio.</div>;
  }

  return (
    <main className="p-8 bg-slate-50 min-h-screen">
      {/* Gunakan data dari Google Sheets (Settings) */}
      <h1 className="text-4xl font-bold text-slate-900">
        {data.settings?.site_name || "Portfolio Saya"}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {/* Looping data Projects */}
        {data.projects?.map((proj: any) => (
          <div key={proj.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="font-bold text-lg text-slate-800">{proj.title_en}</h3>
            <p className="text-sm text-slate-500 mt-2">{proj.desc_en}</p>
          </div>
        ))}
      </div>
    </main>
  );
}