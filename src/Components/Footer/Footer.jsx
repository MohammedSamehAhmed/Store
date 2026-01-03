import "./Footer.css";
import twitter from "../../assets/imgs/twiiter.png";
import face from "../../assets/imgs/facebook.png";
import insta from "../../assets/imgs/insta.png";
import github from "../../assets/imgs/github.png";
import Line from "../Line/Line";
import Visa from "../../assets/imgs/Visa.png";

export default function Footer() {
  return (
    <div className="footer">
      <div className="footerLinks">
        <div className="firstlinks">
          <h2>SHOP.CO</h2>
          <p>
            We have clothes that suits your style and
            <br /> which you’re proud to wear. From
            <br /> women to men.
          </p>
          <div className="firstlinksimgs">
            <img src={twitter} alt="twitter" />
            <img src={face} alt="facebook" />
            <img src={insta} alt="instagram" />
            <img src={github} alt="github" />
          </div>
        </div>
        <div className="secondlinks">
          <h5>Company</h5>
          <p>About</p>
          <p>Features</p>
          <p>Works</p>
          <p>Career</p>
        </div>
        <div className="secondlinks">
          <h5>Help</h5>
          <p>Customer Support</p>
          <p>Delivery Details</p>
          <p>Terms & Conditions</p>
          <p>Privacy Policy</p>
        </div>
        <div className="secondlinks">
          <h5>FAQ</h5>
          <p>Account</p>
          <p>Manage Deliveries</p>
          <p>Orders</p>
          <p>Payments</p>
        </div>
        <div className="secondlinks">
          <h5>Resources</h5>
          <p>Free eBooks</p>
          <p>Development Tutorial</p>
          <p>How to - Blog</p>
          <p>Youtube Playlist</p>
        </div>
      </div>
      <Line />
      <div className="final">
        <p>© 2000-2021, All rights reserved</p>
        <img src={Visa} alt="Visa" />
      </div>
    </div>
  );
}
