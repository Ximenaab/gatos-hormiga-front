import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import ENDPOINTS from '../config/api'

function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleLogin = async () => {
    if (!form.email || !form.password) {
      Swal.fire({ icon: 'error', title: 'Campos vacíos', text: 'Por favor completa todos los campos.' })
      return
    }

    try {
      const res = await fetch(ENDPOINTS.login)
      const data = await res.json()

      const fakeToken = data[0].id.toString()
      localStorage.setItem('token', fakeToken)

      Swal.fire({ icon: 'success', title: '¡Bienvenido!', text: 'Sesión iniciada correctamente.' })
        .then(() => navigate('/dashboard'))
    } catch {
      Swal.fire({ icon: 'error', title: 'Error', text: 'No se pudo conectar con el servidor.' })
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>💸 Gastos Hormiga</h2>
        <h3 style={styles.sub}>Iniciar Sesión</h3>
        <input style={styles.input} type="email" name="email"
          placeholder="Correo electrónico" value={form.email} onChange={handleChange} />
        <input style={styles.input} type="password" name="password"
          placeholder="Contraseña" value={form.password} onChange={handleChange} />
        <button style={styles.btn} onClick={handleLogin}>ENTRAR</button>
        <p style={styles.linkText}>
          ¿No tienes cuenta? <Link to="/register" style={styles.link}>Regístrate</Link>
        </p>
      </div>
    </div>
  )
}

const styles = {
  container: { minHeight: '100vh', display: 'flex', justifyContent: 'center',
    alignItems: 'center', backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', padding: '2.5rem', borderRadius: '8px',
    boxShadow: '0 2px 20px rgba(0,0,0,0.1)', display: 'flex',
    flexDirection: 'column', gap: '1rem', width: '320px' },
  title: { textAlign: 'center', color: '#2c3e50', margin: 0 },
  sub: { textAlign: 'center', color: '#666', margin: 0, fontWeight: 'normal' },
  input: { padding: '0.8rem', border: '1px solid #ddd', borderRadius: '4px',
    fontSize: '0.95rem', width: '100%', boxSizing: 'border-box' },
  btn: { padding: '0.9rem', backgroundColor: '#2c3e50', color: '#fff',
    border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.95rem' },
  linkText: { textAlign: 'center', color: '#666', fontSize: '0.9rem' },
  link: { color: '#2980b9', textDecoration: 'none', fontWeight: 'bold' },
}

export default Login