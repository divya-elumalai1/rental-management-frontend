import HouseCard from '../components/HouseCard'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded'
import { Alert, Box, Button, CircularProgress, Stack, Typography } from '@mui/material'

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
    <Box component="main" sx={{ px: { xs: 2, sm: 4, lg: 6 }, py: 5 }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'stretch', sm: 'flex-start' }}
        gap={2}
        sx={{ mb: 4 }}
      >
        <Stack spacing={1}>
          <Typography variant="overline" color="text.secondary" fontWeight={700}>
            Property overview
          </Typography>
          <Typography variant="h3">Houses</Typography>
          <Typography color="text.secondary">
            Monitor the units in your building and open a house for more details.
          </Typography>
        </Stack>
        <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={onAddHouse}>
          Add House
        </Button>
      </Stack>

      {isLoading && (
        <Stack alignItems="center" spacing={2} sx={{ py: 8 }}>
          <CircularProgress />
          <Typography color="text.secondary">Loading houses...</Typography>
        </Stack>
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
          <Alert severity="info">No houses have been added yet.</Alert>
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
    </Box>
  )
}

export default HouseListPage
