import { useState, useEffect } from 'react'
import FluidIntroPlayer from './FluidIntroPlayer'

export default function ProjectMedia({
  project,
  aspect = 'aspect-video',
  useDetailMedia = false,
}) {
  const [imgError, setImgError] = useState(false)

  if (!useDetailMedia && project.fluidIntro) {
    return (
      <FluidIntroPlayer
        label="60 FPS SIMULATION DEMO"
        aspect={aspect}
      />
    )
  }

  const activeSrc =
    useDetailMedia && project.detailMedia ? project.detailMedia : project.media

  useEffect(() => {
    setImgError(false)
  }, [activeSrc])

  const isVideo = activeSrc?.endsWith('.mp4') || activeSrc?.endsWith('.webm')
  const shouldContain = project.contain || (!useDetailMedia && project.mediaContain)
  const bgColor =
    !useDetailMedia && project.mediaBg ? project.mediaBg : 'var(--surface)'

  return (
    <div
      className={`relative w-full overflow-hidden rounded-sm border ${aspect}`}
      style={{
        borderColor: 'var(--border)',
        backgroundColor: bgColor,
      }}
    >
      {isVideo ? (
        <video
          src={activeSrc}
          autoPlay
          loop
          muted
          playsInline
          controls={useDetailMedia}
          className="h-full w-full object-cover"
        />
      ) : imgError || !activeSrc ? (
        <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center font-mono text-xs text-red-400">
          <p>Image not found:</p>
          <p className="mt-1 opacity-80">{activeSrc || 'No media path set'}</p>
          <p className="mt-2 text-[10px] opacity-60">
            Check that this exact file exists in public/media/
          </p>
        </div>
      ) : (
        <img
          src={activeSrc}
          alt={`${project.title} preview`}
          onError={() => setImgError(true)}
          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.02] ${
            shouldContain ? 'object-contain p-6' : 'object-cover object-top'
          }`}
          loading="lazy"
        />
      )}
    </div>
  )
}