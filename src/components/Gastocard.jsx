function GastoCard({ gasto }) {
  return (
    <div style={styles.card}>
      <p style={styles.concepto}>{gasto.title}</p>
      <p style={styles.categoria}>{gasto.categoria || 'General'}</p>
      {gasto.monto && <p style={styles.monto}>${gasto.monto}</p>}
    </div>
  )
}

const styles = {
  card: { backgroundColor: '#fff', padding: '1.2rem', borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)', borderLeft: '4px solid #27ae60' },
  concepto: { margin: '0 0 0.3rem', fontWeight: 'bold', color: '#2c3e50' },
  categoria: { margin: '0 0 0.3rem', color: '#888', fontSize: '0.85rem', textTransform: 'capitalize' },
  monto: { margin: 0, color: '#27ae60', fontWeight: 'bold', fontSize: '1.1rem' },
}

export default GastoCard