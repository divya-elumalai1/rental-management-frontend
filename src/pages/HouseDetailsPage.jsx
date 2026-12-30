import { useEffect, useState } from 'react'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import EditRoundedIcon from '@mui/icons-material/EditRounded'
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Stack,
  Typography,
} from '@mui/material'
import { deleteHouse, getHouse } from '../api'
import DetailSection from '../components/DetailSection'

function HouseDetailsPage({
  houseId,
  onBack,
  onEdit,
  onDeleted,
  notification,
  onDismissNotification,
}) {
  const [house, setHouse] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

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

  async function handleDelete() {
    setIsDeleting(true)
    setError('')
    try {
      await deleteHouse(houseId)
      await onDeleted()
    } catch (requestError) {
      setError(requestError.message)
      setIsDeleteDialogOpen(false)
    } finally {
      setIsDeleting(false)
    }
  }

  if (isLoading) {
    return (
      <Box sx={{ px: { xs: 2, sm: 4, lg: 6 }, py: 8, textAlign: 'center' }}>
        <CircularProgress />
        <Typography color="text.secondary" sx={{ mt: 2 }}>Loading house details...</Typography>
      </Box>
    )
  }

  if (error || !house) {
    return (
      <Box sx={{ px: { xs: 2, sm: 4, lg: 6 }, py: 4 }}>
        <Button startIcon={<ArrowBackRoundedIcon />} onClick={onBack}>Back to houses</Button>
        <Alert severity="error" sx={{ mt: 3 }}>{error || 'House not found.'}</Alert>
      </Box>
    )
  }

  return (
    <Box component="main" sx={{ px: { xs: 2, sm: 4, lg: 6 }, py: 4 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" gap={2}>
        <Button startIcon={<ArrowBackRoundedIcon />} onClick={onBack}>Back to houses</Button>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" startIcon={<EditRoundedIcon />} onClick={() => onEdit(houseId)}>
            Edit
          </Button>
          <Button color="error" variant="outlined" startIcon={<DeleteOutlineRoundedIcon />} onClick={() => setIsDeleteDialogOpen(true)}>
            Delete
          </Button>
        </Stack>
      </Stack>
      {notification && (
        <Alert severity={notification.severity} onClose={onDismissNotification} sx={{ mt: 3 }}>
          {notification.message}
        </Alert>
      )}
      {error && <Alert severity="error" sx={{ mt: 3 }}>{error}</Alert>}
      <Stack spacing={1} sx={{ my: 4 }}>
        <Typography variant="overline" color="text.secondary" fontWeight={700}>House details</Typography>
        <Stack direction="row" alignItems="center" gap={2} flexWrap="wrap">
          <Typography variant="h3">{house.houseNumber}</Typography>
          <Chip label={house.configuration} color="primary" variant="outlined" />
        </Stack>
        <Typography color="text.secondary">
          {house.floorNumber === 0 ? 'Ground Floor' : `Floor ${house.floorNumber}`}
        </Typography>
      </Stack>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' }, gap: 2 }}>
        <DetailSection title="House information">
          <Box component="dl" sx={{ display: 'grid', gap: 2, m: 0 }}>
            <DetailItem label="House number" value={house.houseNumber} />
            <DetailItem label="Configuration" value={house.configuration} />
            <DetailItem label="Floor number" value={house.floorNumber} />
            <DetailItem label="House ID" value={house.id} />
          </Box>
        </DetailSection>

        <DetailSection title="Available actions">
          <Typography color="text.secondary">
            Use Edit to update this house or Delete to remove it from the system.
          </Typography>
        </DetailSection>
      </Box>

      <Dialog open={isDeleteDialogOpen} onClose={() => !isDeleting && setIsDeleteDialogOpen(false)}>
        <DialogTitle>Delete house?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This will permanently delete house {house.houseNumber}. This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsDeleteDialogOpen(false)} disabled={isDeleting}>Cancel</Button>
          <Button color="error" variant="contained" onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? <CircularProgress size={20} color="inherit" /> : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

function DetailItem({ label, value }) {
  return (
      <Box>
        <Typography component="dt" variant="caption" color="text.secondary">{label}</Typography>
        <Typography component="dd" fontWeight={700} sx={{ m: 0, mt: 0.25 }}>{value}</Typography>
      </Box>
  )
}

export default HouseDetailsPage
