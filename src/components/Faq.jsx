import { useState } from 'react'
import FaqItem from './FaqItem'

function Faq({ title, items }) {
  const [activeIndex, setActiveIndex] = useState(null)

  const handleToggle = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index))
  }

  return (
    <section className="section-padding bg-alt" id="faq">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <div className="faq-accordion">
          {items.map((item, index) => (
            <FaqItem
              key={item.id}
              question={item.question}
              answer={item.answer}
              isOpen={activeIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Faq
