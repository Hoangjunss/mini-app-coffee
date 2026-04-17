import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Button, Input, Text, Sheet } from 'zmp-ui'
import { request } from '@/utils/request'
import { formatMoney } from '@/utils/format'

type Product = {
  _id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  isAvailable: boolean
  sizes?: { name: string; price: number }[]
}

const MOCK_PRODUCTS: Product[] = [
  { _id: '1', name: 'Cappuccino', description: 'Ca phe sua tuoi voi bot sua min', price: 55000, image: '/static/images/sample/product.png', category: 'coffee', isAvailable: true, sizes: [{ name: 'S', price: 45000 }, { name: 'M', price: 55000 }, { name: 'L', price: 65000 }] },
  { _id: '2', name: 'Latte', description: 'Ca phe Espresso voi sua tuoi', price: 50000, image: '/static/images/sample/product.png', category: 'coffee', isAvailable: true },
  { _id: '3', name: 'Americano', description: 'Espresso voi nuoc nong', price: 45000, image: '/static/images/sample/product.png', category: 'coffee', isAvailable: true },
  { _id: '4', name: 'Croissant', description: 'Banh su bo Phap', price: 35000, image: '/static/images/sample/product.png', category: 'bakery', isAvailable: true },
  { _id: '5', name: 'Tra Dao', description: 'Tra dao tuoi mat lanh', price: 40000, image: '/static/images/sample/product.png', category: 'tea', isAvailable: false },
]

const CATEGORIES = [
  { id: 'all', name: 'Tat ca' },
  { id: 'coffee', name: 'Ca phe' },
  { id: 'tea', name: 'Tra' },
  { id: 'bakery', name: 'Banh' },
  { id: 'other', name: 'Khac' },
]

