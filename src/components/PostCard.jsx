import { Link } from 'react-router-dom';
import { Clock, ArrowLeft } from 'lucide-react';
export default function PostCard({post,view='grid'}){
  return <article className={`post-card ${view==='list'?'list-card':''}`}>
    <Link to={`/blog/${post.id}`} className="post-image"><img src={post.image} alt={post.title}/>{post.featured&&<span className="featured-badge">مميز</span>}</Link>
    <div className="post-body"><div className="post-meta"><span className="category">{post.category}</span><span><Clock size={15}/>{post.readTime} للقراءة</span></div>
      <Link to={`/blog/${post.id}`}><h3>{post.title}</h3></Link><p>{post.excerpt}</p>
      <div className="post-foot"><div><strong>{post.author}</strong><small>{post.date}</small></div><Link className="read-more" to={`/blog/${post.id}`}>اقرأ المقال <ArrowLeft size={17}/></Link></div>
    </div>
  </article>
}
