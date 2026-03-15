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

  async function ChangePassword(passwordData) {
    const result = await fetch("api/user/change-password", {
      method: "PATCH",
      body: JSON.stringify({
        newPassword: passwordData.newPassword,
        oldPassword: passwordData.oldPassword,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await result.json();
    if (!result.ok) {
      console.error(data.message || "Failed to change password");
    } else {
      console.log("Password changed successfully");
    }
  }

  return (
    <section className={classes.profile}>
      <h1>Your User Profile</h1>
      <p>Welcome, {session.user.email}!</p>
      <ProfileForm onChangePassword={ChangePassword} />
    </section>
  );
}

export default UserProfile;
