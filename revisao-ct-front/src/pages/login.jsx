import { useState } from 'react'
import { loginWithCredentials } from '../services/api'
import './login.css' // se quiser adicionar estilos

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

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
        alert('Login realizado com sucesso!')
        // TODO: navegar para página principal quando existir
      }
    } catch (e) {
      setError(e.message || 'Erro ao autenticar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="screen">
      <div className="card">
        <div className="left">
          <div className="logo-row">
            <div className="logo-dot" />
            <span>Bibliotech</span>
          </div>
          <h1>Bem-vindo ao sistema</h1>
          <p className="sub">Entre com suas credenciais abaixo</p>
          <div className="pill-field">
            <span className="icon">👤</span>
            <input
              type="text"
              placeholder="Usuário"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="pill-field">
            <span className="icon">🔒</span>
            <input
              type="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="aux-row">
            <label className="remember"><input type="checkbox" /> Lembrar-me</label>
            <a className="muted" href="#">Esqueceu a senha?</a>
          </div>
          <div className="actions">
            <button className="primary" onClick={handleLogin} disabled={loading}>{loading ? 'Entrando...' : 'Login'}</button>
            <a className="muted" href="/register">Cadastrar</a>
          </div>
          {error && <div className="error-msg">{error}</div>}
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
