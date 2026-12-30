import { Card, CardContent, Typography } from '@mui/material'

function DetailSection({ title, children }) {
  return (
    <Card component="section">
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2 }}>{title}</Typography>
        {children}
      </CardContent>
    </Card>
  )
}

export default DetailSection
