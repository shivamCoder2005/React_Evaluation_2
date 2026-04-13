import { createContext, useContext, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
};

type User = {
  email: string;
  password: string;
  isLoggedin: boolean;
};

type AuthContext = {
  data: User;
  loginUser: (email: string, password: string) => void;
  logoutUser: () => void;
};

const authContext = createContext<AuthContext | null>(null);

export function useAuthContext() {
  const result = useContext(authContext);
  if (!result) {
    throw new Error("not found");
  }
  return result;
}

const AuthProvider = ({ children }: Props) => {
  const [userData, setUserData] = useState<User>({
    email: "",
    password: "",
    isLoggedin: false,
  });

  function loginUser(email: string, password: string) {
    setUserData({ email, password, isLoggedin: true });
  }

  function logoutUser() {
    setUserData({ email: "", password: "", isLoggedin: false });
  }

  return (
    <>
      <authContext.Provider value={{ data: userData, loginUser, logoutUser }}>
        {children}
      </authContext.Provider>
    </>
  );
};

export default AuthProvider;
