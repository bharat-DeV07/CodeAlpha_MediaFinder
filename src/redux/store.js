import {configureStore} from '@reduxjs/toolkit'
import searchReducer from './feature/searchSlice'
import collectionReducer from './feature/collectionSlice'

const loadCollection = () => {
    try {
        return JSON.parse(localStorage.getItem('mediaCollection')) || []
    } catch {
        return []
    }
}

export const store = configureStore({
    reducer:{
        search:searchReducer,
        collection:collectionReducer,
    },
    preloadedState:{
        collection:{
            items:loadCollection(),
        },
    }
})

store.subscribe(() => {
    localStorage.setItem(
        'mediaCollection',
        JSON.stringify(store.getState().collection.items)
    )
})
