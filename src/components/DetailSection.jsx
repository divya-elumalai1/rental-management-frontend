import { Card, CardContent, Stack, Typography } from '@mui/material'

function DetailSection({ title, icon, children }) {
  return (
    <Card component="section">
      <CardContent>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
          {icon}
          <Typography variant="h6">{title}</Typography>
        </Stack>
        {children}
      </CardContent>
    </Card>
  )
}

export default DetailSection
