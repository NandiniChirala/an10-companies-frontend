import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const login = (e) => {
    e.preventDefault();
    navigate("/admin");
  };

  return (
    <form onSubmit={login}>
      <input placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button>Login</button>
    </form>
  );
};

export default Login;
