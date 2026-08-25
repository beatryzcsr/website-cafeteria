import Cardsc from '../products/Cardsc'

export default function Testimonials() {
    return (
        <section id="Testimonials" className="bg-[#b86b1e] py-20 scroll-smooth">
            {/* titulo e seção geral do componente de depoimentos */}
            <div className="container mx-auto">
                <h2 className="text-center text-2xl font-bold font-mono mb-8 text-[#f0f0f0]">VEJA O QUE NOSSOS CLIENTES DIZEM...</h2>
                <div className="grid md:grid-cols-3 gap-5 mx-8 text-center">
                    {/* mapeando os cards de depoimentos e exibindo o ícone, conteúdo e estilização */}
                    {Cardsc.map((card, index) => {
                        const Icon = card.icon
                        return (
                            <div key={index} className="p-6 border shadow-2xl rounded-lg hover:shadow-2xl hover:-translate-y-1 transition transform duration-300 flex flex-col items-center text-white">
                                <Icon className="text-4xl mb-4 text-[#efd1ab]" />
                                <p className="text-[#efd1ab]">{card.content}</p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}