import { useDispatch } from "react-redux";
import { LogOut } from "lucide-react";
import authService from "../../appwrite/auth";
import { logout } from "../../store/authSlice";
import { useNavigate } from "react-router-dom";

function LogoutBtn() {
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = () => {
    authService.logout().then(() => {
      dispatch(logout());
      navigate("/login");
    });
  };

  return (
    <button
      onClick={logoutHandler}
      className="group flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-600
        transition-all duration-300 hover:-translate-y-0.5 hover:border-red-500 hover:bg-red-500 hover:text-white hover:shadow-lg active:scale-95">

      <LogOut
        size={18}
        className="transition-transform duration-300 group-hover:rotate-12"
      />
      Logout
    </button>
  );
}

export default LogoutBtn;