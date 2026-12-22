'use client';

import React, { useState, useEffect } from 'react';
import { FaEdit, FaTrash } from 'react-icons/fa';

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'https://liveapi.sattalives.com/api';

export default function AdminUsersPage() {
  const [items, setItems] = useState([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('authToken');
      try {
        const response = await fetch(`${API_BASE}/admin/all-users-list`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setItems(data?.data || []);
        } else {
          throw new Error('Failed to fetch data');
        }
      } catch (err) {
        setError('Error fetching data: ' + err.message);
      }
    };

    fetchData();
  }, []);

  const handleEditClick = (item) => {
    setSelectedItem(item);
    setShowEditModal(true);
  };

  const handleDeleteClick = async (id) => {
    const token = localStorage.getItem('authToken');
    try {
      const response = await fetch(`${API_BASE}/admin/delete-user/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        setItems((prev) => prev.filter((item) => item.id !== id));
      } else {
        throw new Error('Failed to delete item');
      }
    } catch (err) {
      setError('Error deleting item: ' + err.message);
    }
  };

  const handleEditSave = async () => {
    const token = localStorage.getItem('authToken');
    try {
      const response = await fetch(`${API_BASE}/admin/update-user/${selectedItem.id}`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(selectedItem),
      });

      if (response.ok) {
        setItems((prev) =>
          prev.map((item) => (item.id === selectedItem.id ? selectedItem : item))
        );
        setShowEditModal(false);
      } else {
        throw new Error('Failed to update item');
      }
    } catch (err) {
      setError('Error saving changes: ' + err.message);
    }
  };

  const handleModalClose = () => {
    setShowEditModal(false);
    setSelectedItem(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSelectedItem((prev) => ({ ...prev, [name]: value }));
  };

  const filteredItems = items.filter((item) =>
    (item.name || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / itemsPerPage));
  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="mt-2">
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="card w-100">
        <div className="card-header d-flex justify-content-between align-items-center gap-3">
          <h5 className="mb-0">User List</h5>
          <input
            type="text"
            className="form-control bg-white text-dark border"
            style={{ maxWidth: '280px' }}
            placeholder="Search by name"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        <div className="card-body table-responsive">
          <table className="table table-striped table-bordered text-dark">
            <thead>
              <tr>
                <th>Name</th>
                <th>Mobile</th>
                <th>Balance</th>
                <th>Earnings</th>
                <th>Created At</th>
                <th>Referral Code</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.mobile}</td>
                  <td>{item.balance}</td>
                  <td>{item.earnings}</td>
                  <td>{item.created_at ? new Date(item.created_at).toLocaleDateString() : '--'}</td>
                  <td>{item.referral_code}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEditClick(item)}
                    >
                      <FaEdit />
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDeleteClick(item.id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <nav aria-label="Page navigation">
            <ul className="pagination">
              <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                <button
                  type="button"
                  className="page-link"
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  Previous
                </button>
              </li>
              {[...Array(totalPages)].map((_, index) => (
                <li
                  key={index}
                  className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}
                >
                  <button
                    type="button"
                    className="page-link"
                    onClick={() => setCurrentPage(index + 1)}
                  >
                    {index + 1}
                  </button>
                </li>
              ))}
              <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                <button
                  type="button"
                  className="page-link"
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {showEditModal && selectedItem && (
        <div className="modal fade show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content text-dark">
              <div className="modal-header">
                <h5 className="modal-title">Edit User</h5>
                <button type="button" className="btn-close" onClick={handleModalClose} aria-label="Close" />
              </div>
              <div className="modal-body">
                <form>
                  <div className="mb-3">
                    <label htmlFor="formName" className="form-label">Name</label>
                    <input
                      type="text"
                      className="form-control bg-white text-dark border"
                      id="formName"
                      name="name"
                      value={selectedItem.name || ''}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="formMobile" className="form-label">Mobile</label>
                    <input
                      type="text"
                      className="form-control bg-white text-dark border"
                      id="formMobile"
                      name="mobile"
                      value={selectedItem.mobile || ''}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="formBalance" className="form-label">Balance</label>
                    <input
                      type="number"
                      className="form-control bg-white text-dark border"
                      id="formBalance"
                      name="balance"
                      value={selectedItem.balance ?? 0}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="formEarnings" className="form-label">Earnings</label>
                    <input
                      type="number"
                      className="form-control bg-white text-dark border"
                      id="formEarnings"
                      name="earnings"
                      value={selectedItem.earnings ?? 0}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="formReferralCode" className="form-label">Referral Code</label>
                    <input
                      type="text"
                      className="form-control bg-white text-dark border"
                      id="formReferralCode"
                      name="referral_code"
                      value={selectedItem.referral_code || ''}
                      onChange={handleInputChange}
                    />
                  </div>
                </form>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={handleModalClose}>Close</button>
                <button type="button" className="btn btn-primary" onClick={handleEditSave}>Save Changes</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

