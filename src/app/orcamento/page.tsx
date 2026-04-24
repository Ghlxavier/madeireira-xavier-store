'use client'

import { useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { products } from '@/lib/products'
import type { Product } from '@/types/product'

export default function OrcamentoPage() {
  const searchParams = useSearchParams()
  const id = searchParams.get('id')
  const product = products.find((p: Product) => p.id === id) as Product | undefined

  const [quantity, setQuantity] = useState(1)
  const [cart, setCart] = useState<any[]>([])

  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-stone-100 flex items-center justify-center p-8">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-12 text-center max-w-md w-full">
          <h1 className="text-3xl md:text-4xl font-bold text-amber-900 mb-6">Produto não encontrado</h1>
          <p className="text-xl text-stone-600 leading-relaxed">
            O produto com o ID especificado não foi localizado em nosso catálogo.
          </p>
          <a 
            href="/produtos" 
            className="inline-block mt-8 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-3 px-8 rounded-2xl text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Ver Produtos
          </a>
        </div>
      </div>
    )
  }

  const total = product.preco * quantity

  const addToCart = () => {
    const existingIndex = cart.findIndex((item: any) => item.id === product.id)
    const newCart = [...cart]

    if (existingIndex >= 0) {
      newCart[existingIndex].quantity += quantity
    } else {
      newCart.push({ ...product, quantity })
    }

    setCart(newCart)
    setQuantity(1) // Reset quantity
    alert('Produto adicionado ao orçamento!')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50/30 to-stone-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent mb-4">
            Orçamento
          </h1>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            Configure a quantidade desejada e adicione ao seu orçamento.
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden">
          <div className="p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Product Image */}
              <div className="relative group">
                <img
                  src={product.imagem}
                  alt={product.nome}
                  className="w-full h-80 lg:h-96 object-cover rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-green-500/90 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {product.qtdVendida || 0} vendidos
                </div>
              </div>

              {/* Product Details */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-amber-900 mb-4">
                    {product.nome}
                  </h2>
                  <div className="space-y-2 text-stone-700">
                    <p><span className="font-semibold text-amber-800">Marca:</span> {product.marca}</p>
                    <p><span className="font-semibold text-amber-800">Categoria:</span> {product.categoria}</p>
                    <p><span className="font-semibold text-amber-800">Espessura:</span> {product.espessura}</p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-2xl border-2 border-amber-200">
                  <div className="flex justify-between items-baseline mb-6">
                    <label className="text-xl font-bold text-stone-800">Quantidade</label>
                    <span className="text-2xl font-bold text-amber-900">R$ {product.preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                    className="w-full p-4 text-2xl font-bold text-center border-2 border-amber-300 rounded-2xl focus:border-amber-500 focus:ring-4 focus:ring-amber-200/50 transition-all duration-300 shadow-inner"
                  />
                </div>

                <div className="text-center p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl shadow-inner">
                  <p className="text-2xl md:text-3xl font-bold text-green-800 mb-2">Total</p>
                  <p className="text-4xl md:text-5xl font-black text-green-700 tracking-tight">
                    R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                </div>

                <button
                  onClick={addToCart}
                  className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:via-orange-600 hover:to-amber-700 text-white font-black py-4 px-8 rounded-3xl text-xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-500 flex items-center justify-center gap-3"
                >
                  <span>🛒 Adicionar ao Orçamento</span>
                </button>
              </div>
            </div>
          </div>

          {/* Cart Summary */}
          {cart.length > 0 && (
            <div className="bg-stone-50/80 border-t-4 border-amber-200 p-8">
              <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center gap-3">
                📋 Seu Orçamento Atual ({cart.length} item{cart.length > 1 ? 's' : ''})
              </h3>
              <div className="space-y-4 max-h-64 overflow-y-auto">
                {cart.map((item: any, index: number) => (
                  <div key={item.id || index} className="flex justify-between items-center p-4 bg-white rounded-xl shadow-sm border border-stone-200">
                    <div>
                      <p className="font-semibold text-stone-900">{item.nome}</p>
                      <p className="text-sm text-stone-500">Qtd: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg text-green-700">
                        R$ {(item.preco * item.quantity).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t-2 border-stone-300">
                <div className="text-2xl font-bold text-stone-900 flex justify-between">
                  <span>Total Geral:</span>
                  <span>
                    R$ {cart.reduce((sum: number, item: any) => sum + (item.preco * item.quantity), 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
