'use client'


import SearchBar from "../SearchBar/SearchBar";

import { useState } from 'react'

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

export default function App(){


    const [playlist, setPlaylist] = useState<SpotifyTrack[]>([])

    console.log(playlist)


    const addTrack = (track: SpotifyTrack) => {

            setPlaylist((prev: SpotifyTrack[]) => {
            return [
                ...prev,
                {
                    name: track.name,
                    artists: track.artists,
                    album: track.album,
                    id: track.id,
                    uri: track.uri
                }
            ]
            })
    }

    const removeTrack = (track: SpotifyTrack) => {
        setPlaylist(playlist.filter((playlistTrack) => playlistTrack.id !== track.id))
    }

    const removeAll = () => {
        setPlaylist([])
    }

    return (
        <>
        <SearchBar onAdd={addTrack} onRemove={removeTrack} playlist={playlist} removeAll={removeAll}/>
        </>

    )
}