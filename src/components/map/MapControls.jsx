import { Plus, Minus, Locate } from 'lucide-react'
import { useMap } from 'react-leaflet'
import { MAP_CONFIG } from '../../constants/mapConfig.js'

function ControlBtn({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="w-8 h-8 flex items-center justify-center border-b border-white/8 last:border-b-0 text-white/60 hover:text-cyan-400 hover:bg-white/8 transition-all"
    >
      {children}
    </button>
  )
}

function InnerControls() {
  const map = useMap()
  return (
    <div className="absolute bottom-20 right-3 z-[800] flex flex-col rounded-xl border border-white/10 overflow-hidden"
      style={{ background: 'rgba(8,13,26,0.82)', backdropFilter: 'blur(8px)' }}>
      <ControlBtn onClick={() => map.zoomIn()}>  <Plus   size={14} /></ControlBtn>
      <ControlBtn onClick={() => map.zoomOut()}> <Minus  size={14} /></ControlBtn>
      <ControlBtn onClick={() => map.flyTo(MAP_CONFIG.defaultCenter, MAP_CONFIG.defaultZoom, { duration: 1 })}>
        <Locate size={14} />
      </ControlBtn>
    </div>
  )
}

export default function MapControls() {
  return <InnerControls />
}
