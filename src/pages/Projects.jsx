import { useState } from "react";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

function Projects() {
  const [popup, setPopup] = useState({
    open: false,
    url: "",
  });

  const openExternal = (url) => {
    setPopup({
      open: true,
      url,
    });
  };

  const confirmRedirect = () => {
    window.open(popup.url, "_blank", "noopener,noreferrer");

    setPopup({
      open: false,
      url: "",
    });
  };

  const cancelRedirect = () => {
    setPopup({
      open: false,
      url: "",
    });
  };

  return (
    <section
      className="
        min-h-screen
        bg-black
        text-white
        px-8
        py-24
    "
    >
      <div
        className="
            max-w-7xl
            mx-auto
        "
      >
        <div
          className="
                text-center
                mb-20
            "
        >
          <h1
            className="
                    text-3xl
                    font-bold
                    tracking-[3px]
                "
          >
            PROJECTS
          </h1>
          <p
            className="
                    text-gray-400
                    mt-2
                    max-w-2xl
                    mx-auto
                "
          >
            Here are some of the projects that I've worked on, feel free to
            check them out!
          </p>
        </div>

        <div className="space-y-14">
            {[...projects].reverse().map((project) => (
                <ProjectCard
                    key={project.id}
                    project={project}
                    onOpenExternal={openExternal}
                />
            ))}
        </div>
      </div>

      {popup.open && (
        <div
          className="
            fixed
            inset-0
            bg-black/70
            flex
            justify-center
            items-center
            z-50
        "
        >
          <div
            className="
                bg-zinc-900
                rounded-2xl
                p-8
                w-full
                max-w-md
                text-center
                shadow-2xl
            "
          >
            <h2
              className="
                    text-2xl
                    font-bold
                "
            >
              Leaving This Website
            </h2>

            <p
              className="
                    mt-5
                    text-gray-400
                    leading-7
                "
            >
              You are about to visit an external website in a new browser tab.
            </p>

            <p
              className="
                    mt-3
                    text-gray-500
                    text-sm
                    break-all
                "
            >
              {popup.url}
            </p>

            <div
              className="
                    flex
                    justify-center
                    gap-4
                    mt-8
                "
            >
              <button
                onClick={cancelRedirect}
                className="
                            px-6 py-3
                            rounded-xl
                            border
                            border-gray-500
                            hover:bg-white
                            hover:text-black
                            transition
                    "
              >
                Stay Here
              </button>

              <button
                onClick={confirmRedirect}
                className="
                            px-6
                            py-3
                            rounded-xl
                            bg-red-600
                            hover:bg-red-700
                            transition
                    "
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;