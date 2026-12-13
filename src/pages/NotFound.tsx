import { Link } from 'react-router-dom';
import LootBot from '../components/LootBot';
export default function NotFound(){return <main className="empty container"><LootBot size={80}/><h1>404 — ไม่พบหน้าที่คุณตามหา</h1><p>ดูเหมือนกล่องนี้จะว่างเปล่า ลองค้นหาเกมใหม่กัน</p><Link className="button" to="/">กลับหน้าแรก →</Link></main>}
