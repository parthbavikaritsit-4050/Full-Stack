import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './Components/Header'
import Hello from './Components/Hello'
import ProductList from './Components/Productlist'
import PostList from './Components/postlist'

function App() {
  
 return (
  <>
  
  <Header />
  <Hello />
  <ProductList />
  <PostList />
  
  </>
 )

}

export default App
