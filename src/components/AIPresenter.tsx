
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AnimationAction,
  AnimationClip,
  AnimationMixer,
  Box3,
  LoopRepeat,
  Mesh,
  NumberKeyframeTrack,
  Vector3,
} from 'three'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import './AIPresenter.css'

const MODEL_PATH = '/models/influx-ai/INFLUX_AI_Presenter.glb'

const animationOptions = [
  { label: 'Idle', clip: 'Idle-loop' },
  { label: 'Talk', clip: 'Talk-loop' },
  { label: 'Talk + Gestures', clip: 'Talk with gestures-loop' },
  { label: 'Wave', clip: 'Wave-loop' },
  { label: 'Walk', clip: 'Walk-loop' },
  { label: 'Laugh', clip: 'Laugh-loop' },
]

const VISEME_NAMES = [
  'viseme_PP',
  'viseme_FF',
  'viseme_TH',
  'viseme_DD',
  'viseme_kk',
  'viseme_CH',
  'viseme_SS',
  'viseme_nn',
  'viseme_RR',
  'viseme_aa',
  'viseme_E',
  'viseme_I',
  'viseme_O',
  'viseme_U',
]

function findAnimation(clips: AnimationClip[], requestedName: string) {
  const requested = requestedName.toLowerCase()

  return (
    clips.find((clip) => clip.name.toLowerCase() === requested) ??
    clips.find((clip) => clip.name.toLowerCase().includes(requested))
  )
}

function getMorphTrack(clip: AnimationClip) {
  return clip.tracks.find((track) =>
    track.name.includes('.morphTargetInfluences'),
  )
}

function createMorphTracks(
  sourceTrack: NonNullable<ReturnType<typeof getMorphTrack>>,
  mesh: Mesh,
  includedNames: string[],
) {
  const dictionary = mesh.morphTargetDictionary
  if (!dictionary) return []

  const valueSize = sourceTrack.getValueSize()
  const frameCount = sourceTrack.times.length
  const sourceValues = sourceTrack.values
  const result: NumberKeyframeTrack[] = []

  includedNames.forEach((name) => {
    const index = dictionary[name]

    if (index === undefined || index >= valueSize) return

    const values = new Float32Array(frameCount)

    for (let frame = 0; frame < frameCount; frame++) {
      values[frame] = sourceValues[frame * valueSize + index]
    }

    result.push(
      new NumberKeyframeTrack(
        `${mesh.name}.morphTargetInfluences[${index}]`,
        sourceTrack.times,
        values,
      ),
    )
  })

  return result
}

