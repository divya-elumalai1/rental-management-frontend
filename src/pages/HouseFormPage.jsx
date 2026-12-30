import { useEffect, useState } from 'react'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import SaveRoundedIcon from '@mui/icons-material/SaveRounded'
import { Alert, Box, Button, CircularProgress, Stack, TextField, Typography } from '@mui/material'
import { createHouse, getHouse, updateHouse } from '../api'

const emptyForm = {
  houseNumber: '',
  configuration: '',
  floorNumber: '',
}

function getFormValues(house) {
  return {
    houseNumber: house.houseNumber ?? '',
    configuration: house.configuration ?? '',
    floorNumber: house.floorNumber ?? '',
  }
}

function validate(values) {
  const errors = {}
  if (!values.houseNumber.trim()) errors.houseNumber = 'House number is required.'
  if (values.houseNumber.length > 50) errors.houseNumber = 'House number must be 50 characters or fewer.'
  if (!values.configuration.trim()) errors.configuration = 'Configuration is required.'
  if (!/^[1-9][0-9]*BHK$/.test(values.configuration.trim())) {
    errors.configuration = 'Use the nBHK format, for example 1BHK or 2BHK.'
  }
  if (values.floorNumber === '' || !Number.isInteger(Number(values.floorNumber)) || Number(values.floorNumber) < 0) {
    errors.floorNumber = 'Floor must be a whole number zero or greater.'
  }
  return errors
}

function HouseFormPage({ houseId, onBack, onSaved }) {
  const isEditing = Boolean(houseId)
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [pageError, setPageError] = useState('')
  const [isLoading, setIsLoading] = useState(isEditing)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (!isEditing) return

    async function loadHouse() {
      try {
        setPageError('')
        setValues(getFormValues(await getHouse(houseId)))
      } catch (requestError) {
        setPageError(requestError.message)
      } finally {
        setIsLoading(false)
      }
    }

    loadHouse()
  }, [houseId, isEditing])

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validate(values)
    setErrors(validationErrors)
    setPageError('')
    if (Object.keys(validationErrors).length > 0) return

    setIsSaving(true)
    try {
      const payload = {
        houseNumber: values.houseNumber.trim(),
        configuration: values.configuration.trim(),
        floorNumber: Number(values.floorNumber),
      }
      if (isEditing) {
        await updateHouse(houseId, payload)
      } else {
        await createHouse(payload)
      }
      await onSaved()
    } catch (requestError) {
      setPageError(requestError.message)
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <Box sx={{ px: { xs: 2, sm: 4, lg: 6 }, py: 8, textAlign: 'center' }}>
        <CircularProgress />
        <Typography color="text.secondary" sx={{ mt: 2 }}>Loading house...</Typography>
      </Box>
    )
  }

  return (
    <Box component="main" sx={{ px: { xs: 2, sm: 4, lg: 6 }, py: 4 }}>
      <Button startIcon={<ArrowBackRoundedIcon />} onClick={onBack}>Back to houses</Button>
      <Typography variant="h3" sx={{ mt: 4, mb: 1 }}>{isEditing ? 'Edit house' : 'Add house'}</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Enter the permanent details for this rental unit.
      </Typography>

      {pageError && <Alert severity="error" sx={{ mb: 3 }}>{pageError}</Alert>}

      <Box component="form" onSubmit={handleSubmit} noValidate sx={{ maxWidth: 640 }}>
        <Stack spacing={3}>
          <TextField
            required
            label="House number"
            name="houseNumber"
            value={values.houseNumber}
            onChange={handleChange}
            error={Boolean(errors.houseNumber)}
            helperText={errors.houseNumber || 'Maximum 50 characters.'}
            inputProps={{ maxLength: 50 }}
          />
          <TextField
            required
            label="Configuration"
            name="configuration"
            value={values.configuration}
            onChange={handleChange}
            error={Boolean(errors.configuration)}
            helperText={errors.configuration || 'Use a format such as 1BHK or 2BHK.'}
            inputProps={{ maxLength: 20 }}
          />
          <TextField
            required
            type="number"
            label="Floor number"
            name="floorNumber"
            value={values.floorNumber}
            onChange={handleChange}
            error={Boolean(errors.floorNumber)}
            helperText={errors.floorNumber || 'Use 0 for the ground floor.'}
            inputProps={{ min: 0, step: 1 }}
          />
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" onClick={onBack} disabled={isSaving}>Cancel</Button>
            <Button type="submit" variant="contained" startIcon={isSaving ? <CircularProgress size={18} color="inherit" /> : <SaveRoundedIcon />} disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save house'}
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Box>
  )
}

export default HouseFormPage
