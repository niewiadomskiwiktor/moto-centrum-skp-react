function StatCard({ icon, number, text }) {
  return (
    <div className="stat-card">
      <i className={`${icon} stat-icon`}></i>
      <div className="stat-number">{number}</div>
      <p className="stat-text">{text}</p>
    </div>
  )
}

export default StatCard
