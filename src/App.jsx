import { useRef, useState } from 'react'
import './App.css'
import sealImg from './assets/Post by @redtsundere-pngs · 9 images.png'
import bouquetImg from './assets/bouquet.png'

function App() {
  const noBtnRef = useRef(null)
  const btnsRef = useRef(null)
  const yesBtnRef = useRef(null)
  const [envelopeOpened, setEnvelopeOpened] = useState(false)
  const [envelopeAnimating, setEnvelopeAnimating] = useState(false)
  const [envelopeFading, setEnvelopeFading] = useState(false)
  const [sealGone, setSealGone] = useState(false)
  const [sealAnimating, setSealAnimating] = useState(false)
  const [heartBurst, setHeartBurst] = useState(false)
  const [showPaper, setShowPaper] = useState(false)
  const [saidYes, setSaidYes] = useState(false)

  const handleYes = (e) => {
    const btn = e.currentTarget
    btn.classList.add('clicked')
    setTimeout(() => btn.classList.remove('clicked'), 180)
    setSaidYes(true)
  }

  const handleNoClick = (e) => {
    // prevent any click action on the No button
    e.preventDefault()
    e.stopPropagation()
  }

  const handleNoMouseDown = (e) => {
    // move the button away before the click can register
    e.preventDefault()
    handleNoMouseEnter()
  }

  const handleNoMouseEnter = () => {
    const btn = noBtnRef.current
    const container = btnsRef.current
    if (!btn || !container) return

    const containerRect = container.getBoundingClientRect()
    const btnRect = btn.getBoundingClientRect()

    const maxLeft = Math.max(0, containerRect.width - btnRect.width)
    const maxTop = Math.max(0, containerRect.height - btnRect.height)

    const left = Math.random() * maxLeft
    const top = Math.random() * maxTop

    btn.style.position = 'absolute'
    btn.style.left = `${left}px`
    btn.style.top = `${top}px`
    btn.style.transition = 'all 220ms ease'

    // briefly grow the Yes button to encourage clicking it
    const yes = yesBtnRef.current
    if (yes) {
      yes.classList.add('grow')
      setTimeout(() => yes.classList.remove('grow'), 600)
    }
  }

  const openEnvelope = () => {
    setEnvelopeAnimating(true)
    // flap opens, then hearts burst while envelope is still visible
    setTimeout(() => {
      setHeartBurst(true)
    }, 500)
    // fade out envelope after hearts have burst
    setTimeout(() => {
      setEnvelopeFading(true)
    }, 1400)
    // remove envelope and show paper
    setTimeout(() => {
      setEnvelopeAnimating(false)
      setEnvelopeOpened(true)
      setShowPaper(true)
    }, 2000)
  }

  const handleEnvelopeClick = () => {
    if (envelopeOpened || envelopeAnimating) return
    openEnvelope()
  }

  const handleSealClick = (e) => {
    // stop envelope click
    e.stopPropagation()
    if (sealGone) return
    // immediately remove the seal
    setSealGone(true)

    // also trigger envelope opening if it's not already opening/open
    if (!envelopeOpened && !envelopeAnimating) {
      openEnvelope()
    }
  }

  return (
    <div className="valentine-root">
      <div className="hearts" aria-hidden="true">
        <span className="heart h1">❤</span>
        <span className="heart h2">❤</span>
        <span className="heart h3">❤</span>
        <span className="heart h4">❤</span>
        <span className="heart h5">❤</span>
        <span className="heart h6">❤</span>
        <span className="heart h7">❤</span>
        <span className="heart h8">❤</span>
        <span className="heart h9">❤</span>
        <span className="heart h10">❤</span>
        <span className="heart h11">💕</span>
        <span className="heart h12">💖</span>
      </div>

      {!envelopeOpened && (
        <div className={`envelope-container ${envelopeAnimating ? 'opening' : ''} ${envelopeFading ? 'fading' : ''}`} onClick={handleEnvelopeClick} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') handleEnvelopeClick() }}>
          <div className="envelope">
              <div className="envelope-flap" />
              <div className="envelope-body" />
              {!sealGone && (
                <button
                  className={`flap-seal ${sealAnimating ? 'animate' : ''}`}
                  onClick={handleSealClick}
                  aria-label="Seal"
                ><img src={sealImg} alt="Seal" className="seal-img" /></button>
              )}
              {heartBurst && (
                <div className="heart-burst" aria-hidden="true">
                  {['❤','💖','❤','💗','❤','💖','❤','💕','❤','💗','💖','❤','💕','❤','💗','💖','❤','💕','❤','💖'].map((h, i) => (
                    <span key={i} className={`burst-heart b${i}`}>{h}</span>
                  ))}
                </div>
              )}
            </div>
          <div className="envelope-label">A cute letter to my cute Husband!</div>
        </div>
      )}

      <div className={`paper ${showPaper ? 'slide-out' : 'slide-in'}`}>
        <div className="paper-content">
          <h1 className="question"><span style={{fontSize: '2.8rem'}}>Nihalkkkaa....</span><br />Will you be my Valentine?</h1>
          <div className="buttons" ref={btnsRef}>
            <button ref={yesBtnRef} className="btn yes" onClick={handleYes}>Yes</button>
            <button
              ref={noBtnRef}
              className="btn no"
              onMouseEnter={handleNoMouseEnter}
              onMouseDown={handleNoMouseDown}
              onClick={handleNoClick}
              tabIndex={-1}
            >No</button>
          </div>
        </div>
      </div>
      {saidYes && (
        <div className="yes-overlay">
          <div className="yes-card">
            <img src={bouquetImg} alt="Bouquet" className="bouquet-img" />
            <h2 className="yes-message"><span style={{fontSize: '3.6rem'}}>YAYYY!!</span><br />I LOVE YOUUUUU BABYYYYY 😘😘</h2>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
