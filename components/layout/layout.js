import React, { Fragment, useState } from "react";

import MainNavigation from "./main-navigation";

export default function Layout({ children }) {
  const [isLogin, setIsLogin] = useState(true);

  const childrenWithProps = React.cloneElement(children, {
    isLogin: isLogin,
    setIsLogin: setIsLogin,
  });

  return (
    <Fragment>
      <MainNavigation />
      <main>{childrenWithProps}</main>
    </Fragment>
  );
}
