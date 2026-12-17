import { useAuth } from "../../contexts/AuthContext.jsx";
import NotFound from "../../pages/NotFound/NotFound";

export default function AdminRoute({ children }) {
  const { user } = useAuth();

  if (String(user?.role || "").toLowerCase() !== "admin") {
    return <NotFound />;
  }

  return children;
}
