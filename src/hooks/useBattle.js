import { useCallback, useMemo, useState } from 'react'
import { CHARACTERS } from '../data/characters'

const INITIAL_SCORES = Object.fromEntries(CHARACTERS.map((c) => [c.id, 0]))

/**
 * 로컬 클릭 대결 상태.
 * 이후 Firebase / Supabase 연동 시 이 훅 내부만 교체하면 됩니다.
 */
export function useBattle() {
  const [scores, setScores] = useState(INITIAL_SCORES)

  const increment = useCallback((characterId) => {
    setScores((prev) => ({
      ...prev,
      [characterId]: prev[characterId] + 1,
    }))
  }, [])

  const reset = useCallback(() => {
    setScores(INITIAL_SCORES)
  }, [])

  const total = useMemo(
    () => Object.values(scores).reduce((sum, n) => sum + n, 0),
    [scores],
  )

  const leaderId = useMemo(() => {
    const [first, second] = CHARACTERS
    if (scores[first.id] === scores[second.id]) return null
    return scores[first.id] > scores[second.id] ? first.id : second.id
  }, [scores])

  return { scores, increment, reset, total, leaderId }
}
