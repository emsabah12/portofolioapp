import { getPortfolioData } from './actions/portfolio';

export default async function Home() {
  const data = await getPortfolioData();

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen font-sans">
        <p className="text-slate-500">Gagal memuat data portfolio.</p>
      </div>
    );
  }

  return (
    <main className="p-8 bg-slate-50 min-h-screen font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            {data.settings?.site_name || "My Portfolio"}
          </h1>
          <p className="text-slate-600 mt-2">Welcome to my professional showcase.</p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.projects?.map((proj: any) => (
            <article 
              key={proj.id} 
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
            >
              <h3 className="font-bold text-xl text-slate-800 mb-2">{proj.title_en}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{proj.desc_en}</p>
              {proj.skills && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {proj.skills.map((s: any, idx: number) => (
                    <span key={idx} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded font-bold uppercase">
                      {s.skill_name}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}