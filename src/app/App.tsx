import {lazy,Suspense,useEffect,useRef} from 'react'
import {Link,NavLink,Route,Routes,useLocation} from 'react-router'
import {Atelier,Inicio,NaoEncontrado} from './Paginas'
import {Catalogo,Ficha} from '../features/catalogo/Paginas'
import {usarSelecao} from './Selecao'
const Estudio=lazy(()=>import('../features/estudio/Estudio'))
const Orcamento=lazy(()=>import('../features/orcamento/Orcamento'))
const titulos:Record<string,string>={'/':'Atelier','/atelier':'O atelier','/coleccoes':'Colecções','/estudio':'Estúdio 360°','/orcamento':'Orçamento'}
export function App(){
  const {pathname}=useLocation(), foco=useRef<HTMLElement>(null), anterior=useRef(pathname)
  const {linhas}=usarSelecao()
  const unidades=linhas.reduce((sum,l)=>sum+l.quantidade,0)
  useEffect(()=>{
    document.title='Makague | '+(titulos[pathname]??(pathname.startsWith('/coleccoes/')?'Ficha da peça':'Página não encontrada'))
    if(anterior.current!==pathname){anterior.current=pathname;window.scrollTo(0,0);foco.current?.focus({preventScroll:true})}
  },[pathname])
  return <>
    <a className="skip" href="#conteudo">Saltar para o conteúdo</a>
    <header className="top">
      <Link className="wordmark" to="/" aria-label="Makague, início">MAKAGUE<span>.</span></Link>
      <nav aria-label="Navegação principal">
        <NavLink to="/atelier">Atelier</NavLink><NavLink to="/coleccoes">Colecções</NavLink><NavLink to="/estudio">Estúdio 360°</NavLink>
      </nav>
      <NavLink className="nav-pedido" to="/orcamento">Orçamento <span aria-label={unidades+' unidades'}>{unidades}</span></NavLink>
    </header>
    <main id="conteudo" tabIndex={-1} ref={foco}>
      <Suspense fallback={<div className="page" role="status">A abrir a página…</div>}>
        <Routes><Route index element={<Inicio/>}/><Route path="atelier" element={<Atelier/>}/>
        <Route path="coleccoes" element={<Catalogo/>}/><Route path="coleccoes/:peca" element={<Ficha/>}/>
        <Route path="estudio" element={<Estudio/>}/><Route path="orcamento" element={<Orcamento/>}/><Route path="*" element={<NaoEncontrado/>}/></Routes>
      </Suspense>
    </main>
    <footer><div><Link className="wordmark" to="/">MAKAGUE<span>.</span></Link><p>Atelier e personalização.</p></div><nav aria-label="Navegação de rodapé"><Link to="/coleccoes">Colecções</Link><Link to="/orcamento">Preparar orçamento</Link></nav></footer>
  </>
}
