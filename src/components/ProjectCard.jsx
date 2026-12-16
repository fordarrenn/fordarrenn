import { useState } from "react";

export default function ProjectCard({ project, onOpenExternal }) {
  const images =
    Array.isArray(project.images) && project.images.length > 0
      ? project.images
      : [project.image];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => setCurrentIndex((i) => (i + 1) % images.length);
  const prevImage = () =>
    setCurrentIndex((i) => (i - 1 + images.length) % images.length);

  return (
    <div
      className="
        bg-neutral-900 rounded-3xl overflow-hidden shadow-xl
        hover:scale-[1.02] duration-300 grid md:grid-cols-2 items-center
      "
    >
      <div className="relative bg-black/40">
        <img
          src={images[currentIndex]}
          alt={project.title}
          draggable={false}
          className="w-full h-96 object-contain object-center"
        />

        {images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 rounded-full w-10 h-10 text-2xl"
              aria-label={`Previous image for ${project.title}`}
            >
              ❮
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 rounded-full w-10 h-10 text-2xl"
              aria-label={`Next image for ${project.title}`}
            >
              ❯
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, i) => (
                <span
                  key={i}
                  className={`h-2.5 w-2.5 rounded-full ${
                    i === currentIndex ? "bg-red-500" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="p-10 flex flex-col">
        <h2 className="text-4xl font-bold">{project.title}</h2>

        <p className="mt-6 text-gray-400 leading-8">{project.description}</p>

        <p className="mt-6 text-yellow-500 leading-8">
          {project.status ? `Status: ${project.status}` : "Status: [Unknown]"}
        </p>

        <div className="flex flex-wrap gap-3 mt-8">
          {(project.tech || []).map((tech, i) => (
            <span key={i} className="bg-red-600 px-4 py-2 rounded-full text-sm">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-5 mt-10">
          {project.demo && project.demo !== "#" && (
            <button
              onClick={() => onOpenExternal(project.demo)}
              className="bg-red-600 hover:bg-red-700 px-3 py-3 rounded-xl cursor-pointer"
            >
              Demo
            </button>
          )}

          {project.github && project.github !== "#" && (
            <button
              onClick={() => onOpenExternal(project.github)}
              className="border border-gray-500 hover:bg-white hover:text-black px-3 py-3 rounded-xl transition cursor-pointer"
            >
              GitHub
            </button>
          )}

          {project.presentation && project.presentation !== "#" && (
            <button
              onClick={() => onOpenExternal(project.presentation)}
              className="border border-gray-500 hover:bg-white hover:text-black px-3 py-3 rounded-xl transition cursor-pointer"
            >
              Presentation
            </button>
          )}
        </div>
      </div>
    </div>
  );
}