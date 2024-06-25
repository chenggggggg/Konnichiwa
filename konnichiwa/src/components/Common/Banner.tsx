import backgroundImage from '/images/konnichiwa-restaurant-inside.jpg';

export function Banner({ pagetitle, romanization, translation }) {
    return (
        <div className="relative bg-cover bg-center h-80" style={{ backgroundImage: `url(${backgroundImage})` }}>
            <div className="absolute inset-0 bg-gradient-to-b from-black to-amber-500 opacity-30"></div>
            <div className="relative z-10 flex flex-col items-center justify-center h-full">
                <div className="text-center">
                    <h1 className="text-hinoki-wood text-4xl font-bold">{pagetitle}</h1>
                    <p className="text-hinoki-wood block italic text-sm">{romanization}</p>
                </div>
                <h2 className="text-hinoki-wood font-black text-2xl">{translation}</h2>
            </div>
        </div>
    )
}

export default Banner;
