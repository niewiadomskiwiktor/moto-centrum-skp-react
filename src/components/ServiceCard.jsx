function ServiceCard({ icon, title, description }) {
  return (
    <article className="service-card">
      <div className="service-content">
        <div className="service-icon">
          <i className={icon}></i>
        </div>
        <h3 className="service-title">{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  )
}

export default ServiceCard
