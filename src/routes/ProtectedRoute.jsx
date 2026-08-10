import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({
  children,
  allowedRoles = [],
}) {
  const location = useLocation();

  const token = localStorage.getItem("token");
  const savedUser = localStorage.getItem("user");

  // ==========================================
  // NOT LOGGED IN
  // ==========================================

  if (!token || !savedUser) {
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  // ==========================================
  // GET USER
  // ==========================================

  let user;

  try {
    user = JSON.parse(savedUser);
  } catch (error) {
    console.error("Invalid stored user:", error);

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  const role = String(
    user?.role || ""
  ).toLowerCase();

  // ==========================================
  // ROLE CHECK
  // ==========================================

  if (
    allowedRoles.length > 0 &&
    !allowedRoles.includes(role)
  ) {
    // Send user to correct dashboard/page

    if (role === "admin") {
      return (
        <Navigate
          to="/admin"
          replace
        />
      );
    }

    if (role === "creator") {
      return (
        <Navigate
          to="/creator"
          replace
        />
      );
    }

    return (
      <Navigate
        to="/"
        replace
      />
    );
  }

  return children;
}

export default ProtectedRoute;