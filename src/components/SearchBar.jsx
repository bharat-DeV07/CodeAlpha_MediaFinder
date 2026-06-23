import React from 'react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from './../redux/feature/searchSlice'

const SearchBar = () => {

    const [text, setText] = useState('')

    const dispatch = useDispatch()

    const submitHandler = (e)=>{
        e.preventDefault()
        const nextQuery = text.trim()
        
        if (!nextQuery) return

        dispatch(setQuery(nextQuery))

        setText('')
    }

  return (
    <div>
        <form  onSubmit={(e)=>{
            submitHandler(e)
        }}
         className='flex flex-col gap-3 sm:flex-row'>

        <input required
        value={text}
        onChange={(e)=>{
            setText(e.target.value)
        }}

         className='min-h-12 w-full rounded border border-white/15 bg-white px-4 py-3 text-base text-slate-950 outline-none ring-0 transition placeholder:text-slate-500 focus:border-emerald-300 focus:ring-2 focus:ring-emerald-300/40'
         type="text" placeholder='Search photos, videos or gifs' />

        <button className='min-h-12 cursor-pointer rounded bg-emerald-400 px-6 py-3 text-base font-bold text-slate-950 outline-none transition hover:bg-emerald-300 active:scale-95'>Search</button>
        </form>
    </div>
  )
}

export default SearchBar
