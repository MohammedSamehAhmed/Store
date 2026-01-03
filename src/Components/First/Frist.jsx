import Nav from "../Nav/Nav";
import Sign from "../Signup/Sign";
import "./First.css";
import First from "../../assets/imgs/firstpage.png";
export default function Frist() {
  return (
    <div>
      <Sign />
      <Nav />
      <div>
        <img src={First} alt="Home" />
      </div>
    </div>
  );
}
