import Header from "./header";
import Body from "./body";
import Footer from "./footer";

export default function BaiTapThucHanhLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <Body />
      <Footer />
    </div>
  );
}
