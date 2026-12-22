function DetailSection({ title, children }) {
  return (
    <section className="detail-card">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export default DetailSection
