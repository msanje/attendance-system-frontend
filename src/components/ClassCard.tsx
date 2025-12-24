import type { Class } from "../dummy/classes";

const ClassCard = ({ classes }: { classes: Class[] }) => {
  return (
    <div className="flex flex-col gap-4">
      {classes.map((cls) => (
        <div
          key={cls.id}
          className="h-40 w-96 cursor-pointer rounded-2xl bg-neutral-700/60 shadow-sm shadow-neutral-700/50"
        >
          <div className="flex justify-between p-4">
            <div className="flex h-32 flex-col justify-between">
              <div>
                <h1 className="mb-2 text-lg font-semibold text-shadow-md">
                  Title: {cls.title}
                </h1>
                <h2 className="text-xs">Subject: {cls.subject}</h2>
                <p className="mb-2 text-sm">Instructor: {cls.instructor}</p>
              </div>
              <span className="text-[10px]">Duration: {cls.duration}</span>
            </div>
            <div className="flex flex-col justify-between">
              <button
                className="h-4 w-8 self-end rounded-md text-[8px]"
                type="button"
              >
                {cls.status}
              </button>
              <span className="text-[8px]">
                Primary Language: {cls.primaryLanguage}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ClassCard;
