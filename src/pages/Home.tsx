import { Link } from 'react-router-dom';
import { ArrowRight, Flame } from 'lucide-react';
import GameCard from '../components/GameCard';
import DealCard from '../components/DealCard';
import HeroSlider from '../components/HeroSlider';
import ComingSoonSection from '../components/ComingSoonSection';
import NewsSection from '../components/NewsSection';
import ResourceState from '../components/ResourceState';
import { catalogService } from '../services/catalog';
import { useResource } from '../hooks/useResource';
export default function Home(){const state=useResource(catalogService.home);return <><ResourceState {...state} empty={!state.data?.featured.length}>{state.data&&<HeroSlider games={state.data.featured}/>}</ResourceState><main className="container home-content"><section><div className="section-heading"><div><h2><Flame className="flame" fill="currentColor"/> เกมยอดนิยม</h2><p>เกมที่ผู้เล่นกำลังให้ความสนใจในตอนนี้</p></div><Link to="/search">ดูทั้งหมด <ArrowRight size={17}/></Link></div><ResourceState {...state} empty={!state.data?.popular.length}><div className="game-grid">{state.data?.popular.map(game=><GameCard key={game.id} game={game}/>)}</div></ResourceState></section><section className="sale-section"><div className="section-heading"><div><h2><Flame className="flame" fill="currentColor"/> เกมฮิตที่กำลังลดราคา</h2><p>ดีลคุ้ม ๆ สำหรับเกมที่ได้รับความนิยม</p></div><Link to="/deals">ดูทั้งหมด <ArrowRight size={17}/></Link></div><ResourceState {...state} empty={!state.data?.deals.length}><div className="deal-grid">{state.data?.deals.map(game=><DealCard key={game.id} game={game}/>)}</div></ResourceState></section><ComingSoonSection/><NewsSection/></main></>}
