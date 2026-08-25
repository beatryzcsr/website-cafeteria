import Cardsp from '../products/Cardsp'

export default function Products() {
    return (
        //seção geral e titulo da seção
        <section id="Products" className="bg-[#efd1ab] py-20 px-4 sm:px-6 lg:px-8 scroll-smooth">
            <div className="container mx-auto">
                <div className="mb-10 flex flex-col gap-3 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
                    <h2 className="text-3xl font-bold font-mono text-[#8f3f01]">NOSSOS PRODUTOS</h2>
                    <h2 className="text-xl font-bold text-[#8f3f01]">Cafés | Doces</h2>
                </div>

                <div className="grid gap-6 text-center sm:grid-cols-2 xl:grid-cols-3">

                    {/* mapeando os cards do arquivo Cardsp.jsx e renderizando na tela */}
                    {Cardsp.map((card, index) => (
                        <div key={index} className="mx-auto mb-7 flex w-full max-w-88 flex-col items-center overflow-visible rounded-lg bg-[#8f3f01] p-4 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                            <img src={card.img} alt={card.title} className="relative h-36 w-40 -mt-16 object-contain" />
                            <h3 className="mb-2 text-xl font-semibold text-[#efd1ab]">{card.title}</h3>
                            <p className="text-[#efd1ab]">{card.content}</p>
                            <button className="mt-4 rounded-full bg-[#efd1ab] px-4 py-2 font-bold text-[#8f3f01] transition duration-300 hover:bg-[#c9a066]">
                                {card.btn}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}