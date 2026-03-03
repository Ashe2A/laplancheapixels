import { Box, Typography } from "@mui/material";

export default function AppFooter() {
  return (
    <Box sx={{ py: 2, textAlign: "center", bgcolor: "background.paper", mt: 4 }}>
      <Typography variant="body2" color="text.secondary">
        © 2025-{new Date().getFullYear()} La Planche à Pixels
      </Typography>
    </Box>
  );
}
