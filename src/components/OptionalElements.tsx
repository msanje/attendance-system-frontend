import { useState } from "react";
import {
  labels,
  optionalFields,
  placeholderData,
  type OptionalField,
} from "../dummy/placeholders";

const OptionalElements = ({ selected }: { selected: boolean }) => {
  const [className, setClassName] = useState("");
  const [noOfElements, setNoOfElements] = useState<
    Record<OptionalFieldInput, number>
  >({
    pre_req: 1,
    syllabus: 1,
    references: 1,
  });
  const [form, setForm] = useState({
    pre_req: [],
    syllabus: [],
    references: [],
    primary_language: "",
    difficulty: "",
  });

  type OptionalFieldInput = Exclude<
    OptionalField,
    "primary_language" | "difficulty"
  >;

  // TODO:
  const createInput = (field: OptionalFieldInput) => {
    // console.log("create input element of the same type");
    // console.log("field: ", field);

    console.log(noOfElements[field]);
    // noOfElements[field]++;
    setNoOfElements((prev) => ({
      ...prev,
      [field]: prev[field] + 1,
    }));
  };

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
    selected && (
      <div>
        <div className="space-y-4">
          <form
            action="#"
            method="POST"
            className="grid grid-cols-2 gap-x-6 gap-y-4"
            onChange={handleChange}
            onSubmit={handleSubmit}
          >
            {optionalFields.map((field) => {
              const isWide =
                field === "pre_req" ||
                field === "syllabus" ||
                field === "references";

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

                  {field === "pre_req" ||
                  field === "syllabus" ||
                  field === "references" ? (
                    <div className="flex flex-col gap-2">
                      {Array.from({ length: noOfElements[field] }).map(
                        (_, i) => (
                          <div
                            // TODO: don't use crypto randomUUID
                            key={crypto.randomUUID()}
                            className="flex w-full gap-2"
                          >
                            <input
                              // id={field}
                              id={`${field}-${i}`}
                              type="text"
                              name={field}
                              data-index={i}
                              // value={value}
                              placeholder={`e.g., ${placeholderData[field]}`}
                              onChange={(e) => setClassName(e.target.value)}
                              className="h-8 w-full rounded-sm border px-4 py-3 text-xs focus:ring focus:ring-blue-500 focus:outline-none"
                            />

                            <button
                              type="button"
                              // onclick create the same input
                              onClick={() => createInput(field)}
                              className="h-8 w-8 cursor-pointer rounded-full border-2 border-black"
                            >
                              +
                            </button>
                          </div>
                        ),
                      )}
                    </div>
                  ) : (
                    <input
                      id={field}
                      type="text"
                      name={field}
                      // value={value}
                      placeholder={`e.g., ${placeholderData[field]}`}
                      onChange={(e) => setClassName(e.target.value)}
                      className="h-8 w-full rounded-sm border px-4 py-3 text-xs focus:ring focus:ring-blue-500 focus:outline-none"
                    />
                  )}
                </div>
              );
            })}
          </form>
        </div>
      </div>
    )
  );
};

export default OptionalElements;
