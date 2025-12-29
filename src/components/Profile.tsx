import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/useAuth";
import Dropdown from "./Dropdown";

const Profile = () => {
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const { user, token, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading === false && !user && !token) {
      navigate("/login");
    }
  }, [user, navigate, loading, token]);

  return (
    <div className="relative inline-block">
      <button
        type="button"
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-black bg-neutral-600"
        onClick={() => setShowDropdown(!showDropdown)}
      >
        P
      </button>

      {showDropdown && <Dropdown />}
    </div>
  );
};

export default Profile;
