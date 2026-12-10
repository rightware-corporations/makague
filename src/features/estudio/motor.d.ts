import type {Configuracao,Vista} from '../../domain/configuracao'
export interface Motor {
  backend:'webgl'|'canvas'
  setView(vista:Vista,animar:boolean):void
  setMaterial(cor:string,tecido:Configuracao['tecido']):void
  setParts(partes:{collar:Configuracao['gola'];pocket:Configuracao['bolso'];embroidery:Configuracao['bordado']}):void
  visible(estado:boolean):void
  dispose():void
}
export function startViewer(el:HTMLElement,modelo:{source:'procedural'}|{source:'glb';url:string;materialEditable:string},eventos:{rotation:()=>void;contextLost:()=>void}):Promise<Motor>
