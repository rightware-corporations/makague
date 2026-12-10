import {describe,expect,it} from 'vitest'
import {listarPecas,procurarPeca} from '../src/domain/catalogo'
import {base,descrever,validarConfiguracao,vistaDoCampo} from '../src/domain/configuracao'
import {adicionar,criarLinha,lerLinhas,prepararTexto,quantidadeValida} from '../src/domain/orcamento'
describe('colecções',()=>{
  it('filtra por linha e pesquisa sem distinguir acentos',()=>expect(listarPecas('cerimonia','cerimonia')).toHaveLength(2))
  it('não devolve peças inexistentes',()=>expect(procurarPeca('inexistente')).toBeUndefined())
  it('combina filtros e devolve estado vazio',()=>expect(listarPecas('escolar','casaco')).toEqual([]))
})
describe('estúdio',()=>{
  it('ignora valores e propriedades desconhecidas',()=>expect(validarConfiguracao({cor:'__proto__',tecido:null,gola:'mandarin'})).toEqual({...base,gola:'mandarin'}))
  it('foca o acabamento certo e não muda o ângulo para a cor',()=>{
    expect(vistaDoCampo('bordado','sleeve','back')).toBe('sleeve')
    expect(vistaDoCampo('gola','mandarin','back')).toBe('collar')
    expect(vistaDoCampo('cor','areia','back')).toBe('back')
  })
  it('descreve todas as variantes',()=>expect(descrever({...base,gola:'mandarin'})).toContainEqual(['Gola','Mandarim']))
})
describe('orçamento',()=>{
  it('rejeita quantidades inválidas',()=>expect([0,-1,1.5,10000,NaN].every(q=>!quantidadeValida(q))).toBe(true))
  it('mantém configurações diferentes em linhas diferentes',()=>{
    const a=criarLinha('polo-equipa',2,base)!, b=criarLinha('polo-equipa',3,{...base,cor:'argila'})!
    expect(adicionar([a],b)).toEqual([a,b]);expect(adicionar([a],a)[0]?.quantidade).toBe(4)
  })
  it('tapa a acumulação pelo limite',()=>{
    const a=criarLinha('polo-equipa',9999)!
    expect(adicionar([a],a)[0]?.quantidade).toBe(9999)
  })
  it('não aplica variantes a peças sem estúdio',()=>expect(criarLinha('calca-escolar',2,base)?.configuracao).toBeUndefined())
  it('reconstrói IDs sem aceitar dados adulterados',()=>{
    expect(lerLinhas([null,{id:'inject',pecaId:'polo-equipa',quantidade:2},{pecaId:'inválido',quantidade:5}])).toEqual([criarLinha('polo-equipa',2)])
  })
  it('gera um resumo descarregável e não produz pedido vazio',()=>{
    expect(prepararTexto([], 'notas')).toBeNull()
    expect(prepararTexto([criarLinha('polo-equipa',5,{...base,bordado:'sleeve'})!],'  prazo a definir  ')).toMatch(/Polo de equipa × 5[\s\S]*Bordado: Na manga[\s\S]*prazo a definir\n/)
  })
})
