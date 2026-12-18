
import { Routes, Route, Navigate } from "react-router-dom";

import SignInPage from "../auth/pages/SignInPage";
import SignUpPage from "../auth/pages/SignUpPage";
import MainLayout from "../layouts/MainLayout";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/sign-in" replace />} />

      <Route path="/sign-in" element={<SignInPage />} />

      <Route path="/sign-up" element={<SignUpPage />} />

      <Route
        path="/dashboard"
        element={<MainLayout />}
      />

      <Route path="*" element={<Navigate to="/sign-in" replace />} />
    </Routes>
  );
}

export default AppRouter;
