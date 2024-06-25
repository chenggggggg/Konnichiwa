import instagramLogo from '/images/instagram.svg';
import facebookLogo from '/images/facebook.svg';
import telephoneIcon from '/images/telephone.svg';
import envelopeIcon from '/images/envelope.svg';

export function ContactSection() {
    return (
        <div className="bg-sakura-pink text-hinoki-wood flex justify-center items-center">
            <div className="container max-w-sm sm:max-w-md mx-auto py-20 px-10">
                <div className="workshop-list divide-y divide-solid">
                    <div className="workshop-item text-center py-10 divide-y-2 divide-flamingo-pink">
                        <div className="py-5">
                            <h1 className="text-2xl font-bold pb-5">
                                Informatie over Konnichiwa
                            </h1>
                            <div>
                                We kijken ernaar uit u te verwelkomen in Konnichiwa en ervoor te zorgen dat u een heerlijke dinerervaring zult hebben.
                                <br />
                                Als u nog vragen heeft of extra hulp nodig heeft, aarzel dan niet om contact met ons op te nemen.
                            </div>
                            <div className="pt-5">
                                <a className="flex items-center justify-center underline transition-all duration-300 ease-in-out hover:text-flamingo-pink" href="tel:0302416388" target="_blank">
                                    <img src={telephoneIcon} alt="Telephone" className="h-4 w-4 mr-2" />
                                    030 241 6388
                                </a>
                                <a className="flex items-center justify-center underline transition-all duration-300 ease-in-out hover:text-flamingo-pink" href="mailto:info@konnichiwa.nl" target="_blank">
                                    <img src={envelopeIcon} alt="Email" className="h-4 w-4 mr-2" />
                                    info@konnichiwa.nl
                                </a>
                            </div>

                            <div className="text-lg font-bold py-3">Volg ons op social media</div>
                            {/* Instagram Button */}
                            <button className="p-2 rounded-full">
                                <a href="https://www.instagram.com/konnichi_wa_utrecht/" target="_blank">
                                    <img src={instagramLogo} alt="Instagram" className="h-6 w-6" />
                                </a>
                            </button>

                            {/* Facebook Button */}
                            <button className="p-2 rounded-full">
                                <a href="https://www.facebook.com/Konnichiwa.Japansrestaurant/" target="_blank">
                                    <img src={facebookLogo} alt="Facebook" className="h-6 w-6" />
                                </a>
                            </button>
                        </div>
                        <div className="section-title py-5">
                            <div className="text-lg font-bold pb-3">Locatie</div>
                            <a className="font-body flex items-center justify-center underline transition-all duration-300 ease-in-out hover:text-flamingo-pink" href="https://maps.app.goo.gl/86v6fxqDFtzK9vvC8" target="_blank">
                                Mariaplaats 9, <br />
                                3511 LH, Utrecht
                            </a>
                        </div>
                        <div className="flex flex-col gap-4 py-5">
                            <div className="text-lg font-bold">Openingstijden</div>
                            <div className="flex flex-col items-center">
                                <div className="font-bold pb-2">Sushi keuken</div>
                                <div className="flex flex-row justify-center items-center">
                                    <div className="w-20 text-left">ma-do</div>
                                    <div className="ml-2 text-right">16:00 - 22:00</div>
                                </div>
                                <div className="flex flex-row justify-center items-center">
                                    <div className="w-20 text-left">vr-zo</div>
                                    <div className="ml-2 text-right">12:00 - 22:00</div>
                                </div>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="font-bold pb-2">Teppanyaki keuken</div>
                                <div className="flex flex-row justify-center items-center">
                                    <div className="w-20 text-left">dagelijks</div>
                                    <div className="ml-2 text-right">17:00 - 22:00</div>
                                </div>
                            </div>
                        </div>
                        <div className="section-title py-5">
                            <p>
                                Dichtsbijzijnde parkeergarages zijn <br /><a class="underline transition-all duration-300 ease-in-out hover:text-flamingo-pink"
                                    href="https://maps.app.goo.gl/GN6ZEytgzLTTgm7XA">
                                    Springweg
                                </a> en <a class="underline transition-all duration-300 ease-in-out hover:text-flamingo-pink"
                                    href="https://maps.app.goo.gl/dmx5zfWAiGKvKLdX9">
                                    Hoog Catherijne P1
                                </a>.
                            </p>
                            <p>
                                Parkeert u bij <span class="text-crimson-blush">Parkbee</span>?
                                <br />
                                Geef dit aan bij de reservering. U zult een code ontvangen met korting.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactSection;
