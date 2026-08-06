import { AUDIENCE } from "../constants";

const Audience = () => {
    return (
        <section className="py-0 pb-16 px-4">
            <div className="max-w-4xl mx-auto">
                <h2 className="
                    text-4xl md:text-5xl
                    font-bebas
                    text-center
                    mb-4
                    tracking-wide
                ">
                    Para quem é esta{' '}
                    <span className="bg-gradient-to-r from-[#b966e7] to-[#2f57ef] bg-clip-text text-transparent">
                        imersão
                    </span>
                </h2>
                <p className="
                    text-center
                    text-gray-400
                    max-w-2xl
                    mx-auto
                    mb-8
                    text-sm
                    leading-relaxed
                ">
                    Este evento foi pensado para qualquer pessoa que queira aprender
                    a criar websites utilizando Inteligência Artificial.
                </p>

                <div className="
                    flex
                    flex-wrap
                    justify-center
                    gap-3
                ">
                    {AUDIENCE.map((item, index) => (
                        <span
                            key={index}
                            className="
                                bg-purple-500/10
                                border border-purple-500/15
                                px-4
                                py-2
                                rounded-full
                                text-white
                                text-sm
                                font-medium
                                transition-all
                                duration-300
                                hover:bg-purple-500/20
                                hover:border-purple-500/30
                                hover:scale-105
                                backdrop-blur-sm
                            "
                        >
                            {item}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Audience;