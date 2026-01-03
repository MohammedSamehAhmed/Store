import Line from "../Line/Line";
import "./Comments.css";
import Stars from "../../assets/imgs/stars.png";
import points from "../../assets/imgs/points.png";
import True from "../../assets/imgs/true.png";
export default function Comments() {
  return (
    <>
      <p className="rate-title">Rating & Reviews</p>
      <Line />
      <div className="comments-container">
        <div className="comment">
          <div className="stars">
            <img src={Stars} alt="stars" />
            <img src={points} alt="points" />
          </div>
          <div className="nam">
            <p>Samantha D.</p>
            <img src={True} alt="true" />
          </div>
          <p className="opinion">
            "I absolutely love this t-shirt! The design is unique and the fabric
            feels so comfortable. As a fellow designer, I appreciate the
            attention to detail. It's become my favorite go-to shirt."
          </p>
          <p className="date">Posted on August 14, 2023</p>
        </div>
        <div className="comment">
          <div className="stars">
            <img src={Stars} alt="stars" />
            <img src={points} alt="points" />
          </div>
          <div className="nam">
            <p>Alex M.</p>
            <img src={True} alt="true" />
          </div>
          <p className="opinion">
            "The t-shirt exceeded my expectations! The colors are vibrant and
            the print quality is top-notch. Being a UI/UX designer myself, I'm
            quite picky about aesthetics, and this t-shirt definitely gets a
            thumbs up from me."
          </p>
          <p className="date">Posted on August 15, 2023</p>
        </div>
        <div className="comment">
          <div className="stars">
            <img src={Stars} alt="stars" />
            <img src={points} alt="points" />
          </div>
          <div className="nam">
            <p>Ethan R.</p>
            <img src={True} alt="true" />
          </div>
          <p className="opinion">
            "This t-shirt is a must-have for anyone who appreciates good design.
            The minimalistic yet stylish pattern caught my eye, and the fit is
            perfect. I can see the designer's touch in every aspect of this
            shirt."
          </p>
          <p className="date">Posted on August 16, 2023</p>
        </div>
        <div className="comment">
          <div className="stars">
            <img src={Stars} alt="stars" />
            <img src={points} alt="points" />
          </div>
          <div className="nam">
            <p>Olivia P.</p>
            <img src={True} alt="true" />
          </div>
          <p className="opinion">
            "As a UI/UX enthusiast, I value simplicity and functionality. This
            t-shirt not only represents those principles but also feels great to
            wear. It's evident that the designer poured their creativity into
            making this t-shirt stand out."
          </p>
          <p className="date">Posted on August 17, 2023</p>
        </div>
        <div className="comment">
          <div className="stars">
            <img src={Stars} alt="stars" />
            <img src={points} alt="points" />
          </div>
          <div className="nam">
            <p>Liam K.</p>
            <img src={True} alt="true" />
          </div>
          <p className="opinion">
            "This t-shirt is a fusion of comfort and creativity. The fabric is
            soft, and the design speaks volumes about the designer's skill. It's
            like wearing a piece of art that reflects my passion for both design
            and fashion."
          </p>
          <p className="date">Posted on August 18, 2023</p>
        </div>
        <div className="comment">
          <div className="stars">
            <img src={Stars} alt="stars" />
            <img src={points} alt="points" />
          </div>
          <div className="nam">
            <p>Ava H.</p>
            <img src={True} alt="true" />
          </div>
          <p className="opinion">
            "I'm not just wearing a t-shirt; I'm wearing a piece of design
            philosophy. The intricate details and thoughtful layout of the
            design make this shirt a conversation starter."
          </p>
          <p className="date">Posted on August 19, 2023</p>
        </div>
      </div>
    </>
  );
}
