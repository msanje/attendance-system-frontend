import { useEffect, useState } from "react";
import { fields, labels, placeholderData } from "../dummy/placeholders";
import OptionalElements from "./OptionalElements";

const CreateClass = () => {
  const [optional, setOptional] = useState<boolean>(false);
  const [form, setForm] = useState({
    class_code: "",
    subject: "",
    title: "",
    description: "",
    instructor: "",
    start_time: "",
    end_time: "",
  });

  useEffect(() => {
    console.log(optional);
  }, [optional]);

  const [className, setClassName] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLFormElement>) => {
    const target = e.target;
    if (!(target instanceof HTMLInputElement)) return;

    if (!target.name) return;

    const { name, value } = target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    console.log("className: ", className);

    console.log("form: ", form);
  };

  return (
    <div className="flex h-screen w-full justify-center">
      <div className="mt-20 h-fit w-120 rounded-2xl border-2 border-black bg-white p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold text-slate-800">
            Create a Class
          </h1>
          <p className="text-sm text-slate-500">
            Enter a name for your new class
          </p>
        </div>

        <div className="space-y-4">
          <form
            action="#"
            method="POST"
            className="grid grid-cols-2 gap-x-6 gap-y-4"
            onChange={handleChange}
            onSubmit={handleSubmit}
          >
            {fields.map((field) => {
              const isWide =
                field === "title" ||
                field === "description" ||
                field === "instructor";

              return (
                <div
                  key={field}
                  className={`flex flex-col ${isWide ? "col-span-2" : ""}`}
                >
                  <label
                    htmlFor={`${field}`}
                    className="mb-2 text-xs font-medium text-slate-700"
                  >
                    {labels[field]}
                  </label>
                  <input
                    id={field}
                    type="text"
                    name={field}
                    // value={value}
                    placeholder={`e.g., ${placeholderData[field]}`}
                    onChange={(e) => setClassName(e.target.value)}
                    // className={`${"h-6 w-fit rounded-sm border border-slate-300 px-4 py-3 text-xs placeholder-slate-400 transition-all focus:border-transparent focus:ring focus:ring-blue-500 focus:outline-none"}`}
                    className="h-8 w-full rounded-sm border px-4 py-3 text-xs focus:ring focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              );
            })}
          </form>
          <button
            type="submit"
            onClick={() => setOptional(!optional)}
            className={`cursor-pointer text-sm font-medium text-slate-700 ${optional ? "text-blue-500" : ""}`}
          >
            Optional:
          </button>

          <OptionalElements selected={optional} />

          <button
            type="submit"
            className="w-full transform cursor-pointer rounded-lg bg-linear-to-r from-blue-600 to-blue-700 py-3 font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-800 hover:shadow-xl active:translate-y-0"
          >
            Create Class
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateClass;
