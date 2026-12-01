import StatCard from './StatCard'

function Stats({ stats }) {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat) => (
            <StatCard
              key={stat.id}
              icon={stat.icon}
              number={stat.number}
              text={stat.text}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
