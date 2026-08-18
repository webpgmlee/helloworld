import { useEffect, useRef, useState } from 'react'
import CharacterFace, { pickReaction } from './CharacterFace'
import './CharacterCard.css'

let burstId = 0

function CharacterCard({ character, count, isLeading, isTied, onClick }) {
  const [bursts, setBursts] = useState([])
  const [pressed, setPressed] = useState(false)
  const [expression, setExpression] = useState('idle')
  const expressionTimer = useRef(null)

  useEffect(() => {
    return () => window.clearTimeout(expressionTimer.current)
  }, [])

  const handleClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const id = burstId++

    setBursts((prev) => [...prev, { id, x, y }])
    setPressed(true)
    setExpression((current) => pickReaction(current))
    onClick(character.id)

    window.clearTimeout(expressionTimer.current)
    expressionTimer.current = window.setTimeout(() => {
      setExpression('idle')
    }, 900)

    window.setTimeout(() => {
      setPressed(false)
    }, 120)

    window.setTimeout(() => {
      setBursts((prev) => prev.filter((burst) => burst.id !== id))
    }, 700)
  }

  return (
    <button
      type="button"
      className={[
        'character-card',
        `character-card--${character.id}`,
        isLeading ? 'is-leading' : '',
        pressed ? 'is-pressed' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={{
        '--accent': character.accent,
        '--accent-soft': character.accentSoft,
        '--glow': character.glow,
      }}
      onClick={handleClick}
      aria-label={`${character.name} 클릭. 현재 ${count}표`}
    >
      {isLeading && !isTied && <span className="character-card__crown">👑</span>}

      <span className="character-card__face">
        <CharacterFace key={expression} type={character.id} expression={expression} />
      </span>
      <span className="character-card__name">{character.name}</span>
      <span className="character-card__count">{count}</span>
      <span className="character-card__hint">클릭해서 응원하기</span>

      {bursts.map((burst) => (
        <span
          key={burst.id}
          className="character-card__burst"
          style={{ left: burst.x, top: burst.y }}
        >
          +1
        </span>
      ))}
    </button>
  )
}

export default CharacterCard
