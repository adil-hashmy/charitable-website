import { React, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ManageCategory = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    // Fetch data from the backend API
    const fetchCategories = async () => {
      try {
        const response = await fetch("/get/categories");
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCategories();
  }, []);

  const handleEdit = (id) => {
    navigate(`/categories/${id}`);
  };

  const handleDelete = async (id) => {
    const response = await fetch(`/categories/${id}`, {
      method: "DELETE",
    });
    if (response.ok) {
      // Remove the deleted category from the state
      setCategories((prevCategories) =>
        prevCategories.filter((category) => category._id !== id)
      );
    }
  };

  return (
    <div>

      <div className="container">
        <div className="banner text-center">
          <h5>Add categories for cases</h5>
        </div>
        <h5>Available Categories</h5>
        {categories &&
          categories.map((category) => (
            <div className="mb-3" key={category._id}>
              <p>{category.title}</p>
              <button onClick={() => handleEdit(category._id)}>Edit</button>
              <button onClick={() => handleDelete(category._id)}>Delete</button>
            </div>
          ))}
      </div>

    </div>
  );
};

export default ManageCategory;
