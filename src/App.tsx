import { useState } from 'react'
import './App.css'

interface Item {
  id: number
  nome: string
  quantidade: number
}

function App() {
  const [nome, setNome] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [itens, setItens] = useState<Item[]>([])

  const adicionarItem = () => {
    if (!nome.trim() || !quantidade.trim()) return
    const novoItem: Item = {
      id: Date.now(),
      nome: nome.trim(),
      quantidade: Number(quantidade),
    }
    setItens((prev) => [...prev, novoItem])
    setNome('')
    setQuantidade('')
  }

  const removerItem = (id: number) => {
    setItens((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <div className="container">
      <h1 className="titulo">Lista de Compras</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Nome do produto"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && adicionarItem()}
          className="input"
        />
        <input
          type="number"
          placeholder="Quantidade"
          value={quantidade}
          min={1}
          onChange={(e) => setQuantidade(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && adicionarItem()}
          className="input input-qtd"
        />
        <button onClick={adicionarItem} className="btn-adicionar">
          Adicionar
        </button>
      </div>

      {itens.length === 0 ? (
        <p className="vazio">Nenhum item na lista ainda.</p>
      ) : (
        <ul className="lista">
          {itens.map((item) => (
            <li key={item.id} className="item">
              <span className="item-nome">{item.nome}</span>
              <span className="item-qtd">Qtd: {item.quantidade}</span>
              <button
                className="btn-remover"
                onClick={() => removerItem(item.id)}
                aria-label={`Remover ${item.nome}`}
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App
