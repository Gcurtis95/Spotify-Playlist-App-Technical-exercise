"use client";

import Track from "../track/Track";
import { useState } from "react";
import { savePlaylist } from "@/app/lib/actions/user/save/actions";
import styles from "./styles.module.css";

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

interface PlaylistProps {
  onAdd: (track: SpotifyTrack) => void;
  onRemove: (track: SpotifyTrack) => void;
  playlist: SpotifyTrack[];
  removeAll: () => void;
}

export default function Playlist({
  onAdd,
  onRemove,
  playlist,
  removeAll,
}: PlaylistProps) {
  const [nameError, setNameError] = useState<boolean>(false);

  const handleClick = (formData: FormData) => {
    const playlistName: string | null = formData.get("playlist name") as | string | null;

    if (playlistName !== "") {
      savePlaylist(playlistName, playlist);
      removeAll();
      setNameError(false);
    } else {
      setNameError(true);
    }
  };

  return (
    <div className={styles.playlist}>
      <h2> Playlist </h2>
      <form action={handleClick}>
        <input
          name="playlist name"
          type="text"
          placeholder="Name Playlist..."
        />
        <button className={styles.savebutton} type="submit">
          Save
        </button>
      </form>
      {nameError ? (<p className={styles.error}>Please enter a playlist name!!</p>) : ("")}
      {playlist.map((t, id) => {
        return (
          <div key={id}>
            <Track
              track={t}
              onAdd={onAdd}
              onRemove={onRemove}
              playlist={playlist}
            />
          </div>
        );
      })}
    </div>
  );
}
