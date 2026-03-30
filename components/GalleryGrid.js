import Image from 'next/image'

const FALLBACK_GRADIENTS = [
  'linear-gradient(135deg, #d4c5a9 0%, #b8a88e 40%, #8c7b6a 100%)',
  'linear-gradient(160deg, #c8bfb0 0%, #a89880 50%, #7a6e62 100%)',
  'linear-gradient(120deg, #e0d8ce 0%, #c4b8a8 60%, #9a8e80 100%)',
  'linear-gradient(145deg, #ccc4b8 0%, #b4a898 50%, #8e8278 100%)',
  'linear-gradient(155deg, #d8cfc4 0%, #bcb0a0 45%, #928680 100%)',
  'linear-gradient(130deg, #c4bdb2 0%, #a89e92 55%, #807670 100%)',
]

export default function GalleryGrid({ images = [] }) {
  // Pad with nulls up to 6 cells so layout is always complete
  const cells = [...images, ...Array(Math.max(0, 6 - images.length)).fill(null)].slice(0, 6)

  return (
    <div className="gallery-grid">
      {cells.map((img, i) => (
        <div key={img?._id ?? `fallback-${i}`} className="gallery-cell">
          {img?.image?.asset?.url ? (
            <Image
              src={img.image.asset.url}
              alt={img.image.alt || img.title || ''}
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 600px) 100vw, (max-width: 959px) 50vw, 40vw"
            />
          ) : (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: FALLBACK_GRADIENTS[i],
              }}
            />
          )}

          {img?.label && (
            <span className="gallery-cell-label">{img.label}</span>
          )}

          {img && (
            <div className="gallery-cell-body">
              {img.title && <p className="gallery-cell-name">{img.title}</p>}
              {img.label && <p className="gallery-cell-meta">{img.label}</p>}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
