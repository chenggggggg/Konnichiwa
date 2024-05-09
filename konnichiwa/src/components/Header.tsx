import { useLocation } from 'preact-iso';
import konnichiwaLogo from '/images/logo-black.png';

export function Header() {
    const { url } = useLocation();

    return (
        <header class="absolute top-0 left-0 w-full z-10">
            <nav class="max-w-full mx-auto px-4 py-2 flex justify-between items-center">
                <a href="/" class={`flex items-center ${url === '/' ? 'active' : ''}`}>
                    <img src={konnichiwaLogo} alt="Restaurant Logo" class="h-20 w-20" />
                </a>
                <div class="flex-grow text-right">
                    <a href="/menu" class={`text-black font-semiBold tracking-tight hover:text-autumn-terra mx-2 transition-colors duration-300 ${url === '/menu' ? 'active' : ''}`}>
                        Menu
                    </a>
                    <a href="/arrangementen" class={`text-black font-semiBold tracking-tight hover:text-autumn-terra mx-2 transition-colors duration-300 ${url === '/arrangementen' ? 'active' : ''}`}>
                        Arrangementen
                    </a>
                    <a href="/workshop" class={`text-black font-semiBold tracking-tight hover:text-autumn-terra mx-2 transition-colors duration-300 ${url === '/workshop' ? 'active' : ''}`}>
                        Workshop
                    </a>
                    <a href="/afhaal" class={`text-black font-semiBold tracking-tight hover:text-autumn-terra mx-2 transition-colors duration-300 ${url === '/afhaal' ? 'active' : ''}`}>
                        Afhaal
                    </a>
                </div>
            </nav>
        </header>
    );
}
