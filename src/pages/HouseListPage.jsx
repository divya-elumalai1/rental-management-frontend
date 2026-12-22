import HouseCard from '../components/HouseCard'

function HouseListPage({ houses, isLoading, error, onOpenHouse }) {
  const floors = [...new Set(houses.map((house) => house.floor))].sort(
    (firstFloor, secondFloor) => {
      if (firstFloor === 'G') return -1
      if (secondFloor === 'G') return 1
      return Number(firstFloor) - Number(secondFloor)
    },
  )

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
        <section aria-label="House list">
          {floors.map((floor) => (
            <section className="floor-section" key={floor}>
              <h2 className="floor-heading">
                {floor === 'G' ? 'Ground Floor' : `Floor ${floor}`}
              </h2>
              <div className="house-grid">
                {houses
                  .filter((house) => house.floor === floor)
                  .map((house) => (
                    <HouseCard
                      key={house.id}
                      house={house}
                      onOpen={onOpenHouse}
                    />
                  ))}
              </div>
            </section>
          ))}
        </section>
      )}
    </main>
  )
}

export default HouseListPage
