import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Container } from "@mui/material";

import CustomThemeProvider from "./context/ThemeContext";
import TodoProvider from "./context/TodoContext";

import AddTodoForm from "./components/AddTodoForm";
import Footer from "./components/Footer";

import Home from "./pages/Home";


export default function App() {
  return (
    <CustomThemeProvider>
      <TodoProvider>
        <BrowserRouter>
          <Container maxWidth="md" sx={{ mt: 4 }}>
            <Routes>
              <Route path="/" element={<Home />} />
            </Routes>
          </Container>
          <Footer />
        </BrowserRouter>
      </TodoProvider>
    </CustomThemeProvider>
  );
}