export function AdminProducts() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const queryClient = useQueryClient()

  const { data: products = MOCK_PRODUCTS, isLoading } = useQuery({
    queryKey: ['admin/products', selectedCategory],
    queryFn: () => request<Product[]>(`/admin/products?category=${selectedCategory}`),
    placeholderData: MOCK_PRODUCTS,
  })

  const toggleAvailability = useMutation({
    mutationFn: ({ id, isAvailable }: { id: string; isAvailable: boolean }) =>
      request(`/admin/products/${id}/availability`, {
        method: 'PATCH',
        body: JSON.stringify({ isAvailable }),
        headers: { 'Content-Type': 'application/json' },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin/products'] })
    },
  })

  const filteredProducts = products.filter(p => {
    const matchCategory = selectedCategory === 'all' || p.category === selectedCategory
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCategory && matchSearch
  })

  const openEditSheet = (product: Product) => {
    setEditingProduct(product)
    setIsSheetOpen(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-coffee-50/50 to-cream pb-24">
      {/* Search Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-xl border-b border-coffee-100 p-4">
        <div className="flex gap-3 items-center">
          <div className="flex-1 relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-coffee-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <Input
              placeholder="Tim san pham..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-11 bg-coffee-50 border-coffee-200 rounded-xl"
            />
          </div>
          <Button 
            className="h-11 w-11 bg-gradient-to-r from-coffee-600 to-coffee-700 rounded-xl flex items-center justify-center"
            onClick={() => {
              setEditingProduct(null)
              setIsSheetOpen(true)
            }}
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </Button>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 mt-3 overflow-x-auto hide-scrollbar pb-1">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-coffee-600 to-coffee-700 text-white shadow-lg'
                  : 'bg-coffee-100 text-coffee-600'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="p-4 grid grid-cols-2 gap-3">
        <div className="bg-white rounded-2xl p-4 border border-coffee-100">
          <Text size="xSmall" className="text-coffee-500">Tong san pham</Text>
          <Text className="text-2xl font-bold text-coffee-800">{products.length}</Text>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-coffee-100">
          <Text size="xSmall" className="text-coffee-500">Dang ban</Text>
          <Text className="text-2xl font-bold text-emerald-600">{products.filter(p => p.isAvailable).length}</Text>
        </div>
      </div>

      {/* Products List */}
      <div className="px-4 space-y-3">
        {isLoading && (
          <div className="flex justify-center py-12">
            <div className="w-10 h-10 border-4 border-coffee-200 border-t-coffee-600 rounded-full animate-spin" />
          </div>
        )}

        {filteredProducts.map((product) => (
          <div 
            key={product._id}
            className={`bg-white rounded-2xl border border-coffee-100 overflow-hidden shadow-sm hover:shadow-md transition-all ${!product.isAvailable ? 'opacity-60' : ''}`}
          >
            <div className="flex gap-4 p-4">
              {/* Product Image */}
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-coffee-100 shrink-0">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>

              {/* Product Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Text className="font-semibold text-coffee-800 truncate">{product.name}</Text>
                    <Text size="xSmall" className="text-coffee-400 line-clamp-1">{product.description}</Text>
                  </div>
                  {/* Availability Toggle */}
                  <button
                    onClick={() => toggleAvailability.mutate({ id: product._id, isAvailable: !product.isAvailable })}
                    className={`w-12 h-6 rounded-full relative transition-colors ${product.isAvailable ? 'bg-emerald-500' : 'bg-gray-300'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${product.isAvailable ? 'left-7' : 'left-1'}`} />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-2">
                  <Text className="font-bold text-coffee-700">{formatMoney(product.price)}</Text>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => openEditSheet(product)}
                      className="w-8 h-8 bg-coffee-100 rounded-lg flex items-center justify-center text-coffee-600 hover:bg-coffee-200 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center text-red-500 hover:bg-red-100 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Sizes */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="flex gap-1.5 mt-2">
                    {product.sizes.map(size => (
                      <span key={size.name} className="px-2 py-0.5 bg-coffee-50 rounded text-xs text-coffee-600">
                        {size.name}: {formatMoney(size.price)}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {filteredProducts.length === 0 && !isLoading && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 bg-coffee-100 rounded-full flex items-center justify-center mb-3">
              <svg className="w-8 h-8 text-coffee-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <Text className="text-coffee-500">Khong tim thay san pham</Text>
          </div>
        )}
      </div>

      {/* Edit Product Sheet */}
      <Sheet visible={isSheetOpen} onClose={() => setIsSheetOpen(false)} autoHeight>
        <ProductEditForm 
          product={editingProduct}
          onClose={() => setIsSheetOpen(false)}
        />
      </Sheet>
    </div>
  )
}

function ProductEditForm({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const [name, setName] = useState(product?.name || '')
  const [price, setPrice] = useState(product?.price?.toString() || '')
  const [description, setDescription] = useState(product?.description || '')
  const [category, setCategory] = useState(product?.category || 'coffee')
  const queryClient = useQueryClient()

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = { name, price: Number(price), description, category }
      if (product) {
        return request(`/admin/products/${product._id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
          headers: { 'Content-Type': 'application/json' },
        })
      } else {
        return request('/admin/products', {
          method: 'POST',
          body: JSON.stringify(payload),
          headers: { 'Content-Type': 'application/json' },
        })
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin/products'] })
      onClose()
    },
  })

  return (
    <div className="p-6 pb-8">
      <Text className="text-xl font-bold text-coffee-800 mb-6">
        {product ? 'Chinh sua san pham' : 'Them san pham moi'}
      </Text>

      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-coffee-700 mb-1 block">Ten san pham</label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="VD: Cappuccino"
            className="h-12 bg-coffee-50 border-coffee-200 rounded-xl"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-coffee-700 mb-1 block">Gia (VND)</label>
          <Input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="55000"
            className="h-12 bg-coffee-50 border-coffee-200 rounded-xl"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-coffee-700 mb-1 block">Mo ta</label>
          <Input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Mo ta ngan ve san pham"
            className="h-12 bg-coffee-50 border-coffee-200 rounded-xl"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-coffee-700 mb-2 block">Danh muc</label>
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  category === cat.id
                    ? 'bg-coffee-600 text-white'
                    : 'bg-coffee-100 text-coffee-600'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <Button
          fullWidth
          loading={saveMutation.isPending}
          onClick={() => saveMutation.mutate()}
          className="h-12 bg-gradient-to-r from-coffee-600 to-coffee-700 text-white rounded-xl font-semibold mt-6"
        >
          {product ? 'Cap nhat' : 'Them san pham'}
        </Button>
      </div>
    </div>
  )
}