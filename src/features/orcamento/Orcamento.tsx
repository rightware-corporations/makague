import {useState} from 'react'
import {Link} from 'react-router'
import {usarSelecao} from '../../app/Selecao'
import {procurarPeca} from '../../domain/catalogo'
import {cores,descrever} from '../../domain/configuracao'
import {LIMITE,prepararTexto} from '../../domain/orcamento'
import {PecaVisual} from '../../components/PecaVisual'
export default function Orcamento(){
  const {linhas,persistente,alterar,remover}=usarSelecao(),[notas,setNotas]=useState(''),[aviso,setAviso]=useState('')
  const texto=prepararTexto(linhas,notas)
  function descarregar(){
    if(!texto)return
    const url=URL.createObjectURL(new Blob([texto],{type:'text/plain;charset=utf-8'})), a=document.createElement('a')
    a.href=url;a.download='makague-orcamento.txt';document.body.append(a);a.click();a.remove()
    setTimeout(()=>URL.revokeObjectURL(url),1500);setAviso('Ficheiro de orçamento preparado para descarregar.')
  }
  return <section className="page"><p className="tag">ORÇAMENTO</p><h1>A tua<br/><em>selecção.</em></h1><p className="intro">Revê as peças e descarrega o resumo do pedido. Não é enviado automaticamente.</p>
    {!persistente&&<p role="status">O navegador não permite guardar localmente. Descarrega o resumo antes de fechar.</p>}
    {!linhas.length?<div className="empty"><h2>O teu orçamento está vazio.</h2><p>Adiciona uma peça das colecções ou configura um polo.</p><Link className="btn" to="/coleccoes">Explorar colecções</Link></div>:
    <div className="quote">
      <div className="quote-list">{linhas.map(l=>{const p=procurarPeca(l.pecaId);if(!p)return null;return <article key={l.id} className="quote-line">
        <div className="quote-img"><PecaVisual tipo={p.silhueta} cor={l.configuracao?cores[l.configuracao.cor]:p.cor} config={l.configuracao}/></div>
        <div><h2><Link to={'/coleccoes/'+p.id}>{p.nome}</Link></h2>
          {l.configuracao&&<dl>{descrever(l.configuracao).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
          <form onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);alterar(l.id,Number(d.get('quantidade')));setAviso('Quantidade actualizada.')}}>
            <label>Quantidade <input key={l.quantidade} name="quantidade" type="number" required defaultValue={l.quantidade} min={1} max={LIMITE} step={1}/></label>
            <button className="outline" type="submit">Actualizar</button><button className="outline" type="button" onClick={()=>{remover(l.id);setAviso('Peça removida.')}} aria-label={'Remover '+p.nome}>Remover</button>
          </form>
        </div>
      </article>})}</div>
      <aside className="controls"><h2>Preparar o resumo</h2><p>{linhas.reduce((acc,x)=>acc+x.quantidade,0)} unidades no pedido</p>
        <label>Notas do pedido <textarea value={notas} maxLength={800} onChange={e=>setNotas(e.currentTarget.value)} rows={4} placeholder="Tamanhos, prazos ou outros pormenores"/></label>
        <p className="micro">As notas não ficam guardadas no navegador.</p>
        <button className="btn" type="button" onClick={descarregar}>Descarregar orçamento</button>
      </aside>
    </div>}
    <p role="status">{aviso}</p>
  </section>
}
