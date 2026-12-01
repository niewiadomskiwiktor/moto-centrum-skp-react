function TopBar({ href, textBefore, highlightText }) {
  return (
    <div className="top-bar">
      <div className="container">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="top-bar-link"
        >
          <i className="fa-solid fa-wrench"></i> {textBefore}{' '}
          <strong>{highlightText}</strong>{' '}
          <i
            className="fa-solid fa-arrow-up-right-from-square"
            style={{ fontSize: '0.75rem' }}
          ></i>
        </a>
      </div>
    </div>
  )
}

export default TopBar
