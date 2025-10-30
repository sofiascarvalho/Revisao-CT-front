import { useState } from 'react'
import './principal.css'

export default function Principal() {
  // Estados para login (mesmo que seja apenas exemplo)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Exemplo de função de login (simulada)
  const loginWithCredentials = async (username, password) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (username === 'admin' && password === '123') resolve({ username })
        else resolve(null)
      }, 1000)
    })
  }

  const handlePrincipal = async () => {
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
        // Aqui você pode navegar para a página principal
      }
    } catch (e) {
      setError(e.message || 'Erro ao autenticar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <header>
      <img src="" alt="Logo LionBook" />
      <h1>LionBook - Cadastro</h1>

      {/* Inputs de exemplo */}
      <input 
        type="text" 
        placeholder="Usuário" 
        value={username} 
        onChange={(e) => setUsername(e.target.value)} 
      />
      <input 
        type="password" 
        placeholder="Senha" 
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
      />

      <button className='newBook' onClick={handlePrincipal} disabled={loading}>
        {loading ? 'Carregando...' : 'Novo Livro'}
      </button>
      <button className='estoque' onClick={handlePrincipal} disabled={loading}>
        {loading ? 'Carregando...' : 'Estoque'}
      </button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Idade</th>
            <th>Cidade</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ana</td>
            <td>25</td>
            <td>São Paulo</td>
          </tr>
          <tr>
            <td>Lucas</td>
            <td>30</td>
            <td>Rio de Janeiro</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="3">Total de pessoas: 2</td>
          </tr>
        </tfoot>
      </table>
    </header>
  )
}
