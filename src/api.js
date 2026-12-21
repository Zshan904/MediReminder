// Open data sources (free, no API key):
//  - RxNorm (US National Library of Medicine) -> drug name autocomplete
//  - openFDA Drug Label -> purpose, warnings, dosage, interactions
export async function searchDrugs(q) {
  if (q.trim().length < 3) return [];
  try {
    const r = await fetch(`https://rxnav.nlm.nih.gov/REST/drugs.json?name=${encodeURIComponent(q)}`);
    const j = await r.json();
    const names = (j.drugGroup?.conceptGroup || []).flatMap(g => (g.conceptProperties || []).map(c => c.name));
    return [...new Set(names)].slice(0, 8);
  } catch { return []; }
}

const clip = (a, n = 700) => (a && a[0] ? a[0].replace(/\s+/g, ' ').slice(0, n) + (a[0].length > n ? '…' : '') : null);

export async function drugInfo(name) {
  const base = name.split(/[\s\d]/)[0].replace(/"/g, ''); // first word, e.g. "Metformin"
  const url = `https://api.fda.gov/drug/label.json?search=openfda.generic_name:"${base}"+OR+openfda.brand_name:"${base}"&limit=1`;
  try {
    const j = await (await fetch(url)).json();
    const d = j.results?.[0];
    if (!d) return null;
    return {
      purpose: clip(d.purpose) || clip(d.indications_and_usage),
      dosage: clip(d.dosage_and_administration),
      warnings: clip(d.warnings) || clip(d.warnings_and_cautions),
      sideEffects: clip(d.adverse_reactions),
      interactionsFull: (d.drug_interactions || []).join(' ').toLowerCase(),
      interactions: clip(d.drug_interactions),
    };
  } catch { return null; }
}

// Checks if the label of `med` mentions any of the user's other medicines
export async function checkInteractions(med, others) {
  const info = await drugInfo(med.name);
  if (!info) return [];
  return others.filter(o => o.id !== med.id && info.interactionsFull.includes(o.name.split(' ')[0].toLowerCase()))
               .map(o => o.name);
}
