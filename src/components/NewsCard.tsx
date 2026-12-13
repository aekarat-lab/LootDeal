import { Link } from 'react-router-dom';
import type { NewsItem } from '../types/news';
import { newsDate } from '../data/discovery';
export default function NewsCard({item}:{item:NewsItem}){return <Link to={`/news/${item.slug}`} className="news-card"><img src={item.image} alt="" loading="lazy"/><div><span className="news-category">{item.category}</span><h3>{item.title}</h3><time dateTime={item.date}>{newsDate(item.date)}</time></div></Link>}
