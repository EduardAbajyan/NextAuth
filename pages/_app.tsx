import { SessionProvider } from "next-auth/react";

import Layout from "@/components/layout/layout";
import "@/styles/globals.css";

function MyApp({
  Component,
  pageProps,
}: {
  Component: React.ComponentType<any>;
  pageProps: { session: any; [key: string]: any };
}) {
  return (
    <SessionProvider session={pageProps.session}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </SessionProvider>
  );
}

export default MyApp;
