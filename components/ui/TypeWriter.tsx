'use client'

import { useEffect, useState } from 'react'

interface Props {
  words: string[]
  speed?: number
  pause?: number
}

export default function TypeWriter({ words, speed = 80, pause = 2200 }: Props) {
  const [displayed, setDisplayed] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPausing, setIsPausing] = useState(false)

  useEffect(() => {
    if (words.length === 0) return
    const currentWord = words[wordIndex % words.length]

    if (isPausing) {
      const t = setTimeout(() => {
        setIsPausing(false)
        setIsDeleting(true)
      }, pause)
      return () => clearTimeout(t)
    }

    if (!isDeleting) {
      // Typing
      if (charIndex < currentWord.length) {
        const t = setTimeout(() => {
          setDisplayed(currentWord.slice(0, charIndex + 1))
          setCharIndex(c => c + 1)
        }, speed)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setIsPausing(true), 0)
        return () => clearTimeout(t)
      }
    } else {
      // Deleting
      if (charIndex > 0) {
        const t = setTimeout(() => {
          setDisplayed(currentWord.slice(0, charIndex - 1))
          setCharIndex(c => c - 1)
        }, speed / 2)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => {
          setIsDeleting(false)
          setWordIndex(i => i + 1)
        }, 0)
        return () => clearTimeout(t)
      }
    }
  }, [charIndex, isDeleting, isPausing, wordIndex, words, speed, pause])

  return (
    <span>
      <span className="text-[var(--text)] font-medium">{displayed}</span>
      <span className="animate-pulse text-hawk-blue ml-0.5">|</span>
    </span>
  )
}
