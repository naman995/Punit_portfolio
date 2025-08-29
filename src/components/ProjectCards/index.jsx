import { useState, useRef, useEffect } from "react";

function ProjectCard({
  projectName,
  author,
  // like,
  // views,
  imageSections,
  overlayLogo,
  site_url,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedImg, setExpandedImg] = useState(null);
  const modalRef = useRef();

  const handleImageClick = (sectionTitle, img) => {
    if (sectionTitle === "Newsletters") {
      setExpandedImg(img);
    }
  };

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setExpandedImg(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close modal on outside click
  const handleOverlayClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Card */}
      <div
        onClick={() => setIsOpen(true)}
        className="relative rounded-xl overflow-hidden shadow-lg group cursor-pointer transition-transform hover:scale-105"
      >
        <img
          src={imageSections?.[0]?.images?.[0]}
          alt="Project Preview"
          className="w-full aspect-square object-cover"
        />
        {/* Overlay for mobile and hover for desktop */}
        <div className="absolute inset-0 bg-black bg-opacity-30 md:bg-opacity-50 opacity-100 group-hover:opacity-100 md:opacity-0 md:group-hover:opacity-100 transition duration-300 flex items-end p-4 text-white">
          <div className="flex justify-between items-center w-full">
            <div>
              <h3 className="text-lg font-semibold">{projectName}</h3>
              <p className="text-sm">{author}</p>
            </div>
            {/* <div className="flex gap-3 text-sm">
              <span>❤️ {like}</span>
              <span>👁️ {views}</span>
            </div> */}
          </div>

          {/* Glassmorphic Visit Site Block */}
          <div className="w-full bg-white bg-opacity-20 backdrop-filter backdrop-blur-md rounded-lg p-2 mt-3">
            <a
              href={site_url}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center font-bold py-2 px-4 rounded-full transition-colors text-sm text-white"
            >
              Visit Site
            </a>
          </div>
        </div>
        <img
          src={overlayLogo}
          alt="Logo"
          className="absolute top-1/2 left-1/2 w-auto h-20 transform -translate-x-1/2 -translate-y-1/2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      </div>

      {/* Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center px-4 py-8"
          onClick={handleOverlayClick}
        >
          <div
            ref={modalRef}
            style={{ width: "90%", maxWidth: "90%", maxHeight: "90vh" }}
            className="bg-white rounded-xl relative flex flex-col overflow-hidden"
          >
            <div className="sticky top-0 z-10 bg-white flex justify-end p-4 border-b">
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-800 text-2xl font-bold"
              >
                &times;
              </button>
            </div>
            <div
              className="overflow-y-auto px-6 pb-6 pt-2"
              style={{ maxHeight: "calc(90vh - 64px)" }}
            >
              <div className="space-y-8 mt-4">
                {imageSections.map((section, index) => (
                  <section key={index}>
                    <h2 className="text-2xl font-semibold mb-4 text-center">
                      {section.title}
                    </h2>
                    <div className={`grid gap-6 ${section.columns}`}>
                      {section.images.map((img, idx) => (
                        <img
                          key={idx}
                          src={img}
                          alt={`${section.title} ${idx + 1}`}
                          className={`object-cover rounded-lg shadow-sm cursor-pointer ${section.title === "Banners"
                            ? "w-full h-auto md:h-[300px]"
                            : section.title === "Newsletters"
                              ? "w-full h-auto md:h-[300px]"
                              : "aspect-square"
                            }`}
                          onClick={() => handleImageClick(section.title, img)}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Expanded Image Modal */}
      {expandedImg && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center"
          onClick={() => setExpandedImg(null)}
        >
          <img
            src={expandedImg}
            alt="Expanded Newsletter"
            className="max-h-[90vh] max-w-[90vw] rounded-lg shadow-2xl"
          />
        </div>
      )}
    </>
  );
}

export default ProjectCard;
