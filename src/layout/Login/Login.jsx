import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuthStore } from "../../store/useAuthStore";

export const Login = () => {
  const [email, setEmail] = useState();
  const [password, setPasswoord] = useState();
  const token = useAuthStore((state) => state.token);
  const setToken = useAuthStore((state) => state.setToken);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    axios
      .post(
        "https://reqres.in/api/login",
        { email, password },
        { headers: { "x-api-key": "reqres-free-v1" } }
      )
      .then((res) => {
        setToken(res.data.token);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    if (token) {
      navigate("/favorite");
    }
  }, [token, navigate]);

  return (
    <div className="card">
      <span className="card__title">Login</span>

      <form onSubmit={handleLogin} className="card__form">
        <input
          onChange={setEmail}
          type="email"
          placeholder="eve.holt@reqres.in"
        />
        <input
          onChange={setPasswoord}
          type="password"
          placeholder="cityslicka"
        />
        <button type="submit" className="sign-up">
          Sign up
        </button>
      </form>
    </div>
  );
};
