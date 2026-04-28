// app/actions/portfolio.ts
'use server'

export async function getPortfolioData() {
  const res = await fetch('URL_APPS_SCRIPT_ANDA?action=getAll');
  const result = await res.json();
  return result.data;
}