import { useEffect, useState } from 'react'
import { getHouses } from './api'
import HouseDetailsPage from './pages/HouseDetailsPage'
import HouseListPage from './pages/HouseListPage'
import './App.css'

function getHouseIdFromHash() {
  const match = window.location.hash.match(/^#\/houses\/(\d+)$/)
  return match ? match[1] : null
}

function App() {
  const [selectedHouseId, setSelectedHouseId] = useState(getHouseIdFromHash)
  const [houses, setHouses] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    function handleHashChange() {
      setSelectedHouseId(getHouseIdFromHash())
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    async function loadHouses() {
      try {
        setHouses(await getHouses())
      } catch (requestError) {
        setError(requestError.message)
      } finally {
        setIsLoading(false)
      }
    }

    loadHouses()
  }, [])

  function openHouse(houseId) {
    window.location.hash = `/houses/${houseId}`
  }

  function goToHouseList() {
    window.location.hash = ''
  }

  if (selectedHouseId) {
    return <HouseDetailsPage houseId={selectedHouseId} onBack={goToHouseList} />
  }

  return (
    <HouseListPage
      houses={houses}
      isLoading={isLoading}
      error={error}
      onOpenHouse={openHouse}
    />
  )
}

export default App
