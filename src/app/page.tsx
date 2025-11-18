'use client'

import { useEffect, useState, useRef } from 'react'
import { ProductCard } from '@/components/ProductCard'
import { ProductFilters } from '@/components/ProductFilters'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import type { Product, FilterOptions } from '@/types/product'
import { getProducts } from '@/lib/api'

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState<FilterOptions>({
    category: '',
    minPrice: undefined,
    maxPrice: undefined,
    inStock: undefined,
  })
  const [hasInitialized, setHasInitialized] = useState(false)
  const prevFiltersRef = useRef(filters)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const data = await getProducts()
        setAllProducts(data)
        setProducts(data)
        setHasInitialized(true)
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // Fetch products with filters when they change (but only after initialization)
  useEffect(() => {
    if (!hasInitialized) {
      return
    }

    // Skip if filters haven't actually changed
    if (JSON.stringify(prevFiltersRef.current) === JSON.stringify(filters)) {
      return
    }

    prevFiltersRef.current = filters

    const fetchFilteredProducts = async () => {
      try {
        setLoading(true)
        const data = await getProducts(filters)
        setProducts(data)
      } catch (error) {
        console.error('Error fetching filtered products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchFilteredProducts()
  }, [filters, hasInitialized])

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Product Inventory</h1>
        <h2 className="text-xl font-semibold text-gray-700">Product Inventory</h2>
        <div className="text-sm text-gray-500">
          Showing {products.length} of {allProducts.length} products
        </div>
      </div>

      <ProductFilters filters={filters} onFiltersChange={setFilters} />

      {products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No products found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}