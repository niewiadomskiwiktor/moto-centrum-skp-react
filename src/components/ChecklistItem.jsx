function ChecklistItem({ item, isChecked, onToggle }) {
  const inputId = `checklist-item-${item.id}`

  return (
    <li className={`checklist-item${isChecked ? ' checked' : ''}`}>
      <label className="checklist-item-label" htmlFor={inputId}>
        <span className="checklist-checkbox-wrap">
          <input
            id={inputId}
            type="checkbox"
            className="checklist-checkbox"
            checked={isChecked}
            onChange={onToggle}
          />
          <span className="checklist-checkbox-custom" aria-hidden="true">
            <i className="fa-solid fa-check"></i>
          </span>
        </span>

        <span className="checklist-item-content">
          <span className="checklist-item-header">
            <span className="checklist-item-title">{item.title}</span>
            <span
              className={`checklist-badge${item.onlyLpg ? ' checklist-badge-lpg' : ''}`}
            >
              {item.category}
            </span>
          </span>
          <span className="checklist-item-desc">{item.description}</span>
        </span>
      </label>
    </li>
  )
}

export default ChecklistItem
