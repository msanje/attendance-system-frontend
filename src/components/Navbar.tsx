import Clock from "./Clock";
import Profile from "./Profile";
import Welcome from "./Welcome";

const Navbar = () => {
  return (
    <div className="flex h-12 w-full items-center justify-between px-12">
      <div className="w-48">
        <Clock />
      </div>
      <div className="w-48">
        <Welcome />
      </div>
      <div className="flex w-48 justify-center">
        <div>
          <Profile />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
