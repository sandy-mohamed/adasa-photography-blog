import { Link } from 'react-router-dom';
import { CameraOff, ArrowRight } from 'lucide-react';
export default function NotFound(){return <section className="not-found"><div><CameraOff size={64}/><b>404</b><h1>الصفحة مش موجودة</h1><p>يبدو أن الرابط الذي تحاول الوصول إليه غير صحيح أو تم نقله.</p><Link className="primary-btn" to="/"><ArrowRight size={18}/> العودة للرئيسية</Link></div></section>}
