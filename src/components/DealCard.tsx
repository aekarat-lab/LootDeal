import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Game } from '../types/game';
import { money } from '../data/games';
import Platforms from './Platforms';
export default function DealCard({game}:{game:Game}){return <article className="deal-card"><Link to={`/game/${game.slug}`} className="deal-art"><img src={game.heroImage} alt={game.title} loading="lazy"/></Link><div className="deal-info"><Link className="game-title" to={`/game/${game.slug}`}>{game.title}</Link><Platforms platforms={game.platforms}/><div className="deal-bottom"><del>{money(game.normalPrice)}</del><strong className="price">{money(game.lowestPrice)}</strong><span className="discount">-{game.discount}%</span><Link className="button small" to={`/game/${game.slug}`}>ดูราคา <ArrowRight size={14}/></Link></div></div></article>}
