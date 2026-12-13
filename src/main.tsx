import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { Gamepad2, Github, Youtube } from 'lucide-react';
import Header, { Logo } from './components/Header';
import Home from './pages/Home';
import Upcoming from './pages/Upcoming';
import News from './pages/News';
import GameDetail from './pages/GameDetail';
import Search from './pages/Search';
import Wishlist from './pages/Wishlist';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import { WishlistProvider } from './state';
import './styles.css';
function App(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo(0,0)},[pathname]);return <><a className="skip-link" href="#content">ข้ามไปยังเนื้อหา</a><Header/><div id="content"><Routes><Route path="/" element={<Home/>}/><Route path="/game/:slug" element={<GameDetail/>}/><Route path="/search" element={<Search/>}/><Route path="/deals" element={<Search/>}/><Route path="/new" element={<Search/>}/><Route path="/upcoming" element={<Upcoming/>}/><Route path="/upcoming/:slug" element={<Upcoming/>}/><Route path="/news" element={<News/>}/><Route path="/news/:slug" element={<News/>}/><Route path="/wishlist" element={<Wishlist/>}/><Route path="/login" element={<Login/>}/><Route path="/about" element={<main className="container listing"><h1>เกี่ยวกับ LootDeal</h1><p>เปรียบเทียบราคาเกมจากหลายร้าน เล่นได้มากขึ้น ในราคาที่คุ้มกว่า</p><p className="muted">เว็บไซต์ต้นแบบนี้ใช้ข้อมูลราคาจำลอง ไม่ได้จำหน่ายเกมโดยตรง</p><h2>ความเป็นส่วนตัว</h2><p>Wishlist และราคาเป้าหมายเก็บในเบราว์เซอร์ของคุณเท่านั้น ไม่มีระบบบัญชีหรือการแจ้งเตือนจริง</p><h2>เงื่อนไขการใช้งาน</h2><p>โปรดตรวจสอบราคา แพลตฟอร์ม และข้อจำกัดภูมิภาคที่ร้านค้าก่อนซื้อ</p></main>}/><Route path="*" element={<NotFound/>}/></Routes></div><footer><div className="container footer-inner"><Logo/><p>เปรียบเทียบราคาเกมจากหลายร้าน<br/>เล่นได้มากขึ้น ในราคาที่คุ้มกว่า</p><div className="footer-links"><Link to="/about">เกี่ยวกับเรา</Link><Link to="/about">ความเป็นส่วนตัว</Link><Link to="/about">เงื่อนไขการใช้งาน</Link></div><div className="footer-end"><div aria-hidden="true"><Gamepad2 size={19}/><Github size={17}/><Youtube size={19}/></div><small>© 2026 LootDeal. All rights reserved.</small></div></div></footer></>}
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><BrowserRouter><WishlistProvider><App/></WishlistProvider></BrowserRouter></React.StrictMode>);

