import Sign from "./Components/Signup/Sign";
import Nav from "./Components/Nav/Nav";
import Ads from "./Components/Ads/Ads";
import Footer from "./Components/Footer/Footer";
import Products from "./Components/Products/Products";

export default function Home() {
  return (
    <div>
      <Sign />
      <Nav />
      <Products />
      <Ads />
      <Footer />
    </div>
  );
}
