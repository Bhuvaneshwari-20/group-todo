import { Card, CardContent, Typography, Checkbox, Stack, Button } from "@mui/material";
import { format } from "date-fns";

export default function TodoItem({ todo, onDelete, onToggle, onEdit }) {
  return (
    <Card sx={{ mb: 2, borderRadius: 3 }} elevation={3}>
      <CardContent>
        <Stack direction="row" alignItems="center" spacing={2}>
          
          <Checkbox checked={todo.completed} onChange={() => onToggle(todo.id)} />

          <Stack flex={1}>
            <Typography
              variant="h6"
              sx={{
                textDecoration: todo.completed ? "line-through" : "none",
                fontWeight: 600,
              }}
            >
              {todo.title}
            </Typography>

            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              {todo.description}
            </Typography>

            <Typography variant="caption" sx={{ opacity: 0.7 }}>
              {todo.category} • {todo.dueDate ? format(new Date(todo.dueDate), "yyyy-MM-dd") : "No due date"}
            </Typography>
          </Stack>

          <Button size="small" variant="outlined" onClick={() => onEdit(todo)}>Edit</Button>
          <Button size="small" variant="contained" color="error" onClick={() => onDelete(todo.id)}>Delete</Button>

        </Stack>
      </CardContent>
    </Card>
  );
}
