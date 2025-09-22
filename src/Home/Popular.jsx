import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartShopping,
  faCheck,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

// ------------------ Cart Functions ------------------
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(product) {
  let cart = getCart();

  let existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart(cart);
  return true;
}

// ------------------ Component ------------------
function Popular() {
  const [products, setProducts] = useState([]);
  const [addedItems, setAddedItems] = useState([]);

  useEffect(() => {
    async function getApi() {
      try {
        let api = await fetch(
          "https://dummyjson.com/products/category/home-decoration"
        );
        let finalApi = await api.json();
        let homeDecoration = finalApi.products.slice(0, 4);
        setProducts(homeDecoration);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    }
    getApi();
  }, []);

  const handleAddToCart = (product) => {
    let ok = addToCart(product);
    if (ok) {
      setAddedItems((prev) => [...prev, product.id]);
      setTimeout(() => {
        setAddedItems((prev) => prev.filter((id) => id !== product.id));
      }, 500);
    }
  };

  return (
    <section className="popular section-3 mt-5">
      <div className="container">
        <h3 className="loratitle text-center p-4">Most Popular</h3>
        
        <div className="row" id="cards">
          {products.map((p) => {
            let shortTitle = p.title.split(" ").slice(0, 2).join(" ");
            let isAdded = addedItems.includes(p.id);

            return (
              <div className="col-md-3 mb-3" key={p.id}>
                <div className="cartoona p-3 text-center">
                  <img
                    src={p.thumbnail}
                    alt={p.title}
                    className="img-fluid mb-2"
                  />
                  <h2 className="h6">{shortTitle}</h2>
                  <p>${p.price}</p>
                  <button
                    className="butn addCartBtn"
                    onClick={() =>
                      handleAddToCart({
                        id: p.id,
                        title: p.title,
                        price: p.price,
                        img: p.thumbnail,
                      })
                    }
                  >
                    {isAdded ? (
                      <FontAwesomeIcon icon={faCheck} />
                    ) : (
                      <>
                        Add <FontAwesomeIcon icon={faCartShopping} />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-4">
          <Link to="products" className="link-btn text-decoration-none">
            View All <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Popular;
