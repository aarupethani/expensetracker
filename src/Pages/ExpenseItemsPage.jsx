
import { useEffect, useState } from "react";
import "../styles/ExpenseItemsPage.css";
import { useTheme } from "../context/ThemeContext";
import { FaPlus, FaXmark } from "react-icons/fa6";

const API_URL = "https://dummyjson.com/products";
const ITEMS_PER_PAGE = 6;

const initialFormData = {
  amount: "",
  type: "",
  title: "",
  description: "",
};

const validateForm = ({ amount, type, title }) => {
  const errors = {};
  const numericAmount = Number(amount);

  if (
    !amount ||
    !Number.isFinite(numericAmount) ||
    numericAmount <= 0
  ) {
    errors.amount = "Enter an amount greater than zero.";
  }

  if (!type) {
    errors.type = "Select a type.";
  }

  if (!title.trim()) {
    errors.title = "Enter a title.";
  }

  return errors;
};

export default function ExpenseItemsPage() {
  const { theme } = useTheme();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const [isAddFormOpen, setIsAddFormOpen] = useState(false);
  const [formData, setFromData] = useState(initialFormData);
  const [formErrors, setFromErrors] = useState({});
  const [submitLoading, setSubmitLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  // Open form
  const openAddForm = () => {
    setIsAddFormOpen(true);
    setApiError("");
  };

  // Close form
  const closeAddForm = () => {
    setIsAddFormOpen(false);
    setFromData(initialFormData);
    setFromErrors({});
    setApiError("");
  };

  // Fetch products
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Could not load expense items.");
      }

      const data = await response.json();

      setProducts(data.products || []);
    } catch (error) {
      console.error("GET API error:", error);
      setApiError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFromData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    setFromErrors((currentErrors) => ({
      ...currentErrors,
      [name]: "",
    }));

    setApiError("");
  };

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    console.log("Submit button clicked");
    console.log("Form data:", formData);

    const validationErrors = validateForm(formData);

    setFromErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      console.log("Validation errors:", validationErrors);
      return;
    }

    try {
      setSubmitLoading(true);
      setApiError("");

      const response = await fetch(`${API_URL}/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.title.trim(),
          price: Number(formData.amount),
          category: formData.type,
          description: formData.description.trim(),
        }),
      });

      console.log("POST response status:", response.status);

      if (!response.ok) {
        throw new Error(
          "Could not save expense item. Please try again."
        );
      }

      const newProduct = await response.json();

      console.log("New product added:", newProduct);

      // Add new product to the beginning of the list
      setProducts((currentProducts) => [
        newProduct,
        ...currentProducts,
      ]);

      // Return to first page
      setCurrentPage(1);

      // Reset form
      setFromData(initialFormData);
      setFromErrors({});
      setIsAddFormOpen(false);

    } catch (error) {
      console.error("POST API error:", error);
      setApiError(error.message);
    } finally {
      setSubmitLoading(false);
    }
  };

  // Fetch API on component mount
  useEffect(() => {
    fetchProducts();
  }, []);

  // Pagination
  const totalPages = Math.ceil(
    products.length / ITEMS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const visibleProducts = products.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <main className={`expense-items ${theme}`}>

      {/* Header */}
      <header className="items-header">
        <div className="items-heading">
          <h1>Expense Items</h1>
          <span>
            Browse items and their prices from the API.
          </span>
        </div>

        <button
          type="button"
          className="add-item-button"
          aria-label="Add expense item"
          onClick={openAddForm}
        >
          <FaPlus aria-hidden="true" />
          <span>Add Items</span>
        </button>
      </header>

      {/* Add Item Form */}
      {isAddFormOpen && (
        <div className="items-form-overlay">

          <section
            className="item-form-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="item-form-title"
          >

            {/* Form Header */}
            <div className="item-form-heading">
              <div>
                <span className="item-from-eyebrow">
                  NEW ENTRY
                </span>

                <h2 id="item-form-title">
                  Add expense item
                </h2>

                <p>
                  Enter the details for the item you want to track.
                </p>
              </div>

              <button
                type="button"
                className="close-item-form"
                aria-label="Close form"
                onClick={closeAddForm}
              >
                <FaXmark aria-hidden="true" />
              </button>
            </div>

            {/* Form */}
            <form
              className="item-form"
              onSubmit={handleSubmit}
              noValidate
            >

              {/* Amount */}
              <label htmlFor="item-amount">
                Amount
              </label>

              <div className="amount-input">
                <span aria-hidden="true">$</span>

                <input
                  id="item-amount"
                  name="amount"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={handleChange}
                  aria-invalid={Boolean(formErrors.amount)}
                  aria-describedby={
                    formErrors.amount
                      ? "item-amount-error"
                      : undefined
                  }
                />
              </div>

              {formErrors.amount && (
                <span
                  className="item-form-error"
                  id="item-amount-error"
                >
                  {formErrors.amount}
                </span>
              )}

              {/* Type */}
              <label htmlFor="item-type">
                Type
              </label>

              <select
                id="item-type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                aria-invalid={Boolean(formErrors.type)}
                aria-describedby={
                  formErrors.type
                    ? "item-type-error"
                    : undefined
                }
              >
                <option value="" disabled>
                  Select a type
                </option>

                <option value="food">Food</option>
                <option value="shopping">Shopping</option>
                <option value="transportation">
                  Transportation
                </option>
                <option value="utilities">Utilities</option>
                <option value="other">Other</option>
              </select>

              {formErrors.type && (
                <span
                  className="item-form-error"
                  id="item-type-error"
                >
                  {formErrors.type}
                </span>
              )}

              {/* Title */}
              <label htmlFor="item-title">
                Title
              </label>

              <input
                id="item-title"
                name="title"
                type="text"
                placeholder="e.g. weekly groceries"
                value={formData.title}
                onChange={handleChange}
                aria-invalid={Boolean(formErrors.title)}
                aria-describedby={
                  formErrors.title
                    ? "item-title-error"
                    : undefined
                }
              />

              {formErrors.title && (
                <span
                  className="item-form-error"
                  id="item-title-error"
                >
                  {formErrors.title}
                </span>
              )}

              {/* Description */}
              <label htmlFor="item-description">
                Description
              </label>

              <textarea
                id="item-description"
                name="description"
                rows="4"
                placeholder="Add a few details about this expense..."
                value={formData.description}
                onChange={handleChange}
              />

              {/* API Error */}
              {apiError && (
                <p className="item-form-error" role="alert">
                  {apiError}
                </p>
              )}

              {/* Form Actions */}
              <div className="item-form-actions">

                <button
                  type="button"
                  className="cancel-item-button"
                  onClick={closeAddForm}
                  disabled={submitLoading}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-item-button"
                  disabled={submitLoading}
                >
                  {submitLoading ? "Saving..." : "Save Item"}
                </button>

              </div>
            </form>
          </section>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <p className="items-message">
          Loading items...
        </p>
      )}

      {/* GET API Error */}
      {!loading && apiError && !isAddFormOpen && (
        <p className="items-message" role="alert">
          {apiError}
          <button type="button" onClick={fetchProducts}>
            Retry
          </button>
        </p>
      )}

      {/* Products Grid */}
      {!loading && !apiError && (
        <section className="items-grid">

          {visibleProducts.map((product) => (
            <article
              className="item-card"
              key={product.id}
            >

              <div className="item-card-top">
                <span>{product.category}</span>

                <strong>
                  ${product.price}
                </strong>
              </div>

              <h2>{product.title}</h2>

              <p>{product.description}</p>

            </article>
          ))}

          {products.length === 0 && (
            <p className="items-message">
              No expense items found.
            </p>
          )}

        </section>
      )}

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className="pagination">

          <button
            type="button"
            onClick={() =>
              setCurrentPage((page) => page - 1)
            }
            disabled={currentPage === 1}
          >
            Previous
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            type="button"
            onClick={() =>
              setCurrentPage((page) => page + 1)
            }
            disabled={currentPage === totalPages}
          >
            Next
          </button>

        </div>
      )}

    </main>
  );
}
