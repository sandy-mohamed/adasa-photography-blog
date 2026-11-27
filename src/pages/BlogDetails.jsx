import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CalendarDays, Clock, Camera } from 'lucide-react';
import posts from '../data/posts.json';
import NotFound from './NotFound';
export default function BlogDetails(){
 const {id}=useParams(); const post=posts.find(p=>String(p.id)===id); if(!post) return <NotFound/>;
 return <article className="details-page"><div className="container details-narrow"><Link className="back-link" to="/blog"><ArrowRight size={18}/> العودة للمدونة</Link><div className="details-meta"><span className="category">{post.category}</span><span><CalendarDays size={16}/>{post.date}</span><span><Clock size={16}/>{post.readTime} للقراءة</span></div><h1>{post.title}</h1><p className="lead">{post.excerpt}</p><div className="author-line"><div className="author-avatar"><Camera/></div><div><b>{post.author}</b><span>{post.role}</span></div></div></div><div className="container cover"><img src={post.image} alt={post.title}/></div><div className="container article-body details-narrow">{post.content.map((p,i)=><p key={i}>{p}</p>)}<h2>نصيحة أخيرة</h2><p>أفضل طريقة لتطوير مستواك في التصوير هي التجربة المستمرة. خذ الفكرة وطبّقها أكثر من مرة، ثم راجع صورك وحدد ما الذي نجح وما الذي يحتاج إلى تحسين.</p><div className="article-quote">الصورة الجيدة تبدأ بالملاحظة قبل أن تبدأ بالكاميرا.</div></div></article>
}
