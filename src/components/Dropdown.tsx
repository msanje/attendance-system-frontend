import { useAuth } from "../context/useAuth";

const Dropdown = () => {
  const { logout } = useAuth();

  return (
    <div className="fit 8 absolute top-full left-0 z-50 mt-2 h-fit w-36 rounded-md bg-neutral-200 p-2">
      <nav>
        <div className="mb-4 font-bold">
          <div className="flex flex-col justify-end">
            {/* TODO: Get username and full name from backend */}
            <div className="flex">
              <h3>Katherine Cooper</h3>
              <img
                className="h-12 w-12 rounded-full"
                src="https://i.postimg.cc/BvNYhMHS/user-img.jpg"
                alt="some_user_image"
              />
            </div>
            <p className="text-[8px] text-gray-600">@probablykat66</p>
          </div>
        </div>
        <div className="flex flex-col gap-1 text-sm text-neutral-800">
          <a
            href="/profile"
            className="w-full self-start rounded-md px-2 hover:bg-neutral-400/50"
          >
            Profile
          </a>
          <button
            type="button"
            className="w-full cursor-pointer self-start rounded-md px-2 text-start hover:bg-neutral-400/50"
            onClick={() => logout()}
          >
            Logout
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Dropdown;
