import { useState } from 'react'
import ChecklistItem from './ChecklistItem'

function getRemainingMessage(remaining) {
  if (remaining === 1) {
    return 'Pozostał jeszcze 1 punkt do sprawdzenia przed wyjazdem na stację.'
  }

  const lastTwo = remaining % 100
  const lastOne = remaining % 10
  if (lastOne >= 2 && lastOne <= 4 && !(lastTwo >= 12 && lastTwo <= 14)) {
    return `Pozostały jeszcze ${remaining} punkty do sprawdzenia przed wyjazdem na stację.`
  }

  return `Pozostało jeszcze ${remaining} punktów do sprawdzenia przed wyjazdem na stację.`
}

function Checklist({ sectionData, items }) {
  const [checkedIds, setCheckedIds] = useState([])
  const [hasLpg, setHasLpg] = useState(false)

  const visibleItems = items.filter((item) => hasLpg || !item.onlyLpg)
  const totalCount = visibleItems.length
  const checkedCount = visibleItems.filter((item) =>
    checkedIds.includes(item.id)
  ).length
  const progressPercent =
    totalCount > 0 ? Math.round((checkedCount / totalCount) * 100) : 0
  const remainingCount = totalCount - checkedCount

  const handleToggleItem = (id) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    )
  }

  const handleToggleLpg = () => {
    setHasLpg((prev) => !prev)
  }

  const handleReset = () => {
    setCheckedIds([])
  }

  let statusType = 'idle'
  let statusIcon = 'fa-solid fa-clipboard-list'
  let statusMessage =
    'Zaznacz kolejne punkty na liście, aby upewnić się, że wszystko masz gotowe przed wyjazdem.'

  if (progressPercent === 100 && totalCount > 0) {
    statusType = 'complete'
    statusIcon = 'fa-solid fa-circle-check'
    statusMessage =
      'Wszystko gotowe! Możesz śmiało przyjechać na przegląd do SKP MOTO CENTRUM.'
  } else if (progressPercent > 0) {
    statusType = 'in-progress'
    statusIcon = 'fa-solid fa-list-check'
    statusMessage = getRemainingMessage(remainingCount)
  }

  return (
    <section className="section-padding bg-alt" id="checklista">
      <div className="container">
        <h2 className="section-title">{sectionData.title}</h2>
        <p className="section-subtitle">{sectionData.subtitle}</p>

        <div className="checklist-box">
          <div className="checklist-top">
            <div className="checklist-progress-header">
              <div className="checklist-counter">
                <span className="checklist-counter-label">
                  Postęp przygotowania:
                </span>{' '}
                <strong>
                  {checkedCount} / {totalCount}
                </strong>
              </div>
              <span
                className={`checklist-percent${progressPercent === 100 ? ' complete' : ''}`}
              >
                {progressPercent}%
              </span>
            </div>

            <div
              className="checklist-progress-bar"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Postęp przygotowania do przeglądu technicznego"
            >
              <div
                className={`checklist-progress-fill${progressPercent === 100 ? ' complete' : ''}`}
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>

            <div className="checklist-controls">
              <label className="checklist-lpg-toggle" htmlFor="checklist-lpg">
                <input
                  id="checklist-lpg"
                  type="checkbox"
                  checked={hasLpg}
                  onChange={handleToggleLpg}
                />
                <span className="checklist-switch" aria-hidden="true"></span>
                <span className="checklist-lpg-text">
                  <i className="fa-solid fa-gas-pump" aria-hidden="true"></i>
                  Pojazd posiada instalację LPG / CNG
                </span>
              </label>

              <button
                type="button"
                className="checklist-reset-btn"
                onClick={handleReset}
                disabled={checkedCount === 0}
              >
                <i className="fa-solid fa-rotate-left" aria-hidden="true"></i>
                Wyczyść zaznaczenia
              </button>
            </div>
          </div>

          <ul className="checklist-list">
            {visibleItems.map((item) => (
              <ChecklistItem
                key={item.id}
                item={item}
                isChecked={checkedIds.includes(item.id)}
                onToggle={() => handleToggleItem(item.id)}
              />
            ))}
          </ul>

          <div
            className={`checklist-status checklist-status-${statusType}`}
            role="status"
            aria-live="polite"
          >
            <i className={statusIcon} aria-hidden="true"></i>
            <span>{statusMessage}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Checklist
