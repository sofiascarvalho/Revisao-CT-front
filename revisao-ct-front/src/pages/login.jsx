import { useState } from 'react'
import './login.css' // se quiser adicionar estilos

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = () => {
    if (!username || !password) {
      alert('Preencha todos os campos!')
      return
    }

    console.log('Usuário:', username)
    console.log('Senha:', password)
    alert('Login realizado (simulação)')
  }

  return (
        <div className="container-login">
      <h2>Icone</h2>
      <div className="input-group">
        
        <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="username"
      />
      </div>
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="password"
      />
      <button className="buttonLogin" onClick={handleLogin}>
        Entrar
      </button>

    </div>
  )
}
