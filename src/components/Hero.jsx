import { HERO, BENEFITS } from "../constants";
import HeroForm from "./HeroForm";
import { FaRegCalendarAlt } from 'react-icons/fa';

const Hero = () => {
    const iconMap = {
        wallet: '💰',
        laptop: '💻',
        clock: '⏰',
    };

    return (
        <section className="min-h-screen bg-[#0A0A0F] relative overflow-hidden flex items-center py-16 md:py-20">
            {/* Efeitos de fundo */}
            <div className="absolute -top-1/2 -right-1/4 w-[70%] h-[150%] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A0A0F] to-transparent pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-6 md:gap-12 items-center relative z-10 w-full">
                {/* Lado Esquerdo - Texto e Formulário */}
                <div>
                    {/* Badge - mais compacto */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs md:text-sm mb-4 backdrop-blur-sm">
                        <FaRegCalendarAlt className="text-sm" />
                        {HERO.badge}
                    </div>

                    {/* Título - mais compacto */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] text-white font-['Bebas_Neue'] tracking-wide">
                        Crie o seu{' '}
                        <span className="bg-gradient-to-r from-[#b966e7] to-[#2f57ef] text-transparent bg-clip-text">
                            {HERO.titulo}
                        </span>
                        <br />
                        <span className="bg-gradient-to-r from-[#b966e7] to-[#2f57ef] text-transparent bg-clip-text">
                            {HERO.destaque}
                        </span>
                    </h1>

                    {/* Descrição - mais compacta */}
                    <p className="mt-3 text-gray-400 max-w-xl leading-relaxed text-sm md:text-base">
                        {HERO.descricao}
                    </p>

                    {/* Benefícios - mais compactos */}
                    <div className="flex flex-wrap gap-3 md:gap-5 mt-4 mb-5">
                        {BENEFITS.map((item, index) => (
                            <div key={index} className="flex items-center gap-1.5 text-gray-300 text-xs md:text-sm">
                                <span className="text-[#b966e7] text-sm">{iconMap[item.icon] || '✅'}</span>
                                <span>{item.text}</span>
                            </div>
                        ))}
                    </div>

                    {/* Formulário */}
                    <HeroForm />
                </div>

                {/* Lado Direito - Imagem SEM BORDAS */}
                <div className="hidden md:block relative min-h-[450px]">
                    {HERO.imagem && (
                        <img
                            src={HERO.imagem}
                            alt="Crêncio Sitoe - Especialista em IA"
                            className="w-full h-full object-cover object-center rounded-2xl"
                            loading="lazy"
                            style={{ 
                                maxHeight: '550px',
                                objectPosition: 'center 20%' // Ajusta o foco da imagem
                            }}
                        />
                    )}
                </div>
            </div>
        </section>
    );
};

export default Hero;