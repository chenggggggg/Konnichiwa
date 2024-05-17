export function IntroductionSection() {
    return (
        <div class="bg-sakura-pink text-hinoki-wood">
            <div class="container max-w-sm sm:max-w-md lg:max-w-7xl mx-auto py-20 flex flex-wrap lg:flex-nowrap">
                <div class="w-full pb-14 lg:pb-0 lg:flex-1 lg:mx-10">
                    <div class={'content text-center'}>
                        <div class={'introduction-title'}>
                            <h1 class="font-black text-2xl">いらっしゃいませ！</h1>
                            <p class="block italic text-sm">(Irasshaimase!)</p>
                            <p class="font-black text-2xl">Welkom!</p>
                        </div>
                        <div class={'lg:text-left'}>
                            <p class="font-body py-5">
                                Konnichiwa nodigt je uit
                            </p>
                            <p class="font-body">
                                Konnichiwa is tijdens de vakantieperiode grondig verbouwd.
                                Rekening houdend met de Feng Shui energie heeft het restaurant een totale metamorfose ondergaan.
                                Je proeft nu niet alleen de Japanse sfeer, je ervaart hem ook in het vernieuwde modern ingerichte restaurant.
                                De koperen, beige en fuchsia roze kleuren omarmen je en laten je er direct thuis voelen.
                            </p>
                            <p class="font-body py-5">
                                Kom je ook snel sfeer proeven? Wij heten je graag welkom in ons vernieuwde restaurant.
                            </p>
                            <p class="italic">Kelvin en Cass</p>
                        </div>
                    </div>
                </div>
                <div class="w-full h-auto min-h-80 lg:flex-1 lg:mx-10">
                    <iframe width="100%" height="100%" src="https://www.youtube.com/embed/4XOSkRKLUBo?si=msjuTKg0D5IkDgEO&amp;controls=0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
                </div>
            </div>
        </div>
    );
}

export default IntroductionSection
