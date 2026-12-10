import {useState} from 'react'
import {Link} from 'react-router'
import {base,opcoes,rotulos,vistaDoCampo,type Campo,type Configuracao,type Vista} from '../../domain/configuracao'
import {criarLinha,LIMITE} from '../../domain/orcamento'
import {usarSelecao} from '../../app/Selecao'
import {Visualizador} from './Visualizador'
const campos=Object.keys(opcoes) as Campo[]
export default function Estudio(){
  const [config,set]=useState<Configuracao>(base),[vista,setVista]=useState<Vista>('front'),[q,setQ]=useState('1'),[aviso,setAviso]=useState('')
  const selecao=usarSelecao()
  return <section className="page"><p className="tag">ESTÚDIO 360°</p><h1>Ao teu <em>gosto.</em></h1><p className="intro">Personaliza o polo de equipa. A configuração escolhida acompanha o pedido.</p>
    <div className="estudio"><Visualizador key="polo" config={config} vista={vista} alterarVista={setVista}/>
    <form className="controls" onSubmit={e=>{e.preventDefault();const l=criarLinha('polo-equipa',Number(q),config);if(l){selecao.adicionar(l);setAviso('Polo configurado adicionado ao orçamento.')}}}>
      <div className="control-head"><h2>Polo de equipa</h2><button type="button" className="outline" onClick={()=>{set(base);setVista('front');setQ('1');setAviso('')}}>Repor</button></div>
      {campos.map(c=><fieldset key={c}><legend>{rotulos[c]}</legend><div className="pills">
        {Object.entries(opcoes[c]).map(([v,n])=><button type="button" key={v} aria-pressed={config[c]===v} onClick={()=>{set(a=>({...a,[c]:v}));setVista(vistaDoCampo(c,v,vista));setAviso('')}}>{n}</button>)}
      </div></fieldset>)}
      <label>Quantidade <input required type="number" value={q} min={1} step={1} max={LIMITE} onChange={e=>{setQ(e.currentTarget.value);setAviso('')}}/></label>
      <button type="submit" className="btn">Adicionar ao orçamento</button><p role="status">{aviso}</p>{aviso&&<Link to="/orcamento">Rever orçamento</Link>}
      <p className="micro">Modelo conceptual. As opções não confirmam disponibilidade de fabrico.</p>
    </form></div>
  </section>
}
