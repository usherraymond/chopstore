'use client'

import React, { useEffect, useState } from 'react'
import './Protecte.css'

const Protecte = () => {
  const text = "Bienvenue sur l'univers de vos habits de rêve"
  const [displayed, setDisplayed] = useState("")
  const speed = 70 // vitesse

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i))
      i++
      if (i > text.length) {
        // petite pause avant de recommencer
        setTimeout(() => {
          i = 0
        }, 500)
      }
    }, speed)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className='background'>
      <div className='habit'>
        <div className='centre'>
          <p className='typewriter'>{displayed}</p>
          {/* tu peux laisser ta 2e phrase en normal ou l'animer aussi */}
        </div>
      </div>
    </div>
  )
}

export default Protecte



