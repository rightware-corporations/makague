import {procurarPeca} from './catalogo'
import {descrever,validarConfiguracao,type Configuracao} from './configuracao'
export interface LinhaPedido {id:string; pecaId:string; quantidade:number; configuracao?:Configuracao}
export const LIMITE=9999
export const quantidadeValida=(q:number)=>Number.isInteger(q)&&q>=1&&q<=LIMITE
export function criarLinha(pecaId:string,quantidade:number,configuracao?:Configuracao):LinhaPedido|null {
  const peca=procurarPeca(pecaId)
  if(!peca||!quantidadeValida(quantidade))return null
  const config=peca.configuravel&&configuracao ? validarConfiguracao(configuracao) : undefined
  return {id:config?[pecaId,...Object.values(config)].join(':'):pecaId,pecaId,quantidade,...(config?{configuracao:config}:{})}
}
export function adicionar(linhas:LinhaPedido[],item:LinhaPedido){
  const existente=linhas.find(x=>x.id===item.id)
  if(!existente)return [...linhas,item]
  return linhas.map(l=>l.id===item.id?{...l,quantidade:Math.min(LIMITE,l.quantidade+item.quantidade)}:l)
}
export function lerLinhas(valor:unknown):LinhaPedido[]{
  if(!Array.isArray(valor)) return []
  return valor.slice(0,100).reduce<LinhaPedido[]>((lista,x)=>{
    if(!x||typeof x!=='object'||typeof x.pecaId!=='string'||typeof x.quantidade!=='number')return lista
    const linha=criarLinha(x.pecaId,x.quantidade,x.configuracao?validarConfiguracao(x.configuracao):undefined)
    return linha?adicionar(lista,linha):lista
  },[])
}
export function prepararTexto(linhas:LinhaPedido[], notas:string){
  if(!linhas.length)return null
  const resumo=linhas.map((x,i)=>[
    (i+1)+'. '+(procurarPeca(x.pecaId)?.nome??x.pecaId)+' × '+x.quantidade,
    ...(x.configuracao?descrever(x.configuracao).map(([a,b])=>'   '+a+': '+b):[])
  ].join('\n')).join('\n\n')
  return ['MAKAGUE | Pedido de orçamento','Rascunho preparado pelo visitante. Sem envio automático.',resumo, ...(notas.trim()?['NOTAS DO PEDIDO\n'+notas.trim().slice(0,800)]:[])].join('\n\n')+'\n'
}
