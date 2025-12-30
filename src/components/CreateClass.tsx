import { useState } from "react";
import { useAuth } from "../context/useAuth";
import {
  type Field,
  fields,
  labels,
  placeholderData,
} from "../dummy/placeholders";
import { getDuration } from "../utils/helper";
import OptionalElements from "./OptionalElements";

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
  reference_links: string[];
  primary_language: string;
  difficulty: string;
};

type FormKey = keyof FormElements;
type OptionalKey = keyof OptionalFormElements;

const CreateClass = () => {
  const { user } = useAuth();
  const [optional, setOptional] = useState<boolean>(false);
  const [form, setForm] = useState<FormElements>({
    class_code: "",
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
      reference_links: [],
      primary_language: "English",
      difficulty: "easy",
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
  const duration = getDuration(form.start_time, form.end_time);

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
      if (
        name === "pre_req" ||
        name === "syllabus" ||
        name === "reference_links"
      ) {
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

  if (!user) {
    return null;
  }

  const handleSubmit = async () => {
    const res = await fetch("http://localhost:3000/api/classes", {
      method: "POST",
      body: JSON.stringify({
        id: crypto.randomUUID(),
        ...form,
        duration,
        created_by: user.id,
        ...optionalFormElements,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    return res;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 px-6 py-8">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-xl bg-white p-8 shadow-md">
          {/* Header */}
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold text-gray-900">
              Create a New Class
            </h1>
            <p className="text-gray-600">
              Fill in the details to create your class
            </p>
          </div>

          {/* Form */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {fields.map((field: Field) => {
                const isWide =
                  field === "title" ||
                  field === "description" ||
                  field === "instructor";

                return (
                  <div
                    key={field}
                    className={`flex flex-col ${isWide ? "md:col-span-2" : ""}`}
                  >
                    <label
                      htmlFor={`${field}`}
                      className="mb-2 text-sm font-semibold text-gray-700"
                    >
                      {labels[field]}
                    </label>
                    {field === "subject" ? (
                      <select
                        id="subject"
                        name="subject"
                        value={form.subject}
                        className={`rounded-lg border border-gray-300 px-4 py-2.5 text-sm transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none ${
                          form.subject === ""
                            ? "text-gray-400"
                            : "text-gray-900"
                        }`}
                        onChange={handleChange}
                      >
                        <option value="" disabled>
                          Select a subject
                        </option>
                        <option value="math">Mathematics</option>
                        <option value="physics">Physics</option>
                        <option value="biology">Biology</option>
                        <option value="chemistry">Chemistry</option>
                        <option value="english">English</option>
                        <option value="computer-science">
                          Computer Science
                        </option>
                      </select>
                    ) : field === "start_time" || field === "end_time" ? (
                      <input
                        id={field}
                        type="datetime-local"
                        name={field}
                        value={form[field]}
                        onChange={(e) => handleChange(e)}
                        className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
                      />
                    ) : (
                      <input
                        id={field}
                        type="text"
                        name={field}
                        value={form[field]}
                        placeholder={`e.g., ${placeholderData[field]}`}
                        onChange={(e) => handleChange(e)}
                        className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 transition-all placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {duration && (
              <div className="flex items-center gap-2 rounded-lg bg-indigo-50 px-4 py-3">
                <span className="text-xl">⏱️</span>
                <span className="text-sm font-medium text-indigo-900">
                  Duration: {duration}
                </span>
              </div>
            )}

            {/* Optional Section */}
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-6">
              <button
                type="button"
                onClick={() => setOptional(!optional)}
                className="flex w-full items-center justify-between text-left transition-colors hover:text-indigo-600"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold text-gray-900">
                    Optional Information
                  </span>
                  {optional && (
                    <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-indigo-700">
                      Expanded
                    </span>
                  )}
                </div>
                <span
                  className={`text-2xl transition-transform ${optional ? "rotate-180" : ""}`}
                >
                  ▼
                </span>
              </button>

              {optional && (
                <div className="mt-6">
                  <OptionalElements
                    optionalElements={optionalFormElements}
                    handleChange={handleChange}
                  />
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className={`flex w-full items-center justify-center gap-2 rounded-lg py-3 font-semibold text-white shadow-md transition-all ${
                required
                  ? "cursor-pointer bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg"
                  : "cursor-not-allowed bg-gray-400"
              }`}
              onClick={handleSubmit}
              disabled={!required}
            >
              <span className="text-lg">✓</span>
              Create Class
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateClass;
