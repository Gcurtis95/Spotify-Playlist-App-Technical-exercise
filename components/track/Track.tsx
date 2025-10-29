
'use client'

import styles from "./styles.module.css"
interface Artist{
    name: string,
}

interface Album{
    name: string
}

interface SpotifyTrack{
    name: string,
    artists: Artist[],
    album: Album,
    id: string,
    uri: string
}
interface TrackProp {
        track: SpotifyTrack;
        onAdd: (track: SpotifyTrack) => void;
        onRemove: (track: SpotifyTrack) => void;
        playlist: SpotifyTrack[];
    }


export default function Track({track, onAdd, onRemove, playlist}: TrackProp){

    const id: string = track.id

    const inPlaylist: boolean = playlist.some(t => t.id === id)



    return(
        <div className={styles.track}>
            <h3>{track.name}</h3>
            <p>{track.artists[0].name} | {track.album.name}</p>
            {inPlaylist ? <button onClick={() => {onRemove(track)}}>Remove</button> : <button onClick={() => {onAdd(track)}}>Add</button>}

        </div>
    )
}

