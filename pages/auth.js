import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { getSession } from "next-auth/react";

import AuthForm from "../components/auth/auth-form";

export default function AuthPage() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkSession = async () => {
      const session = await getSession();
      if (session) {
        router.replace("/profile");
      } else {
        setLoading(false);
      }
    };
    checkSession();
  }, [router, loading]);

  if (loading) {
    return (
      <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin">
        <p className="text-center mt-2">Loading...</p>
      </div>
    );
  } else return <AuthForm />;
}
