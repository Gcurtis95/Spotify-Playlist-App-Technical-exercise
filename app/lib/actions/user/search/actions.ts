"use server"
import { auth } from "@/auth";

export async function SearchRequest(query: string) {
  const Query = query;


  const Endpoint = "https://api.spotify.com/v1/search?";
  const session = await auth();

  const URL = `${Endpoint}` + `q=${Query}&type=track&limit=20&market=GB`;
  
  if (session) {
    // console.log(URL);

    const response = await fetch(URL, {
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      }, 
    });

    if (response.ok) {

        const jsonResponse = await response.json()
        // console.log(jsonResponse.tracks.items[0])

        return jsonResponse.tracks.items
    } else throw new Error("Api request has failed");
  }
}
