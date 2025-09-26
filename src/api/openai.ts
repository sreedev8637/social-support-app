export async function getSuggestion(payload: {topic:'currentFinancial'|'employmentCircumstances'|'reasonForApplying'; language:'en'|'ar'; hint?:string}) {
    console.log('OpenAI payload:', payload)
  const r = await fetch('http://localhost:8787/api/ai-suggest', { //call express server
    method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)
  })
  if (!r.ok) throw new Error(await r.text())
  return (await r.json()).suggestion as string
}
