// MenuLink.tsx
import { h } from 'preact';

interface MenuLinkProps {
    pageLink: string;
    backgroundUrl: string;
    label: string;
    isMobile?: boolean;
    isShrunk?: boolean;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
}

export function MenuLink({ pageLink, backgroundUrl, label, isMobile, isShrunk, onMouseEnter, onMouseLeave }: MenuLinkProps) {
    return (
        <a
            href={pageLink}
            className={`h-full flex justify-center items-center bg-cover bg-center ${isMobile ? 'hover:scale-105 transition-transform duration-300 ease-in-out' : 'menu-link'}`}
            style={{
                backgroundImage: `url('${backgroundUrl}'), linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(255, 193, 7, 0.3))`,
                backgroundBlendMode: 'overlay'
            }}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            <p className={`menu-text text-center font-black text-white tracking-tight transition-size duration-300 ease-in-out ${isShrunk ? 'text-xl' : 'text-2xl md:text-4xl xl:text-6xl'}`}>
                {label}
            </p>
        </a>
    );
}

export default MenuLink;
