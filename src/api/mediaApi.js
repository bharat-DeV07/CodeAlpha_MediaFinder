import axios from 'axios'


const UNPLASH_KEY = import.meta.env.VITE_UNPLASH_KEY
const PEXAL_KEY = import.meta.env.VITE_PEXAL_KEY
const KLIPY_KEY = import.meta.env.VITE_KLIPY_KEY


export async function fetchPhotos(query, page=1, per_page=20){
    const res = await axios.get('https://api.unsplash.com/search/photos',{
        params:{query, page, per_page},
        headers:{Authorization:`Client-ID ${UNPLASH_KEY}`}
    })
    return res.data
}

export async function fetchVideo(query ,page=1, per_page=15){
    const res = await axios.get('https://api.pexels.com/videos/search',{
        params:{query, page, per_page},
        headers:{Authorization: PEXAL_KEY}
    })
    return res.data
}

export const fetchVedio = fetchVideo

export async function fetchGif(query, limit=20){

   const res = await axios.get(
      'https://api.klipy.com/v1/gifs/search',
      {
         params:{q:query, limit},
         headers:{
            Authorization:`Bearer ${KLIPY_KEY}`
         }
      }
   )

   return res.data
}
