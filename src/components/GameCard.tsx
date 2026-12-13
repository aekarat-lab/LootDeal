import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Game } from '../types/game';
import { money } from '../data/games';
import { useWishlist } from '../state';
import Platforms from './Platforms';
export function WishlistButton({game,className=''}:{game:Game;className?:string}){const {ids,toggle}=useWishlist();const saved=ids.includes(game.id);return <button className={`heart ${saved?'saved':''} ${className}`} aria-label={`${saved?'นำออกจาก':'เพิ่ม'} Wishlist: ${game.title}`} aria-pressed={saved} onClick={()=>toggle(game.id)}><Heart size={20} fill={saved?'currentColor':'none'}/></button>}
export default function GameCard({game}:{game:Game}){return <article className="game-card"><Link to={`/game/${game.slug}`} className="cover-link"><img src={game.cover} alt={game.title} loading="lazy"/><span className={`rank ${game.popularityRank<=3?'top':''}`}>#{game.popularityRank}</span></Link><WishlistButton game={game}/><div className="card-info"><Link to={`/game/${game.slug}`} className="game-title">{game.title}</Link><Platforms platforms={game.platforms}/><div className="card-price"><span className="price">{money(game.lowestPrice)}</span><span className="discount">-{game.discount}%</span></div></div></article>}
