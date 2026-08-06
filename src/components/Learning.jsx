import { TOPICS } from "../constants";

const Learning = () => {
    return (
        <section className="py-16 md:py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <h2 className="
                    text-4xl md:text-5xl
                    font-bebas
                    text-center
                    mb-3
                    tracking-wide
                ">
                    O que você vai aprender{' '}
                    <span className="bg-gradient-to-r from-[#b966e7] to-[#2f57ef] bg-clip-text text-transparent">
                        nesta imersão
                    </span>
                </h2>
                <p className="
                    text-center
                    text-gray-400
                    max-w-2xl
                    mx-auto
                    mb-10
                    text-sm md:text-base
                    leading-relaxed
                ">
                    Uma noite. <strong className="text-white">2 horas</strong>. Um site profissional criado do zero com Inteligência Artificial.
                </p>

                <div className="
                    bg-white/5
                    backdrop-blur-[20px]
                    backdrop-saturate-[180%]
                    border border-white/10
                    rounded-2xl
                    shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)]
                    p-6 md:p-8
                    text-center
                    transition-all
                    duration-300
                    hover:border-purple-500/20
                    hover:shadow-[0_8px_40px_rgba(185,102,231,0.08),inset_0_1px_0_rgba(255,255,255,0.08)]
                ">
                    <div className="
                        flex
                        flex-wrap
                        justify-center
                        gap-3 md:gap-6
                        mb-4
                    ">
                        <span className="
                            flex
                            items-center
                            gap-2
                            text-[#b966e7]
                            font-semibold
                            text-sm
                        ">
                            <span className="text-base">📅</span> 23/07 | Quarta-feira
                        </span>
                        <span className="
                            flex
                            items-center
                            gap-2
                            text-gray-400
                            text-sm
                        ">
                            <span className="text-[#b966e7]">🕐</span> 19h30 às 21h30
                        </span>
                        <span className="
                            inline-block
                            bg-purple-500/15
                            text-[#b966e7]
                            px-4
                            py-1
                            rounded-full
                            text-xs
                            font-bold
                        ">
                            Aula Prática
                            <span className="
                                inline-block
                                ml-2
                                bg-[#80DBFF]/10
                                text-[#80DBFF]
                                px-2
                                py-0.5
                                rounded-full
                                text-[0.6rem]
                                font-semibold
                                uppercase
                                tracking-wider
                            ">
                                Ao Vivo
                            </span>
                        </span>
                    </div>

                    <h3 className="
                        text-2xl md:text-3xl
                        font-bebas
                        tracking-wide
                        mb-2
                    ">
                        Crie um website profissional com IA em menos de 2 horas
                    </h3>

                    <div className="w-12 h-1 bg-gradient-to-r from-[#b966e7] to-[#2f57ef] rounded-full mx-auto my-4"></div>

                    <p className="
                        text-gray-400
                        max-w-2xl
                        mx-auto
                        mb-6
                        text-sm
                        leading-relaxed
                    ">
                        Durante a aula vamos construir um projeto real, mostrando todas as etapas para desenvolver um website moderno utilizando IA.
                    </p>

                    <div className="
                        grid
                        grid-cols-1
                        md:grid-cols-2
                        lg:grid-cols-3
                        gap-3
                        max-w-4xl
                        mx-auto
                    ">
                        {TOPICS.map((topic, index) => (
                            <div
                                key={index}
                                className="
                                    flex
                                    items-center
                                    gap-3
                                    bg-white/5
                                    px-4
                                    py-3
                                    rounded-lg
                                    border border-white/5
                                    transition-all
                                    duration-300
                                    hover:bg-white/10
                                    hover:border-purple-500/20
                                "
                            >
                                <span className="text-xl flex-shrink-0">{topic.icon}</span>
                                <span className="text-sm text-white font-medium text-left">
                                    {topic.title}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Learning;