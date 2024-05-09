import { useState } from 'preact/hooks';
import MenuLink from './MenuLink';
import './HeroSection.css';

function HeroSection() {

	const [hoveredMenu, setHoveredMenu] = useState(null);

    return (
        <div className="relative w-full h-screen min-h-96 bg-hero-pattern">
            <div className="flex justify-center items-center h-full p-20 pt-24">
                <div className="grid grid-rows-5 grid-cols-1 lg:grid-rows-2 lg:grid-cols-2 xl:grid-cols-3 gap-5 w-full h-full" style={{ maxWidth: "1536px", margin: "auto" }}>
				<div className="block h-full lg:hidden"> {/* First row for Sushi Menu on mobile */}
                        <MenuLink
                            backgroundUrl="/images/sushi-menu.jpg"
                            label="SUSHI MENU"
							isMobile={true}
                        />
                    </div>
                    <div className="block h-full lg:hidden"> {/* Second row for Teppanyaki Menu on mobile */}
                        <MenuLink
                            backgroundUrl="/images/teppanyaki-menu.jpg"
                            label="TEPPANYAKI MENU"
							isMobile={true}
                        />
                    </div>
                    <div className="hidden lg:block lg:col-start-1 xl:col-span-3 h-full"> {/* Desktop version, hover effect applied */}
                        <div className="flex h-full">
                            <MenuLink
                                backgroundUrl="/images/sushi-menu.jpg"
                                label="SUSHI MENU"
                                isShrunk={hoveredMenu === 'TEPPANYAKI'}
                                onMouseEnter={() => setHoveredMenu('SUSHI')}
                                onMouseLeave={() => setHoveredMenu(null)}
                            />
                            <MenuLink
                                backgroundUrl="/images/teppanyaki-menu.jpg"
                                label="TEPPANYAKI MENU"
                                isShrunk={hoveredMenu === 'SUSHI'}
                                onMouseEnter={() => setHoveredMenu('TEPPANYAKI')}
                                onMouseLeave={() => setHoveredMenu(null)}
                            />
                        </div>
                    </div>
					<a href="#" className="relative lg:col-start-2 xl:col-start-1 font-semiBold block h-full bg-atmosphere-2 bg-cover bg-center bg-no-repeat hover:scale-105 transition-transform duration-300 ease-in-out">
						<div className="absolute inset-0 bg-gradient-to-b from-black to-amber-500 opacity-30"></div>
						<div className="relative h-full w-full flex justify-center items-center">
							<p className="text-center text-2xl md:text-4xl xl:text-6xl font-black tracking-tight">
								BOOK TABLE
							</p>
						</div>
					</a>
					<a href="#" className="relative lg:col-start-1 xl:col-start-2 font-semiBold block h-full bg-atmosphere-3 bg-cover bg-center bg-no-repeat hover:scale-105 transition-transform duration-300 ease-in-out">
						<div className="absolute inset-0 bg-gradient-to-b from-black to-amber-500 opacity-50"></div>
						<div className="relative h-full w-full flex justify-center items-center">
							<p className="text-center text-2xl md:text-4xl xl:text-6xl font-black tracking-tight">
								TAKEAWAY
							</p>
						</div>
					</a>
					<a href="#" className="relative lg:col-start-2 xl:col-start-3 font-semiBold block h-full bg-atmosphere-4 bg-cover bg-center bg-no-repeat hover:scale-105 transition-transform duration-300 ease-in-out">
						<div className="absolute inset-0 bg-gradient-to-b from-black to-amber-500 opacity-50"></div>
						<div className="relative h-full w-full flex justify-center items-center">
							<p className="text-center text-2xl md:text-4xl xl:text-6xl font-black tracking-tight">
								WORKSHOP
							</p>
						</div>
					</a>
				</div>
			</div>
		</div>
	);
}

export default HeroSection;