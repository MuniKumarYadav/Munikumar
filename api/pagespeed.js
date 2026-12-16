export default async function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed'});}
  let url;try{url=new URL(req.body?.url);if(!['http:','https:'].includes(url.protocol)||url.username||url.password||url.href.length>2048||!url.hostname.includes('.'))throw Error();}catch{return res.status(400).json({error:'Enter a valid public website URL.'});}
  const strategy=req.body?.strategy==='desktop'?'desktop':'mobile';
  const q=new URLSearchParams({url:url.href,strategy});
  for(const category of ['performance','seo','accessibility','best-practices'])q.append('category',category);
  if(process.env.PAGESPEED_API_KEY)q.set('key',process.env.PAGESPEED_API_KEY);
  try{
    const upstream=await fetch('https://www.googleapis.com/pagespeedonline/v5/runPagespeed?'+q,{signal:AbortSignal.timeout(55000)});
    if(!upstream.ok)return res.status(upstream.status===429?429:502).json({error:upstream.status===429?'Google audit quota reached. Try later or use the manual checklist.':'Google could not complete the audit. Try another URL or use the manual checklist.'});
    const data=await upstream.json();
    if(!data.lighthouseResult?.categories||data.lighthouseResult.runtimeError)return res.status(502).json({error:'Google returned no usable Lighthouse results.'});
    return res.status(200).json({lighthouseResult:data.lighthouseResult});
  }catch{return res.status(504).json({error:'Audit timed out or Google is unavailable. Try again or use the manual checklist.'});}
}