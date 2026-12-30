import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import { Box, ButtonBase, Chip, Stack, Typography } from '@mui/material'

function HouseCard({ house, onOpen }) {
  return (
    <ButtonBase
      component="article"
      onClick={() => onOpen(house.id)}
      sx={{
        display: 'block',
        textAlign: 'left',
        borderRadius: 3,
        '&:hover .house-arrow': { transform: 'translateX(4px)' },
      }}
    >
      <Box sx={{ p: 2.5, height: '100%', border: '1px solid', borderColor: 'divider', borderRadius: 3, backgroundColor: 'background.paper', boxShadow: 1 }}>
        <Stack spacing={2}>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" gap={1}>
            <Typography variant="h5" fontWeight={800}>{house.houseNumber}</Typography>
            <Chip size="small" label={house.configuration} color="primary" variant="outlined" />
          </Stack>
          <Stack direction="row" spacing={4}>
            <Box>
              <Typography variant="caption" color="text.secondary">Floor</Typography>
              <Typography fontWeight={700}>{house.floorNumber === 0 ? 'Ground' : house.floorNumber}</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Configuration</Typography>
              <Typography fontWeight={700}>{house.configuration}</Typography>
            </Box>
          </Stack>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="body2" color="primary.main" fontWeight={700}>
              View details
            </Typography>
            <ArrowForwardRoundedIcon className="house-arrow" color="primary" sx={{ transition: 'transform 0.2s' }} />
          </Stack>
        </Stack>
      </Box>
    </ButtonBase>
  )
}

export default HouseCard
