import './GallerySection.css';

export function GallerySection() {
    // Image sources array
    const imageClasses = [
        "bg-gallery-image-1",
        "bg-gallery-image-2",
        "bg-gallery-image-3"
    ];

    return (
        <div className="flex w-full h-screen max-h-80">
            {imageClasses.map((bgClass, index) => (
                <div
                    key={index}
                    className={`relative w-1/3 h-full gallery-img transition-all duration-300 ease-in-out ${bgClass} bg-cover bg-center`}
                >
                    {/* Overlay with gradient */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black to-sakura-pink opacity-30"></div>
                </div>
            ))}
        </div>
    );
};

export default GallerySection;
