import CharacterCard from './CharacterCard'
import './BattleArena.css'

function BattleArena({ characters, scores, leaderId, onClick }) {
  const isTied = leaderId === null

  return (
    <section className="arena" aria-label="클릭 대결 아레나">
      <CharacterCard
        character={characters[0]}
        count={scores[characters[0].id]}
        isLeading={leaderId === characters[0].id}
        isTied={isTied}
        onClick={onClick}
      />

      <div className="arena__vs" aria-hidden="true">
        VS
      </div>

      <CharacterCard
        character={characters[1]}
        count={scores[characters[1].id]}
        isLeading={leaderId === characters[1].id}
        isTied={isTied}
        onClick={onClick}
      />
    </section>
  )
}

export default BattleArena
