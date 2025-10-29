"use server";

import Image from "next/image";
import styles from "./page.module.css";
import App from "@/components/App/App";

import { auth } from "@/auth";
import {
  SignInButton,
  SignOutButton,
} from "@/components/SignInButton/SignInButton";

export default async function Home() {
  const session = await auth();

  const imageStyle = {
    borderRadius: "50%",
    border: "1px solid #fff",
    width: "100px",
    height: "auto",
    margin: "10px 10px"
  };

  if (session?.user) {
    return (
      <main>
        <div className={styles.main}>
          <Image
            src={session.user.image ?? "file.svg"}
            alt={
              session.user.name
                ? `${session.user.name}'s profile image`
                : "User profile image"
            }
            width={200}
            height={200}
            style={imageStyle}
          />
          <SignOutButton />
        </div>


        <App />
      </main>
    );
  } else {
    return (
      <div className={styles.login}>
        <SignInButton />
      </div>
    );
  }
}
