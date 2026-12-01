
import Header from "./Header";
import Footer from "./Footer";
import type { LayoutProps } from "./type";

const Layout = ({ children }:LayoutProps) => {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
};

export default Layout;