import { Box, Typography, Link } from "@mui/material";

export default function Footer() {
  return (
    <Box sx={{ textAlign: "center", py: 3, opacity: 0.7 }}>
      <Typography variant="body2">
        © {new Date().getFullYear()} Todo App by <strong>Bhuvaneshwari K</strong> —{" "}
        <Link 
          href="https://github.com/Bhuvaneshwari-20"
          target="_blank"
          underline="hover"
          sx={{ fontWeight: "bold", color: "#2196F3" }}
        >
          GitHub
        </Link>
      </Typography>
    </Box>
  );
}
