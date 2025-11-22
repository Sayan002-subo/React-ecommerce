import HomeItem from "../components/HomeItem";
import { useSelector } from "react-redux";

const Home = () => {
  const items = useSelector((store) => store.items);

  return (
    <main>
      <section className="hero-section">
        <div className="container">
          <h1>Crafted for You. Designed for Tomorrow.</h1>
          <p>Explore our exclusive collection of modern essentials.</p>
          <a href="#" className="btn btn-primary">
            Shop New Arrivals
          </a>
        </div>
      </section>

      {/* Add this container */}
      <section className="product-showcase">
        <div className="container">
          <div className="product-grid">
            {items.map((item, index) => (
              <HomeItem key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
