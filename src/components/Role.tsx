const Role = () => {
  // TODO: get the user from Context Provider
  const user = "student";

  return (
    <div>
      <h1 className="absolute left-1/2 -translate-x-1/2 text-xl">
        You are logged in as: {user === "student" ? "Student" : "Teacher"}
      </h1>
      <button
        type="button"
        className="ml-auto h-8 w-8 rounded-full border-2 border-black bg-neutral-600"
      >
        P
      </button>
    </div>
  );
};

export default Role;
