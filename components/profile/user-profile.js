import ProfileForm from "./profile-form";
import classes from "./user-profile.module.css";

function UserProfile({ session }) {
  if (!session || !session.user) {
    return (
      <section className={classes.profile}>
        <h1>Your User Profile</h1>
        <p>Loading...</p>
      </section>
    );
  }

  return (
    <section className={classes.profile}>
      <h1>Your User Profile</h1>
      <p>Welcome, {session.user.email}!</p>
      <ProfileForm />
    </section>
  );
}

export default UserProfile;
