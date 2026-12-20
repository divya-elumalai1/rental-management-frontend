import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'http://localhost:3000/api'

function App() {
  const [houses, setHouses] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadHouses() {
      try {
        const response = await fetch(`${API_URL}/houses`)

        if (!response.ok) {
          throw new Error('Unable to load houses.')
        }

        setHouses(await response.json())
      } catch (requestError) {
        setError(requestError.message)
      } finally {
        setIsLoading(false)
      }
    }

    loadHouses()
  }, [])

  return (
    <main className="app">
      <header className="page-header">
        <p className="eyebrow">Smart Rental Management System</p>
        <h1>Houses</h1>
        <p className="subtitle">Manage the units in your building.</p>
      </header>

      {isLoading && <p className="message">Loading houses...</p>}
      {error && <p className="message error">{error}</p>}

      {!isLoading && !error && (
        <section className="house-grid" aria-label="House list">
          {houses.map((house) => (
            <article className="house-card" key={house.id}>
              <div className="card-heading">
                <h2>{house.houseNumber}</h2>
                <span className={`status ${house.occupancyStatus.toLowerCase()}`}>
                  {house.occupancyStatus.replace('_', ' ')}
                </span>
              </div>
              <dl>
                <div>
                  <dt>Floor</dt>
                  <dd>{house.floor}</dd>
                </div>
                <div>
                  <dt>Configuration</dt>
                  <dd>{house.configuration}</dd>
                </div>
              </dl>
            </article>
          ))}
        </section>
      )}
    </main>
  )
}

export default App
