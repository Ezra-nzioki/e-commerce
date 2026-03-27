import { Routes,Route } from 'react-router-dom'

import ProductForm from "./components/productsForm"
import Home from './components/home'
function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/add-product' element={<ProductForm/>} />
      </Routes> 
    </> 
  )
}

export default App
