import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useResource } from '../hooks/useResource';
import { catalogService } from '../services/catalog';
import NewsCard from './NewsCard';
import ResourceState from './ResourceState';
export default function NewsSection(){const state=useResource(catalogService.news);return <section className="discovery-section news-section"><div className="section-heading"><div><h2>ข่าวเกมล่าสุด</h2><p className="discovery-subtitle">อัปเดตข่าวสาร เกมใหม่ ตัวอย่างเกม และวันวางจำหน่าย</p></div><Link to="/news">ดูทั้งหมด <ArrowRight size={17}/></Link></div><ResourceState {...state} empty={!state.data?.length}><div className="news-grid">{state.data?.slice(0,4).map(item=><NewsCard key={item.id} item={item}/>)}</div></ResourceState></section>}
