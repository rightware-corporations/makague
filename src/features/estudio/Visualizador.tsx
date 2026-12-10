import {useEffect,useRef,useState} from 'react'
import {PecaVisual} from '../../components/PecaVisual'
import {cores,type Configuracao,type Vista} from '../../domain/configuracao'
import type {Motor} from './motor'
type Estado='ilustracao'|'a-carregar'|'webgl'|'canvas'|'indisponivel'
const nomes:Record<Vista,string>={front:'Frente',side:'Lado',back:'Costas',collar:'Gola',weave:'Tecido',pocket:'Bolso',sleeve:'Manga',chest:'Peito'}
export function Visualizador({config,vista,alterarVista}:{config:Configuracao;vista:Vista;alterarVista:(v:Vista)=>void}){
  const [activar,setActivar]=useState(false),[estado,setEstado]=useState<Estado>('ilustracao'),[livre,setLivre]=useState(false)
  const holder=useRef<HTMLDivElement>(null),motor=useRef<Motor|null>(null)
  const activo=activar&&(estado==='canvas'||estado==='webgl')
  useEffect(()=>{
    const el=holder.current
    if(!activar||!el)return
    let cancelado=false,actual:Motor|undefined,obs:IntersectionObserver|undefined
    function recuperar(){if(!cancelado){motor.current=null;setEstado('indisponivel');setActivar(false)}}
    void (async()=>{
      try{
        const {startViewer}=await import('./motor.js')
        if(cancelado)return
        const cena=await startViewer(el,{source:'procedural'},{rotation:()=>{if(!cancelado)setLivre(true)},contextLost:recuperar})
        if(cancelado){cena.dispose();return}
        actual=cena;motor.current=cena;setEstado(cena.backend)
        if('IntersectionObserver'in window){
          obs=new IntersectionObserver(([entrada])=>{if(entrada)actual?.visible(entrada.isIntersecting)},{rootMargin:'100px'})
          obs.observe(el)
        }
      }catch{recuperar()}
    })()
    return ()=>{cancelado=true;obs?.disconnect();actual?.dispose();motor.current=null}
  },[activar])
  useEffect(()=>{setLivre(false)},[config,vista])
  useEffect(()=>{
    const m=motor.current
    if(!m||!activo)return
    m.setMaterial(cores[config.cor],config.tecido)
    m.setParts({collar:config.gola,pocket:config.bolso,embroidery:config.bordado})
    if(!livre)m.setView(vista,true)
  },[activo,config,vista,livre])
  return <section className="viewer" aria-label="Visualizador da peça">
    <div className="viewer-top"><span>POLO / VISTA ESTUDO</span><button className="outline" type="button" disabled={estado==='a-carregar'} onClick={()=>{setLivre(false);setEstado(activar?'ilustracao':'a-carregar');setActivar(!activar)}}>{activar?'Voltar à ilustração':'Activar vista 360°'}</button></div>
    <div className="palco"><div ref={holder} className="canvas-host" hidden={!activar} aria-hidden={!activo}/>
    {!activo&&<PecaVisual tipo="polo" cor={cores[config.cor]} config={config} vista={vista} label={'Ilustração: '+nomes[vista]}/>}</div>
    <div className="angles pills" role="group" aria-label="Ângulos">{(['front','side','back','collar'] as const).map(v=><button key={v} type="button" aria-pressed={v===vista&&!livre} onClick={()=>{setLivre(false);alterarVista(v)}}>{nomes[v]}</button>)}</div>
    <p className="micro" role="status">{estado==='a-carregar'?'A preparar o modelo…':activo?(livre?'Rotação livre':nomes[vista])+' · Arrasta para rodar':estado==='indisponivel'?'3D indisponível. Podes continuar com a ilustração.':nomes[vista]+' · Ilustração'}</p>
  </section>
}
