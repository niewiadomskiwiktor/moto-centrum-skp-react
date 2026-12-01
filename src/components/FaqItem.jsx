function FaqItem({ question, answer }) {
  return (
    <div className="faq-item">
      <button type="button" className="faq-question">
        <span>{question}</span>
        <i className="fa-solid fa-chevron-down faq-icon"></i>
      </button>
      <div className="faq-answer">
        <p>{answer}</p>
      </div>
    </div>
  )
}

export default FaqItem
