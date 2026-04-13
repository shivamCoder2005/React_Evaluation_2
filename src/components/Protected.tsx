import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "./AuthProvider";

const Protected = () => {
  const { data } = useAuthContext();

  return data.isLoggedin ? <Outlet /> : <Navigate to="/login" />;
};

export default Protected;
