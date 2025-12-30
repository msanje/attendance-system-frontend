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

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest(".profile-container")) {
        setShowDropdown(false);
      }
    };

    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  return (
    <div className="profile-container relative">
      <button
        type="button"
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 font-semibold text-white shadow-md transition-all hover:shadow-lg"
        onClick={() => setShowDropdown(!showDropdown)}
      >
        {/* TODO: Use something from the user */}
        {"P"}
      </button>
      {showDropdown && <Dropdown onClose={() => setShowDropdown(false)} />}
    </div>
  );
};

export default Profile;
