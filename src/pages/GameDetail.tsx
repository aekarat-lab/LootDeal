import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { gameRepository } from '../data/games';
import type { Game, Platform, Edition } from '../types/game';
import Platforms from '../components/Platforms';
import { WishlistButton } from '../components/GameCard';
import PlatformSelector from '../components/PlatformSelector';
import EditionSelector from '../components/EditionSelector';
import PriceComparison from '../components/PriceComparison';
import PriceHistory from '../components/PriceHistory';
import NotFound from './NotFound';
function Detail({game}:{game:Game}){const [platform,setPlatform]=useState<Platform>(game.platforms[0]);const [edition,setEdition]=useState<Edition>('Standard');const offers=game.stores.filter(o=>o.platform===platform&&o.edition===edition);const current=Math.min(...offers.filter(o=>o.inStock).map(o=>o.price));return <main><div className="detail-backdrop" style={{backgroundImage:`linear-gradient(0deg,#0d0d0f,transparent),url(${game.heroImage})`}}/><div className="container detail-content"><div className="breadcrumb"><Link to="/">หน้าแรก</Link><ChevronRight size={14}/><span>{game.title}</span></div><section className="game-overview"><img className="detail-cover" src={game.cover} alt={game.title}/><div><p className="eyebrow">#{game.popularityRank} เกมยอดนิยม</p><h1>{game.title}</h1><p>{game.genres.join(' • ')}</p><Platforms platforms={game.platforms} labels/><p className="muted">{game.description}</p><div className="wishlist-detail"><WishlistButton game={game}/><span>เพิ่ม Wishlist</span></div></div></section><section className="selection"><h2><span className="step">1</span> เลือกแพลตฟอร์มของคุณ</h2><PlatformSelector value={platform} available={game.platforms} onChange={setPlatform}/><EditionSelector value={edition} editions={game.editions} onChange={setEdition}/></section><PriceComparison offers={offers}/><PriceHistory key={`${game.id}:${platform}:${edition}`} gameId={game.id} platform={platform} edition={edition} price={current} normal={offers[0]?.normalPrice||game.normalPrice}/></div></main>}
export default function GameDetail(){const {slug=''}=useParams();const game=gameRepository.get(slug);return game?<Detail key={game.id} game={game}/>:<NotFound/>}

