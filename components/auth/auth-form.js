import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/router";

import classes from "./auth-form.module.css";
import { createUser } from "@/lib/auth";

export default function AuthForm() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  function switchAuthModeHandler() {
    setIsLogin((prevState) => !prevState);
  }

  async function submitHandler(event) {
    event.preventDefault();
    if (isLogin) {
      const result = await signIn("credentials", {
        redirect: false,
        email: event.target.email.value ?? "",
        password: event.target.password.value ?? "",
      });
      if (!result.error) {
        router.replace("/profile");
      } else {
        console.error(result.error);
      }
    } else {
      const email = event.target.email.value;
      const password = event.target.password.value;
      try {
        const result = await createUser(email, password);
        console.log(result);
      } catch (error) {
        console.error(error);
      }
    }
  }
  return (
    <section className={classes.auth}>
      <h1>{isLogin ? "Login" : "Sign Up"}</h1>
      <form onSubmit={submitHandler}>
        <div className={classes.control}>
          <label htmlFor="email">Your Email</label>
          <input type="email" id="email" required />
        </div>
        <div className={classes.control}>
          <label htmlFor="password">Your Password</label>
          <input type="password" id="password" required />
        </div>
        <div className={classes.actions}>
          <button>{isLogin ? "Login" : "Create Account"}</button>
          <button
            type="button"
            className={classes.toggle}
            onClick={switchAuthModeHandler}
          >
            {isLogin ? "Create new account" : "Login with existing account"}
          </button>
        </div>
      </form>
    </section>
  );
}
