import { Link } from "react-router";
import type { BackendClass } from "../dummy/classes";
import { getDate, getTime } from "../utils/helper";

const StartClassCard = ({ classes }: { classes: BackendClass[] | null }) => {
  // TODO: move these two to helper functions file

  // TODO: this should start the ws session for the class
  const handleStart = () => {
    console.log("Class Started");
  };

  return (
    <div className="flex flex-col gap-4">
      {classes ? (
        <div>
          {classes.map((cls) => (
            <div
              key={cls.id}
              className="h-40 w-96 cursor-pointer rounded-2xl bg-neutral-700/60 shadow-sm shadow-neutral-700/50"
            >
              <div className="flex justify-between p-4">
                <div className="flex h-32 flex-col justify-between">
                  <div>
                    <Link to={`/class/${cls.id}`} className="block">
                      <h1 className="mb-2 text-lg font-semibold text-shadow-md">
                        Title: {cls.title}
                      </h1>
                    </Link>
                    <h2 className="text-xs">Subject: {cls.subject}</h2>
                    <p className="mb-2 text-sm">Instructor: {cls.instructor}</p>
                  </div>
                  <div className="flex flex-col gap-1 text-[10px]">
                    <div>
                      <span>{getDate(cls.start_time)}</span>
                    </div>
                    <div className="flex gap-2">
                      <div>
                        <span>{getTime(cls.start_time)}</span>
                        <span className="px-1">to</span>
                        <span>{getTime(cls.end_time)}</span>
                      </div>
                      <div>{cls.duration}</div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-between">
                  <button
                    className="h-4 w-8 self-end rounded-md text-[8px]"
                    type="button"
                  >
                    {cls.status}
                  </button>
                  <button
                    type="button"
                    className="h-8 w-16 transform cursor-pointer rounded-md border bg-gray-700/50 px-2 text-xs duration-500 hover:border-none hover:bg-gray-900/50 hover:text-neutral-300"
                    onClick={handleStart}
                  >
                    Start
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <h1>You don&apos;t have any Upcoming Classes</h1>
        </div>
      )}
    </div>
  );
};

export default StartClassCard;
