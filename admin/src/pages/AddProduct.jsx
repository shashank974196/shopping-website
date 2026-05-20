import React, { useState, useRef } from 'react'
import './AddProduct.css'

const API = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4001';

const AddProduct = () => {
  const [image, setImage]         = useState(null)
  const [preview, setPreview]     = useState(null)
  const [loading, setLoading]     = useState(false)
  const [success, setSuccess]     = useState('')
  const [error, setError]         = useState('')
  const [dragging, setDragging]   = useState(false)
  const fileRef = useRef()

  const [form, setForm] = useState({
    name: '', old_price: '', new_price: '', category: 'women',
  })

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleFile = (file) => {
    if (!file) return
    setImage(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleDrop = (e) => {
    e.preventDefault(); setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) handleFile(file)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(''); setSuccess(''); setLoading(true)

    if (!form.name || !form.old_price || !form.new_price) {
      setError('Please fill in all required fields.'); setLoading(false); return
    }
    if (Number(form.new_price) > Number(form.old_price)) {
      setError('Offer price cannot be higher than original price.'); setLoading(false); return
    }

    try {
      let imageUrl = 'https://placehold.co/300x400?text=No+Image'

      if (image) {
        const fd = new FormData()
        fd.append('product', image)
        const res = await fetch(`${API}/upload`, { method: 'POST', body: fd })
        const data = await res.json()
        if (data.success) imageUrl = data.image_url
      }

      const res = await fetch(`${API}/addproduct`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          old_price: Number(form.old_price),
          new_price: Number(form.new_price),
          category: form.category,
          image: imageUrl,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setSuccess(`✅ "${form.name}" added successfully!`)
        setForm({ name: '', old_price: '', new_price: '', category: 'women' })
        setImage(null); setPreview(null)
      } else {
        setError('Failed to add product. Try again.')
      }
    } catch {
      setError('Network error. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  const discount = form.old_price && form.new_price
    ? Math.round(((form.old_price - form.new_price) / form.old_price) * 100)
    : 0

  return (
    <div className="add-product-page">
      <div className="page-header">
        <div>
          <h1>Add Product</h1>
          <p>Fill in the details to add a new product to your store</p>
        </div>
      </div>

      <div className="add-product-layout">
        {/* FORM */}
        <div className="admin-card add-product-form-card">
          {success && <div className="alert alert-success">{success}</div>}
          {error   && <div className="alert alert-error">⚠️ {error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Product Name *</label>
              <input name="name" type="text" placeholder="e.g. Blue Floral Kurta Set"
                value={form.name} onChange={handleChange} required />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Original Price (₹) *</label>
                <input name="old_price" type="number" placeholder="e.g. 1299"
                  value={form.old_price} onChange={handleChange} min="0" required />
              </div>
              <div className="form-group">
                <label>Offer Price (₹) *</label>
                <input name="new_price" type="number" placeholder="e.g. 799"
                  value={form.new_price} onChange={handleChange} min="0" required />
              </div>
            </div>

            {discount > 0 && (
              <div className="discount-preview">
                🏷️ <strong>{discount}% discount</strong> applied — customers save ₹{(form.old_price - form.new_price).toLocaleString('en-IN')}
              </div>
            )}

            <div className="form-group">
              <label>Category *</label>
              <select name="category" value={form.category} onChange={handleChange}>
                <option value="women">👗 Women</option>
                <option value="men">👔 Men</option>
                <option value="kids">🎒 Kids</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary add-btn" disabled={loading}>
              {loading ? (
                <><span className="spinner"></span> Adding...</>
              ) : (
                <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Add Product</>
              )}
            </button>
          </form>
        </div>

        {/* IMAGE UPLOAD */}
        <div className="add-product-img-card admin-card">
          <h3 className="card-title">Product Image</h3>
          <div
            className={`upload-zone ${dragging ? 'dragging' : ''} ${preview ? 'has-image' : ''}`}
            onClick={() => fileRef.current.click()}
            onDragOver={e => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
          >
            {preview ? (
              <img src={preview} alt="Preview" className="upload-preview" />
            ) : (
              <div className="upload-placeholder">
                <span className="upload-icon">📸</span>
                <p>Click or drag & drop image here</p>
                <small>PNG, JPG, WEBP up to 5MB</small>
              </div>
            )}
          </div>
          <input
            ref={fileRef} type="file" accept="image/*" hidden
            onChange={e => handleFile(e.target.files[0])}
          />
          {preview && (
            <button className="btn btn-outline remove-img-btn" onClick={() => { setImage(null); setPreview(null) }}>
              Remove Image
            </button>
          )}
          <p className="upload-note">💡 If no image is uploaded, a placeholder will be used.</p>
        </div>
      </div>
    </div>
  )
}

export default AddProduct
