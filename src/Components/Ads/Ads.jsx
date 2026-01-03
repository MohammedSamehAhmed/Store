import "./Ads.css";
import mail from "../../assets/imgs/email.png";
export default function Ads() {
  return (
    <div className="ads">
      <h2>
        STAY UPTO DATE ABOUT <br />
        OUR LATEST OFFERS
      </h2>
      <div className="up">
        <div className="input">
          <img src={mail} alt="email" />
          <input type="email" placeholder="Enter your email" />
        </div>
        <div className="Subscribe">Subscribe to Newsletter</div>
      </div>
    </div>
  );
}
