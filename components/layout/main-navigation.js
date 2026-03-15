import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

import classes from "./main-navigation.module.css";

export default function MainNavigation() {
  const { data: session, status } = useSession();

  function logoutHangdler() {
    signOut();
  }

  return (
    <header className={classes.header}>
      <Link href="/">
        <div className={classes.logo}>Next Auth</div>
      </Link>
      <nav>
        <ul>
          {status !== "authenticated" && (
            <li>
              <Link href="/auth">Authentication</Link>
            </li>
          )}
          {status === "loading" && (
            <li>
              <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
            </li>
          )}

          {status === "authenticated" && (
            <li>
              <Link href="/profile">Profile</Link>
            </li>
          )}
          {status === "loading" && (
            <li>
              <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
            </li>
          )}
          {status === "authenticated" && (
            <li>
              <button onClick={logoutHangdler}>Logout</button>
            </li>
          )}
          {status === "loading" && (
            <li>
              <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
