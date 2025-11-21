import { useForm } from "react-hook-form";
import { Button, TextField, MenuItem, Stack, Paper } from "@mui/material";
import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export default function AddTodoForm() {
  const { addTodo } = useContext(TodoContext);
  const { register, handleSubmit, reset } = useForm();

  const submit = (data) => {
    addTodo(data);
    reset();
  };

  return (
    <Paper sx={{ p: 3, mb: 3, borderRadius: 3 }} elevation={4}>
      <form onSubmit={handleSubmit(submit)}>
        <Stack spacing={2}>
          <TextField
            label="Task Title"
            fullWidth
            variant="outlined"
            {...register("title", { required: true })}
          />

          <TextField
            label="Description"
            fullWidth
            variant="outlined"
            {...register("description")}
          />

          <Stack direction="row" spacing={2}>
            <TextField
              select
              label="Category"
              fullWidth
              defaultValue="work"
              {...register("category")}
            >
              <MenuItem value="work">Work</MenuItem>
              <MenuItem value="personal">Personal</MenuItem>
              <MenuItem value="shopping">Shopping</MenuItem>
            </TextField>

            <TextField
              label="Due Date"
              type="date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              {...register("dueDate")}
            />
          </Stack>

          <Button variant="contained" size="large" type="submit">
            ➕ Add Task
          </Button>
        </Stack>
      </form>
    </Paper>
  );
}
