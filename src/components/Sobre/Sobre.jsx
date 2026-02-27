import "../Sobre/Sobre.css";

export const Sobre = ({categoria}) => {
    return(
        <div id={categoria}>
            <div id="resumo">
                <h2>Sobre mim</h2>

                <p>
                Meu nome é Beatriz e estudo Desenvolvimento Web desde setembro de 2024. Iniciei minha jornada com HTML e CSS, construindo as bases para a criação de páginas estruturadas e estilosas. 
                Desde então, venho ampliando meus conhecimentos e explorando novas tecnologias, buscando desenvolver interfaces modernas, funcionais e intuitivas.<br/><br/>
                Estou em constante evolução na área de tecnologia, sempre aprendendo novas ferramentas e boas práticas para criar soluções eficientes e melhorar a experiência dos usuários.
                </p>
            </div>

            <div id="meus-conhecimentos">
                <h2>Meus conhecimentos</h2>
                <ul>
                    <li>HTML</li>
                    <li>CSS</li>
                    <li>JavaScript</li>
                    <li>ReactJS</li>
                </ul>
            </div>
        </div>
    )
}