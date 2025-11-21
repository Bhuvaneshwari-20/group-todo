import { Button, Stack, TextField, Select, MenuItem, Paper } from "@mui/material";

export default function Filters({ filter, setFilter, search, setSearch, sortBy, setSortBy }) {
  return (
    <Paper sx={{ p: 2, mb: 3, borderRadius: 3}} elevation={2}>
      <Stack direction="row" spacing={2} flexWrap="wrap">
        
        <Button variant={filter === "all" ? "contained" : "outlined"} onClick={() => setFilter("all")}>
          All
        </Button>

        <Button variant={filter === "active" ? "contained" : "outlined"} onClick={() => setFilter("active")}>
          Active
        </Button>

        <Button variant={filter === "completed" ? "contained" : "outlined"} onClick={() => setFilter("completed")}>
          Completed
        </Button>

        <TextField
          label="Search Tasks"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <Select size="small" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <MenuItem value="new">Newest</MenuItem>
          <MenuItem value="due_asc">Due ↑</MenuItem>
          <MenuItem value="due_desc">Due ↓</MenuItem>
        </Select>

      </Stack>
    </Paper>
  );
}
