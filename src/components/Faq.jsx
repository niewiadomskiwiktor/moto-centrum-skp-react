import FaqItem from './FaqItem'

function Faq({ title, items }) {
  return (
    <section className="section-padding bg-alt" id="faq">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <div className="faq-accordion">
          {items.map((item) => (
            <FaqItem
              key={item.id}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Faq
