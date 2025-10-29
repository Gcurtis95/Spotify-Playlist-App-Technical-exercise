"use server";

import { auth } from "@/auth";


interface Artist {
  name: string;
}
interface Album {
  name: string;
}
interface SpotifyTrack {
  name: string;
  artists: Artist[];
  album: Album;
  id: string;
  uri: string;
}

export async function savePlaylist(playlistName: string | null, playlist: SpotifyTrack[]){

    const session = await auth();


    if(session){
        const getUser = await fetch("https://api.spotify.com/v1/me", {
                headers: {
                method: "GET",
                Authorization: `Bearer ${session.access_token}`,
                },
            })


        const getUserJson = await getUser.json()

 

        if(getUser.ok){
            const createPlaylist = await fetch(`https://api.spotify.com/v1/users/${getUserJson.id}/playlists`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${session.access_token}`,
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: playlistName,
                    description: "Created via API",
                    public: true
                })
            })

            const createPlaylistJson = await createPlaylist.json()


            if(createPlaylist.ok){

                
                const addItems = playlist.map(t => t.uri)

                
                addItems.join(",")
                console.log(addItems)
                console.log(createPlaylistJson.id)
                const createPlaylist = await fetch(`https://api.spotify.com/v1/playlists/${createPlaylistJson.id}/tracks`, {
                    method: "POST",
                    headers: {
                    Authorization: `Bearer ${session.access_token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    uris: addItems,
                    position: 0
                })

                })
            } else{
                throw new Error("playlist wasn't created")
            }

    

        }
        else{
            throw new Error("User info not retrieved")
        }
    }else{
        throw new Error("session time out")
    }

}