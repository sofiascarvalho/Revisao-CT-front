import { useState } from 'react'
import { Link } from 'react-router-dom'
import { createUser } from '../services/api'
import './register.css'

export default function Register() {
  const [login, setLogin] = useState('')
  const [senha, setSenha] = useState('')
  const [fotoPerfil, setFotoPerfil] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleRegister = async () => {
    if (!login || !senha) {
      alert('Preencha login e senha!')
      return
    }
    setError('')
    setLoading(true)
    try {
      const payload = { login, senha, foto_perfil: fotoPerfil || null }
      await createUser(payload)
      alert('Cadastro realizado com sucesso!')
      // TODO: após cadastro, redirecionar para login
    } catch (e) {
      setError(e.message || 'Erro ao cadastrar usuário')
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
          <h1>Criar conta</h1>
          <p className="sub">Preencha os campos para começar</p>
          <div className="pill-field"><span className="icon">👤</span><input placeholder="Login" value={login} onChange={(e) => setLogin(e.target.value)} /></div>
          <div className="pill-field"><span className="icon">🔒</span><input placeholder="Senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} /></div>
          <div className="pill-field"><span className="icon">🖼️</span><input placeholder="URL da foto (opcional)" value={fotoPerfil} onChange={(e) => setFotoPerfil(e.target.value)} /></div>
          <div className="actions">
            <button className="primary" onClick={handleRegister} disabled={loading}>{loading ? 'Cadastrando...' : 'Cadastrar'}</button>
            <Link to="/login" className="muted">Já tenho conta</Link>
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
