import { Heart, UserRound } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import LootBot from './LootBot';
import SearchBar from './SearchBar';
import { useWishlist } from '../state';
export function Logo(){return <Link to="/" className="logo" aria-label="LootDeal หน้าแรก"><LootBot/><span><strong>LOOT<span>DEAL</span></strong><small>PLAY MORE. PAY LESS.</small></span></Link>}
export default function Header(){const {ids}=useWishlist();return <header className="site-header"><div className="header-inner"><Logo/><nav aria-label="เมนูหลัก"><NavLink to="/" end>หน้าแรก</NavLink><NavLink to="/search">เกมยอดนิยม</NavLink><NavLink to="/deals">ลดราคา</NavLink><NavLink to="/upcoming">เกมใหม่</NavLink><NavLink to="/news">ข่าวสาร</NavLink></nav><SearchBar/><div className="header-actions"><NavLink to="/wishlist" className="wishlist-nav" aria-label="Wishlist"><Heart size={24}/>{ids.length>0&&<span>{ids.length}</span>}</NavLink><NavLink to="/login"><UserRound size={22}/><span>เข้าสู่ระบบ</span></NavLink></div></div></header>}

