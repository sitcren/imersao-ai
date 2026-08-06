const Footer = () => {

    return (
        <footer className="bg-[#0A0A0F] border-t border-white/10 py-8 mt-20">

            <div className="max-w-7xl mx-auto px-4 text-center">

                <div className="mb-4">
                    <h2 className="text-2xl font-bold">
                        <span className="bg-gradient-to-r from-[#b966e7] to-[#2f57ef] bg-clip-text text-transparent">
                            Imersão IA
                        </span>
                    </h2>
                </div>


                <div className="flex justify-center gap-6 text-sm text-gray-400 mb-5">

                    <a 
                        href="#"
                        className="hover:text-white transition"
                    >
                        Política de Privacidade
                    </a>


                    <a 
                        href="#"
                        className="hover:text-white transition"
                    >
                        Termos de Uso
                    </a>

                </div>


                <p className="text-gray-500 text-sm">
                    Todos os direitos reservados © 2026
                </p>

            </div>

        </footer>
    )

}


export default Footer