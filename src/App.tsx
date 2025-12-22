import "./App.css";

function App() {
  const token = localStorage.getItem("attendance_token");

  return (
    <div className="flex flex-col justify-center items-center h-screen gap-4">
      <h1 className="text-8xl">Welcome to KGF</h1>
      <p className="text-sm truncate p-4 w-200 bg-red-800">{token}</p>
    </div>
  );
}

export default App;
