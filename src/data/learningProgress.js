import { useEffect, useState } from 'react'

export const VIDEO_COUNT = 5
export const MODULE_IDS = ['pretest', ...Array.from({ length: VIDEO_COUNT }, (_, index) => 'video-' + index), 'summary', 'quiz', 'exam']
export const PASSING_SCORE = 80

const PROGRESS_EVENT = 'videobelajar:progress'
const progressKey = (courseId) => 'videobelajar-progress-' + courseId

function readResult(mode, courseId) {
  try {
    const stored = JSON.parse(localStorage.getItem('videobelajar-result-' + mode + '-' + courseId) || 'null')
    return Number.isInteger(stored?.score) ? stored.score : null
  } catch {
    return null
  }
}

export function readDoneModules(courseId) {
  let visited = []
  try {
    const stored = JSON.parse(localStorage.getItem(progressKey(courseId)) || '[]')
    if (Array.isArray(stored)) visited = stored.filter((id) => MODULE_IDS.includes(id))
  } catch {
    // Start from zero when storage is unavailable.
  }
  const done = new Set(visited)
  if (readResult('Pretest', courseId) !== null) done.add('pretest')
  if (readResult('Quiz', courseId) >= PASSING_SCORE) done.add('quiz')
  if (readResult('UjianAkhir', courseId) >= PASSING_SCORE) done.add('exam')
  return done
}

export function markModuleDone(courseId, id) {
  const done = readDoneModules(courseId)
  if (done.has(id)) return
  done.add(id)
  try {
    localStorage.setItem(progressKey(courseId), JSON.stringify([...done]))
  } catch {
    // Progress still updates on screen for this visit.
  }
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: courseId }))
}

export function useDoneModules(courseId) {
  const [done, setDone] = useState(() => readDoneModules(courseId))

  useEffect(() => {
    setDone(readDoneModules(courseId))
    const handleProgress = (event) => {
      if (event.detail === courseId) setDone(readDoneModules(courseId))
    }
    window.addEventListener(PROGRESS_EVENT, handleProgress)
    return () => window.removeEventListener(PROGRESS_EVENT, handleProgress)
  }, [courseId])

  return done
}
