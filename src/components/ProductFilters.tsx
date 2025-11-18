"use client";

import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { FilterOptions, ProductCategory } from "@/types/product";

interface ProductFiltersProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
}

const categories: ProductCategory[] = [
  "Electronics",
  "Clothing",
  "Books",
  "Home & Garden",
  "Sports",
  "Toys",
  "Beauty",
  "Automotive",
];

const productFiltersSchema = z.object({
  category: z.string(),
  minPrice: z.string(),
  maxPrice: z.string(),
  inStock: z.string() // Use string to match select options
});

type ProductFiltersFormData = z.infer<typeof productFiltersSchema>;

export function ProductFilters({
  filters,
  onFiltersChange,
}: ProductFiltersProps) {
  const {
    register,
    formState: { errors },
    reset,
    watch,
  } = useForm<ProductFiltersFormData>({
    resolver: zodResolver(productFiltersSchema),
    defaultValues: {
      category: '',
      minPrice: '0',
      maxPrice: '0',
      inStock: ''
    }
  });

  
  useEffect(() => {
    const subscription = watch((data) => {
      // Transform form data to match FilterOptions interface
      const minPriceNum = data.minPrice === '' ? 0 : parseFloat(data.minPrice || '0');
      const maxPriceNum = data.maxPrice === '' ? 0 : parseFloat(data.maxPrice || '0');

      const transformedFilters = {
        category: data.category || undefined,
        minPrice: (minPriceNum && minPriceNum > 0) ? minPriceNum : undefined,
        maxPrice: (maxPriceNum && maxPriceNum > 0) ? maxPriceNum : undefined,
        inStock: data.inStock === "" ? undefined : (data.inStock === "true" ? true : (data.inStock === "false" ? false : undefined))
      };
      onFiltersChange(transformedFilters);
    });
    return () => subscription.unsubscribe()
  }, [watch, onFiltersChange]);


  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
      <form>
        <div className="flex flex-col lg:flex-row lg:items-end lg:space-x-4 space-y-4 lg:space-y-0">
          <div className="flex-1">
            <label
              htmlFor="category-filter"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Category
            </label>
            <select
              id="category-filter"
              {...register("category")}
              className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                errors.category ? "border-error-500" : "border-gray-300"
              }`}
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label
              htmlFor="min-price"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Min Price
            </label>
            <input
              type="number"
              id="min-price"
              placeholder="0.00"
              step="0.01"
              min={0}
              {...register("minPrice")}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div className="flex-1">
            <label
              htmlFor="max-price"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Max Price
            </label>
            <input
              type="number"
              id="max-price"
              placeholder="999.99"
              step="0.01"
              min={0}
              {...register("maxPrice")}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div className="flex-1">
            <label
              htmlFor="stock-filter"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Availability
            </label>
            <select
              id="stock-filter"
              {...register('inStock')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">All Products</option>
              <option value="true">In Stock Only</option>
              <option value="false">Out of Stock Only</option>
            </select>
          </div>

          <div className="flex-shrink-0">
            {/* FIXED: Added proper accessibility attributes */}
            <button
              onClick={() => {
                reset({
                  category: '',
                  minPrice: '0',
                  maxPrice: '0',
                  inStock: ''
                });
                onFiltersChange({
                  category: '',
                  minPrice: undefined,
                  maxPrice: undefined,
                  inStock: undefined
                });
              }}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
              type="button"
              aria-label="Clear all product filters"
            >
              Reset Filters
            </button>
          </div>
        </div>
      </form>

      {/* BUG: This summary text updates too frequently and causes unnecessary re-renders */}
      <div className="mt-3 text-xs text-gray-500">
        {filters.category && `Category: ${filters.category}`}
        {filters.minPrice && ` • Min: $${filters.minPrice}`}
        {filters.maxPrice && ` • Max: $${filters.maxPrice}`}
        {filters.inStock !== undefined &&
          ` • ${filters.inStock ? "In Stock" : "Out of Stock"}`}
      </div>
    </div>
  );
}
