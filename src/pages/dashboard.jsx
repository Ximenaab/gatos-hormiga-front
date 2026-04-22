import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import GastoCard from '../components/GastoCard'

function Dashboard() {
  const [gastos, setGastos] = useState([])
  const [form, setForm] = useState({ concepto: '', monto: '', categoria: '' })
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) { navigate('/'); return }

    setGastos([
      { id: 1, title: 'Tinto de la mañana', categoria: 'comida', monto: 2000 },
      { id: 2, title: 'Bus al trabajo', categoria: 'transporte', monto: 3500 },
      { id: 3, title: 'Almuerzo ejecutivo', categoria: 'comida', monto: 15000 },
      { id: 4, title: 'Netflix', categoria: 'entretenimiento', monto: 17900 },
      { id: 5, title: 'Medicamento tos', categoria: 'salud', monto: 8500 },
      { id: 6, title: 'Snacks oficina', categoria: 'comida', monto: 4200 },
    ])
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleAgregarGasto = () => {
    if (!form.concepto || !form.monto || !form.categoria) {
      Swal.fire({ icon: 'warning', title: 'Incompleto', text: 'Completa todos los campos del gasto.' })
      return
    }
    const nuevoGasto = { id: Date.now(), title: form.concepto,
      monto: form.monto, categoria: form.categoria }
    setGastos([nuevoGasto, ...gastos])
    setForm({ concepto: '', monto: '', categoria: '' })
    Swal.fire({ icon: 'success', title: '¡Gasto registrado!', text: `${form.concepto} - $${form.monto}` })
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/')
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h2 style={styles.logo}>💸 Gastos Hormiga</h2>
        <button style={styles.logoutBtn} onClick={handleLogout}>Cerrar sesión</button>
      </header>

      <main style={styles.main}>
        <section style={styles.formSection}>
          <h3 style={styles.sectionTitle}>Registrar Gasto</h3>
          <div style={styles.formGrid}>
            <input style={styles.input} name="concepto" placeholder="Concepto"
              value={form.concepto} onChange={handleChange} />
            <input style={styles.input} name="monto" placeholder="Monto" type="number"
              value={form.monto} onChange={handleChange} />
            <select style={styles.input} name="categoria" value={form.categoria} onChange={handleChange}>
              <option value="">Categoría</option>
              <option value="comida">🍔 Comida</option>
              <option value="transporte">🚌 Transporte</option>
              <option value="entretenimiento">🎮 Entretenimiento</option>
              <option value="salud">💊 Salud</option>
              <option value="otro">📦 Otro</option>
            </select>
            <button style={styles.btn} onClick={handleAgregarGasto}>+ AGREGAR</button>
          </div>
        </section>

        <section>
          <h3 style={styles.sectionTitle}>Mis Gastos Recientes</h3>
          <div style={styles.grid}>
            {gastos.map((gasto) => (
              <GastoCard key={gasto.id} gasto={gasto} />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#2c3e50', color: '#fff', padding: '1rem 2rem',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  logo: { margin: 0 },
  logoutBtn: { backgroundColor: 'transparent', color: '#fff', border: '1px solid #fff',
    padding: '0.4rem 1rem', cursor: 'pointer', borderRadius: '4px' },
  main: { padding: '2rem' },
  formSection: { backgroundColor: '#fff', padding: '1.5rem', borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)', marginBottom: '2rem' },
  sectionTitle: { marginTop: 0, color: '#2c3e50' },
  formGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '1rem', alignItems: 'end' },
  input: { padding: '0.8rem', border: '1px solid #ddd', borderRadius: '4px',
    fontSize: '0.95rem', width: '100%', boxSizing: 'border-box' },
  btn: { padding: '0.8rem', backgroundColor: '#27ae60', color: '#fff',
    border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.95rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1rem' },
}

export default Dashboard