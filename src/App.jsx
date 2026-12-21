import { BrowserRouter, Routes, Route } from "react-router-dom";
import ResetPassword from "./pages/ResetPassword";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateResume from "./pages/CreateResume";
import MyResumes from "./pages/MyResumes";
import Templates from "./pages/Templates";
import Profile from "./pages/Profile";
import ForgotPassword from "./pages/ForgotPassword";
import ViewResume from "./pages/ViewResume";
import EditResume from "./pages/EditResume";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-resume" element={<CreateResume />} />
          <Route path="/my-resumes" element={<MyResumes />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/view-resume/:id" element={<ViewResume />} />
          <Route path="/edit-resume/:id" element={<EditResume />} />
          <Route path="/reset-password/:token" element={<ResetPassword />}
/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;