import {useState} from 'react'
import {Link,useParams,useSearchParams} from 'react-router'
import {linhas,listarPecas,procurarPeca,type Peca} from '../../domain/catalogo'
import {criarLinha,LIMITE} from '../../domain/orcamento'
import {PecaVisual} from '../../components/PecaVisual'
import {usarSelecao} from '../../app/Selecao'
import {NaoEncontrado} from '../../app/Paginas'
export function Catalogo(){
  const [params,set]=useSearchParams()
  const linhaCandidata=params.get('linha')??'todas',linha=linhas.some(l=>l.id===linhaCandidata)?linhaCandidata:'todas',q=params.get('q')??''
  const pecas=listarPecas(linha,q)
  function actualizar(chave:string,valor:string){const p=new URLSearchParams(params);if(valor)p.set(chave,valor);else p.delete(chave);set(p,{replace:chave==='q'})}
  return <section className="page"><p className="tag">COLECÇÕES</p><h1>Encontra<br/><em>a tua peça.</em></h1>
    <p className="intro">As fichas usam ilustrações e referências de trabalho. Não indicam stock nem preço.</p>
    <div className="filters"><div className="pills" role="group" aria-label="Filtrar por linha"><button type="button" aria-pressed={linha==='todas'} onClick={()=>actualizar('linha','')}>Todas</button>{linhas.map(l=><button type="button" key={l.id} aria-pressed={linha===l.id} onClick={()=>actualizar('linha',l.id)}>{l.nome}</button>)}</div>
    <label>Pesquisar peças <input type="search" value={q} maxLength={100} onChange={e=>actualizar('q',e.currentTarget.value)} placeholder="Ex.: polo"/></label></div>
    <p className="micro" role="status">{pecas.length} {pecas.length===1?'peça encontrada':'peças encontradas'}</p>
    {pecas.length?<div className="catalogo">{pecas.map(p=><article key={p.id} className="card"><Link to={'/coleccoes/'+p.id}><div className="card-img"><PecaVisual tipo={p.silhueta} cor={p.cor}/></div><div className="card-body"><p className="tag">{linhas.find(l=>l.id===p.linha)?.nome}</p><h2>{p.nome}</h2><p>{p.descricao}</p><b>Ver ficha</b></div></Link></article>)}</div>:<div className="empty"><h2>Sem resultados</h2><p>Experimenta outro termo ou volta a mostrar todas as peças.</p><button type="button" className="btn" onClick={()=>set({})}>Limpar filtros</button></div>}
  </section>
}
export function Ficha(){const {peca}=useParams();const p=procurarPeca(peca);return p?<Detalhe key={p.id} p={p}/>:<NaoEncontrado/>}
function Detalhe({p}:{p:Peca}){
  const [quantidade,setQ]=useState('1'),[aviso,setAviso]=useState('')
  const selecao=usarSelecao()
  return <article className="page"><Link to={'/coleccoes?linha='+p.linha}>Voltar à colecção</Link><div className="ficha"><div className="ficha-img"><PecaVisual tipo={p.silhueta} cor={p.cor} label={'Ilustração de '+p.nome}/></div>
    <div><p className="tag">{linhas.find(l=>l.id===p.linha)?.nome}</p><h1>{p.nome}</h1><p className="intro">{p.descricao}</p>
    {p.configuravel&&<Link to="/estudio" className="text-link">Personalizar no estúdio 360°</Link>}
    <form className="add" onSubmit={e=>{e.preventDefault();const l=criarLinha(p.id,Number(quantidade));if(l){selecao.adicionar(l);setAviso('Peça adicionada ao orçamento.')}}}>
      <label>Quantidade <input required type="number" min={1} max={LIMITE} step={1} value={quantidade} onChange={e=>{setQ(e.currentTarget.value);setAviso('')}}/></label>
      <button type="submit" className="btn">Adicionar ao orçamento</button>
    </form><p role="status">{aviso}</p>{aviso&&<Link to="/orcamento">Rever orçamento</Link>}</div></div>
  </article>
}
