import { useEffect, useState } from "react";
import {
  fields,
  labels,
  placeholderData,
  type Field,
} from "../dummy/placeholders";
import OptionalElements from "./OptionalElements";
import { getDuration } from "../utils/helper";

export type FormElements = {
  class_code: string;
  subject: string;
  title: string;
  description: string;
  instructor: string;
  start_time: string;
  end_time: string;
};

export type OptionalFormElements = {
  pre_req: string[];
  syllabus: string[];
  references: string[];
  primary_language: string;
  difficulty: string;
};

type FormKey = keyof FormElements;
type OptionalKey = keyof OptionalFormElements;

const CreateClass = () => {
  const [optional, setOptional] = useState<boolean>(false);
  const [form, setForm] = useState<FormElements>({
    class_code: "CLS-001",
    subject: "",
    title: "",
    description: "",
    instructor: "",
    start_time: "",
    end_time: "",
  });
  const [optionalFormElements, setOptionalFormElements] =
    useState<OptionalFormElements>({
      pre_req: [],
      syllabus: [],
      references: [],
      primary_language: "English",
      difficulty: "",
    });
  const required =
    form.class_code.length > 0 &&
    form.subject.length > 0 &&
    form.description.length > 0 &&
    form.title.length > 0 &&
    form.description.length > 0 &&
    form.instructor.length > 0 &&
    form.start_time.length > 0 &&
    form.end_time.length > 0;
  // const duration = Number(form.end_time) - Number(form.start_time);
  const duration = getDuration(form.start_time, form.end_time);

  useEffect(() => {
    console.log("start_time: ", form.start_time);
    console.log("end_time: ", form.end_time);

    console.log("----------");

    console.log("typeof start_time: ", typeof form.start_time);
    console.log("typeof end_time: ", typeof form.end_time);
  }, [form]);

  const isFormKey = (key: string): key is FormKey => key in form;
  const isOptionalKey = (key: string): key is OptionalKey =>
    key in optionalFormElements;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const target = e.target;
    if (
      !(
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement
      )
    )
      return;

    if (!target.name) return;

    const { name, value } = target;

    if (!name) return;

    if (isFormKey(name)) {
      setForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    if (isOptionalKey(name)) {
      if (name === "pre_req" || name === "syllabus" || name === "references") {
        const index = Number(target.dataset.index);

        setOptionalFormElements((prev) => {
          const next = [...prev[name]];
          next[index] = value;

          return { ...prev, [name]: next };
        });
      } else {
        setOptionalFormElements((prev) => ({
          ...prev,
          [name]: value,
        }));
      }
    }
  };

  const handleSubmit = () => {
    // TODOs:
    // Start time cannot be less then end time.
    // End time has to be more then or equal to 30 minutes.
    // Need to infer the duration from start_time and end_time

    console.log("form: ", form);
    console.log("optionalFormElements: ", optionalFormElements);
  };

  return (
    <div className="flex h-screen w-full justify-center">
      <div className="mt-20 h-fit w-120 rounded-2xl border-2 border-black p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold text-slate-800">
            Create a Class
          </h1>
          <p className="text-sm text-slate-500">
            Enter a name for your new class
          </p>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            {fields.map((field: Field) => {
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
                  {field === "subject" ? (
                    <select
                      id="subject"
                      name="subject"
                      value={form.subject}
                      className={`h-8 w-full rounded-sm border border-black px-4 text-xs focus:ring focus:ring-blue-500 focus:outline-none ${form.subject === "" ? "text-slate-400" : "text-slate-900"}`}
                      onChange={handleChange}
                    >
                      <option value="" disabled>
                        Select
                      </option>
                      <option value="math">Mathematics</option>
                      <option value="physics">Physics</option>
                      <option value="biology">Biology</option>
                      <option value="chemistry">Chemistry</option>
                      <option value="english">English</option>
                      <option value="computer-science">Computer Science</option>
                    </select>
                  ) : field === "start_time" || field === "end_time" ? (
                    <div>
                      <input
                        id={field}
                        type="datetime-local"
                        name={field}
                        value={form[field]}
                        placeholder={`e.g., ${placeholderData[field]}`}
                        onChange={(e) => handleChange(e)}
                        className="h-8 w-full rounded-sm border px-4 py-3 text-xs placeholder:text-slate-500/60 focus:ring focus:ring-blue-500 focus:outline-none"
                      />
                    </div>
                  ) : (
                    <div>
                      <input
                        id={field}
                        type="text"
                        name={field}
                        value={form[field]}
                        placeholder={`e.g., ${placeholderData[field]}`}
                        onChange={(e) => handleChange(e)}
                        className="h-8 w-full rounded-sm border px-4 py-3 text-xs placeholder:text-slate-500/60 focus:ring focus:ring-blue-500 focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              );
            })}
            {duration && (
              <span className="col-span-2 w-full text-xs text-slate-400">
                Duration: {duration}
              </span>
            )}
          </div>

          <div className="flex w-full flex-col gap-2">
            <button
              type="button"
              onClick={() => setOptional(!optional)}
              className={`cursor-pointer self-start text-sm font-medium text-slate-700 ${optional ? "text-blue-500" : ""}`}
            >
              Optional:
            </button>

            {optional && (
              <div>
                <OptionalElements
                  optionalElements={optionalFormElements}
                  handleChange={handleChange}
                />
              </div>
            )}
          </div>
        </div>

        <button
          type="submit"
          className={`mt-4 w-full transform rounded-lg bg-linear-to-r py-3 font-semibold text-white shadow-lg ${required ? "cursor-pointer from-blue-600 to-blue-700 transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-800 hover:shadow-xl active:translate-y-0" : "cursor-normal from-gray-500 to-gray-600"}`}
          onClick={handleSubmit}
          disabled={!required}
        >
          Create Class
        </button>
      </div>
    </div>
  );
};

export default CreateClass;
