import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/feature/searchSlice'

const Tabs = () => {

  const tabs = ['photos', 'videos', 'gifs']

  const dispatch = useDispatch()

  const activeTab = useSelector( (state) => state.search.activeTab)

  return (
    <div className='flex flex-wrap gap-2'>
      {tabs.map((elem, idx) => (
        <button
          key={idx}
          className={`${
            activeTab === elem
              ? 'bg-emerald-400 text-slate-950'
              : 'bg-white/10 text-white hover:bg-white/15'
          } min-h-10 cursor-pointer rounded px-5 py-2 text-sm font-bold capitalize transition active:scale-95`}
          onClick={() => {
            dispatch(setActiveTabs(elem))
          }}
        >
          {elem}
        </button>
      ))}
    </div>
  )
}

export default Tabs
