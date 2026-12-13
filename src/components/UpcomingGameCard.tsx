import { Link } from 'react-router-dom';
import { ArrowRight, Flame } from 'lucide-react';
import type { UpcomingGame } from '../types/game';
import { releaseLabel } from '../data/discovery';
import Platforms from './Platforms';
import ReleaseCountdown from './ReleaseCountdown';
import FollowGameButton from './FollowGameButton';
export default function UpcomingGameCard({game,featured=false}:{game:UpcomingGame;featured?:boolean}){return <article className={`upcoming-card ${featured?'upcoming-featured':''}`}><Link className="upcoming-image" to={`/upcoming/${game.slug}`}><img src={game.heroImage} alt={game.title} loading="lazy"/></Link><div className="upcoming-copy">{featured&&<span className="trending-badge"><Flame size={14}/> {game.trending?'มาแรง · เกมที่ถูกจับตามอง':'เกมที่น่าติดตาม'}</span>}<Link to={`/upcoming/${game.slug}`}><h3>{game.title}</h3></Link>{featured&&<p className="upcoming-description">{game.description}</p>}<div className="upcoming-release">{featured&&<small>วันที่วางจำหน่าย</small>}<strong>{releaseLabel(game)}</strong><ReleaseCountdown releaseDate={game.releaseDate}/></div>{game.platforms.length?<Platforms platforms={game.platforms} labels/>:<p className="unconfirmed">แพลตฟอร์ม: รอประกาศอย่างเป็นทางการ</p>}<div className="upcoming-actions">{featured&&<Link className="button small" to={`/upcoming/${game.slug}`}>ดูรายละเอียด <ArrowRight size={15}/></Link>}<FollowGameButton id={game.id}/></div></div></article>}

