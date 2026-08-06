import { BIO, STATS } from "../constants";

const Bio = () => {
    return (
        <section className="py-0 pb-16 px-4">
            <div className="max-w-6xl mx-auto">
                <h2 className="
                    text-4xl md:text-5xl
                    font-bebas
                    text-center
                    mb-4
                    tracking-wide
                ">
                    Aprenda com quem aplica IA em{' '}
                    <span className="bg-gradient-to-r from-[#b966e7] to-[#2f57ef] bg-clip-text text-transparent">
                        projetos reais
                    </span>
                </h2>

                <div className="
                    bg-white/5
                    backdrop-blur-[20px]
                    backdrop-saturate-[180%]
                    border border-white/10
                    rounded-2xl
                    shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)]
                    p-6 md:p-10
                    mt-6
                    relative
                    overflow-hidden
                    transition-all
                    duration-300
                    hover:border-purple-500/20
                    hover:shadow-[0_8px_40px_rgba(185,102,231,0.08),inset_0_1px_0_rgba(255,255,255,0.08)]
                ">
                    {/* Efeito de luz */}
                    <div className="
                        absolute
                        -top-1/3
                        -right-10
                        w-1/2
                        h-[150%]
                        bg-purple-600/5
                        blur-[80px]
                        pointer-events-none
                    "></div>

                    <div className="
                        grid
                        md:grid-cols-5
                        gap-6
                        relative
                        z-10
                    ">
                        {/* Imagem */}
                        <div className="
                            md:col-span-2
                            hidden
                            md:block
                        ">
                            <div className="
                                rounded-2xl
                                overflow-hidden
                                border border-purple-500/20
                                h-full
                                min-h-[350px]
                                max-h-[500px]
                                bg-white/5
                            ">
                                <img
                                    src={BIO.imagem}
                                    alt={BIO.nome}
                                    className="
                                        w-full
                                        h-full
                                        object-cover
                                        object-center
                                    "
                                />
                            </div>
                        </div>

                        {/* Texto */}
                        <div className="md:col-span-3">
                            <span className="
                                inline-block
                                bg-purple-500/15
                                text-[#b966e7]
                                px-3
                                py-1
                                rounded-full
                                text-xs
                                font-semibold
                                mb-3
                                backdrop-blur-sm
                            ">
                                {BIO.cargo}
                            </span>

                            <h3 className="
                                text-3xl md:text-4xl
                                font-bebas
                                tracking-wide
                                mb-3
                            ">
                                <span className="bg-gradient-to-r from-[#b966e7] to-[#2f57ef] bg-clip-text text-transparent">
                                    {BIO.nome}
                                </span>
                            </h3>

                            <div className="text-gray-400 text-sm leading-relaxed space-y-3">
                                <p>{BIO.descricao}</p>
                                <p>
                                    Esta imersão nasceu de um objetivo simples:{' '}
                                    <strong className="text-white">ajudar profissionais e empresas moçambicanas a conhecerem e utilizarem uma tecnologia que já está transformando o mercado em todo o mundo.</strong>
                                </p>
                                <p>
                                    Mais do que ensinar ferramentas, quero mostrar um método prático que qualquer pessoa pode aplicar para transformar uma ideia em um website profissional.
                                </p>
                            </div>

                            {/* Stats */}
                            <div className="
                                grid
                                grid-cols-3
                                gap-3
                                mt-5
                            ">
                                {STATS.map((stat, index) => (
                                    <div
                                        key={index}
                                        className="
                                            bg-white/5
                                            px-3
                                            py-3
                                            rounded-lg
                                            text-center
                                            border border-white/5
                                            transition-all
                                            duration-300
                                            hover:bg-white/10
                                            hover:border-purple-500/10
                                        "
                                    >
                                        <span className="
                                            text-xl
                                            font-extrabold
                                            text-[#b966e7]
                                            block
                                        ">
                                            {stat.numero}
                                        </span>
                                        <span className="
                                            text-xs
                                            text-gray-400
                                        ">
                                            {stat.texto}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Posicionamento */}
                            <div className="
                                mt-4
                                bg-purple-500/10
                                border-l-4
                                border-[#b966e7]
                                px-4
                                py-3
                                rounded-r-lg
                                backdrop-blur-sm
                            ">
                                <p className="
                                    text-gray-400
                                    text-sm
                                    leading-relaxed
                                    mb-0
                                ">
                                    <strong className="text-white">
                                        A Inteligência Artificial já mudou a forma como o mundo cria websites.
                                    </strong>
                                    <br />
                                    Agora é a nossa vez de acelerar essa transformação em Moçambique.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Botão CTA */}
                <div className="text-center mt-8">
                    <a
                        href="#form"
                        className="
                            inline-block
                            px-8 md:px-12
                            py-4
                            bg-gradient-to-r from-[#b966e7] to-[#2f57ef]
                            text-white
                            font-bold
                            text-sm
                            uppercase
                            tracking-wide
                            rounded-full
                            transition-all
                            duration-300
                            hover:-translate-y-1
                            hover:shadow-[0_10px_40px_rgba(185,102,231,0.3)]
                        "
                    >
                        GARANTIR VAGA GRATUITA
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Bio;