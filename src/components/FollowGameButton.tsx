import { Heart } from 'lucide-react';
import { useFollowedGames } from '../services/follows';
export default function FollowGameButton({id}:{id:string}){const {ids,toggle}=useFollowedGames();const followed=ids.includes(id);return <button className={`follow-button ${followed?'following':''}`} aria-pressed={followed} onClick={()=>toggle(id)}><Heart size={16} fill={followed?'currentColor':'none'}/>{followed?'กำลังติดตาม':'ติดตามเกมนี้'}</button>}
