import hero from '../assets/hero.png'

export default function Hero() {
    return (
        <section
        //config geral da seção
            id="hero"
            className="relative min-h-150 bg-cover bg-center pt-24 text-white sm:min-h-162.5 lg:min-h-190 scroll-smooth"
            style={{ backgroundImage: `url(${hero})` }}
        >
            {/* //configuração do container que contem os textos e botão */}
            <div className="container mx-auto flex h-full items-center px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
                <div className="w-full max-w-xl md:w-1/2 lg:w-2/5 xl:w-1/3 md:ml-8 lg:ml-12 xl:ml-20">
                    <h1 className=" mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
                        Bem-vindo à Nossa Cafeteria
                    </h1>
                    <p className="mb-6 text-base sm:text-lg lg:text-xl">
                        Desfrute de uma experiência única de café e lanches deliciosos em um ambiente acolhedor.
                    </p>
                    <button className="rounded bg-white px-5 py-2 text-black transition duration-300 hover:bg-amber-700 hover:text-white">
                        Saiba Mais
                    </button>
                </div>
            </div>
        </section>
    )
}