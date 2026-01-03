import { useState } from "react";
import "./Nav.css";

import vector from "../../assets/imgs/Vector.png";
import profile from "../../assets/imgs/profile.png";
import shop from "../../assets/imgs/store.png";
import Searh from "../../assets/imgs/searchbar.png";
import menu from "../../assets/imgs/menu.png";
import img1 from "../../assets/imgs/Frame.png";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <nav className="nav">
        <img
          src={menu}
          alt="menu"
          className="menu"
          onClick={() => setMenuOpen(true)}
        />

        <h2>SHOP.CO</h2>

        <div className="links">
          <div className="shopicon">
            <p>Shop</p>
            <img src={img1} alt="" />
          </div>
          <p>On Sale</p>
          <p>New Arrivals</p>
          <p>Brands</p>
        </div>

        <div className="search">
          <img src={vector} alt="searchicon" />
          <input
            type="text"
            placeholder="Search for products..."
          />
        </div>

        <div className="navicons">
          <img
            src={Searh}
            alt="searchicon"
            className="searchbar"
            onClick={() => setSearchOpen(true)}
          />
          <img src={shop} alt="shopicon" />
          <img src={profile} alt="profileicon" />
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <button className="close" onClick={() => setMenuOpen(false)}>
          ✕
        </button>
        <a href="#">Shop</a>
        <a href="#">On Sale</a>
        <a href="#">New Arrivals</a>
        <a href="#">Brands</a>
      </div>

      <div className={`mobile-search ${searchOpen ? "open" : ""}`}>
        <div className="search-box">
          <input type="text" placeholder="Search for products..." />
          <button onClick={() => setSearchOpen(false)}>Cancel</button>
        </div>
      </div>
    </>
  );
}
