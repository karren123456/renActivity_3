import { useState, useEffect } from 'react';
import axios from 'axios';

const ApiPractice = () => {
  useEffect(() => {
    document.title = 'API Functionality';
  }, []);

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({ title: '', body: '' });

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
      setPosts(response.data.slice(0, 10)); // Limit to 10 for demo
    } catch {
      setError('Failed to fetch posts');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMessage('');
    try {
      if (editMode) {
        const response = await axios.put(`https://jsonplaceholder.typicode.com/posts/${editId}`, formData);
        setPosts(posts.map(post => post.id === editId ? response.data : post));
        setSuccessMessage('Post updated successfully');
        setEditMode(false);
        setEditId(null);
      } else {
        const response = await axios.post('https://jsonplaceholder.typicode.com/posts', formData);
        setPosts([...posts, response.data]);
        setSuccessMessage('Post created successfully');
      }
      setFormData({ title: '', body: '' });
    } catch {
      setError('Failed to submit post');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (post) => {
    setFormData({ title: post.title, body: post.body });
    setEditMode(true);
    setEditId(post.id);
  };

  const handleDelete = async (id) => {
    setDeleting(true);
    setError(null);
    setSuccessMessage('');
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
      setPosts(posts.filter(post => post.id !== id));
      setSuccessMessage('Post deleted successfully');
    } catch {
      setError('Failed to delete post');
    } finally {
      setDeleting(false);
    }
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setEditId(null);
    setFormData({ title: '', body: '' });
  };

  return (
    <div>
      <h1>API Practice</h1>
      {loading && (
        <div style={{
          textAlign: 'center',
          padding: '2rem',
          background: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
          borderRadius: '15px',
          marginBottom: '2rem'
        }}>
          <div style={{
            display: 'inline-block',
            width: '40px',
            height: '40px',
            border: '4px solid #2196f3',
            borderTop: '4px solid transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            marginBottom: '1rem'
          }}></div>
          <p style={{ color: '#1976d2', fontWeight: '500', margin: 0 }}>Loading posts...</p>
        </div>
      )}
      {error && (
        <div style={{
          padding: '1rem',
          background: 'linear-gradient(135deg, #ffebee, #ffcdd2)',
          border: '1px solid #f44336',
          borderRadius: '10px',
          marginBottom: '2rem',
          color: '#c62828'
        }}>
          <strong>Error:</strong> {error}
        </div>
      )}
      {successMessage && (
        <div style={{
          padding: '1rem',
          background: 'linear-gradient(135deg, #e8f5e8, #c8e6c9)',
          border: '1px solid #4caf50',
          borderRadius: '10px',
          marginBottom: '2rem',
          color: '#2e7d32'
        }}>
          <strong>Success:</strong> {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
        </div>
        <div>
          <label>Body:</label>
          <textarea
            value={formData.body}
            onChange={(e) => setFormData({ ...formData, body: e.target.value })}
            required
            rows="4"
            cols="50"
            style={{ resize: 'vertical', minHeight: '80px' }}
          />
        </div>
        <button type="submit" disabled={submitting}>
          {submitting ? (editMode ? 'Updating...' : 'Submitting...') : (editMode ? 'Update' : 'Submit')}
        </button>
        {editMode && <button type="button" onClick={handleCancelEdit}>Cancel</button>}
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Body</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.body}</td>
              <td>
                <button onClick={() => handleEdit(post)}>Edit</button>
                <button onClick={() => handleDelete(post.id)} disabled={deleting}>
                  {deleting ? 'Deleting...' : 'Delete'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ApiPractice;