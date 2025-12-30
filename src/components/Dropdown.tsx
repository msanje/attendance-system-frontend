import { useAuth } from "../context/useAuth";

const Dropdown = ({ onClose }: { onClose: () => void }) => {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <div className="absolute top-full right-0 z-50 mt-2 w-64 rounded-xl border border-gray-200 bg-white p-4 shadow-lg">
      <nav>
        {/* User Info Section */}
        <div className="mb-4 border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <img
              className="h-12 w-12 rounded-full border-2 border-indigo-100"
              src="https://i.postimg.cc/BvNYhMHS/user-img.jpg"
              alt="User profile"
            />
            <div className="flex-1">
              {/* // TODO: Replace with actual data */}
              <h3 className="font-semibold text-gray-900">
                {"Katherine Cooper"}
              </h3>
              <p className="text-xs text-gray-500">@{"probablykat66"}</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-1">
          <a
            href="/profile"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
          >
            <span>👤</span>
            Profile
          </a>
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-gray-700 transition-colors hover:bg-red-50 hover:text-red-600"
            onClick={handleLogout}
          >
            <span>🚪</span>
            Logout
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Dropdown;
