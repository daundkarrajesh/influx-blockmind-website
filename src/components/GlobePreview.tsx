
import GlobalGlobe from './GlobalGlobe'
import './GlobalGlobe.css'

export default function GlobePreview() {
  return (
    <main
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        minHeight: '600px',
        overflow: 'hidden',
        background: '#02040a',
      }}
    >
      <GlobalGlobe />
    </main>
  )
}
