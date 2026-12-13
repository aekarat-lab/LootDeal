import { Link, useParams } from 'react-router-dom';
import { catalogService } from '../services/catalog';
import { useResource } from '../hooks/useResource';
import { newsDate } from '../data/discovery';
import ResourceState from '../components/ResourceState';
import NewsCard from '../components/NewsCard';
import NotFound from './NotFound';
export default function News(){const {slug}=useParams();const state=useResource(catalogService.news);const item=state.data?.find(news=>news.slug===slug);if(slug&&!state.loading&&!state.error&&!item)return <NotFound/>;return <main className="container listing news-page"><ResourceState {...state} empty={!state.data?.length}>{slug&&item?<article className="news-article"><Link className="muted" to="/news">← ข่าวเกมล่าสุด</Link><img className="discovery-detail-art" src={item.image} alt=""/><p className="eyebrow">{item.category}</p><h1>{item.title}</h1><time dateTime={item.date}>{newsDate(item.date)}</time><p>{item.summary}</p><a className="button small" href={item.sourceUrl} target="_blank" rel="noopener noreferrer">อ่านข่าวต้นฉบับ · {item.sourceName} ↗</a></article>:<><h1>ข่าวเกมล่าสุด</h1><p className="muted">อัปเดตข่าวสาร เกมใหม่ ตัวอย่างเกม และวันวางจำหน่าย</p><div className="news-grid">{state.data?.map(item=><NewsCard key={item.id} item={item}/>)}</div></>}</ResourceState></main>}
