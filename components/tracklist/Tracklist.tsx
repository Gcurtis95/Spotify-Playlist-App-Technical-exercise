"use client"

import Track from '../track/Track'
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

    interface TrackListProp {
        tracks: SpotifyTracklist[];
        onAdd: (tracks: SpotifyTracklist) => void;
        onRemove: (tracks: SpotifyTracklist) => void;
        playlist: SpotifyTracklist[];
    }


export default function Tracklist({tracks, onAdd, onRemove, playlist}: TrackListProp){

    return(
        <div>
            {tracks.map((track, id) => {
              return (
                <div key={id}>
                <Track track={track} onAdd={onAdd} onRemove={onRemove} playlist={playlist}/>
                </div>
              )
            })}
        </div>
    )
}