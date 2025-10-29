'use client'

import styles from "./styles.module.css"

import { login, logout } from "@/app/lib/actions/auth"

export const SignInButton = () => {
    return <button className={styles.signinbutton} onClick={() => login()}>Sign In to Spotify</button>

}


export const SignOutButton = () => {
    return <button className={styles.signoutbutton}onClick={() => logout()}>Sign Out</button>
}