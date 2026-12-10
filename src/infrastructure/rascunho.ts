import {lerLinhas,type LinhaPedido} from '../domain/orcamento'
const chave='makague:orcamento:v1'
export function lerRascunho():LinhaPedido[]{
 try{return lerLinhas(JSON.parse(localStorage.getItem(chave)??'[]'))}catch{return []}
}
export function guardarRascunho(linhas:LinhaPedido[]):boolean{
 try{localStorage.setItem(chave,JSON.stringify(linhas));return true}catch{return false}
}
