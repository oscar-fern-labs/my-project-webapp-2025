import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

interface Item {
  id: number;
  name: string;
  description?: string;
}

function App() {
  const [items, setItems] = useState<Item[]>([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)

  const apiUrl = import.meta.env.VITE_API_URL || import.meta.env.REACT_APP_API_URL || 'http://localhost:3000'

  const fetchItems = async () => {
    try {
      const resp = await axios.get<Item[]>(`${apiUrl}/api/items`)
      setItems(resp.data)
    } catch (err) {
      console.error('Failed to fetch items', err)
    }
  }

  useEffect(() => {
    fetchItems()
  }, [])

  const addItem = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name) return
    setLoading(true)
    try {
      const resp = await axios.post<Item>(`${apiUrl}/api/items`, { name, description })
      setItems((prev) => [...prev, resp.data])
      setName('')
      setDescription('')
    } catch (err) {
      console.error('Failed to add item', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Item List</h1>
      <ul className="mb-4">
        {items.map((item) => (
          <li key={item.id} className="border-b py-2">
            <strong>{item.name}</strong>{item.description && `: ${item.description}`}
          </li>
        ))}
      </ul>
      <form onSubmit={addItem} className="flex flex-col gap-2 max-w-sm">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2"
          required
        />
        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2"
        />
        <button type="submit" disabled={loading} className="bg-blue-500 text-white p-2">
          {loading ? 'Adding...' : 'Add Item'}
        </button>
      </form>
    </div>
  )
}

export default App
