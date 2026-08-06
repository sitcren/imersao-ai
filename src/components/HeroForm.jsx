import { useState } from "react";

const HeroForm = () => {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [telefone, setTelefone] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const enviar = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const mensagem = `Olá Crêncio! 👋

Quero participar da Imersão IA.

📌 Dados:
Nome: ${nome}
📧 Email: ${email}
📱 Telefone: ${telefone}`;

        const texto = encodeURIComponent(mensagem);
        const numero = "258846810719";
        const url = `https://wa.me/${numero}?text=${texto}`;

        window.open(url, '_blank');
        
        setTimeout(() => {
            setIsSubmitting(false);
        }, 1000);
    };

    const formatarTelefone = (valor) => {
        const numeros = valor.replace(/\D/g, '');
        
        if (numeros.length <= 2) {
            return numeros;
        } else if (numeros.length <= 7) {
            return `(${numeros.substring(0, 2)}) ${numeros.substring(2)}`;
        } else {
            return `(${numeros.substring(0, 2)}) ${numeros.substring(2, 7)}-${numeros.substring(7, 11)}`;
        }
    };

    const handleTelefoneChange = (e) => {
        const valorFormatado = formatarTelefone(e.target.value);
        setTelefone(valorFormatado);
    };

    return (
        <div className="
            bg-white/5
            backdrop-blur-[20px]
            backdrop-saturate-[180%]
            border border-white/10
            rounded-2xl
            shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)]
            p-6 md:p-8
            max-w-full
            transition-all
            duration-300
            hover:border-purple-500/20
            hover:shadow-[0_8px_40px_rgba(185,102,231,0.08),inset_0_1px_0_rgba(255,255,255,0.08)]
        ">
            <h3 className="
                text-base
                font-semibold
                text-center
                mb-4
                text-white
            ">
                Inscreva-se <span className="bg-gradient-to-r from-[#b966e7] to-[#2f57ef] bg-clip-text text-transparent">gratuitamente</span> e receba o link:
            </h3>
            
            <form onSubmit={enviar} className="space-y-3">
                <div>
                    <input
                        type="text"
                        placeholder="Seu nome completo"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        className="
                            w-full
                            bg-white/5
                            border border-white/10
                            text-white
                            px-4
                            py-3
                            rounded-lg
                            text-sm
                            transition-all
                            duration-300
                            focus:bg-white/10
                            focus:border-[#b966e7]
                            focus:outline-none
                            focus:shadow-[0_0_0_3px_rgba(185,102,231,0.15)]
                            placeholder:text-white/30
                            hover:bg-white/8
                        "
                        required
                    />
                </div>
                
                <div>
                    <input
                        type="email"
                        placeholder="Seu melhor e-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="
                            w-full
                            bg-white/5
                            border border-white/10
                            text-white
                            px-4
                            py-3
                            rounded-lg
                            text-sm
                            transition-all
                            duration-300
                            focus:bg-white/10
                            focus:border-[#b966e7]
                            focus:outline-none
                            focus:shadow-[0_0_0_3px_rgba(185,102,231,0.15)]
                            placeholder:text-white/30
                            hover:bg-white/8
                        "
                        required
                    />
                </div>
                
                <div>
                    <input
                        type="tel"
                        placeholder="WhatsApp (com DDD)"
                        value={telefone}
                        onChange={handleTelefoneChange}
                        className="
                            w-full
                            bg-white/5
                            border border-white/10
                            text-white
                            px-4
                            py-3
                            rounded-lg
                            text-sm
                            transition-all
                            duration-300
                            focus:bg-white/10
                            focus:border-[#b966e7]
                            focus:outline-none
                            focus:shadow-[0_0_0_3px_rgba(185,102,231,0.15)]
                            placeholder:text-white/30
                            hover:bg-white/8
                        "
                        required
                        maxLength={15}
                    />
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="
                        w-full
                        py-4
                        bg-gradient-to-r from-[#b966e7] to-[#2f57ef]
                        text-white
                        font-bold
                        text-sm
                        uppercase
                        tracking-wide
                        rounded-lg
                        transition-all
                        duration-300
                        hover:-translate-y-0.5
                        hover:shadow-[0_10px_40px_rgba(185,102,231,0.3)]
                        disabled:opacity-70
                        disabled:cursor-not-allowed
                        disabled:hover:translate-y-0
                        disabled:hover:shadow-none
                        flex
                        items-center
                        justify-center
                        gap-2
                    "
                >
                    {isSubmitting ? (
                        <>
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Enviando...
                        </>
                    ) : (
                        <>
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                            </svg>
                            Garantir vaga gratuita
                        </>
                    )}
                </button>
                
                <p className="
                    text-[0.65rem]
                    text-gray-500
                    text-center
                    mt-3
                    leading-relaxed
                ">
                    🔒 Seus dados estão seguros. Não enviaremos spam.
                    <br />
                    Ao clicar, você será redirecionado ao WhatsApp.
                </p>
            </form>
        </div>
    );
};

export default HeroForm;