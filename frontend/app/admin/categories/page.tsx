"use client";

import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import Link from "next/link";

interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ name: "", slug: "", description: "" });
  const [addForm, setAddForm] = useState({ name: "", slug: "", description: "" });
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await api.get("/categories");
      console.log("Categories fetch response:", res.data);
      // Handle both direct array and wrapped response
      const data = Array.isArray(res.data) ? res.data : (res.data?.data || []);
      setCategories(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this category?")) return;
    try {
      await api.delete(`/categories/${id}`);
      alert("Category deleted successfully!");
      await fetchCategories();
    } catch (error) {
      console.error("Error deleting category:", error);
      alert("Failed to delete category");
    }
  };

  const handleEdit = (category: Category) => {
    setEditingId(category.id);
    setEditForm({ name: category.name, slug: category.slug, description: category.description });
  };

  const handleSaveEdit = async (id: number) => {
    try {
      const res = await api.put(`/categories/${id}`, editForm);
      console.log("Update category response:", res.data);
      setEditingId(null);
      alert("Category updated successfully!");
      await fetchCategories();
    } catch (error) {
      console.error("Error updating category:", error);
      alert("Failed to update category");
    }
  };

  const handleAddCategory = async () => {
    if (!addForm.name || !addForm.slug) {
      alert("Please fill in all fields");
      return;
    }
    try {
      const res = await api.post("/categories", addForm);
      console.log("Add category response:", res.data);
      setAddForm({ name: "", slug: "", description: "" });
      setShowAddForm(false);
      alert("Category added successfully!");
      await fetchCategories();
    } catch (error) {
      console.error("Error adding category:", error);
      alert("Failed to add category");
    }
  };

  return (
    <main className="container" style={{ paddingTop: "20px" }}>
      <div style={{ marginBottom: "20px" }}>
        <Link href="/admin" style={{ color: "#3b82f6", textDecoration: "none" }}>← Back to Admin</Link>
      </div>

      <h1>Manage Categories</h1>

      {loading ? (
        <p>Loading categories...</p>
      ) : (
        <>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            style={{
              padding: "10px 20px",
              marginBottom: "20px",
              backgroundColor: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            {showAddForm ? "Cancel" : "+ Add Category"}
          </button>

          {showAddForm && (
            <div style={{
              padding: "20px",
              border: "1px solid #e5e7eb",
              borderRadius: "5px",
              marginBottom: "20px"
            }}>
              <h3>Add New Category</h3>
              <div style={{ marginBottom: "10px" }}>
                <label>Name:</label>
                <input
                  type="text"
                  value={addForm.name}
                  onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
                  style={{ width: "100%", padding: "8px", marginTop: "5px" }}
                />
              </div>
              <div style={{ marginBottom: "10px" }}>
                <label>Slug:</label>
                <input
                  type="text"
                  value={addForm.slug}
                  onChange={(e) => setAddForm({ ...addForm, slug: e.target.value })}
                  style={{ width: "100%", padding: "8px", marginTop: "5px" }}
                />
              </div>
              <div style={{ marginBottom: "10px" }}>
                <label>Description:</label>
                <input
                  type="text"
                  value={addForm.description}
                  onChange={(e) => setAddForm({ ...addForm, description: e.target.value })}
                  style={{ width: "100%", padding: "8px", marginTop: "5px" }}
                />
              </div>
              <button
                onClick={handleAddCategory}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#10b981",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Save Category
              </button>
            </div>
          )}

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px"
          }}>
            {categories.map(category => (
              <div
                key={category.id}
                style={{
                  padding: "20px",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  backgroundColor: "#f9fafb"
                }}
              >
                {editingId === category.id ? (
                  <>
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
                      placeholder="Category name"
                    />
                    <input
                      type="text"
                      value={editForm.slug}
                      onChange={(e) => setEditForm({ ...editForm, slug: e.target.value })}
                      style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
                      placeholder="Slug"
                    />
                    <input
                      type="text"
                      value={editForm.description}
                      onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                      style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
                      placeholder="Description"
                    />
                    <div style={{ display: "flex", gap: "10px" }}>
                      <button
                        onClick={() => handleSaveEdit(category.id)}
                        style={{
                          flex: 1,
                          padding: "8px",
                          backgroundColor: "#10b981",
                          color: "white",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer"
                        }}
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        style={{
                          flex: 1,
                          padding: "8px",
                          backgroundColor: "#6b7280",
                          color: "white",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer"
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h3 style={{ margin: "0 0 10px 0" }}>{category.name}</h3>
                    <p style={{ margin: "5px 0", fontSize: "14px", color: "#6b7280" }}>
                      <strong>Slug:</strong> {category.slug}
                    </p>
                    <p style={{ margin: "5px 0", fontSize: "14px", color: "#6b7280" }}>
                      <strong>Description:</strong> {category.description}
                    </p>
                    <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
                      <button
                        onClick={() => handleEdit(category)}
                        style={{
                          flex: 1,
                          padding: "8px",
                          backgroundColor: "#3b82f6",
                          color: "white",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer"
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(category.id)}
                        style={{
                          flex: 1,
                          padding: "8px",
                          backgroundColor: "#ef4444",
                          color: "white",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer"
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
