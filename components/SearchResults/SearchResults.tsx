"use client"

import Tracklist from '../tracklist/Tracklist'
import styles from './styles.module.css'

    interface Artist{
    name: string,
   }

      interface Album{
    name: string
}

interface SpotifyTracklist{
    name: string,
    artists: Artist[],
    album: Album,
    id: string,
    uri: string
    }

interface SearchResultsProps {
    onAdd: (track: SpotifyTracklist) => void;
    onRemove: (track: SpotifyTracklist) => void;
    playlist: SpotifyTracklist[];
    result: SpotifyTracklist[]
}



export default function SearchResults({onAdd, onRemove, playlist, result}: SearchResultsProps){

    const tracks = result



    return(
        <div className={styles.Results}>
            <h2>Results</h2>
            <Tracklist tracks={tracks} onAdd={onAdd} onRemove={onRemove} playlist={playlist}/>
        </div>
    )
}