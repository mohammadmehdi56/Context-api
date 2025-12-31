import Item from './componnts/Item'
import './App.css'
import Cart from './componnts/Cart'

function App() {

  return (
    <>
      <Item name="12 Pro Max" price={1200} />
      <Item name="MaxBook" price={3000} />
      <Item name="Smart Watch" price={5000} />
      <Cart/>
    </>
  )
}

export default App
