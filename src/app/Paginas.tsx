import {Link} from 'react-router'
import {linhas} from '../domain/catalogo'
import {PecaVisual} from '../components/PecaVisual'
export function Inicio(){
  return <>
    <section className="masthead"><div className="hero-copy"><p className="tag">ATELIER / MOÇAMBIQUE</p><h1>Vestir com<br/><em>identidade.</em></h1><p>Peças para equipas, escolas e ocasiões. Explora as linhas ou define os acabamentos no estúdio.</p><div className="actions"><Link className="btn paper" to="/coleccoes">Explorar colecções</Link><Link className="text-link" to="/estudio">Abrir estúdio 360°</Link></div></div>
      <div className="hero-image"><PecaVisual tipo="polo" cor="#43675e" label="Ilustração de referência de um polo verde petróleo"/><span>O CORTE / POLO DE EQUIPA</span></div>
    </section>
    <section className="page"><p className="tag">AS LINHAS</p><h2>Três contextos.<br/><em>Uma forma de trabalhar.</em></h2><div className="linhas">{linhas.map(l=><Link key={l.id} to={'/coleccoes?linha='+l.id}><span>{l.ordinal} / COLECÇÃO</span><h3>{l.nome}</h3><p>{l.texto}</p><b>Ver linha</b></Link>)}</div></section>
    <section className="band"><div><p className="tag">PERSONALIZAÇÃO</p><h2>Escolhe o pormenor.</h2></div><div><p>Experimenta opções no mesmo polo e leva a configuração para o teu orçamento.</p><Link className="btn paper" to="/estudio">Experimentar o polo</Link></div></section>
  </>
}
export function Atelier(){
  return <article className="page"><p className="tag">O ATELIER</p><h1>Da ideia<br/><em>à peça.</em></h1><p className="intro">O ponto de partida pode ser uma peça, um conjunto para uma equipa ou um pedido para uma ocasião.</p>
    <ol className="processo"><li><h2>Definir o pedido</h2><p>Escolhe a linha, junta as peças e indica as quantidades.</p></li><li><h2>Detalhar os acabamentos</h2><p>Para o polo de equipa, escolhe tecido, gola e bordado no estúdio.</p></li><li><h2>Preparar a consulta</h2><p>Revê a tua selecção e descarrega um resumo para discutir os detalhes do pedido.</p></li></ol>
    <Link className="btn" to="/coleccoes">Ver colecções</Link>
  </article>
}
export function NaoEncontrado(){
  return <section className="page"><p className="tag">PÁGINA NÃO ENCONTRADA</p><h1>O caminho mudou.</h1><p>Esta página ou peça não está disponível.</p><Link className="btn" to="/coleccoes">Voltar às colecções</Link></section>
}
