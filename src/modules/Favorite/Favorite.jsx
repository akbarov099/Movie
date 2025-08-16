import { useAuthStore } from "../../store/useAuthStore";


export const Favorite = () => {
 const logout = useAuthStore((state) => state.logout);

  return (
    <div>
      <h2>Favorite Sahifasi</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
