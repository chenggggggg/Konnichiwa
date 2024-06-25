export function FaqCTASection() {
    return (
        <div class="bg-sakura-pink text-hinoki-wood">
            <div class="container max-w-sm sm:max-w-md lg:max-w-4xl mx-auto py-20">
                <h2 class="font-black text-2xl text-center">
                    よくある質問
                </h2>
                <p class="block italic text-sm text-center">(Yoku aru shitsumon)</p>
                <h2 class="font-black text-2xl text-center">Veelgestelde Vragen</h2>
                <p class="font-body text-center py-5">
                    Heeft u meer vragen, neem {' '}
                    <a class="underline transition ease-in-out hover:text-crimson-blush" href="/contact-us">contact met ons op</a> of bekijk onze{' '}
                    <a class="underline transition ease-in-out hover:text-crimson-blush" href="/faq">FAQ</a> pagina.
                </p>
                <div class="text-center">
                    <a href="/faq">
                        <button class="bg-transparent text-text-hinoki-wood border-2 border-hinoki-wood font-bold py-2 px-4 m-2 transition ease-in-out hover:bg-hinoki-wood hover:text-mahogany-brown hover:border-mahogany-brown">
                            FAQs
                        </button>
                    </a>
                    <a href="/contact-us">
                        <button class="bg-transparent text-text-hinoki-wood border-2 border-hinoki-wood font-bold py-2 px-4 m-2 transition ease-in-out hover:bg-hinoki-wood hover:text-mahogany-brown hover:border-mahogany-brown">
                            Contact Us
                        </button>
                    </a>
                </div>
            </div>
        </div>
    );
}

export default FaqCTASection;