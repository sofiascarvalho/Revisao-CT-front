import { Link, useNavigate } from 'react-router-dom'
import './acesso.css'

export default function Acesso() {
  const navigate = useNavigate()
  return (
    <div className="screen">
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
          <div className="layers">
            <div className="layer l1" />
            <div className="layer l2" />
            <div className="layer l3" />
          </div>
        </div>
      </div>
    </div>
  )
}
