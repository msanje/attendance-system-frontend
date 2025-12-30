import Clock from "./Clock";
import Profile from "./Profile";
import Welcome from "./Welcome";

// Navbar Component
const Navbar = () => {
  return (
    <div className="border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-12">
        <div className="flex-1">
          <Clock />
        </div>
        <div className="flex-1">
          <Welcome />
        </div>
        <div className="flex flex-1 justify-end">
          <Profile />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
