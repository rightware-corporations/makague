import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter} from 'react-router'
import {App} from './app/App'
import {SelecaoProvider} from './app/Selecao'
import './styles/site.css'
const raiz=document.getElementById('root')
if(!raiz)throw Error('Elemento raiz em falta')
createRoot(raiz).render(<StrictMode><BrowserRouter><SelecaoProvider><App/></SelecaoProvider></BrowserRouter></StrictMode>)
