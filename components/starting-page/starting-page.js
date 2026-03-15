import Link from "next/link";
import classes from "./starting-page.module.css";

export default function StartingPageContent() {
  // Show Link to Login page if NOT auth

  return (
    <section className={classes.starting}>
      <h1>Welcome on Board!</h1>
      <Link href="/auth">
        <button className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">
          Authentication page
        </button>
      </Link>
    </section>
  );
}
