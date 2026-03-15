import { getSession } from "next-auth/react";
import UserProfile from "../components/profile/user-profile";

export default function ProfilePage({ session }) {
  return <UserProfile session={session} />;
}

export async function getServerSideProps(ctx) {
  const session = await getSession({ req: ctx.req });
  
  if (!session) {
    return {
      redirect: {
        destination: "/auth",
        permanent: false,
      },
    };
  }
  
  return {
    props: { session },
  };
}
