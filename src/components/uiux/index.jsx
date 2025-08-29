import { useState, useRef, useEffect } from "react";

function UIUXProjectCard({
    projectName,
    author,
    overlayLogo,
}) {
    const [isOpen, setIsOpen] = useState(false);
    const modalRef = useRef();

    const projects = [
        {
            name: "Zanzibar",
            url: "https://oncloud9.com/pages/zanzibar",
            image: "/uiux/zanzibar.jpg",
            fallbackImage: "https://placehold.co/600x600/2563eb/FFFFFF/png?text=Zanzibar"
        },
        {
            name: "Helsinki",
            url: "https://oncloud9.com/pages/helsinki",
            image: "/uiux/Helsinki.jpg",
            fallbackImage: "https://placehold.co/600x600/2563eb/FFFFFF/png?text=Helsinki"
        },
        {
            name: "Amsterdam",
            url: "https://oncloud9.com/pages/amsterdam",
            image: "/uiux/amsterdam.jpg",
            fallbackImage: "https://placehold.co/600x600/2563eb/FFFFFF/png?text=Amsterdam"
        },
        {
            name: "Santorini",
            url: "https://oncloud9.com/pages/santorini",
            image: "/uiux/Santorini.jpg",
            fallbackImage: "https://placehold.co/600x600/2563eb/FFFFFF/png?text=Santorini"
        },
        {
            name: "Frontier Raas",
            url: "https://www.frontierraas.com/",
            image: "/fr/digitalAds/1.jpg",
            fallbackImage: "https://placehold.co/600x600/2563eb/FFFFFF/png?text=Frontier+Raas"
        },
        {
            name: "5 Elements",
            url: "https://5-elements.co.in/",
            image: "/5elements/digitalAds/1.jpg",
            fallbackImage: "https://placehold.co/600x600/2563eb/FFFFFF/png?text=5+Elements"
        },
        {
            name: "Amaara Home",
            url: "https://amaarahome.com/",
            image: "/Amaara/digitalAds/1.jpg",
            fallbackImage: "https://placehold.co/600x600/2563eb/FFFFFF/png?text=Amaara+Home"
        },
        {
            name: "Kalista Studio",
            url: "https://kalistastudio.in/",
            image: "/123.jpg",
            fallbackImage: "https://placehold.co/600x600/2563eb/FFFFFF/Fpng?text=Kalista+Studio"
        },
        {
            name: "House of Kari",
            url: "https://houseofkari.in/",
            image: "/images/project1_cover.webp",
            fallbackImage: "https://placehold.co/600x600/2563eb/FFFFFF/png?text=House+of+Kari"
        },
        {
            name: "Asrumo",
            url: "https://asrumo.com/",
            image: "/Asrumo/digitalAds/1.jpg",
            fallbackImage: "https://placehold.co/600x600/2563eb/FFFFFF/png?text=Asrumo"
        },
        {
            name: "Serengeti",
            url: "https://oncloud9.com/pages/serengeti",
            image: "/uiux/Serengeti.jpg",
            fallbackImage: "https://placehold.co/600x600/2563eb/FFFFFF/png?text=Serengeti"
        },
        {
            name: "On Cloud 9",
            url: "https://oncloud9.com/",
            image: "/9Clouds/digitalAds/1.jpg",
            fallbackImage: "https://placehold.co/600x600/2563eb/FFFFFF/png?text=On+Cloud+9"
        }
    ];

    // Close modal on Escape key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setIsOpen(false);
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

    const handleImageError = (e) => {
        const projectName = e.target.alt;
        const project = projects.find(p => p.name === projectName);
        if (project) {
            e.target.src = project.fallbackImage;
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
                    src="/images/project1_cover.webp"
                    alt="UI/UX Project Preview"
                    className="w-full md:aspect-square aspect-[4/3] object-cover"
                />
                {/* Overlay for mobile and hover for desktop */}
                <div className="absolute inset-0 bg-black bg-opacity-30 md:bg-opacity-50 opacity-100 group-hover:opacity-100 md:opacity-0 md:group-hover:opacity-100 transition duration-300 flex items-end p-4 text-white">
                    <div className="flex justify-between items-center w-full">
                        <div>
                            <h3 className="text-lg font-semibold">{projectName}</h3>
                            <p className="text-sm">{author}</p>
                        </div>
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
                            <h2 className="text-2xl font-semibold mb-4 text-center">UI/UX Projects</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {projects.map((project, index) => (
                                    <div
                                        key={index}
                                        onClick={() => window.open(project.url, "_blank")}
                                        className="relative rounded-xl overflow-hidden shadow-lg group cursor-pointer transition-transform hover:scale-105"
                                    >
                                        <img
                                            src={project.image}
                                            alt={project.name}
                                            onError={handleImageError}
                                            className="w-full md:aspect-square aspect-[4/3] object-cover"
                                        />
                                        <div className="absolute inset-0 bg-black bg-opacity-30 md:bg-opacity-50 opacity-100 group-hover:opacity-100 md:opacity-0 md:group-hover:opacity-100 transition duration-300 flex items-end p-4 text-white">
                                            <div className="flex justify-between items-center w-full">
                                                <div>
                                                    <h3 className="text-lg font-semibold">{project.name}</h3>
                                                    <p className="text-sm">{author}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default UIUXProjectCard;
