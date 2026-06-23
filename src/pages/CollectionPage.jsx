import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ResultCard from '../components/ResultCard'
import { clearCollection } from '../redux/feature/collectionSlice'

const CollectionPage = () => {
  const dispatch = useDispatch()
  const [selectedItem, setSelectedItem] = useState(null)
  const items = useSelector((store) => store.collection.items)

  useEffect(() => {
    if (!selectedItem) return

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedItem(null)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [selectedItem])

  if (items.length === 0) {
    return (
      <section className='flex min-h-[50vh] flex-col items-center justify-center rounded border border-white/10 bg-white/[0.03] px-6 text-center'>
        <h1 className='text-3xl font-bold'>Your collection is empty</h1>
        <p className='mt-3 max-w-xl text-slate-300'>
          Save photos, videos, and gifs from search results to keep them here.
        </p>
      </section>
    )
  }

  return (
    <>
      <div className='mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center'>
        <div>
          <p className='text-sm uppercase text-emerald-300'>Saved media</p>
          <h1 className='text-2xl font-bold'>My Collection</h1>
        </div>

        <button
          type='button'
          className='min-h-10 w-fit rounded bg-red-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-400 active:scale-95'
          onClick={() => dispatch(clearCollection())}
        >
          Clear All
        </button>
      </div>

      <div className='grid grid-cols-2 gap-4 pb-10 sm:grid-cols-3 lg:grid-cols-5'>
        {items.map((item) => (
          <ResultCard key={item.id} item={item} onOpen={setSelectedItem} />
        ))}
      </div>

      {selectedItem && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4'
          onClick={() => setSelectedItem(null)}
        >
          <button
            type='button'
            className='absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-2xl leading-none text-white hover:bg-white/25 focus:outline-none focus:ring-2 focus:ring-white'
            onClick={() => setSelectedItem(null)}
            aria-label='Close preview'
          >
            x
          </button>

          <div
            className='flex max-h-full max-w-6xl items-center justify-center'
            onClick={(event) => event.stopPropagation()}
          >
            {selectedItem.type === 'video' ? (
              <video
                className='max-h-[90vh] max-w-full bg-black object-contain'
                src={selectedItem.src}
                poster={selectedItem.thumbnail}
                controls
                autoPlay
              />
            ) : (
              <img
                className='max-h-[90vh] max-w-full object-contain'
                src={selectedItem.src}
                alt={selectedItem.title || 'Original media'}
              />
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default CollectionPage