function PresenterModel({
  selectedAnimation,
}: {
  selectedAnimation: string
}) {
  const gltf = useLoader(GLTFLoader, MODEL_PATH)

  const model = useMemo(() => {
    const instance = clone(gltf.scene)
    const bounds = new Box3().setFromObject(instance)
    const size = bounds.getSize(new Vector3())
    const center = bounds.getCenter(new Vector3())

    const targetHeight = 2.35
    const scale = targetHeight / Math.max(size.y, 0.001)

    instance.position.set(-center.x, -bounds.min.y, -center.z)
    instance.scale.setScalar(scale)

    const facialMeshes: Mesh[] = []

    instance.traverse((object) => {
      const candidate = object as Mesh

      if (
        candidate.isMesh &&
        candidate.morphTargetDictionary &&
        candidate.morphTargetInfluences
      ) {
        facialMeshes.push(candidate)
      }
    })

    return {
      instance,
      facialMeshes,
    }
  }, [gltf])

  const mixer = useMemo(
    () => new AnimationMixer(model.instance),
    [model],
  )

  const blinkTimer = useRef(2.5)
  const blinkElapsed = useRef(0)
  const blinkDuration = useRef(0.16)
  const isBlinking = useRef(false)

  useEffect(() => {
    const selectedClip = findAnimation(
      gltf.animations,
      selectedAnimation,
    )

    if (!selectedClip) {
      console.warn(`Presenter animation not found: ${selectedAnimation}`)
      return
    }

    mixer.stopAllAction()

    const activeActions: AnimationAction[] = []

    let bodyClip = selectedClip

    if (selectedAnimation === 'Talk with gestures-loop') {
      const talkClip = findAnimation(gltf.animations, 'Talk-loop')

      const gesturesMorphTrack = getMorphTrack(selectedClip)
      const talkMorphTrack = talkClip
        ? getMorphTrack(talkClip)
        : undefined

      const presenterMesh = model.facialMeshes.find((mesh) => {
  const dictionary = mesh.morphTargetDictionary

  return (
    dictionary !== undefined &&
    VISEME_NAMES.every((name) => dictionary[name] !== undefined)
  )
})

      if (talkClip && gesturesMorphTrack && talkMorphTrack && presenterMesh) {
        // Keep the original gesture animation but remove its combined
        // morph track so individual facial channels can be controlled.
        bodyClip = new AnimationClip(
          'Talk-Gestures-Body',
          selectedClip.duration,
          selectedClip.tracks.filter(
            (track) => track !== gesturesMorphTrack,
          ),
        )

        const allMorphNames = Object.keys(
          presenterMesh.morphTargetDictionary ?? {},
        )

        // Preserve gestures clip facial animation except visemes.
        const nonVisemeNames = allMorphNames.filter(
          (name) => !VISEME_NAMES.includes(name),
        )

        const gestureFaceTracks = createMorphTracks(
          gesturesMorphTrack,
          presenterMesh,
          nonVisemeNames,
        )

        // Take only the actual viseme movement from Talk-loop.
        const talkVisemeTracks = createMorphTracks(
          talkMorphTrack,
          presenterMesh,
          VISEME_NAMES,
        )

        const gestureFaceClip = new AnimationClip(
          'Talk-Gestures-Facial-Base',
          selectedClip.duration,
          gestureFaceTracks,
        )

        const visemeClip = new AnimationClip(
          'Talk-Gestures-Viseme-LipSync',
          talkClip.duration,
          talkVisemeTracks,
        )

        console.info('[AI Presenter] Facial integration:', {
          gestureFaceTracks: gestureFaceTracks.length,
          visemeTracks: talkVisemeTracks.length,
          visemeNames: talkVisemeTracks.map((track) => track.name),
        })

        const gestureFaceAction = mixer.clipAction(gestureFaceClip)
        gestureFaceAction.reset()
        gestureFaceAction.setLoop(LoopRepeat, Infinity)
        gestureFaceAction.setEffectiveWeight(1)
        gestureFaceAction.play()

        const visemeAction = mixer.clipAction(visemeClip)
        visemeAction.reset()
        visemeAction.setLoop(LoopRepeat, Infinity)
        visemeAction.setEffectiveWeight(1)
        visemeAction.play()

        activeActions.push(gestureFaceAction, visemeAction)
      } else {
        console.warn(
          '[AI Presenter] Could not find required morph tracks or presenter mesh.',
          {
            gesturesMorphTrack: Boolean(gesturesMorphTrack),
            talkMorphTrack: Boolean(talkMorphTrack),
            presenterMesh: Boolean(presenterMesh),
          },
        )
      }
    }

    const bodyAction = mixer.clipAction(bodyClip)

    bodyAction.reset()
    bodyAction.setLoop(LoopRepeat, Infinity)
    bodyAction.setEffectiveWeight(1)
    bodyAction.fadeIn(0.25)
    bodyAction.play()

    activeActions.push(bodyAction)

    return () => {
      activeActions.forEach((action) => action.fadeOut(0.15))
    }
  }, [gltf.animations, mixer, model, selectedAnimation])

  useEffect(() => {
    return () => {
      mixer.stopAllAction()
      mixer.uncacheRoot(model.instance)
    }
  }, [mixer, model])

  useFrame((_, delta) => {
    mixer.update(delta)

    // Automatic blinking.
    blinkTimer.current -= delta

    if (!isBlinking.current && blinkTimer.current <= 0) {
      isBlinking.current = true
      blinkElapsed.current = 0
      blinkDuration.current = 0.13 + Math.random() * 0.07
      blinkTimer.current = 2.5 + Math.random() * 2.5
    }

    let blinkValue = 0

    if (isBlinking.current) {
      blinkElapsed.current += delta

      const progress = Math.min(
        blinkElapsed.current / blinkDuration.current,
        1,
      )

      blinkValue = Math.sin(progress * Math.PI)

      if (progress >= 1) {
        isBlinking.current = false
        blinkValue = 0
      }
    }

    model.facialMeshes.forEach((mesh) => {
      const dictionary = mesh.morphTargetDictionary
      const influences = mesh.morphTargetInfluences

      if (!dictionary || !influences) return

      const leftIndex = dictionary.eyeBlinkLeft
      const rightIndex = dictionary.eyeBlinkRight

      if (leftIndex !== undefined) {
        influences[leftIndex] = blinkValue
      }

      if (rightIndex !== undefined) {
        influences[rightIndex] = blinkValue
      }
    })
  })

  return (
    <group>
      <primitive object={model.instance} />
    </group>
  )
}

function PresenterScene({
  selectedAnimation,
}: {
  selectedAnimation: string
}) {
  return (
    <>
      <ambientLight intensity={1.7} />

      <directionalLight
        position={[3, 5, 4]}
        intensity={2.4}
        color="#e4efff"
      />

      <pointLight
        position={[-2, 2, 2]}
        intensity={1.5}
        color="#38bdf8"
      />

      <pointLight
        position={[2, 1, -2]}
        intensity={1.2}
        color="#8b5cf6"
      />

      <PresenterModel selectedAnimation={selectedAnimation} />
    </>
  )
}

export default function AIPresenter() {
  const [selectedAnimation, setSelectedAnimation] =
    useState('Idle-loop')

  return (
    <main className="presenter-preview">
      <div className="presenter-preview-header">
        <div>
          <span className="presenter-eyebrow">
            INFLUX BLOCKMIND / DIGITAL HUMAN
          </span>
          <h1>AI Presenter</h1>
          <p>Character & animation preview</p>
        </div>

        <span className="presenter-status">
          <i />
          LOCAL PROTOTYPE
        </span>
      </div>

      <section className="presenter-stage">
        <div className="presenter-stage-glow" />

        <Canvas
          camera={{
            position: [0, 1.3, 5.2],
            fov: 32,
          }}
          onCreated={({ camera }) => {
            camera.lookAt(0, 1.15, 0)
          }}
          dpr={[1, 1.5]}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance',
          }}
        >
          <PresenterScene selectedAnimation={selectedAnimation} />
        </Canvas>

        <div className="presenter-stage-label">
          INFLUX DIGITAL GUIDE
        </div>
      </section>

      <section className="presenter-controls">
        <div className="presenter-controls-heading">
          <span>ANIMATION CONTROLS</span>
          <span>{selectedAnimation.replace('-loop', '')}</span>
        </div>

        <div className="presenter-animation-list">
          {animationOptions.map((animation) => (
            <button
              key={animation.clip}
              type="button"
              className={
                selectedAnimation === animation.clip
                  ? 'presenter-animation active'
                  : 'presenter-animation'
              }
              onClick={() => setSelectedAnimation(animation.clip)}
            >
              {animation.label}
            </button>
          ))}
        </div>
      </section>

      <footer className="presenter-preview-footer">
        Facial lip-sync integration test · Mouse eye tracking disabled.
      </footer>
    </main>
  )
}
