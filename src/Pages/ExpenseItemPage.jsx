
import { useEffect, useState } from 'react'
import { useTheme } from "../context/ThemeContext";
import '../styles/ExpenseItemPage.css'

const API_URL = "https://dummyjson.com/products"
const ITEMS_PER_PAGE = 6;

function ExpenseItemPage() {
    const { theme } = useTheme();

    const [products, setProducts] = useState([]);
    const [loding, setloding] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);

    const fetchProducts = async () => {
    try {
        setloding(true);

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Could not load expense items");
        }

        const data = await response.json();

        setProducts(data.products || []);
        }

            catch (fetchError) {
            console.error("Fetch Error:", fetchError);
        }

            finally {
            setloding(false);
        }
    };

        useEffect(() => {
        //eslint-disable-next-line react-hooks/set-state-in-effect
        fetchProducts();
        }, []);

    const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    const visibleProducts = products.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    return (
        <main className={`expense-items ${theme}`}>
            <header className="items-header">
                <h1>Expense Items</h1>
                <span>Brows items and their prices from the API.</span>
            </header>

            {loding && <p className="items-message">Loading items...</p>}

            {!loding && (
                <section className="items-grid">
                    {visibleProducts.map((products) => (
                        <article className="items-card" key={products.id}>
                            <div className="items-card-top">
                                <span>{products.category}</span>
                                <strong>${products.price}</strong>
                            </div>

                            <h2>{products.title}</h2>
                            <p>{products.description}</p>
                        </article>
                    ))}
                </section>
            )}

            {!loding && totalPages > 1 && (
                <div className="pagination">
                    <button
                        onClick={() => setCurrentPage((page) => page - 1)}
                        disabled={currentPage === 1}
                    >
                        Previous
                    </button>

                    <span>
                        page {currentPage} of {totalPages}
                    </span>

                    <button
                        onClick={() => setCurrentPage((page) => page + 1)}
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </button>
                </div>
            )}
        </main>
    )
}

export default ExpenseItemPage
