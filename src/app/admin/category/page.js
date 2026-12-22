'use client';

import React, { useEffect, useState } from 'react';

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'https://liveapi.sattalives.com/api';

export default function AdminCategoryPage() {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const response = await fetch(`${API_BASE}/admin/get-all-category-list`, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setCategories(data?.data || []);
        } else {
          throw new Error('Failed to fetch categories');
        }
      } catch (err) {
        setError('Error fetching data: ' + err.message);
      }
    };

    fetchCategories();
  }, []);

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(`${API_BASE}/admin/delete-category/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        setCategories((prev) => prev.filter((category) => category.id !== id));
      } else {
        throw new Error('Failed to delete category');
      }
    } catch (err) {
      setError('Error deleting category: ' + err.message);
    }
  };

  return (
    <div className="card w-100">
      <div className="card-header">
        <h5 className="mb-0">Categories</h5>
      </div>
      <div className="card-body table-responsive">
        {error && <p className="text-danger">{error}</p>}
        <table className="table table-striped text-dark">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Last Time</th>
              <th>Open Time</th>
              <th>No Open</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id}>
                <td>{category.id}</td>
                <td>{category.name}</td>
                <td>{category.last_time}</td>
                <td>{category.open_time}</td>
                <td>{category.no_open}</td>
                <td>{category.status}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(category.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

