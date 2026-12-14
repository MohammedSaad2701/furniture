import { StoreProvider } from './lib/store'
import Orders from './pages/Orders'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { useLayoutEffect } from 'react'
import '@fontsource-variable/inter/wght.css'
import '@fontsource-variable/playfair-display/wght.css'
import '@fontsource-variable/playfair-display/wght-italic.css'
import './globals.css'
import StoreLayout from './components/StoreLayout'
import Home from './pages/Home'
import Category from './pages/Category'
import { collections, type Collection } from './lib/products-data'
import Login from './pages/Login'
import SignUp from './pages/SignUp'

function App() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <Routes>
      <Route element={<StoreLayout />}>
        <Route path="orders" element={<Orders />} />
        <Route index element={<Home />} />
        {(Object.keys(collections) as Collection[]).map(category => (
          <Route key={category} path={`shop/${category}`} element={<Category key={pathname} category={category} />} />
        ))}
      </Route>
      <Route path="auth/login" element={<Login />} />
      <Route path="auth/sign-up" element={<SignUp />} />
      <Route path="*" element={<main className="p-16 text-center">Page unavailable. <Link to="/">Back to store</Link></main>} />
    </Routes>
  )
}

createRoot(document.getElementById('root')!).render(<BrowserRouter><StoreProvider><App /></StoreProvider></BrowserRouter>)
