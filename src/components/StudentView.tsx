import { useState } from "react";

const StudentView = () => {
  const [className, setClassName] = useState("");

  const handleSubmit = () => {
    console.log("className: ", className);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-700">
      <div className="w-full max-w-md px-8">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-slate-800 mb-2">
              Create a Class
            </h1>
            <p className="text-slate-500 text-sm">
              Enter a name for your new class
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="className"
                className="block text-sm font-medium text-slate-700 mb-2"
              >
                Class Name
              </label>
              <input
                id="className"
                type="text"
                placeholder="e.g., Mathematics 101"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-400"
              />
            </div>

            <button
              type="submit"
              onClick={handleSubmit}
              className="w-full bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              Join Class
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentView;
