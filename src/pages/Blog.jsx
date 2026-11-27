import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Grid2X2, List, SlidersHorizontal } from 'lucide-react';
import posts from '../data/posts.json';
import PostCard from '../components/PostCard';

const perPage=6;
export default function Blog(){
 const [params,setParams]=useSearchParams();
 const initialCategory=params.get('category')||'الكل';
 const [search,setSearch]=useState(''); const [category,setCategory]=useState(initialCategory); const [view,setView]=useState('grid'); const [page,setPage]=useState(1);
 const categories=['الكل',...new Set(posts.map(p=>p.category))];
 const filtered=useMemo(()=>posts.filter(p=>{
   const q=search.trim().toLowerCase(); const matchesText=!q||p.title.toLowerCase().includes(q)||p.excerpt.toLowerCase().includes(q)||p.author.toLowerCase().includes(q);
   return matchesText&&(category==='الكل'||p.category===category);
 }),[search,category]);
 const pages=Math.max(1,Math.ceil(filtered.length/perPage)); const current=Math.min(page,pages); const visible=filtered.slice((current-1)*perPage,current*perPage);
 const chooseCategory=(c)=>{setCategory(c);setPage(1); c==='الكل'?setParams({}):setParams({category:c})};
 return <section className="blog-page"><div className="container">
   <div className="blog-title"><span className="eyebrow">المدونة</span><h1>استكشف عالم التصوير</h1><p>مقالات ودروس ونصائح عملية تساعدك على تطوير عينك ومهاراتك خلف الكاميرا.</p></div>
   <div className="tools"><label className="search-box"><Search size={20}/><input value={search} onChange={e=>{setSearch(e.target.value);setPage(1)}} placeholder="ابحث عن تدوينة..."/></label><div className="view-btns"><button className={view==='grid'?'active':''} onClick={()=>setView('grid')} title="عرض شبكي"><Grid2X2/></button><button className={view==='list'?'active':''} onClick={()=>setView('list')} title="عرض قائمة"><List/></button></div></div>
   <div className="filter-wrap"><span><SlidersHorizontal size={18}/> تصفية حسب التصنيف:</span><select value={category} onChange={e=>chooseCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select><small>{filtered.length} نتيجة</small></div>
   {visible.length?<div className={view==='grid'?'posts-grid':'latest-list'}>{visible.map(p=><PostCard key={p.id} post={p} view={view}/>)}</div>:<div className="empty"><Search size={42}/><h3>لا توجد نتائج</h3><p>جرّب كلمة بحث أو تصنيف مختلف.</p></div>}
   {pages>1&&<div className="pagination"><button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={current===1}>السابق</button>{Array.from({length:pages},(_,i)=>i+1).map(n=><button key={n} className={current===n?'active':''} onClick={()=>setPage(n)}>{n}</button>)}<button onClick={()=>setPage(p=>Math.min(pages,p+1))} disabled={current===pages}>التالي</button></div>}
 </div></section>
}
