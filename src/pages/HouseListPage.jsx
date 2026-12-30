import HouseCard from '../components/HouseCard'
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import { Alert, Box, Button, CircularProgress, Typography } from '@mui/material'

function HouseListPage({
  houses,
  isLoading,
  error,
  onOpenHouse,
  onAddHouse,
  onRetry,
  notification,
  onDismissNotification,
}) {
  const floors = [...new Set(houses.map((house) => house.floorNumber))].sort(
    (firstFloor, secondFloor) => Number(firstFloor) - Number(secondFloor),
  )

  return (
    <main>
      <header className="page-header">
        <div>
          <p className="eyebrow">Smart Rental Management System</p>
          <h1>Houses</h1>
          <p className="subtitle">Manage the units in your building.</p>
        </div>
        <Button className="add-house-button" variant="contained" startIcon={<AddRoundedIcon />} onClick={onAddHouse}>
          Add House
        </Button>
      </header>

      {isLoading && (
        <Box className="message loading-message">
          <CircularProgress />
          <Typography color="text.secondary">Loading houses...</Typography>
        </Box>
      )}
      {error && (
        <Alert
          severity="error"
          action={(
            <Button color="inherit" size="small" startIcon={<RefreshRoundedIcon />} onClick={onRetry}>
              Retry
            </Button>
          )}
        >
          {error}
        </Alert>
      )}
      {notification && (
        <Alert severity={notification.severity} onClose={onDismissNotification} sx={{ mb: 3 }}>
          {notification.message}
        </Alert>
      )}

      {!isLoading && !error && (
        floors.length === 0 ? (
          <p className="message">No houses have been added yet.</p>
        ) : (
          <Box component="section" aria-label="House list">
            {floors.map((floor) => (
              <Box component="section" key={floor} sx={{ mb: 5 }}>
                <Typography variant="h5" sx={{ mb: 2 }}>
                  {floor === 0 ? 'Ground Floor' : `Floor ${floor}`}
                </Typography>
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                      xs: '1fr',
                      sm: 'repeat(2, minmax(0, 1fr))',
                      lg: 'repeat(3, minmax(0, 1fr))',
                    },
                    gap: 2,
                  }}
                >
                  {houses
                    .filter((house) => house.floorNumber === floor)
                    .map((house) => (
                      <HouseCard key={house.id} house={house} onOpen={onOpenHouse} />
                    ))}
                </Box>
              </Box>
            ))}
          </Box>
        )
      )}
    </main>
  )
}

export default HouseListPage
