import { useState, useEffect } from 'preact/hooks';
import MenuLink from '../Common/MenuLink';
import './HeroSection.css';

export function HeroSection() {

    const [hoveredMenu, setHoveredMenu] = useState(null);

    // Book table CTA button
    const handleBookTableClick = (event) => {
        event.preventDefault();
        if (window.FT && window.FT.widgets && window.FT.widgets.get()) {
            window.FT.widgets.get().open();
        } else {
            console.error("Formitable widget not initialized.");
        }
    };

    useEffect(() => {
        // Ensure the Formitable SDK is parsed
        if (window.FT) {
            window.FT.parse(() => {
                console.log('Formitable SDK loaded');
            });
        }
    }, []);

    return (
        <div className="relative w-full h-screen min-h-96 bg-hero-pattern bg-cover bg-no-repeat">
            <div class="absolute bottom-0 right-0 text-xs text-white">
                <a href="https://www.freepik.com/free-photo/cream-smooth-textured-paper-background_15440854.htm#page=3&query=japanese%20paper%20texture&position=1&from_view=keyword&track=ais_user&uuid=4f1dd1e7-d67b-444d-9f9f-1732ba94234a">Image by rawpixel.com</a> on Freepik
            </div>
            <div className="flex justify-center items-center h-full p-14 pt-24">
                <div className="grid grid-rows-5 grid-cols-1 lg:grid-rows-2 lg:grid-cols-2 xl:grid-cols-3 gap-5 w-full h-full" style={{ maxWidth: "1536px", margin: "auto" }}>
                    <div className="block h-full lg:hidden"> {/* First row for Sushi Menu on mobile */}
                        <MenuLink
                            pageLink='/sushi-menu'
                            backgroundUrl="/images/sushi-menu.jpg"
                            label="SUSHI MENU"
                            isMobile={true}
                        />
                    </div>
                    <div className="block h-full lg:hidden"> {/* Second row for Teppanyaki Menu on mobile */}
                        <MenuLink
                            pageLink='/teppanyaki-menu'
                            backgroundUrl="/images/teppanyaki-menu.jpg"
                            label="TEPPANYAKI MENU"
                            isMobile={true}
                        />
                    </div>
                    <div className="hidden lg:block lg:col-start-1 xl:col-span-3 h-full"> {/* Desktop version, hover effect applied */}
                        <div className="flex h-full">
                            <MenuLink
                                pageLink='/sushi-menu'
                                backgroundUrl="/images/sushi-menu.jpg"
                                label="SUSHI MENU"
                                isShrunk={hoveredMenu === 'TEPPANYAKI'}
                                onMouseEnter={() => setHoveredMenu('SUSHI')}
                                onMouseLeave={() => setHoveredMenu(null)}
                            />
                            <MenuLink
                                pageLink='/teppanyaki-menu'
                                backgroundUrl="/images/teppanyaki-menu.jpg"
                                label="TEPPANYAKI MENU"
                                isShrunk={hoveredMenu === 'SUSHI'}
                                onMouseEnter={() => setHoveredMenu('TEPPANYAKI')}
                                onMouseLeave={() => setHoveredMenu(null)}
                            />
                        </div>
                    </div>
                    <a href="#" onClick={handleBookTableClick} className="relative lg:col-start-2 xl:col-start-1 font-semiBold block h-full bg-atmosphere-2 bg-cover bg-center bg-no-repeat hover:scale-105 transition-transform duration-300 ease-in-out">
                        <div className="absolute inset-0 bg-gradient-to-b from-black to-amber-500 opacity-30"></div>
                        <div className="relative h-full w-full flex justify-center items-center">
                            <p className="text-center text-2xl md:text-4xl xl:text-6xl text-white font-black tracking-tight">
                                RESERVEER TAFEL
                            </p>
                        </div>
                    </a>
                    <a href="/takeaway" className="relative lg:col-start-1 xl:col-start-2 font-semiBold block h-full bg-atmosphere-3 bg-cover bg-center bg-no-repeat hover:scale-105 transition-transform duration-300 ease-in-out">
                        <div className="absolute inset-0 bg-gradient-to-b from-black to-amber-500 opacity-50"></div>
                        <div className="relative h-full w-full flex justify-center items-center">
                            <p className="text-center text-2xl md:text-4xl xl:text-6xl text-white font-black tracking-tight">
                                AFHAAL
                            </p>
                        </div>
                    </a>
                    <a href="/workshops" className="relative lg:col-start-2 xl:col-start-3 font-semiBold block h-full bg-atmosphere-4 bg-cover bg-center bg-no-repeat hover:scale-105 transition-transform duration-300 ease-in-out">
                        <div className="absolute inset-0 bg-gradient-to-b from-black to-amber-500 opacity-50"></div>
                        <div className="relative h-full w-full flex justify-center items-center">
                            <p className="text-center text-2xl md:text-4xl xl:text-6xl text-white font-black tracking-tight">
                                WORKSHOPS
                            </p>
                        </div>
                    </a>
                </div>
            </div>
        </div>
    );
}

export default HeroSection;
