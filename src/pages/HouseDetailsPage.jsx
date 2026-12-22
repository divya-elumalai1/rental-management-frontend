import { useEffect, useState } from 'react'
import { getHouse } from '../api'
import DetailSection from '../components/DetailSection'
import DocumentLink from '../components/DocumentLink'

function HouseDetailsPage({ houseId, onBack }) {
  const [house, setHouse] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadHouse() {
      try {
        setHouse(await getHouse(houseId))
      } catch (requestError) {
        setError(requestError.message)
      } finally {
        setIsLoading(false)
      }
    }

    loadHouse()
  }, [houseId])

  if (isLoading) {
    return <main className="app"><p className="message">Loading house details...</p></main>
  }

  if (error || !house) {
    return (
      <main className="app">
        <button className="back-button" type="button" onClick={onBack}>
          ← Back to houses
        </button>
        <p className="message error">{error || 'House not found.'}</p>
      </main>
    )
  }

  const tenant = house.currentTenant
  const waterBill = house.waterBill

  return (
    <main className="app">
      <button className="back-button" type="button" onClick={onBack}>
        ← Back to houses
      </button>
      <header className="page-header detail-header">
        <p className="eyebrow">House details</p>
        <div className="detail-title">
          <h1>{house.houseNumber}</h1>
          <span className={`status ${house.occupancyStatus.toLowerCase()}`}>
            {house.occupancyStatus.replace('_', ' ')}
          </span>
        </div>
        <p className="subtitle">{house.configuration} · Floor {house.floor}</p>
      </header>

      <div className="details-grid">
        <DetailSection title="Current tenant">
          {tenant ? (
            <dl className="details-list">
              <DetailItem label="Name" value={tenant.name} />
              <DetailItem label="Onboard date" value={tenant.onboardDate} />
              <DetailItem label="Agreement expiry" value={tenant.agreementExpiryDate} />
            </dl>
          ) : (
            <p className="muted">No current tenant for this house.</p>
          )}
        </DetailSection>

        <DetailSection title="Documents">
          <div className="document-list">
            <DocumentLink label="View Aadhaar" url={tenant?.aadharDocumentUrl} />
            <DocumentLink label="View agreement" url={tenant?.agreementDocumentUrl} />
          </div>
        </DetailSection>

        <DetailSection title="Water reading">
          {waterBill ? (
            <dl className="details-list">
              <DetailItem label="Previous reading" value={`${waterBill.previousReading} units`} />
              <DetailItem label="Current reading" value={`${waterBill.currentReading} units`} />
              <DetailItem label="Consumption" value={`${waterBill.consumption} units`} />
              <DetailItem label="Reading date" value={waterBill.readingDate} />
            </dl>
          ) : (
            <p className="muted">No water reading available.</p>
          )}
        </DetailSection>
      </div>
    </main>
  )
}

function DetailItem({ label, value }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

export default HouseDetailsPage
