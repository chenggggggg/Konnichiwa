import konnichiwaLogo from '/images/logo-white.png';
import footerVideo from '../../assets/videos/footer.mp4';
import instagramLogo from '/images/instagram.svg';
import facebookLogo from '/images/facebook.svg';
import geoAltIcon from '/images/geo-alt.svg';
import telephoneIcon from '/images/telephone.svg';
import envelopeIcon from '/images/envelope.svg'; 

export function Footer() {
    return (
        <footer className="relative font-body z-0">
            <div className="video-wrapper">
                <video
                    id="background-video"
                    loop
                    autoPlay
                    muted
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src={footerVideo} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </div>
            {/* Overlay div with hinoki-wood color */}
            <div className="absolute inset-0 bg-sakura-pink opacity-40 z-10"></div>
            <div className="container relative text-hinoki-wood w-2/3 sm:w-1/2 lg:w-full lg:max-w-4xl xl:max-w-6xl mx-auto py-20 z-20">
                <div className="grid grid-rows-3 grid-cols-1 lg:grid-rows-1 lg:grid-cols-3 lg:gap-20">
                    <div className="row-start-2 lg:row-start-1 w-full max-w-md py-10 content-center mx-auto">
                        <h1 className="font-black text-2xl py-5 text-center">Openingstijden</h1>
                        <div className="py-3">
                            <h1 className="font-black text-lg border-flamingo-pink border-b-2">Sushi keuken</h1>
                            <table className="w-full py-5">
                                <tbody>
                                    <tr>
                                        <td className="text-left pr-4">ma-do</td>
                                        <td className="flex justify-end">16:00 - 22:00</td>
                                    </tr>
                                    <tr>
                                        <td className="text-left pr-4">vr-zo</td>
                                        <td className="flex justify-end">12:00 - 22:00</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div className="py-3">
                            <h1 className="font-black text-lg border-flamingo-pink border-b-2">Teppanyaki keuken</h1>
                            <table className="w-full py-5">
                                <tbody>
                                    <tr>
                                        <td className="text-left pr-4">dagelijks</td>
                                        <td className="flex justify-end">17:00 - 22:00</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="row-start-1 text-center">
                        <img className="content-center mx-auto max-w-60 lg:max-w-full" src={konnichiwaLogo} alt="Konnichiwa Logo" />
                        <p>Proef de verfijnde kunst van Japans dineren, waar elke hap een ontdekking is!</p>
                        <div className="flex justify-center space-x-2 mx-auto pt-5">
                            {/* Instagram Button */}
                            <button className="p-2 rounded-full shadow-none transition-all duration-300 ease-in-out hover:bg-sakura-pink focus:outline-none focus:ring-2 focus:ring-sakura-pink focus:ring-opacity-50">
                                <a href="https://www.instagram.com/konnichi_wa_utrecht/" target="_blank" rel="noopener noreferrer">
                                    <img src={instagramLogo} alt="Instagram" className="h-6 w-6" />
                                </a>
                            </button>

                            {/* Facebook Button */}
                            <button className="p-2 rounded-full shadow-none transition-all duration-300 ease-in-out hover:bg-sakura-pink focus:outline-none focus:ring-2 focus:ring-sakura-pink focus:ring-opacity-50">
                                <a href="https://www.facebook.com/Konnichiwa.Japansrestaurant/" target="_blank" rel="noopener noreferrer">
                                    <img src={facebookLogo} alt="Facebook" className="h-6 w-6" />
                                </a>
                            </button>

                            {/* Email Button */}
                            <button className="p-2 rounded-full shadow-none transition-all duration-300 ease-in-out hover:bg-sakura-pink focus:outline-none focus:ring-2 focus:ring-sakura-pink focus:ring-opacity-50">
                                <a href="mailto:info@konnichiwa.nl" target="_blank" rel="noopener noreferrer">
                                    <img src={envelopeIcon} alt="Email" className="h-6 w-6" />
                                </a>
                            </button>
                        </div>
                    </div>
                    <div className="row-start-3 lg:row-start-1 text-center content-center">
                        <h1 className="font-black text-2xl py-5 text-center">Locatie</h1>
                        <a className="flex items-center justify-center underline transition-all duration-300 ease-in-out hover:text-flamingo-pink" href="https://maps.app.goo.gl/86v6fxqDFtzK9vvC8">
                            <img src={geoAltIcon} alt="Geo Location" className="h-6 w-6 mr-2" />
                            Mariaplaats 9, <br />
                            3511 LH, Utrecht
                        </a>
                        <br />
                        <a className="flex items-center justify-center underline transition-all duration-300 ease-in-out hover:text-flamingo-pink" href="tel:0302416388">
                            <img src={telephoneIcon} alt="Telephone" className="h-6 w-6 mr-2" />
                            030 241 6388
                        </a>
                        <h1 className="font-black text-2xl py-5 text-center">Parkeren</h1>
                        <p>
                            Dichtsbijzijnde parkeergarages zijn <a className="underline transition-all duration-300 ease-in-out hover:text-flamingo-pink"
                                href="https://maps.app.goo.gl/GN6ZEytgzLTTgm7XA">
                                Springweg
                            </a> en <a className="underline transition-all duration-300 ease-in-out hover:text-flamingo-pink"
                                href="https://maps.app.goo.gl/dmx5zfWAiGKvKLdX9">
                                Hoog Catherijne P1
                            </a>.
                        </p>
                        <p>
                            Parkeert u bij <span className="text-crimson-blush">Parkbee</span>?
                            <br />
                            Geef dit aan bij de reservering. U zult een code ontvangen met korting.
                        </p>
                    </div>

                </div>
            </div>
            <p className="bg-dark-wood text-hinoki-wood text-center p-4 relative z-20">© 2024 Konnichiwa. All rights reserved.</p>
        </footer>
    );
}

export default Footer;
