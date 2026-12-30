import { useEffect, useState } from 'react'
import { getHouses } from './api'
import HouseDetailsPage from './pages/HouseDetailsPage'
import HouseFormPage from './pages/HouseFormPage'
import HouseListPage from './pages/HouseListPage'
import AppShell from './components/AppShell'

function getRouteFromHash() {
  const parts = window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)

  if (parts[0] !== 'houses') {
    return { page: 'list' }
  }

  if (parts[1] === 'new') {
    return { page: 'new' }
  }

  if (parts[1] && parts[2] === 'edit') {
    return { page: 'edit', id: decodeURIComponent(parts[1]) }
  }

  return parts[1] ? { page: 'details', id: decodeURIComponent(parts[1]) } : { page: 'list' }
}

function App() {
  const [route, setRoute] = useState(getRouteFromHash)
  const [houses, setHouses] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    function handleHashChange() {
      setRoute(getRouteFromHash())
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    loadHouses()
  }, [])

  async function loadHouses() {
    try {
      setError('')
      setIsLoading(true)
      setHouses(await getHouses())
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsLoading(false)
    }
  }

  function navigateTo(path = '') {
    window.location.hash = path
  }

  function openHouse(houseId) {
    navigateTo(`/houses/${houseId}`)
  }

  function goToHouseList() {
    navigateTo('')
  }

  if (route.page === 'new') {
    return (
      <AppShell onNavigate={goToHouseList}>
        <HouseFormPage onBack={goToHouseList} onSaved={async () => {
          await loadHouses()
          setNotification({ severity: 'success', message: 'House created successfully.' })
          goToHouseList()
        }} />
      </AppShell>
    )
  }

  if (route.page === 'edit') {
    return (
      <AppShell onNavigate={goToHouseList}>
        <HouseFormPage
          houseId={route.id}
          onBack={() => navigateTo(`/houses/${route.id}`)}
          onSaved={async () => {
            await loadHouses()
            setNotification({ severity: 'success', message: 'House updated successfully.' })
            navigateTo(`/houses/${route.id}`)
          }}
        />
      </AppShell>
    )
  }

  if (route.page === 'details') {
    return (
      <AppShell onNavigate={goToHouseList}>
        <HouseDetailsPage
          houseId={route.id}
          onBack={goToHouseList}
          onEdit={(houseId) => navigateTo(`/houses/${houseId}/edit`)}
          notification={notification}
          onDismissNotification={() => setNotification(null)}
          onDeleted={async () => {
            await loadHouses()
            setNotification({ severity: 'success', message: 'House deleted successfully.' })
            goToHouseList()
          }}
        />
      </AppShell>
    )
  }

  return (
    <AppShell onNavigate={goToHouseList}>
      <HouseListPage
        houses={houses}
        isLoading={isLoading}
        error={error}
        onOpenHouse={openHouse}
        onAddHouse={() => navigateTo('/houses/new')}
        onRetry={loadHouses}
        notification={notification}
        onDismissNotification={() => setNotification(null)}
      />
    </AppShell>
  )
}

export default App
