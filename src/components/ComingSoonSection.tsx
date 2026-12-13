import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { catalogService } from '../services/catalog';
import { useResource } from '../hooks/useResource';
import ResourceState from './ResourceState';
import UpcomingGameCard from './UpcomingGameCard';
export default function ComingSoonSection(){const state=useResource(catalogService.upcoming);return <section className="discovery-section"><div className="section-heading"><div><h2 className="coming-title">COMING SOON</h2><p className="discovery-subtitle">เกมใหม่ที่ทุกคนกำลังรอ</p></div><Link to="/upcoming">ดูทั้งหมด <ArrowRight size={17}/></Link></div><ResourceState {...state} empty={!state.data?.length}>{state.data?.length&&<div className="coming-layout"><UpcomingGameCard game={state.data[0]} featured/><div className="upcoming-list">{state.data.slice(1,4).map(game=><UpcomingGameCard game={game} key={game.id}/>)}</div></div>}</ResourceState></section>}
