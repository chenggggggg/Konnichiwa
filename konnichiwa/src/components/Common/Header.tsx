import { useLocation } from 'preact-iso';
import konnichiwaLogoBlack from '/images/logo-black.png';
import konnichiwaLogoWhite from '/images/logo-white.png';
import { useEffect, useState } from 'preact/hooks';

export function Header() {
    const { url } = useLocation();
    
    const toggleMenu = () => {
        const menu = document.getElementById('mobile-menu');
        menu.classList.toggle('hidden');
    };

    const closeMenu = () => {
        const menu = document.getElementById('mobile-menu');
        if (!menu.classList.contains('hidden')) {
            menu.classList.add('hidden');
        }
    };
    
    const isHomePage = url === '/';

    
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
        <header class="absolute top-0 left-0 w-full z-50">
            <nav class="max-w-full mx-auto px-4 py-2 flex justify-between items-center">
                <a href="/" class={`flex items-center ${isHomePage ? 'active' : ''}`}>
                    <img src={isHomePage ? konnichiwaLogoBlack : konnichiwaLogoWhite} alt="Restaurant Logo" class="h-24 w-24" />
                </a>

                {/* Mobile Navigation */}
                <div class="sm:hidden">
                    <button onClick={toggleMenu} class={`${isHomePage ? 'text-black' : 'text-hinoki-wood'}`}>
                        <svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <div id="mobile-menu" class="hidden fixed inset-0 bg-hinoki-wood opacity-95">
                        <button onClick={toggleMenu} class="text-black absolute top-5 right-5">
                            <svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <ul class="flex flex-col items-center justify-center h-full">
                            <li class="py-2"><a href="/sushi-menu" class="px-4 py-2 text-black text-xl" onClick={closeMenu}>Sushi menu</a></li>
                            <li class="py-2"><a href="/teppanyaki-menu" class="px-4 py-2 text-black text-xl" onClick={closeMenu}>Teppanyaki menu</a></li>
                            <li class="py-2"><a href="/workshops" class="px-4 py-4 text-black text-xl" onClick={closeMenu}>Workshops</a></li>
                            <li class="py-2"><a href="/takeaway" class="px-4 py-4 text-black text-xl" onClick={closeMenu}>Afhaal</a></li>
                            <li class="py-2"><a href="/reserveren" class="px-4 py-4 text-black text-xl" onClick={handleBookTableClick}>Reserveren</a></li>
                            <li class="py-2"><a href="/about-us" class="px-4 py-4 text-black text-xl" onClick={closeMenu}>Over ons</a></li>
                            <li class="py-2"><a href="/contact-us" class="px-4 py-4 text-black text-xl" onClick={closeMenu}>Contact</a></li>
                            <li class="py-2"><a href="/faq" class="px-4 py-4 text-black text-xl" onClick={closeMenu}>FAQ</a></li>
                        </ul>
                    </div>
                </div>
 
                {/* Desktop navigation */}
                <div class="hidden sm:flex flex-grow text-right justify-end">
                    <div class="group inline-block relative text-left">
                        <button type="button" class={`block px-4 py-2 ${isHomePage ? 'text-black' : 'text-hinoki-wood'} font-semiBold tracking-tight hover:text-autumn-terra transition-colors duration-300 focus:outline-none flex items-center`}>
                            Menu
                            <svg class="w-4 h-4 ml-1 transition-transform transform group-hover:rotate-180" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M5.293 8.293a1 1 0 011.414 0L10 11.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </button>
                        <ul class={`font-regular absolute right-0 w-40 ${isHomePage ? 'bg-hinoki-wood' : 'bg-hinoki-wood'} rounded-sm shadow-lg transform transition-transform duration-150 ease-in-out scale-0 group-hover:scale-100 origin-top z-10`}>
                            <li>
                                <a href="/sushi-menu" role="menuitem" class="block px-4 py-2 text-sm text-black transition-all duration-300 ease-in-out hover:bg-sakura-pink hover:text-hinoki-wood">Sushi menu</a>
                            </li>
                            <li>
                                <a href="/teppanyaki-menu" role="menuitem" class="block px-4 py-2 text-sm text-black transition-all duration-300 ease-in-out hover:bg-sakura-pink hover:text-hinoki-wood">Teppanyaki menu</a>
                            </li>
                        </ul>
                    </div>
                    <a href="/workshops" class={`block px-4 py-2 ${isHomePage ? 'text-black' : 'text-hinoki-wood'} font-semiBold tracking-tight hover:text-autumn-terra transition-colors duration-300 ${url === '/workshops' ? 'active' : ''}`}>
                        Workshops
                    </a>
                    <a href="/takeaway" class={`block px-4 py-2 ${isHomePage ? 'text-black' : 'text-hinoki-wood'} font-semiBold tracking-tight hover:text-autumn-terra transition-colors duration-300 ${url === '/afhaal' ? 'active' : ''}`}>
                        Afhaal
                    </a>                    
                    <a onClick={handleBookTableClick} class={`block px-4 py-2 ${isHomePage ? 'text-black' : 'text-hinoki-wood'} font-semiBold tracking-tight hover:text-autumn-terra transition-colors duration-300`} style={{ cursor: 'pointer' }}>
                        Reserveren
                    </a>
                    <div class="group inline-block relative text-left">
                        <button type="button" class={`block px-4 py-2 ${isHomePage ? 'text-black' : 'text-hinoki-wood'} font-semiBold tracking-tight hover:text-autumn-terra transition-colors duration-300 focus:outline-none flex items-center`}>
                            Meer
                            <svg class="w-4 h-4 ml-1 transition-transform transform group-hover:rotate-180" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M5.293 8.293a1 1 0 011.414 0L10 11.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </button>
                        <ul class={`font-regular absolute right-0 w-28 ${isHomePage ? 'bg-hinoki-wood' : 'bg-hinoki-wood'} rounded-sm shadow-lg transform transition-transform duration-150 ease-in-out scale-0 group-hover:scale-100 origin-top z-10`}>
                            <li>
                                <a href="/about-us" role="menuitem" class="block px-4 py-2 text-sm text-black transition-all duration-300 ease-in-out hover:bg-sakura-pink hover:text-hinoki-wood">Over ons</a>
                            </li>
                            <li>
                                <a href="/contact-us" role="menuitem" class="block px-4 py-2 text-sm text-black transition-all duration-300 ease-in-out hover:bg-sakura-pink hover:text-hinoki-wood">Contact</a>
                            </li>
                            <li>
                                <a href="/faq" role="menuitem" class="block px-4 py-2 text-sm text-black transition-all duration-300 ease-in-out hover:bg-sakura-pink hover:text-hinoki-wood">FAQ</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}

export default Header;
