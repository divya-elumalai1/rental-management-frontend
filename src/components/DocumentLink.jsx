import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded'
import { Link, Typography } from '@mui/material'

function DocumentLink({ label, url }) {
  return url ? (
    <Link href={url} target="_blank" rel="noreferrer" underline="hover">
      {label} <OpenInNewRoundedIcon sx={{ fontSize: '1rem', verticalAlign: 'middle' }} />
    </Link>
  ) : (
    <Typography variant="body2" color="text.secondary">{label} — not available</Typography>
  )
}

export default DocumentLink
