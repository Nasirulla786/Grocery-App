'use client'

import React, {
  useState,
  ChangeEvent,
  FormEvent,
  InputHTMLAttributes,
} from 'react'
import { motion } from 'framer-motion'
import { Upload, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import axios from 'axios'

const categories: string[] = [
    "Fruits & Vegetables",
            "Dairy Products",
            "Bakery",
            "Beverages",
            "Snacks",
            "Meat & Seafood",
            "Grains & Pulses",
            "Spices",
            "Frozen Foods",
            "Household Items"
]

const AddGrocery = () => {
  // 🔹 states
  const [name, setName] = useState<string>('')
  const [price, setPrice] = useState<string>('')
  const [category, setCategory] = useState<string>('')
  const [unit, setUnit] = useState<string>('')
  const [image, setImage] = useState<File | null>(null)
  const [preview, setPreview] = useState<string>('')

  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<boolean>(false)

  // 🔹 image upload
  const handleImage = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return
    const file: File = e.target.files[0]
    setImage(file)
    setPreview(URL.createObjectURL(file))
  }

  // 🔹 submit
  const handleSubmit = async (e: any) => {
    e.preventDefault()

    if (!name || !price || !category || !unit || !image) {
      setError('All fields required')
      return
    }



    setError('')
    setLoading(true)

    const formData = new FormData()
    formData.append('name', name)
    formData.append('price', price)
    formData.append('category', category)
    formData.append('unit', unit)
    formData.append('image', image) // ✅ REAL FILE



    const res = await axios.post("/api/admin/add-grocery" ,formData)

    console.log(res);


    setLoading(false)
    setSuccess(true)

    // reset
    setName('')
    setPrice('')
    setCategory('')
    setUnit('')
    setImage(null)
    setPreview('')

    setTimeout(() => setSuccess(false), 2000)
  }

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl bg-white rounded-2xl p-6 shadow-xl"
      >
        <h1 className="text-2xl font-bold mb-4">Add Grocery</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Input
            label="Price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <Input
            label="Unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
          />

          {/* Category */}
          <select
            value={category}
            onChange={(e: ChangeEvent<HTMLSelectElement>) =>
              setCategory(e.target.value)
            }
            className="w-full border rounded-xl px-4 py-2"
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {/* Image upload */}
          <label className="block border-2 border-dashed rounded-xl p-4 text-center cursor-pointer">
            <Upload className="mx-auto mb-2 text-gray-400" />
            <span className="text-sm text-gray-500">Upload Image</span>
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handleImage}
            />
          </label>

          {preview && (
            <img
              src={preview}
              className="h-28 w-28 object-cover rounded-xl border"
              alt="preview"
            />
          )}

          {/* Messages */}
          {error && (
            <p className="text-red-500 flex items-center gap-2 text-sm">
              <AlertCircle size={16} /> {error}
            </p>
          )}

          {success && (
            <p className="text-green-600 flex items-center gap-2 text-sm">
              <CheckCircle size={16} /> Grocery added
            </p>
          )}

          <button
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold flex justify-center gap-2"
          >
            {loading && <Loader2 className="animate-spin" />}
            {loading ? 'Adding...' : 'Add Grocery'}
          </button>
        </form>
      </motion.div>
    </div>
  )
}

export default AddGrocery

// 🔹 Input types
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
}

const Input = ({ label, ...props }: InputProps) => (
  <div>
    <label className="text-sm font-medium text-gray-600">{label}</label>
    <input
      {...props}
      className="w-full border rounded-xl px-4 py-2 mt-1"
    />
  </div>
)
