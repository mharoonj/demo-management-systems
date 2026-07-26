import './EmbedPage.css'

export default function EmbedPage({ src, title }) {
  return (
    <div className="embed-page">
      <iframe
        src={src}
        title={title}
        className="embed-frame"
        allow="fullscreen"
      />
    </div>
  )
}
