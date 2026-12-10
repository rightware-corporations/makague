export const opcoes={
  cor:{petroleo:'Petróleo',areia:'Areia',argila:'Argila'},
  tecido:{pique:'Piqué',liso:'Malha lisa'},
  gola:{classic:'Clássica',mandarin:'Mandarim'},
  bolso:{off:'Sem bolso',on:'Com bolso'},
  bordado:{chest:'No peito',sleeve:'Na manga',none:'Sem bordado'},
} as const
export const cores={petroleo:'#315650',areia:'#aa9276',argila:'#a35339'} as const
export type Campo=keyof typeof opcoes
export type Configuracao={ [K in Campo]: keyof typeof opcoes[K] }
export const base:Configuracao={cor:'petroleo',tecido:'pique',gola:'classic',bolso:'off',bordado:'chest'}
export const rotulos={cor:'Cor',tecido:'Tecido',gola:'Gola',bolso:'Bolso',bordado:'Bordado'}
export function validarConfiguracao(valor:unknown):Configuracao {
  const obj=(valor && typeof valor==='object') ? valor as Record<string,unknown> : {}
  return Object.fromEntries(Object.entries(base).map(([campo,inicial])=>{
    const candid=obj[campo];return [campo,typeof candid==='string'&&Object.hasOwn(opcoes[campo as Campo],candid)?candid:inicial]
  })) as Configuracao
}
export function descrever(config:Configuracao){
  return (Object.keys(opcoes) as Campo[]).map(k=>[rotulos[k],(opcoes[k] as Record<string,string>)[config[k]]!] as const)
}
export type Vista='front'|'side'|'back'|'collar'|'weave'|'pocket'|'sleeve'|'chest'
export function vistaDoCampo(campo:Campo, valor:string, vista:Vista):Vista {
  return campo==='cor'?vista:campo==='gola'?'collar':campo==='tecido'?'weave':campo==='bolso'?'pocket':valor==='sleeve'?'sleeve':'chest'
}
