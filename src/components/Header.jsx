const Header = ({titulo, subtitulo, autor}) => {
    return (
        <>
            <h1>{titulo}</h1>
            <p>{subtitulo}</p>
            <p>{autor}</p>
        </>
    )
}

export default Header