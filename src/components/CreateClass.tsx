import { useState } from "react";
import { placeholderData } from "../dummy/placeholders";

type Field = keyof typeof placeholderData;

const CreateClass = () => {
  const [form, setForm] = useState({
    class_code: "",
    subject: "",
    level: "",
    status: "",
    title: "",
    description: "",
    instructor: "",
    no_of_students: "",
    start_time: "",
    end_time: "",
    duration: "",
    pre_req: "",
    syllabus: "",
    references: "",
    primary_language: "",
    difficulty: "",
  });
  const fields: Field[] = [
    "class_code",
    "subject",
    "level",
    "status",
    "title",
    "description",
    "instructor",
    "no_of_students",
    "start_time",
    "end_time",
    "duration",
    "pre_req",
    "syllabus",
    "references",
    "primary_language",
    "difficulty",
  ];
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
        <form
          action="#"
          method="POST"
          className="space-y-6"
          onChange={handleChange}
          onSubmit={handleSubmit}
        >
          {fields.map((field) => (
            <div key={crypto.randomUUID()}>
              <label
                htmlFor={`${field}`}
                className="mb-2 block text-xs font-medium text-slate-700"
              >
                {field}
              </label>
              <input
                id={`${field}`}
                type="text"
                // TODO: figure out what to show for placeholder
                placeholder={`e.g., ${placeholderData[field]}`}
                // value={field}
                onChange={(e) => setClassName(e.target.value)}
                className={`${"h-6 w-full rounded-sm border border-slate-300 px-4 py-3 text-xs placeholder-slate-400 transition-all focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"}`}
              />
            </div>
          ))}
        </form>

        <button
          type="submit"
          className="w-full transform cursor-pointer rounded-lg bg-linear-to-r from-blue-600 to-blue-700 py-3 font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-800 hover:shadow-xl active:translate-y-0"
        >
          Create Class
        </button>
      </div>
    </div>
  );
};

export default CreateClass;
