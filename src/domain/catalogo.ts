export const linhas = [
  { id:'corporativo', nome:'Corporativo', ordinal:'01', texto:'Peças para equipas, com espaço para uma identidade própria.' },
  { id:'escolar', nome:'Escolar', ordinal:'02', texto:'Uma linha pensada para a rotina dos alunos.' },
  { id:'cerimonia', nome:'Cerimónia', ordinal:'03', texto:'Peças de ocasião e pedidos por medida.' },
] as const
export type LinhaId = typeof linhas[number]['id']
export type Silhueta = 'polo'|'camisa'|'casaco'|'calca'|'vestido'
export interface Peca { id:string; nome:string; linha:LinhaId; silhueta:Silhueta; cor:string; descricao:string; configuravel?:boolean }
export const pecas: readonly Peca[] = [
  {id:'polo-equipa', nome:'Polo de equipa', linha:'corporativo', silhueta:'polo', cor:'#43675e', descricao:'Uma base para trabalhar a cor, a gola e a colocação do bordado.', configuravel:true},
  {id:'camisa-equipa', nome:'Camisa de equipa', linha:'corporativo', silhueta:'camisa', cor:'#8e816d', descricao:'Manga comprida e frente abotoada, para pedidos de equipa.'},
  {id:'polo-escolar', nome:'Polo escolar', linha:'escolar', silhueta:'polo', cor:'#53657b', descricao:'Peça de referência para organizar tamanhos e quantidades por turma.'},
  {id:'calca-escolar', nome:'Calça escolar', linha:'escolar', silhueta:'calca', cor:'#6d6559', descricao:'Uma base para combinar com as restantes peças escolares.'},
  {id:'casaco-cerimonia', nome:'Casaco de cerimónia', linha:'cerimonia', silhueta:'casaco', cor:'#515052', descricao:'Estrutura, lapelas e proporções para discutir na consulta de atelier.'},
  {id:'vestido-cerimonia', nome:'Vestido de cerimónia', linha:'cerimonia', silhueta:'vestido', cor:'#975944', descricao:'Silhueta de referência para um pedido de ocasião.'},
]
const termoNormalizado=(v:string)=>v.normalize('NFD').replace(/\p{Diacritic}/gu,'').trim().toLowerCase()
export function listarPecas(linha:string,pesquisa:string){
  const q=termoNormalizado(pesquisa)
  return pecas.filter(p=>(linha==='todas'||p.linha===linha)&&termoNormalizado(p.nome+' '+p.descricao).includes(q))
}
export const procurarPeca=(id:string|undefined)=>pecas.find(p=>p.id===id)
