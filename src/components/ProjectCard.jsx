
import { useState, useEffect } from "react";

export default function ProjectCard({ project, onOpenExternal }) {
  const images =
    Array.isArray(project.images) && project.images.length > 0
      ? project.images
      : [project.image];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const nextImage = () =>
    setCurrentIndex((i) => (i + 1) % images.length);

  const prevImage = () =>
    setCurrentIndex((i) =>
      (i - 1 + images.length) % images.length
    );

  useEffect(() => {
    setIsLoading(true);
    setHasError(false);

    const img = new Image();

    img.src = images[currentIndex];

    if (img.complete) {
      if (img.naturalWidth > 0) {
        setIsLoading(false);
      } else {
        setHasError(true);
        setIsLoading(false);
      }
    } else {
      img.onload = () => {
        setIsLoading(false);
      };

      img.onerror = () => {
        setHasError(true);
        setIsLoading(false);
      };
    }

    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [currentIndex, images]);

  return (
    <div
      className="
        bg-neutral-900 rounded-3xl overflow-hidden shadow-xl
        hover:scale-[1.02] duration-300 grid md:grid-cols-2 items-center
      "
    >
      <div className="relative bg-black/40 min-h-96 flex items-center justify-center">

        {/* Loading Indicator */}
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10 bg-neutral-950">
            <div className="w-10 h-10 border-4 border-white/20 border-t-red-500 rounded-full animate-spin" />

            <p className="text-gray-400 text-sm animate-pulse">
              Loading image...
            </p>
          </div>
        )}

        {/* Error Message */}
        {hasError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-neutral-950">
            <span className="text-4xl">⚠️</span>
            <p className="text-red-400 text-sm">
              Failed to load image
            </p>
          </div>
        )}

        {/* Image */}
        {!hasError && (
          <img
            key={currentIndex}
            src={images[currentIndex]}
            alt={project.title}
            draggable={false}
            onLoad={() => {
              setIsLoading(false);
              setHasError(false);
            }}
            onError={() => {
              setIsLoading(false);
              setHasError(true);
            }}
            className={`w-full h-96 object-contain object-center transition-opacity duration-300 ${
              isLoading ? "opacity-0" : "opacity-100"
            }`}
          />
        )}

        {/* Navigation */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 rounded-full w-10 h-10 text-2xl z-20"
              aria-label={`Previous image for ${project.title}`}
            >
              ❮
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 rounded-full w-10 h-10 text-2xl z-20"
              aria-label={`Next image for ${project.title}`}
            >
              ❯
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              {images.map((_, i) => (
                <span
                  key={i}
                  className={`h-2.5 w-2.5 rounded-full ${
                    i === currentIndex
                      ? "bg-red-500"
                      : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Project Information */}
      <div className="p-10 flex flex-col">
        <h2 className="text-4xl font-bold">{project.title}</h2>

        <p className="mt-6 text-gray-400 leading-8">
          {project.description}
        </p>

        <p className="mt-6 text-yellow-500 leading-8">
          {project.status
            ? `Status: ${project.status}`
            : "Status: [Unknown]"}
        </p>

        <div className="flex flex-wrap gap-3 mt-8">
          {(project.tech || []).map((tech, i) => (
            <span
              key={i}
              className="bg-red-600 px-4 py-2 rounded-full text-sm"
            >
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