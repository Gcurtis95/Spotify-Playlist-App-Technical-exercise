"use client";
import { SearchRequest } from "@/app/lib/actions/user/search/actions";
import SearchResults from "../SearchResults/SearchResults";
import Playist from "../Playlist/Playlist";
import { useState } from "react";
import styles from "./styles.module.css";

interface SearchBarProps {
  onAdd: (track: SpotifyTrack) => void;
  onRemove: (track: SpotifyTrack) => void;
  playlist: SpotifyTrack[];
  removeAll: () => void;
}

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

export default function Searchbar({
  onAdd,
  onRemove,
  playlist,
  removeAll,
}: SearchBarProps) {
  const [result, setResult] = useState<SpotifyTrack[]>([]);

  async function search(formData: FormData) {
    const query = formData.get("query");
    if (typeof query === "string") {
      const response = await SearchRequest(query);
      setResult(response);
    } else {
      console.log("No query provided");
    }
  }

  return (
    <main>
      <div>
        <form className={styles.searchBar} action={search}>
          <input name="query" type="text" placeholder="Search..." />
          <button className={styles.searchButton} type="submit">
            {" "}
            Search{" "}
          </button>
        </form>
      </div>

      <div className={styles.searchresults}>
        <SearchResults
          onAdd={onAdd}
          onRemove={onRemove}
          playlist={playlist}
          result={result}
        />
        <Playist
          onAdd={onAdd}
          onRemove={onRemove}
          playlist={playlist}
          removeAll={removeAll}
        />
      </div>
    </main>
  );
}
