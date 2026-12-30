import { useEffect, useState } from 'react'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import EditRoundedIcon from '@mui/icons-material/EditRounded'
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded'
import PersonAddAltRoundedIcon from '@mui/icons-material/PersonAddAltRounded'
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded'
import WaterDropOutlinedIcon from '@mui/icons-material/WaterDropOutlined'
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
import DocumentLink from '../components/DocumentLink'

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

  const currentTenant = house.currentTenant
  const currentAgreement = house.currentAgreement || house.activeAgreement
  const waterReading = house.latestWaterReading || house.waterBill
  const documents = house.documents || house.agreementDocuments || []
  const pastTenants = Array.isArray(house.pastTenants) ? house.pastTenants : []
  const occupancyStatus = house.occupancyStatus
    ? formatLabel(house.occupancyStatus)
    : 'Not available'

  return (
    <Box component="main" sx={{ py: 2 }}>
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
        <Typography variant="overline" color="text.secondary" fontWeight={700}>House dashboard</Typography>
        <Stack direction="row" alignItems="center" gap={2} flexWrap="wrap">
          <Typography variant="h3">{house.houseNumber}</Typography>
          <Chip label={house.configuration} color="primary" variant="outlined" />
          <Chip label={occupancyStatus} color={getOccupancyColor(house.occupancyStatus)} />
        </Stack>
        <Typography color="text.secondary">
          {getFloorName(house.floorNumber)} · {house.configuration}
        </Typography>
      </Stack>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' }, gap: 2 }}>
        <DetailSection title="Current tenant" icon={<PersonAddAltRoundedIcon color="primary" />}>
          <DashboardCardContent
            data={currentTenant}
            emptyMessage="No current tenant assigned."
            action="Assign Tenant"
            icon={<PersonAddAltRoundedIcon />}
          >
            <TenantSummary tenant={currentTenant} />
          </DashboardCardContent>
        </DetailSection>

        <DetailSection title="Current agreement" icon={<DescriptionOutlinedIcon color="primary" />}>
          <DashboardCardContent
            data={currentAgreement}
            emptyMessage="No active agreement."
            action="Generate Agreement"
            icon={<DescriptionOutlinedIcon />}
          >
            <AgreementSummary agreement={currentAgreement} />
          </DashboardCardContent>
        </DetailSection>

        <DetailSection title="Water meter" icon={<WaterDropOutlinedIcon color="primary" />}>
          <DashboardCardContent
            data={waterReading}
            emptyMessage="No water reading available."
            action="Enter Reading"
            icon={<WaterDropOutlinedIcon />}
          >
            <WaterReadingSummary reading={waterReading} />
          </DashboardCardContent>
        </DetailSection>

        <DetailSection title="Documents" icon={<ReceiptLongRoundedIcon color="primary" />}>
          {documents.length > 0 ? (
            <Stack spacing={1}>
              {documents.map((document, index) => (
                <DocumentLink
                  key={document.id || document.uuid || document.url || index}
                  label={document.name || document.fileName || 'Agreement document'}
                  url={document.url || document.documentUrl}
                />
              ))}
            </Stack>
          ) : (
            <Typography color="text.secondary">No documents uploaded.</Typography>
          )}
        </DetailSection>

        <DetailSection title="Past tenant history" icon={<HistoryRoundedIcon color="primary" />}>
          {pastTenants.length > 0 ? (
            <Stack spacing={2}>
              {pastTenants.map((tenant, index) => (
                <TenantSummary key={tenant.id || tenant.uuid || index} tenant={tenant} />
              ))}
            </Stack>
          ) : (
            <Typography color="text.secondary">No past tenant history available.</Typography>
          )}
          <Button variant="outlined" startIcon={<HistoryRoundedIcon />} sx={{ mt: 2 }}>
            View History
          </Button>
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

function DashboardCardContent({ data, emptyMessage, action, icon, children }) {
  return (
    <Stack spacing={2}>
      {data ? children : <Typography color="text.secondary">{emptyMessage}</Typography>}
      <Box>
        <Button variant="outlined" startIcon={icon}>
          {action}
        </Button>
      </Box>
    </Stack>
  )
}

function TenantSummary({ tenant }) {
  return (
    <Box component="dl" sx={{ display: 'grid', gap: 1.5, m: 0 }}>
      {tenant.name && <DetailItem label="Name" value={tenant.name} />}
      {tenant.email && <DetailItem label="Email" value={tenant.email} />}
      {tenant.phone && <DetailItem label="Phone" value={tenant.phone} />}
      {tenant.onboardDate && <DetailItem label="Onboard date" value={tenant.onboardDate} />}
      {tenant.agreementExpiryDate && (
        <DetailItem label="Agreement expiry" value={tenant.agreementExpiryDate} />
      )}
      {!tenant.name && !tenant.email && !tenant.phone && !tenant.onboardDate && !tenant.agreementExpiryDate && (
        <Typography color="text.secondary">Tenant details are not available.</Typography>
      )}
    </Box>
  )
}

function AgreementSummary({ agreement }) {
  return (
    <Box component="dl" sx={{ display: 'grid', gap: 1.5, m: 0 }}>
      {agreement.startDate && <DetailItem label="Start date" value={agreement.startDate} />}
      {agreement.endDate && <DetailItem label="End date" value={agreement.endDate} />}
      {agreement.monthlyRent && <DetailItem label="Monthly rent" value={agreement.monthlyRent} />}
      {!agreement.startDate && !agreement.endDate && !agreement.monthlyRent && (
        <Typography color="text.secondary">Agreement details are not available.</Typography>
      )}
    </Box>
  )
}

function WaterReadingSummary({ reading }) {
  return (
    <Box component="dl" sx={{ display: 'grid', gap: 1.5, m: 0 }}>
      {reading.currentReading !== undefined && (
        <DetailItem label="Latest reading" value={`${reading.currentReading} units`} />
      )}
      {reading.readingDate && <DetailItem label="Reading date" value={reading.readingDate} />}
      {reading.consumption !== undefined && (
        <DetailItem label="Consumption" value={`${reading.consumption} units`} />
      )}
      {reading.currentReading === undefined && !reading.readingDate && reading.consumption === undefined && (
        <Typography color="text.secondary">Reading details are not available.</Typography>
      )}
    </Box>
  )
}

function getFloorName(floorNumber) {
  if (floorNumber === 0) return 'Ground Floor'
  const names = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth']
  return names[floorNumber - 1] ? `${names[floorNumber - 1]} Floor` : `Floor ${floorNumber}`
}

function formatLabel(value) {
  return value.toLowerCase().replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function getOccupancyColor(status) {
  if (status === 'OCCUPIED') return 'success'
  if (status === 'VACANT') return 'warning'
  return 'default'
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
