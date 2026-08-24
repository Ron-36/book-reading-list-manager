import { Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { ReadingList } from "./pages/ReadingList";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/books"
        element={
          <ProtectedRoute>
            <ReadingList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/reading-list"
        element={
          <ProtectedRoute>
            <ReadingList />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/books" replace />} />
    </Routes>
  );
}