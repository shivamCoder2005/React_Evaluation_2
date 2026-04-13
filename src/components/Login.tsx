import { useState } from "react";
import { useAuthContext } from "./AuthProvider";
import { useNavigate } from "react-router-dom";


const Login = () => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const { loginUser } = useAuthContext();
  const navigate = useNavigate()

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setData((prev) => {
      return { ...prev, [name]: value };
    });
  }

  function login() {
    loginUser(data.email, data.password);
    navigate("/dashboard")
  }
  return (
    <>
      Login page
      <input type="email" name="email" id="email" value={data.email} onChange={handleChange} />
      <input type="password" name="password" id="password" value={data.password} onChange={handleChange} />
      <button onClick={login}>Login</button>
    </>
  );
};

export default Login;
