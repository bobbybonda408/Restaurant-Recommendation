import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  getAllRestaurants,
  addRestaurant,
  updateRestaurant,
  deleteRestaurant,
} from "../services/api";

function AdminDashboard() {
  const [restaurants, setRestaurants] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const response = await getAllRestaurants();
      setRestaurants(response.data);
    } catch (err) {
      setError("Unable to connect to server");
      console.log(err);
    }
  };

  // ADD RESTAURANT
  const handleAdd = async () => {
    const name = prompt("Enter Restaurant Name");
    const cuisine = prompt("Enter Cuisine");
    const address = prompt("Enter Address");
    const city = prompt("Enter City");
    const area = prompt("Enter Area");
    const image = prompt("Enter Image Url");
    const rating = prompt("Enter Rating");
    const priceRange = prompt("Enter Price");


    if (!name || !cuisine || !address || !image || !priceRange) return;

    try {
      const newRestaurant = {
        name,
        rating,
        address,
        city,
        area,
        zipCode: "10016",
        image,
        cuisine,
        priceRange,
        location: {
          type: "Point",
          coordinates: [-73.981, 40.743],
        },
        description: "Restaurant Description",
        phone: "(212) 555-0106",
        hours: "Daily: 10:00 AM - 10:00 PM",
      };

      await addRestaurant(newRestaurant);

      alert("Restaurant Added Successfully");

      fetchRestaurants();
    } catch (err) {
      console.log(err);
      alert("Failed to Add Restaurant");
    }
  };

  // EDIT RESTAURANT
  const handleEdit = async (restaurant) => {
    const newName = prompt(
      "Enter Restaurant Name",
      restaurant.name
    );

    const newCuisine = prompt(
      "Enter Cuisine",
      restaurant.cuisine
    );

    const newAddress = prompt(
      "Enter Address",
      restaurant.address
    );

     const newimageurl = prompt(
      "Enter Image Url",
      restaurant.Imageurl
    );

     const newpriceRange= prompt(
      "Enter price",
      restaurant.priceRange
    );

    if (!newName || !newCuisine || !newAddress || !newpriceRange) return;

    try {
      const updatedRestaurant = {
        ...restaurant,
        name: newName,
        cuisine: newCuisine,
        address: newAddress,
      };

      await updateRestaurant(
        restaurant._id,
        updatedRestaurant
      );

      alert("Restaurant Updated Successfully");

      fetchRestaurants();
    } catch (err) {
      console.log(err);
      alert("Failed to Update Restaurant");
    }
  };

  // DELETE RESTAURANT
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this restaurant?"
    );

    if (!confirmDelete) return;

    try {
      await deleteRestaurant(id);

      setRestaurants(
        restaurants.filter(
          (restaurant) => restaurant._id !== id
        )
      );

      alert("Restaurant Deleted Successfully");
    } catch (err) {
      console.log(err);
      alert("Failed to Delete Restaurant");
    }
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-warning">
          🍽 Restaurant Admin Dashboard
        </h2>

        <button
          className="btn btn-success rounded-pill"
          onClick={handleAdd}
        >
          + Add Restaurant
        </button>
      </div>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <div className="card shadow border-0">
        <div className="card-body">
          <table className="table table-hover align-middle">
            <thead className="table-warning">
              <tr>
                <th>Name</th>
                <th>Cuisine</th>
                <th>Address</th>
                <th>City</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {restaurants.map((restaurant) => (
                <tr key={restaurant._id}>
                  <td>{restaurant.name}</td>
                  <td>{restaurant.cuisine}</td>
                  <td>{restaurant.address}</td>
                  <td>{restaurant.city}</td>

                  <td>
                    <button
                      className="btn btn-primary btn-sm me-2"
                      onClick={() =>
                        handleEdit(restaurant)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleDelete(
                          restaurant._id
                        )
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {restaurants.length === 0 && (
            <p className="text-center text-muted">
              No Restaurants Found
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;