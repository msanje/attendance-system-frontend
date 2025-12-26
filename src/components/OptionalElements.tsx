import { useEffect, useState } from "react";
import {
  labels,
  optionalFields,
  placeholderData,
  type OptionalField,
} from "../dummy/placeholders";

const OptionalElements = ({
  handleChange,
}: {
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  const [noOfElements, setNoOfElements] = useState<
    Record<OptionalFieldInput, number>
  >({
    pre_req: 1,
    syllabus: 1,
    references: 1,
  });
  // const elementKeysRef = useRef<Record<OptionalFieldInput, string[]>>({
  //   pre_req: [crypto.randomUUID()],
  //   syllabus: [crypto.randomUUID()],
  //   references: [crypto.randomUUID()],
  // });

  const [elementKeys, setElementKeys] = useState<
    Record<OptionalFieldInput, string[]>
  >({
    pre_req: [crypto.randomUUID()],
    syllabus: [crypto.randomUUID()],
    references: [crypto.randomUUID()],
  });

  useEffect(() => {
    console.log("elementKeys: ", elementKeys);

    console.log("noOfElements: ", noOfElements);
  }, [elementKeys, noOfElements]);

  type OptionalFieldInput = Exclude<
    OptionalField,
    "primary_language" | "difficulty"
  >;
  const createInput = (field: OptionalFieldInput) => {
    setElementKeys((prev) => ({
      ...prev,
      [field]: [...prev[field], crypto.randomUUID()],
    }));

    setNoOfElements((prev) => ({
      ...prev,
      [field]: prev[field] + 1,
    }));
  };

  return (
    <div>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-x-6 gap-y-4">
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
                    {Array.from({ length: noOfElements[field] }).map((_, i) => {
                      // const key = elementKeysRef.current[field][i];
                      const key = elementKeys[field][i];

                      if (!key) return null;

                      return (
                        <div
                          //key={`${field}-${i}`}
                          // key={elementKeysRef.current[field][i]}
                          key={key}
                          className="flex w-full gap-2"
                        >
                          <input
                            id={`${field}-${i}`}
                            type="text"
                            name={field}
                            data-index={i}
                            placeholder={`e.g., ${placeholderData[field]}`}
                            onChange={(e) => handleChange(e)}
                            className="h-8 w-full rounded-sm border px-4 py-3 text-xs focus:ring focus:ring-blue-500 focus:outline-none"
                          />

                          <button
                            type="button"
                            onClick={() => createInput(field)}
                            className="h-8 w-8 cursor-pointer rounded-full border-2 border-black"
                          >
                            +
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <input
                    id={field}
                    type="text"
                    name={field}
                    placeholder={`e.g., ${placeholderData[field]}`}
                    onChange={(e) => handleChange(e)}
                    className="h-8 w-full rounded-sm border px-4 py-3 text-xs focus:ring focus:ring-blue-500 focus:outline-none"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default OptionalElements;
