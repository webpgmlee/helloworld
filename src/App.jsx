import BattleArena from './components/BattleArena'
import BattleBar from './components/BattleBar'
import Header from './components/Header'
import { CHARACTERS } from './data/characters'
import { useBattle } from './hooks/useBattle'
import './App.css'

function getStatus(leaderId, total) {
  if (total === 0) return '캐릭터를 클릭해서 응원해 주세요!'
  if (!leaderId) return '지금은 팽팽한 무승부예요!'

  const leader = CHARACTERS.find((character) => character.id === leaderId)
  return `${leader.emoji} ${leader.name}가 앞서고 있어요!`
}

function App() {
  const { scores, increment, reset, total, leaderId } = useBattle()

  return (
    <div className="app">
      <Header status={getStatus(leaderId, total)} />

      <main className="app__main">
        <BattleArena
          characters={CHARACTERS}
          scores={scores}
          leaderId={leaderId}
          onClick={increment}
        />
        <BattleBar characters={CHARACTERS} scores={scores} total={total} />
        <p className="app__total">총 클릭 {total}회</p>
        <button type="button" className="app__reset" onClick={reset}>
          다시 시작
        </button>
      </main>
    </div>
  )
}

export default App
