import { Link } from 'react-router-dom';
import { ArrowLeft, Camera, Aperture, Image, Users } from 'lucide-react';
import posts from '../data/posts.json';
import PostCard from '../components/PostCard';

export default function Home(){
 const featured=posts.filter(p=>p.featured).slice(0,3); const latest=posts.slice(3,6);
 const cats=[['إضاءة','3 مقالات',Aperture],['بورتريه','3 مقالات',Users],['مناظر طبيعية','2 مقالة',Image],['تقنيات','5 مقالات',Camera]];
 return <>
  <section className="hero"><div className="hero-glow one"></div><div className="hero-glow two"></div><div className="container hero-inner"><span className="eyebrow">مرحباً بك في عدسة</span><h1>اكتشف فن<br/><span>التصوير الفوتوغرافي</span></h1><p>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير، من أول ضغطة زر إلى صناعة صورة تحكي قصة.</p><div className="hero-actions"><Link className="primary-btn" to="/blog">استكشف المقالات <ArrowLeft size={18}/></Link><a className="ghost-btn" href="#featured">اعرف المزيد</a></div>
  <div className="stats"><div><b>+50</b><span>مقالة</span></div><div><b>+10 ألف</b><span>قارئ</span></div><div><b>4</b><span>تصنيفات</span></div><div><b>6</b><span>كاتب</span></div></div></div></section>
  <section id="featured" className="section"><div className="container"><div className="section-head"><div><span className="eyebrow">مميز</span><h2>مقالات مختارة</h2><p>محتوى منتقى لبدء رحلة تعلمك</p></div><Link to="/blog">عرض الكل <ArrowLeft size={18}/></Link></div><div className="posts-grid">{featured.map(p=><PostCard key={p.id} post={p}/>)}</div></div></section>
  <section className="section muted"><div className="container"><div className="center-head"><span className="eyebrow">التصنيفات</span><h2>استكشف حسب الموضوع</h2><p>اعثر على محتوى مصمم حسب اهتماماتك</p></div><div className="category-grid">{cats.map(([n,c,I])=><Link key={n} to={`/blog?category=${encodeURIComponent(n)}`}><I/><h3>{n}</h3><span>{c}</span></Link>)}</div></div></section>
  <section className="section"><div className="container"><div className="section-head"><div><span className="eyebrow">الأحدث</span><h2>أحدث المقالات</h2><p>محتوى جديد طازج من المطبعة</p></div><Link to="/blog">عرض جميع المقالات <ArrowLeft size={18}/></Link></div><div className="latest-list">{latest.map(p=><PostCard key={p.id} post={p} view="list"/>)}</div></div></section>
  <section className="newsletter"><div className="container newsletter-box"><div><span className="eyebrow">ابقَ على اطلاع</span><h2>اشترك في نشرتنا الإخبارية</h2><p>احصل على نصائح التصوير ودروس جديدة مباشرة في بريدك الإلكتروني.</p></div><form onSubmit={e=>e.preventDefault()}><input type="email" placeholder="البريد الإلكتروني"/><button>اشترك الآن</button></form></div></section>
 </>
}
