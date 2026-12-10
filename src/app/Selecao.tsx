import {createContext,useContext,useEffect,useState,type ReactNode} from 'react'
import {adicionar,quantidadeValida,type LinhaPedido} from '../domain/orcamento'
import {guardarRascunho,lerRascunho} from '../infrastructure/rascunho'
interface Selecao {linhas:LinhaPedido[]; persistente:boolean; adicionar:(item:LinhaPedido)=>void; alterar:(id:string,q:number)=>void; remover:(id:string)=>void}
const Contexto=createContext<Selecao|null>(null)
export function SelecaoProvider({children}:{children:ReactNode}){
  const [linhas,set]=useState(lerRascunho),[persistente,disponibilidade]=useState(true)
  useEffect(()=>{disponibilidade(guardarRascunho(linhas))},[linhas])
  return <Contexto.Provider value={{linhas,persistente,
    adicionar:item=>set(a=>adicionar(a,item)),
    alterar:(id,q)=>{if(quantidadeValida(q))set(a=>a.map(l=>l.id===id?{...l,quantidade:q}:l))},
    remover:id=>set(a=>a.filter(l=>l.id!==id))}}>{children}</Contexto.Provider>
}
export function usarSelecao(){
  const c=useContext(Contexto);if(!c)throw Error('Selecção fora do provider');return c
}
