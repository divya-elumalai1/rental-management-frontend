function DocumentLink({ label, url }) {
  return url ? (
    <a className="document-link" href={url} target="_blank" rel="noreferrer">
      {label} ↗
    </a>
  ) : (
    <span className="document-link unavailable">{label} — not available</span>
  )
}

export default DocumentLink
