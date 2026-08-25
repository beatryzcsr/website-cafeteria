import logo from '../assets/logo.png'

export default function Navbar() {
    return (
        //coinfiguração geral do header e logo
        <header className=" fixed absolute z-30 w-full bg-transparent text-white">
            <div className="container mx-auto flex flex-col items-center gap-3 px-4 py-4 sm:flex-row sm:justify-between sm:px-6 lg:px-8 scroll-smooth">
                <img src={logo} alt="Logo" className="mt-2 h-16 w-16 sm:mt-4 sm:h-20 sm:w-20" />

{/* navegação SPA do menu */}
                <nav className="flex flex-wrap items-center justify-center gap-3 text-sm font-semibold sm:gap-5 sm:text-base lg:gap-8 lg:text-lg">
                    <a href="#hero" className="transition hover:text-amber-300">Início</a>
                    <a href="#Benefits" className="transition hover:text-amber-300">Benefícios</a>
                    <a href="#Products" className="transition hover:text-amber-300">Produtos</a>
                    <a href="#Testimonials" className="transition hover:text-amber-300">Depoimentos</a>
                </nav>
            </div>
        </header>
    )
}
