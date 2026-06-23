import React from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import SearchBar from './components/SearchBar'
import Tabs from './components/Tabs'
import ResultGrid from './components/ResultGrid'
import CollectionPage from './pages/CollectionPage'


const App = () => {

  return (
    <div className='min-h-screen w-full bg-slate-950 text-white'>
      <header className='sticky top-0 z-40 border-b border-white/10 bg-slate-950/95 backdrop-blur'>
        <div className='mx-auto flex max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 lg:px-8'>
          <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
            <Link to='/' className='w-fit text-2xl font-bold tracking-normal'>
              Media Search
            </Link>

            <nav className='flex gap-2'>
              <NavLink
                to='/'
                className={({ isActive }) =>
                  `rounded px-4 py-2 text-sm font-semibold transition ${
                    isActive ? 'bg-white text-slate-950' : 'bg-white/10 text-white hover:bg-white/15'
                  }`
                }
              >
                Search
              </NavLink>
              <NavLink
                to='/collection'
                className={({ isActive }) =>
                  `rounded px-4 py-2 text-sm font-semibold transition ${
                    isActive ? 'bg-white text-slate-950' : 'bg-white/10 text-white hover:bg-white/15'
                  }`
                }
              >
                Collection
              </NavLink>
            </nav>
          </div>

          <Routes>
            <Route
              path='/'
              element={
                <>
                  <SearchBar />
                  <Tabs />
                </>
              }
            />
          </Routes>
        </div>
      </header>

      <main className='mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8'>
        <Routes>
          <Route path='/' element={<ResultGrid />} />
          <Route path='/collection' element={<CollectionPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
