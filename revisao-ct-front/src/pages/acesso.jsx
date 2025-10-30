import { Link, useNavigate } from 'react-router-dom'
import './acesso.css'
import bookImg from '../assets/book-removebg-preview.png'

export default function Acesso() {
  const navigate = useNavigate()
  return (
    <div className="screen access">
      <div className="card">
        <div className="left">
          <div className="logo-row">
            <div className="logo-dot" />
            <span>Bibliotech</span>
          </div>
          <h1>Bem-vindo</h1>
          <p className="sub">Gerencie acervos, estoque e operações em um só lugar.</p>
          <div className="actions">
            <button className="primary" onClick={() => navigate('/login')}>Entrar</button>
            <Link className="muted" to="/register">Criar conta</Link>
          </div>
        </div>
        <div className="right">
          <div className="curve" />
          <img className="hero-image" src={bookImg} alt="Logo Bibliotech" />
        </div>
      </div>
    </div>
  )
}
