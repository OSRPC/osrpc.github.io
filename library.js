/* OSRPC discovery catalogue. No personal data, remote HTML or search-query analytics. */
(() => {
'use strict';
const $=id=>document.getElementById(id), results=$('results'), status=$('status');
const elements={search:$('search'),category:$('category'),access:$('access'),year:$('year')};
let mode='resources', page=0, matched=[], data=[], manifest=null, loading=false, generation=0;
const cache=new Map(), pageSize=24;
const dataRoot='https://raw.githubusercontent.com/OSRPC/open-parkinsons-research/f2a8ce382f65d8369b8684a4e74b31bb49089cc8/evidence/';
function dataURL(path){
 const file=path.replace(/^library-data\//,'');
 if(file==='resources.json')return dataRoot+'resources/catalogue.json';
 if(file==='geo-series.json')return dataRoot+'resources/geo-series.json';
 if(file==='publications.json')return dataRoot+'living/expanded/manifest.json';
 if(/^part-\d{3}\.json\.gz$/.test(file))return dataRoot+'living/expanded/'+file;
 throw Error('Unrecognised catalogue path');
}

const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const text=(parent,tag,value,cls)=>{const n=document.createElement(tag);n.textContent=value;if(cls)n.className=cls;parent.append(n);return n;};
const safeURL=value=>{try{const u=new URL(value);return u.protocol==='https:'?u.href:null;}catch(e){return null;}};
function link(parent,label,url){const href=safeURL(url);if(!href)return text(parent,'span',label);const a=text(parent,'a',label);a.href=href;a.rel='noreferrer';return a;}
async function json(path,compressed=false){
 if(cache.has(path))return cache.get(path);
 const response=await fetch(dataURL(path),{credentials:'omit',referrerPolicy:'no-referrer'});
 if(!response.ok)throw Error('Could not load '+path);
 let value;
 if(compressed){
  if(!('DecompressionStream' in window))throw Error('This browser cannot open the compressed publication index. Use the downloads or the live provider searches below.');
  value=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
 }else value=await response.json();
 cache.set(path,value);return value;
}
function options(select,values,label){select.replaceChildren();const initial=text(select,'option',label);initial.value='';for(const value of [...new Set(values.filter(Boolean))].sort()){const o=text(select,'option',value);o.value=value;}}
function setBusy(value){loading=value;$('apply').disabled=value;$('previous').disabled=value||page===0;$('next').disabled=value||(page+1)*pageSize>=matched.length;}
function render(){
 results.replaceChildren();
 const part=matched.slice(page*pageSize,(page+1)*pageSize);
 for(const row of part){
  const card=text(results,'article','','result');
  if(mode==='resources'){
   text(card,'span',row.category+' · '+row.kind,'tag');
   link(text(card,'h2',''),row.name,row.url);
   text(card,'span',row.access,'access'+(row.access==='Application required'?' application':''));
   text(card,'p',row.description);
   const details=text(card,'details','');text(details,'summary','Access, reuse and research notes');text(details,'p',row.access_notes);
   if(row.link_check&&row.link_check!=='reachable')text(details,'p','Link check: '+row.link_check+'. The provider may require a browser or be temporarily unavailable.');
   text(details,'p',row.resource_id+' · Catalogue checked '+row.checked_on+' · Independent review pending.','meta');
   link(details,'Provider / access information',row.source_url);
  }else if(mode==='datasets'){
   text(card,'span',row.accession+' · '+(row.organism||'Organism not supplied'),'tag');
   link(text(card,'h2',''),row.title,row.url);
   text(card,'p',row.assay||'Assay not supplied');
   text(card,'p',String(row.sample_records)+' sample records · Public '+row.public_date,'meta');
   text(card,'p',row.relevance==='needs relevance screening'?'Parkinson relevance needs screening.':'Discovery hit; study eligibility and data quality need screening.','meta');
   const details=text(card,'details','');text(details,'summary','Identifiers and access');text(details,'p',row.access);
   if(row.bioproject)text(details,'p',row.bioproject,'meta');
   for(const id of (row.pubmed_ids||'').split(';').filter(Boolean))if(/^\d+$/.test(id))link(text(details,'p',''),'PubMed '+id,'https://pubmed.ncbi.nlm.nih.gov/'+id+'/');
   text(details,'p','Sample records are not participant counts. Check donor overlap, superseries, raw-data access and reuse terms.','meta');
  }else{
   text(card,'span',(row.year||'Year not supplied')+' · '+row.record_source+' '+row.record_id,'tag');
   link(text(card,'h2',''),row.title||'Untitled provider record',row.url);
   text(card,'p',row.authors||'Authors not supplied','meta');
   text(card,'p',row.journal||'Journal not supplied','meta');
   if(row.notice)text(card,'p','Publication-status flag: '+row.notice+'. Verify the original notice before use.','notice');
   const details=text(card,'details','');text(details,'summary','Identifiers and publication checks');
   if(row.publication_type)text(details,'p',row.publication_type,'meta');
   if(row.pmid&&/^\d+$/.test(row.pmid))link(text(details,'p',''),'PubMed '+row.pmid,'https://pubmed.ncbi.nlm.nih.gov/'+row.pmid+'/');
   if(row.doi)link(text(details,'p',''),'DOI '+row.doi,'https://doi.org/'+row.doi);
   text(details,'p','Unscreened discovery record. Read the original article and check current notices, preprint versions and cohort overlap. Blank notice fields do not establish that a paper is unaffected.','meta');
  }
 }
 status.textContent=matched.length.toLocaleString('en-GB')+' matches in '+data.length.toLocaleString('en-GB')+' loaded records'+(mode==='publications'?' for the selected period.':'.');
 if(!matched.length)text(results,'p','No matches. Try fewer words, another collection, a wider publication period or the original provider search.');
 $('page-status').textContent=matched.length?'Page '+(page+1)+' of '+Math.ceil(matched.length/pageSize):'No results';setBusy(false);
}
function filter(){
 if(loading)return;
 const words=norm(elements.search.value).trim().split(/\s+/).filter(Boolean);
 matched=data.filter(row=>{
  if(mode==='resources'&&((elements.category.value&&row.category!==elements.category.value)||(elements.access.value&&row.access!==elements.access.value)))return false;
  if(mode==='datasets'&&elements.category.value&&row.organism!==elements.category.value)return false;
  return words.every(w=>row._search.includes(w));
 });page=0;render();
}
async function load(){
 const ticket=++generation;setBusy(true);results.replaceChildren();status.textContent='Loading '+(mode==='publications'?'publication metadata for the selected period…':mode==='datasets'?'GEO series metadata…':'research resources…');
 try{
  let rows;
  if(mode==='resources')rows=await json('library-data/resources.json');
  else if(mode==='datasets')rows=await json('library-data/geo-series.json');
  else{
   if(!manifest)manifest=await json('library-data/publications.json');
   const period=elements.year.value;
   const files=manifest.parts.filter(p=>period==='all'||p.period===period);
   if(!files.length)throw Error('Choose a publication period.');
   rows=[];
   for(let i=0;i<files.length;i++){
    const batch=await json('library-data/'+files[i].file,true);
    if(ticket!==generation)return;
    rows.push(...batch);status.textContent='Loaded '+rows.length.toLocaleString('en-GB')+' publication records ('+(i+1)+' of '+files.length+' files)…';
   }
  }
  if(ticket!==generation)return;
  data=rows.map(row=>({...row,_search:norm(Object.values(row).join(' '))}));
  if(mode==='resources'){options(elements.category,data.map(r=>r.category),'All categories');options(elements.access,data.map(r=>r.access),'All access routes');}
  if(mode==='datasets')options(elements.category,data.map(r=>r.organism),'All organisms');
  setBusy(false);filter();
 }catch(error){if(ticket!==generation)return;data=[];matched=[];setBusy(false);status.textContent=error.message+' Use the source and download links below.';}
}
async function switchMode(next){
 mode=next;elements.search.value='';elements.category.value='';elements.access.value='';
 for(const b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
 $('category-label').hidden=mode==='publications';$('access-label').hidden=mode!=='resources';$('year-label').hidden=mode!=='publications';
 $('scope').textContent=mode==='resources'?'Search resource names, scientific fields, descriptions and access notes.':mode==='datasets'?'Search 929 GEO series by title, GSE accession, organism, assay or publication identifier. Hits need relevance screening; records can overlap.':'Search titles, authors, journals, DOI or PMID. Only the selected period is loaded. “All indexed periods” downloads the full index and can take longer on a mobile connection.';
 if(mode==='publications'){
  try{
   if(!manifest)manifest=await json('library-data/publications.json');
   if(!elements.year.dataset.ready){
    const periods=[...new Set(manifest.parts.map(p=>p.period))];elements.year.replaceChildren();
    for(const period of periods){const count=manifest.parts.filter(p=>p.period===period).reduce((s,p)=>s+p.count,0);const o=text(elements.year,'option',period+' · '+count.toLocaleString('en-GB')+' records');o.value=period;}
    const all=text(elements.year,'option','All indexed periods · large download');all.value='all';elements.year.value=periods.includes('2026')?'2026':periods[0];elements.year.dataset.ready='true';
   }
  }catch(e){status.textContent='Publication index unavailable. Use the source downloads below.';return;}
 }
 await load();
}
for(const button of document.querySelectorAll('[data-mode]'))button.addEventListener('click',()=>switchMode(button.dataset.mode));
$('search-form').addEventListener('submit',e=>{e.preventDefault();filter();});
let debounce;elements.search.addEventListener('input',()=>{clearTimeout(debounce);debounce=setTimeout(filter,180);});
elements.category.addEventListener('change',filter);elements.access.addEventListener('change',filter);elements.year.addEventListener('change',load);
$('reset').addEventListener('click',()=>{elements.search.value='';elements.category.value='';elements.access.value='';filter();elements.search.focus();});
$('previous').addEventListener('click',()=>{if(page){page--;render();results.scrollIntoView({block:'start'});}});
$('next').addEventListener('click',()=>{if((page+1)*pageSize<matched.length){page++;render();results.scrollIntoView({block:'start'});}});
load();
})();
