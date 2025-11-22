import { FaPerson } from "react-icons/fa6";
import { FaHeartPulse } from "react-icons/fa6";
import { BsFillBagCheckFill } from "react-icons/bs";
import { LuSearchCheck } from "react-icons/lu";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const bag = useSelector((store) => store.bag);
  bag;

  return (
    <header className="main-header">
      <div className="container">
        <Link to="/" className="logo">
          <img src="images/myntra_logo.webp" />
        </Link>

        <nav className="main-nav">
          <ul>
            <li>
              <a href="#">Men</a>
            </li>
            <li>
              <a href="#">Women</a>
            </li>
            <li>
              <a className="nav-studio" href="#">
                Studio
              </a>
            </li>
          </ul>
        </nav>

        <div className="header-right">
          <div className="search-bar">
            <input type="text" placeholder="Search..." />
            <button type="submit">
              <LuSearchCheck />
            </button>
          </div>
          <div className="utility-icons">
            <a href="#" className="icon-link" aria-label="Profile">
              <FaPerson />
              <span>Profile</span>
            </a>
            <a href="#" className="icon-link" aria-label="Wishlist">
              <FaHeartPulse />
              <span>Wishlist</span>
            </a>
            <Link
              to="/bag"
              className="icon-link bag-link"
              aria-label="Shopping Bag"
            >
              <div className="icon-wrapper">
                <BsFillBagCheckFill />
                <span className="item-count">{bag.length}</span>
              </div>
              <span className="icon-label">Bag</span>{" "}
              {/* 👈 This is the text below icon */}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
