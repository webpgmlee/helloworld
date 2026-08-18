import './BattleBar.css'

function BattleBar({ characters, scores, total }) {
  const [cat, dog] = characters
  const catPercent = total === 0 ? 50 : (scores[cat.id] / total) * 100
  const dogPercent = 100 - catPercent

  return (
    <section className="battle-bar" aria-label="클릭 경쟁 현황">
      <div className="battle-bar__labels">
        <span style={{ color: cat.accent }}>
          {cat.emoji} {catPercent.toFixed(0)}%
        </span>
        <span style={{ color: dog.accent }}>
          {dogPercent.toFixed(0)}% {dog.emoji}
        </span>
      </div>

      <div
        className="battle-bar__track"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(catPercent)}
        aria-label={`${cat.name} ${catPercent.toFixed(0)}퍼센트, ${dog.name} ${dogPercent.toFixed(0)}퍼센트`}
      >
        <div
          className="battle-bar__fill battle-bar__fill--cat"
          style={{ width: `${catPercent}%` }}
        />
        <div
          className="battle-bar__fill battle-bar__fill--dog"
          style={{ width: `${dogPercent}%` }}
        />
      </div>
    </section>
  )
}

export default BattleBar
