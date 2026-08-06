const Services = () => {

    const beneficios = [
        "Criar websites com IA",
        "Gerar layouts automaticamente",
        "Publicar projetos online"
    ]

  return (
    <div>
        {beneficios.map((beneficio) => (
            <h3>{beneficio}</h3>
        ))}
    </div>
  )
}

export default Services