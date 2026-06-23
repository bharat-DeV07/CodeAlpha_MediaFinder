import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  addToCollection,
  removeFromCollection,
} from '../redux/feature/collectionSlice'

const ResultCard = ({ item, onOpen }) => {
  const dispatch = useDispatch()
  const isSaved = useSelector((store) =>
    store.collection.items.some((savedItem) => savedItem.id === item?.id)
  )

  if (!item) return null

  const toggleCollection = (event) => {
    event.stopPropagation()

    if (isSaved) {
      dispatch(removeFromCollection(item.id))
      return
    }

    dispatch(addToCollection(item))
  }

  return (
    <article className='group relative aspect-square w-full overflow-hidden rounded bg-white/5 text-left shadow-lg shadow-black/20 ring-1 ring-white/10'>
      <button
        type='button'
        className='h-full w-full cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-emerald-300'
        onClick={() => onOpen(item)}
      >
        {item.type === 'video' ? (
          <video
            className='h-full w-full object-cover'
            src={item.src}
            poster={item.thumbnail}
            muted
          />
        ) : (
          <img
            className='h-full w-full object-cover transition duration-300 group-hover:scale-105'
            src={item.thumbnail}
            alt={item.title || 'Result'}
          />
        )}

        <div className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-3 pt-10'>
          <p className='line-clamp-2 text-sm font-semibold capitalize text-white'>{item.title}</p>
          <span className='mt-1 inline-block text-xs uppercase text-emerald-200'>{item.type}</span>
        </div>
      </button>

      <button
        type='button'
        className={`absolute right-2 top-2 min-h-9 rounded px-3 text-xs font-bold shadow transition ${
          isSaved
            ? 'bg-emerald-400 text-slate-950 hover:bg-emerald-300'
            : 'bg-black/70 text-white hover:bg-black'
        }`}
        onClick={toggleCollection}
      >
        {isSaved ? 'Saved' : 'Save'}
      </button>
    </article>
  

  )
}

export default ResultCard
