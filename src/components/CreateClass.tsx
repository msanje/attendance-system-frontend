import { useState } from "react";

const CreateClass = () => {
  const [className, setClassName] = useState("");

  const handleSubmit = () => {
    console.log("className: ", className);
  };

  return (
    <div className="w-120 rounded-2xl bg-white p-8 shadow-2xl">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-3xl font-bold text-slate-800">
          Create a Class
        </h1>
        <p className="text-sm text-slate-500">
          Enter a name for your new class
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="className"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Class Name
          </label>
          <input
            id="className"
            type="text"
            placeholder="e.g., Mathematics 101"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 placeholder-slate-400 transition-all focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          onClick={handleSubmit}
          className="w-full transform cursor-pointer rounded-lg bg-linear-to-r from-blue-600 to-blue-700 py-3 font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-800 hover:shadow-xl active:translate-y-0"
        >
          Create Class
        </button>
      </div>
    </div>
  );
};

export default CreateClass;
