import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginWithCredentials } from '../services/api'
import './login.css' // se quiser adicionar estilos
import bookImg from '../assets/book-removebg-preview.png'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = async () => {
    if (!username || !password) {
      alert('Preencha todos os campos!')
      return
    }
    setError('')
    setLoading(true)
    try {
      const user = await loginWithCredentials(username, password)
      if (!user) {
        setError('Credenciais inválidas')
      } else {
        navigate('/principal')
      }
    } catch (e) {
      setError(e.message || 'Erro ao autenticar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="screen login">
      <div className="card">
        <div className="left">
          <div className="logo-row">
            <span>BookSystem</span>
          </div>
          <h1>Bem-vindo ao seu Estoque de Livros!</h1>
          <p className="sub">Entre com seu E-mail e Senha abaixo.</p>
          <div className="pill-field">
            <input
              type="text"
              placeholder="Usuário"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="pill-field">
            <input
              type="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="aux-row">
            <a className="muted" href="#">Esqueceu a senha?</a>
          </div>
          <div className="actions">
            <button className="primary" onClick={handleLogin} disabled={loading}>{loading ? 'Entrando...' : 'Login'}</button>
            <a className="muted" href="/register">Cadastrar</a>
          </div>
          {error && <div className="error-msg">{error}</div>}
        </div>
        <div className="logo">
          <img className="hero-image" src={bookImg} alt="Logo Bibliotech" />
        </div>
      </div>
    </div>
  )
}
