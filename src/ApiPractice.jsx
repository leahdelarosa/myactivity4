import { useState, useEffect, useRef } from "react";
import axios from "axios";

function ApiPractice() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [form, setForm] = useState({ title: "", body: "" });
  const [submitting, setSubmitting] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editId, setEditId] = useState(null);
  const titleRef = useRef(null);

  useEffect(() => {
    document.title = "API Functionality";
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
      setPosts(res.data);
    } catch {
      setError("Failed to fetch posts");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      return handleUpdate();
    }

    setSubmitting(true);
    setError(null);
    try {
      const res = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        form
      );
      setPosts((prev) => [res.data, ...prev]);
      setForm({ title: "", body: "" });
      // keep form visible and focus title for next entry
      setTimeout(() => {
        titleRef.current?.focus();
        titleRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 0);
      alert("Post submitted successfully");
    } catch {
      setError("Failed to submit post");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (post) => {
    setEditId(post.id);
    setForm({ title: post.title, body: post.body });
    // ensure form is visible and focus title
    setTimeout(() => {
      titleRef.current?.focus();
      titleRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 0);
  };

  const handleUpdate = async () => {
    if (!editId) return;
    setUpdating(true);
    setError(null);

    try {
      const res = await axios.put(
        `https://jsonplaceholder.typicode.com/posts/${editId}`,
        form
      );
      setPosts((prev) =>
        prev.map((p) => (p.id === editId ? res.data : p))
      );
      setEditId(null);
      setForm({ title: "", body: "" });
      // after update, focus title for new entries
      setTimeout(() => {
        titleRef.current?.focus();
        titleRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 0);
      alert("Post updated successfully");
    } catch {
      setError("Failed to update post");
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    setError(null);
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
      setPosts((prev) => prev.filter((p) => p.id !== id));
      alert("Post deleted successfully");
    } catch {
      setError("Failed to delete post");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="container">
      <h1>API Practice</h1>

      {loading && (
        <div role="status" aria-live="polite" style={{ marginBottom: 12 }}>
          <span className="spinner" aria-hidden="true" /> Loading posts...
        </div>
      )}
      {error && (
        <p className="text-danger" role="alert" aria-live="assertive">{error}</p>
      )}

      <div className="panel">
        <div className="panel-header">
          <strong>{editId ? "Edit Post" : "Create New Post"}</strong>
        </div>

        <form onSubmit={handleSubmit} aria-label="Post form">
          <label className="form-label" htmlFor="post-title">Title</label>
          <input
            id="post-title"
            name="title"
            type="text"
            ref={titleRef}
            value={form.title}
            onChange={handleChange}
            required
            className="input"
            placeholder="Enter title (English)"
            autoFocus
          />

          <label className="form-label" htmlFor="post-body">Body</label>
          <textarea
            id="post-body"
            name="body"
            value={form.body}
            onChange={handleChange}
            required
            className="input input--tall"
            placeholder="Enter body text (English)"
            rows={8}
          />

          <div className="mt-3 actions">
            <button type="submit" className="btn btn-primary" disabled={submitting || updating}>
              {(submitting || updating) && <span className="spinner" style={{ width: 14, height: 14 }} />}
              {editId ? (updating ? "Updating..." : "Update") : (submitting ? "Submitting..." : "Submit")}
            </button>

            {editId && (
              <button
                type="button"
                className="btn btn-ghost ml-2"
                onClick={() => {
                  setEditId(null);
                  setForm({ title: "", body: "" });
                  setError(null);
                }}
              >
                Cancel
              </button>
            )}
          </div>

        </form>
      </div>

      <div className="panel">
        <div style={{ marginBottom: 8 }}><em>Showing first six example posts; content is in English.</em></div>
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
            {posts.slice(0,6).map((post) => (
              <tr key={post.id}>
                <td>{post.id}</td>
                <td>{post.title}</td>
                <td>{post.body}</td>
                <td>
                  <button className="btn btn-ghost" onClick={() => handleEdit(post)}>Edit</button>
                  <button
                    className="btn btn-danger ml-2"
                    onClick={() => handleDelete(post.id)}
                    disabled={deletingId === post.id}
                  >
                    {deletingId === post.id ? <><span className="spinner" style={{ width: 14, height: 14 }} />Deleting...</> : "Delete"}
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

export default ApiPractice;
