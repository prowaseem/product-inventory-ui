import type { Product, CreateProductRequest, UpdateProductRequest, FilterOptions } from '@/types/product'
import type { ApiResponse } from '@/types/api'
import { mockProducts } from '@/data/mockProducts'

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// Generate a proper unique ID using crypto API
const generateId = (): string => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  // Fallback for older environments
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9)
}

// BUG: This function has memory leaks and inefficient data handling
export async function getProducts(filters?: FilterOptions): Promise<Product[]> {
  await delay(800) // Simulate slow API

  let products = [...mockProducts]

  if (filters) {
    // FIXED: Single-pass filtering for better performance
    products = products.filter(product => {
      // Category filter
      if (filters.category && product.category !== filters.category) {
        return false
      }

      // Price filters - fixed with proper null checks
      if (typeof filters.minPrice === 'number' && product.price < filters.minPrice) {
        return false
      }

      if (typeof filters.maxPrice === 'number' && product.price > filters.maxPrice) {
        return false
      }

      // FIXED: Stock filtering logic corrected
      if (filters.inStock !== undefined) {
        if (filters.inStock && product.stock <= 0) {
          return false
        }
        if (!filters.inStock && product.stock > 0) {
          return false
        }
      }

      return true
    })
  }

  return products
}

export async function getProduct(id: string): Promise<Product | null> {
  await delay(300)
  
  const product = mockProducts.find(p => p.id === id)
  return product || null
}

// BUG: This function doesn't properly validate input data
export async function createProduct(data: CreateProductRequest): Promise<ApiResponse<Product>> {
  await delay(500)

  // FIXED: Comprehensive validation for all required fields
  const errors: string[] = []

  if (!data.name || data.name.trim().length === 0) {
    errors.push('Product name is required')
  }

  if (!data.description || data.description.trim().length === 0) {
    errors.push('Product description is required')
  }

  if (!data.category || data.category.trim().length === 0) {
    errors.push('Product category is required')
  }

  if (!data.sku || data.sku.trim().length === 0) {
    errors.push('Product SKU is required')
  }

  // FIXED: Price validation with bounds
  if (typeof data.price !== 'number' || data.price < 0) {
    errors.push('Price must be a non-negative number')
  } else if (data.price > 999999) {
    errors.push('Price cannot exceed $999,999')
  }

  // Stock validation
  if (typeof data.stock !== 'number' || data.stock < 0 || !Number.isInteger(data.stock)) {
    errors.push('Stock must be a non-negative integer')
  }

  // Check for duplicate SKU
  const existingSku = mockProducts.find(p => p.sku === data.sku)
  if (existingSku) {
    errors.push('Product SKU must be unique')
  }

  if (errors.length > 0) {
    throw new Error(`Validation failed: ${errors.join(', ')}`)
  }

  const newProduct: Product = {
    id: generateId(), // FIXED: Using proper ID generation
    name: data.name.trim(),
    description: data.description.trim(),
    category: data.category.trim(),
    price: data.price,
    stock: data.stock,
    sku: data.sku.trim(),
    imageUrl: data.imageUrl?.trim() || undefined,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  // In a real app, this would persist to a database
  mockProducts.push(newProduct)

  return {
    success: true,
    data: newProduct,
    message: 'Product created successfully'
  }
}

export async function updateProduct(data: UpdateProductRequest): Promise<ApiResponse<Product>> {
  await delay(400)
  
  const index = mockProducts.findIndex(p => p.id === data.id)
  
  if (index === -1) {
    throw new Error('Product not found')
  }
  
  // BUG: This doesn't properly merge the updated data
  const updatedProduct = {
    ...mockProducts[index],
    ...data,
    updatedAt: new Date().toISOString(),
  }
  
  mockProducts[index] = updatedProduct
  
  return {
    success: true,
    data: updatedProduct,
    message: 'Product updated successfully'
  }
}

export async function deleteProduct(id: string): Promise<ApiResponse<void>> {
  await delay(300)
  
  const index = mockProducts.findIndex(p => p.id === id)
  
  if (index === -1) {
    throw new Error('Product not found')
  }
  
  mockProducts.splice(index, 1)
  
  return {
    success: true,
    data: undefined,
    message: 'Product deleted successfully'
  }
}