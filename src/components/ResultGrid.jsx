import { useEffect, useState } from 'react'
import { fetchGif, fetchPhotos, fetchVideo } from '../api/mediaApi'
import { setLoading, setError, setResults } from '../redux/feature/searchSlice'
import { useDispatch, useSelector } from 'react-redux'
import ResultCard from './ResultCard'

const ResultGrid = () => {
  
    const dispatch = useDispatch()
    const [selectedItem, setSelectedItem] = useState(null)
    const { query, activeTab, loading, error, results } = useSelector((store) => store.search)

  useEffect(function (){

    if(!query) return 

    const getData = async () => {

      try{
        dispatch(setLoading())
        let data = []

      if(activeTab == 'photos'){
        let response = await fetchPhotos(query)
        data = (response.results || []).map((item)=>({
          id:item.id,
          type:'photos',
          title:item.alt_description || item.description || 'Unsplash photo',
          thumbnail:item.urls?.small,
          src:item.urls?.full || item.urls?.regular
          

        }))
      }

      if(activeTab == 'videos'){
        let response  = await fetchVideo(query)
        data = (response.videos || []).map((item)=>({
          id:item.id,
          type:'video',
          title:item.user?.name || 'Pexels video',
          thumbnail:item.image,
          src:item.video_files?.[0]?.link
        }))
      }
      if(activeTab == 'gifs'){
        let response = await fetchGif(query)
        const gifResults = response?.data?.results || response?.results || []

        data = gifResults.map((item)=>({
          id:item.id,
          type:'gif',
          title:item.title || item.user?.name || 'GIF',
          thumbnail:item.media_formats?.tinygif?.url || item.media_formats?.gif?.url,
          src:item.media_formats?.gif?.url || item.media_formats?.tinygif?.url
        }))
   }

      dispatch(setResults(data.filter((item) => item.thumbnail && item.src)))
      
      
    } catch(error){
      dispatch(setError(error.message))
    }
    }

    getData()
  }, [query, activeTab, dispatch]);

  useEffect(() => {
    if (!selectedItem) return

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedItem(null)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [selectedItem])
  
    if(error) return (
      <section className='rounded border border-red-400/30 bg-red-950/40 p-6 text-red-100'>
        <h1 className='text-xl font-bold'>Something went wrong</h1>
        <p className='mt-2 text-sm text-red-100/80'>{error}</p>
      </section>
    )

    if(loading) return (
      <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5'>
        {Array.from({ length: 10 }).map((_, index) => (
          <div key={index} className='aspect-square animate-pulse rounded bg-white/10' />
        ))}
      </div>
    )

    if(!query) return (
      <section className='flex min-h-[45vh] flex-col items-center justify-center rounded border border-white/10 bg-white/[0.03] px-6 text-center'>
        <h1 className='text-3xl font-bold'>Search your next media collection</h1>
        <p className='mt-3 max-w-xl text-slate-300'>
          Choose a media type, search a keyword, preview results, and save your favorites.
        </p>
      </section>
    )

    if(results.length === 0) return (
      <section className='rounded border border-white/10 bg-white/[0.03] p-8 text-center'>
        <h1 className='text-2xl font-bold'>No results found</h1>
        <p className='mt-2 text-slate-300'>Try a different search word or switch media type.</p>
      </section>
    )
  
  return (
    <>
      <div className='mb-5 flex items-center justify-between gap-3'>
        <div>
          <p className='text-sm uppercase text-emerald-300'>{activeTab}</p>
          <h1 className='text-2xl font-bold'>Results for "{query}"</h1>
        </div>
        <p className='rounded bg-white/10 px-3 py-2 text-sm font-semibold'>{results.length} items</p>
      </div>

      <div className='grid grid-cols-2 gap-4 overflow-y-auto pb-10 sm:grid-cols-3 lg:grid-cols-5'>
        {results.map((item) => (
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

export default ResultGrid
 
