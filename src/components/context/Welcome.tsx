const Welcome = () => {
  // TODO: get the user from Context Provider
  const user = "student";

  return (
    <div>
      {user === "student" ? (
        <div className="w-full bg-red-400 text-center">
          <h1>Welcome, Student.</h1>
        </div>
      ) : (
        <div className="w-full bg-red-400 text-center">
          <h1>Welcome, Teacher.</h1>
        </div>
      )}
    </div>
  );
};

export default Welcome;
