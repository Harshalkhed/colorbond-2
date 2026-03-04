import { useRef, useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { useSession } from '../context/SessionContext'
import styles from './ColoringEditor.module.css'

const PALETTE = ['#E8490F','#c9952a','#8b6fa0','#3a7d6e','#5b8db8','#e8b89a','#f5d8d8','#d4eae5','#fdf2d0','#d8e8f5','#1a1208','#ffffff']

export default function ColoringEditor() {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const { session, updateSession } = useSession()
  const canvasRef = useRef(null)
  const [tool, setTool] = useState('fill')
  const [color, setColor] = useState('#E8490F')
  const [brushSize, setBrushSize] = useState(12)
  const [isDrawing, setIsDrawing] = useState(false)
  const [history, setHistory] = useState([])
  const [timeLeft, setTimeLeft] = useState((session.timer || 5) * 60)
  const [submitted, setSubmitted] = useState(false)
  const [customColor, setCustomColor] = useState('#ff9900')
  const lastPos = useRef(null)

  useEffect(() => {
    if (submitted) return
    const interval = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(interval); handleSubmit(); return 0 }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [submitted])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const img = new Image()
    const assigned = session?.assignedSection || 0
    if (session?.sections && session.sections.length > 0) {
      // load the pre-split section for this player
      img.onload = () => {
        canvas.width = img.naturalWidth || 520
        canvas.height = img.naturalHeight || 700
        ctx.clearRect(0,0,canvas.width,canvas.height)
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        saveHistory()
      }
      img.onerror = () => {
        canvas.width = 260; canvas.height = 700
        ctx.fillStyle = '#f9f6f0'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.strokeStyle = '#e0dbd4'
        ctx.lineWidth = 1
        for (let y = 0; y < canvas.height; y += 50) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(canvas.width,y); ctx.stroke() }
        ctx.font = 'bold 16px DM Sans'; ctx.fillStyle = '#ccc'; ctx.textAlign = 'center'
        ctx.fillText('Missing section', canvas.width/2, canvas.height/2)
        saveHistory()
      }
      img.src = session.sections[assigned].data
    } else {
      canvas.width = 520; canvas.height = 700
      img.onload = () => { ctx.drawImage(img, 0, 0, canvas.width, canvas.height); saveHistory() }
      img.onerror = () => {
        ctx.fillStyle = '#f9f6f0'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.strokeStyle = '#e0dbd4'
        ctx.lineWidth = 1
        for (let y = 0; y < canvas.height; y += 50) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(canvas.width,y); ctx.stroke() }
        ctx.font = 'bold 16px DM Sans'; ctx.fillStyle = '#ccc'; ctx.textAlign = 'center'
        ctx.fillText('Add pirate.jpg to public/', canvas.width/2, canvas.height/2)
        saveHistory()
      }
      img.src = '/pirate.jpg'
    }
  }, [])

  function saveHistory() {
    const canvas = canvasRef.current
    if (!canvas) return
    setHistory(h => [...h.slice(-19), canvas.toDataURL()])
  }

  function undo() {
    if (history.length < 2) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const prev = history[history.length - 2]
    const img = new Image()
    img.onload = () => { ctx.clearRect(0,0,canvas.width,canvas.height); ctx.drawImage(img,0,0) }
    img.src = prev
    setHistory(h => h.slice(0,-1))
  }

  function getPos(e, canvas) {
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width, scaleY = canvas.height / rect.height
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const clientY = e.touches ? e.touches[0].clientY : e.clientY
    return { x: (clientX - rect.left) * scaleX, y: (clientY - rect.top) * scaleY }
  }

  function hexToRgb(hex) {
    return [parseInt(hex.slice(1,3),16), parseInt(hex.slice(3,5),16), parseInt(hex.slice(5,7),16)]
  }

  function floodFill(ctx, x, y, fillColor) {
    const canvas = ctx.canvas
    const imgData = ctx.getImageData(0,0,canvas.width,canvas.height)
    const data = imgData.data, w = canvas.width, h = canvas.height
    const idx = (Math.round(y)*w + Math.round(x))*4
    const tR=data[idx], tG=data[idx+1], tB=data[idx+2]
    const [fr,fg,fb] = hexToRgb(fillColor)
    if (tR===fr && tG===fg && tB===fb) return
    const stack = [[Math.round(x), Math.round(y)]]
    const visited = new Uint8Array(w*h)
    while (stack.length) {
      const [cx,cy] = stack.pop()
      if (cx<0||cx>=w||cy<0||cy>=h) continue
      const i=(cy*w+cx)*4
      if (visited[cy*w+cx]) continue
      if (Math.abs(data[i]-tR)>35||Math.abs(data[i+1]-tG)>35||Math.abs(data[i+2]-tB)>35) continue
      visited[cy*w+cx]=1
      data[i]=fr; data[i+1]=fg; data[i+2]=fb; data[i+3]=255
      stack.push([cx+1,cy],[cx-1,cy],[cx,cy+1],[cx,cy-1])
    }
    ctx.putImageData(imgData,0,0)
  }

  function startDraw(e) {
    e.preventDefault()
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const pos = getPos(e, canvas)
    if (tool === 'fill') { floodFill(ctx, pos.x, pos.y, color); saveHistory(); return }
    setIsDrawing(true)
    lastPos.current = pos
    ctx.beginPath()
    ctx.arc(pos.x, pos.y, (tool==='eraser'?brushSize*2:brushSize)/2, 0, Math.PI*2)
    ctx.fillStyle = tool==='eraser' ? '#ffffff' : color
    ctx.fill()
  }

  function draw(e) {
    e.preventDefault()
    if (!isDrawing) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const pos = getPos(e, canvas)
    ctx.beginPath(); ctx.moveTo(lastPos.current.x, lastPos.current.y); ctx.lineTo(pos.x, pos.y)
    ctx.strokeStyle = tool==='eraser'?'#ffffff':color
    ctx.lineWidth = tool==='eraser'?brushSize*2:brushSize
    ctx.lineCap='round'; ctx.lineJoin='round'; ctx.stroke()
    lastPos.current = pos
  }

  function endDraw() { if (isDrawing) { setIsDrawing(false); saveHistory() } }

  function handleSubmit() {
    if (submitted) return
    setSubmitted(true)
    const dataUrl = canvasRef.current?.toDataURL()
    if (session?.sections && session.sections.length > 0) {
      const assigned = session.assignedSection || 0
      const newSections = session.sections.slice()
      newSections[assigned] = { index: assigned, data: dataUrl }
      updateSession({ sections: newSections })
    } else {
      updateSession({ sections: [{ index: 0, data: dataUrl }] })
    }
    setTimeout(() => navigate('/reveal/'+sessionId), 700)
  }

  const minutes = String(Math.floor(timeLeft/60)).padStart(2,'0')
  const seconds = String(timeLeft%60).padStart(2,'0')
  const timerWarning = timeLeft < 60

  return (
    <div className={styles.page}>
      <Navbar showSession sessionId={sessionId} />
      <div className={styles.topBar}>
        <div>
          <h2>Pirate Adventure</h2>
          <p>Focus Mode: Your Assigned Section (Left)</p>
        </div>
        <div className={`${styles.timer} ${timerWarning ? styles.timerWarn : ''}`}>{minutes}:{seconds} remaining</div>
      </div>
      <div className={styles.progressStrip}>
        <div className={styles.progressFill} style={{width:`${(timeLeft/((session.timer||5)*60))*100}%`}} />
      </div>

      <div className={styles.editorArea}>
        <div className={styles.canvasWrapper}>
          <div className={styles.zoomControls}>
            <button className={styles.zoomBtn}>⊕</button>
            <button className={styles.zoomBtn}>⊖</button>
            <button className={styles.zoomBtn}>⊞</button>
          </div>
          <canvas ref={canvasRef} className={styles.canvas}
            onMouseDown={startDraw} onMouseMove={draw} onMouseUp={endDraw} onMouseLeave={endDraw}
            onTouchStart={startDraw} onTouchMove={draw} onTouchEnd={endDraw}
            style={{cursor: tool==='fill'?'crosshair':tool==='eraser'?'cell':'crosshair'}}
          />
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.toolGroup}>
          <button className={`${styles.toolBtn} ${tool==='fill'?styles.toolActive:''}`} onClick={()=>setTool('fill')} title="Fill">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 11.5s-2 2.2-2 3.5c0 1.1.9 2 2 2s2-.9 2-2-2-3.5-2-3.5z"/><path d="M5.21 10L10 5.21 14.79 10l-4.79 4.79L5.21 10z"/><path d="M2 22h20"/><path d="M2 11 11 2l10 10"/></svg>
          </button>
        </div>

        <div className={styles.divider} />
        <button className={styles.undoBtn} onClick={undo} title="Undo">↩</button>
        <div className={styles.divider} />

        <div className={styles.palette}>
          {PALETTE.map(c => (
            <button key={c} className={`${styles.colorSwatch} ${color===c?styles.swatchActive:''}`}
              style={{background:c, border:c==='#ffffff'?'1.5px solid #ddd':'none'}}
              onClick={()=>setColor(c)} />
          ))}
          <label className={styles.customColorBtn} title="Pick color">
            +
            <input type="color" value={customColor} onChange={e=>{setCustomColor(e.target.value);setColor(e.target.value)}} style={{position:'absolute',opacity:0,width:0,height:0}}/>
          </label>
        </div>

        <div className={styles.divider} />
        <button className={`${styles.submitBtn} ${submitted?styles.submitDone:''}`} onClick={handleSubmit} disabled={submitted}>
          {submitted ? '✓ Submitted' : '▶ Submit'}
        </button>
      </div>
    </div>
  )
}
