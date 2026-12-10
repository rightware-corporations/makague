import {useId} from 'react'
import type {Silhueta} from '../domain/catalogo'
import type {Configuracao,Vista} from '../domain/configuracao'
const silhuetas:Record<Silhueta,string>={
 polo:'M155 45 110 58 72 72 37 135 98 156 116 131 108 281Q200 306 292 281L284 131 302 156 363 135 328 72 290 58 245 45Q200 63 155 45Z',
 camisa:'M153 44 104 58 65 81 46 268 102 277 120 133 119 283Q200 302 281 283L280 133 298 277 354 268 335 81 296 58 247 44Q200 64 153 44Z',
 casaco:'M157 43 107 57 70 77 49 272 103 282 121 142 117 290 183 297 200 273 219 297 284 290 279 142 297 282 351 272 330 77 293 57 243 43Q203 71 157 43Z',
 calca:'M108 37Q200 50 292 37L286 317 218 317 200 139 181 317 114 317Z',
 vestido:'M151 45 175 52Q200 86 225 52L249 45 267 90 237 126 234 151Q265 213 310 313 198 331 90 313 134 213 166 151L163 126 133 90Z',
}
export function PecaVisual({tipo,cor,label,config,vista='front'}:{tipo:Silhueta;cor:string;label?:string;config?:Configuracao;vista?:Vista}){
  const uid=useId(), grad=uid+'-cloth', trama=uid+'-weave', contorno=uid+'-shape'
  const fronts=vista!=='back'&&vista!=='side'
  return <svg className="peca-visual" viewBox="0 0 400 350" role={label?'img':undefined} aria-label={label} aria-hidden={!label||undefined}>
    <defs><linearGradient id={grad} x1="0" y1="0" x2=".93" y2="1"><stop stopColor="#fff" stopOpacity=".28"/><stop offset=".40" stopColor="#fff" stopOpacity="0"/><stop offset="1" stopColor="#110c09" stopOpacity=".32"/></linearGradient>
      <pattern id={trama} patternUnits="userSpaceOnUse" width="4" height="4"><circle cx="1" cy="1" r=".55" fill="#fff" opacity=".28"/></pattern><path id={contorno} d={silhuetas[tipo]}/></defs>
    <g transform={vista==='side'?'translate(112 0) scale(.44 1)':vista==='collar'?'translate(-122 65) scale(1.62)':vista==='sleeve'?'translate(-116 15) scale(1.36)':vista==='pocket'||vista==='chest'?'translate(-99 24) scale(1.42)':undefined}>
      <use href={'#'+contorno} fill={cor} stroke="#fff" strokeOpacity=".19"/>
      <use href={'#'+contorno} fill={'url(#'+grad+')'}/>
      {config?.tecido==='pique'&&<use href={'#'+contorno} fill={'url(#'+trama+')'}/>}
      {fronts&&(tipo==='polo'||tipo==='camisa'||tipo==='casaco')&&<>
        {config?.gola==='mandarin'?<path d="M155 46Q200 61 245 46V37Q200 49 155 36Z" fill="#fff" fillOpacity=".28"/>:<path d="M155 45 200 64 176 98 144 58Zm90 0-45 19 24 34 32-40Z" fill="#fff" fillOpacity=".21" stroke="#fff" strokeOpacity=".25"/>}
        <path d="M198 68v57h7V68Z" fill="#000" opacity=".22"/><path d="M112 272Q200 294 288 272" fill="none" stroke="#fff" opacity=".32"/>
        {config?.bolso==='on'&&<path d="M234 117h32v32l-16 8-16-8Z" fill="#fff" fillOpacity=".13" stroke="#fff" strokeOpacity=".42"/>}
        {config?.bordado==='chest'&&<path d="M239 102h18m-18 3h12m-12 3h16" fill="none" stroke="#ebc28f" strokeWidth="1.9"/>}
        {config?.bordado==='sleeve'&&<path d="M312 126l17 6m-18-3 12 4m-13-1 15 6" fill="none" stroke="#ebc28f" strokeWidth="1.9"/>}
      </>}
      {tipo==='calca'&&<path d="M112 54q85 14 176 0m-88 16v60m-72-64 31 32m112-32-31 32" fill="none" stroke="#fff" opacity=".28"/>}
      {tipo==='vestido'&&<path d="M167 151q34 8 66 0m-47 22-27 135m57-136 24 136" fill="none" stroke="#fff" opacity=".31"/>}
    </g>
  </svg>
}
