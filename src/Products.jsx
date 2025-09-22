import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowRight,
  faCartShopping,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";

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
function Products() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [addedItems, setAddedItems] = useState([]);

  const itemsPerPage = 8;

  // Fetch products
  useEffect(() => {
    async function getApi() {
      try {
        let api = await fetch("https://dummyjson.com/products?limit=150");
        let finalApi = await api.json();
        setProducts(finalApi.products);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    }
    getApi();
  }, []);

  // Pagination
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const pageItems = products.slice(start, end);

  const changePage = (step) => {
    setCurrentPage((prev) => {
      const newPage = prev + step;
      if (newPage < 1 || newPage > totalPages) return prev;
      return newPage;
    });
  };

  // --------------------Filters-------------------------
  async function filterProducts(category) {
    try {
      let api;
      if (category === "All") {
        api = await fetch("https://dummyjson.com/products?limit=100");
      } else {
        api = await fetch(
          `https://dummyjson.com/products/category/${category}`
        );
      }
      let data = await api.json();
      setProducts(data.products);
      setCurrentPage(1);
    } catch (err) {
      console.error("Error filtering products:", err);
    }
  }

  // ------------------------------Handle Add to Cart--------------------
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
    <div className="container mt-5 pt-5 header-shift">
      <h2 className="loratitle">All Products</h2>

      {/* Filters */}
      <div className="filters mb-4">
        <button onClick={() => filterProducts("All")}>All</button>
        <button onClick={() => filterProducts("smartphones")}>Smartphones</button>
        <button onClick={() => filterProducts("laptops")}>Laptops</button>
        <button onClick={() => filterProducts("fragrances")}>Fragrances</button>
        <button onClick={() => filterProducts("groceries")}>Groceries</button>
        <button onClick={() => filterProducts("home-decoration")}>
          Home Decoration
        </button>
      </div>

      {/* Products Grid */}
      <div className="row">
        {pageItems.map((p) => {
          let shortTitle = p.title.split(" ").slice(0, 2).join(" ");
          let isAdded = addedItems.includes(p.id);

          return (
            <div className="col-md-3 mb-4" key={p.id}>
              <div className="cartoona p-3 text-center">
                <img src={p.thumbnail} alt={p.title} className="img-fluid mb-2" />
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

      {/* Pagination */}
      <div className="pagination-controls mt-3 text-center">
        <button
          disabled={currentPage === 1}
          onClick={() => changePage(-1)}
          className="mx-2"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <span className="page-info">
          Page {currentPage} of {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => changePage(1)}
          className="mx-2"
        >
          <FontAwesomeIcon icon={faArrowRight} />
        </button>
      </div>
    </div>
  );
}

export default Products;
