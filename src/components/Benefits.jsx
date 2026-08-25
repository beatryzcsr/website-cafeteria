import { info } from '../products/Cardst.jsx'

export default function Benefits() {
    return (
        <section id="Benefits" className="bg-[#7d4b24] text-white py-20 scroll-smooth">
            <div className="container mx-auto">
                <h2 className="text-center text-2xl font-bold font-mono mb-8">NOSSOS DIFERENCIAIS</h2>

                <div className="grid md:grid-cols-3 gap-5 mx-8 text-center">
                    {info.map((card, index) => {
                        const Icon = card.icon
                        return (
                            <div key={index} className="p-6 bg-[#a9745e] rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition transform duration-300 flex flex-col items-center text-white">
                                <Icon className="text-4xl mb-4" />
                                <h3 className="text-xl font-semibold mb-4">{card.title}</h3>
                                <p>{card.content}</p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

