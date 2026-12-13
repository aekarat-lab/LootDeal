import { Link, useParams } from 'react-router-dom';
import { catalogService } from '../services/catalog';
import { useResource } from '../hooks/useResource';
import { useFollowedGames } from '../services/follows';
import { useState } from 'react';
import { releaseLabel } from '../data/discovery';
import ResourceState from '../components/ResourceState';
import UpcomingGameCard from '../components/UpcomingGameCard';
import FollowGameButton from '../components/FollowGameButton';
import Platforms from '../components/Platforms';
import ReleaseCountdown from '../components/ReleaseCountdown';
import NotFound from './NotFound';
export default function Upcoming(){const {slug}=useParams();const state=useResource(catalogService.upcoming);const {ids}=useFollowedGames();const [onlyFollowed,setOnlyFollowed]=useState(false);const game=state.data?.find(item=>item.slug===slug);if(slug&&!state.loading&&!state.error&&!game)return <NotFound/>;return <main className="container listing upcoming-page"><ResourceState {...state} empty={!state.data?.length}>{slug&&game?<><Link className="muted" to="/upcoming">← เกมที่กำลังจะมา</Link><img className="discovery-detail-art" src={game.heroImage} alt={game.title}/><p className="eyebrow">COMING SOON</p><h1>{game.title}</h1><p className="muted">{game.description}</p><div className="release-detail"><span>วันที่วางจำหน่าย</span><strong>{releaseLabel(game)}</strong><ReleaseCountdown releaseDate={game.releaseDate}/></div>{game.platforms.length?<Platforms platforms={game.platforms} labels/>:<p className="muted">แพลตฟอร์ม: รอประกาศอย่างเป็นทางการ</p>}<FollowGameButton id={game.id}/><p className="fine-print">ข้อมูลประกาศอาจเปลี่ยนแปลง • ตรวจสอบ {game.verifiedAt} • <a href={game.sourceUrl} target="_blank" rel="noopener noreferrer">อ่านรายละเอียดจากผู้พัฒนา ↗</a></p></>:<><p className="eyebrow">COMING SOON</p><h1>เกมใหม่ที่ทุกคนกำลังรอ</h1><div className="filters"><label><input type="checkbox" checked={onlyFollowed} onChange={e=>setOnlyFollowed(e.target.checked)}/> เฉพาะเกมที่กำลังติดตาม ({ids.length})</label><Link to="/new">เกมใหม่ในแค็ตตาล็อก →</Link></div><div className="upcoming-catalog">{state.data?.filter(game=>!onlyFollowed||ids.includes(game.id)).map(game=><UpcomingGameCard key={game.id} game={game}/>)}</div>{onlyFollowed&&!state.data?.some(game=>ids.includes(game.id))&&<p className="resource-state">ยังไม่มีเกมที่ติดตาม กดหัวใจเพื่อเก็บเกมที่คุณรอ</p>}</>}</ResourceState></main>}

