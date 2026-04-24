'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';

type Product = {
  readonly id: string;
  name: string;
  price: number;
};

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

const products: Record<string, Product> = {
  '1': { id: '1', name: 'Arroz Integral', price: 12.90 },
  '2': { id: '2', name: 'Feijão Carioca', price: 8.50 },
  '3': { id: '3', name: 'Macarrão Espaguete', price: 6.75 },
  '4': { id: '4', name: 'Óleo de Soja', price: 9.99 },
  '5': { id: '5', name: 'Açúcar Cristal', price: 4.20 },
};

const whatsappNumber = '556199961228';

export default function OrcamentoPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [productId, setProductId] = useState('');
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const cartRef = useRef<HTMLDivElement>(null);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const formatPrice = (value: number) => `R$ ${value.toFixed(2)}`;

  useEffect(() => {
    const saved = localStorage.getItem('cart');
    if (saved) {
      try {
        setCart(JSON.parse(saved));
      } catch (e) {
        console.error('Erro ao carregar carrinho:', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const prod = products[productId];
    setCurrentProduct(prod || null);
  }, [productId]);

  const handleAdd = () => {
    if (!currentProduct || quantity < 1) return;

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === currentProduct.id);
      const newCart = [...prev];
      if (existingIndex >= 0) {
        newCart[existingIndex] = {
          ...newCart[existingIndex],
          quantity: newCart[existingIndex].quantity + quantity,
        };
      } else {
        newCart.push({ ...currentProduct, quantity });
      }
      return newCart;
    });

    setQuantity(1);
  };

  const handleOutro = () => {
    setProductId('');
    setCurrentProduct(null);
    setQuantity(1);
  };

  const handleVerOrcamento = () => {
    cartRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const updateCartItem = (index: number, newQuantity: number) => {
    if (newQuantity < 1) {
      setCart((prev) => prev.filter((_, i) => i !== index));
      return;
    }
    setCart((prev) => {
      const newCart = [...prev];
      newCart[index] = { ...newCart[index], quantity: newQuantity };
      return newCart;
    });
  };

  const generateMessage = useCallback(() => {
    let msg = 'Olá! Solicito orçamento para:\n\n';
    cart.forEach((item) => {
      const subtotal = item.price * item.quantity;
      msg += `- ${item.name} (x${item.quantity}) ........ ${formatPrice(subtotal)}\n`;
    });
    msg += `\n_______________________________\nTotal: ${formatPrice(total)}`;
    return msg;
  }, [cart, total]);

  const handleWhatsApp = () => {
    if (cart.length === 0) return;
    const msg = generateMessage();
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-12 text-center drop-shadow-lg">
          🛒 Orçamento
        </h1>

        {/* Seção Adicionar Produto */}
        <section className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl mb-16 border border-stone-200/50">
          <div className="flex flex-col lg:flex-row gap-8 items-end lg:items-center">
            <div className="flex-1">
              <label className="block text-xl font-semibold text-stone-700 mb-4">
                ID do Produto
              </label>
              <input
                type="text"
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                placeholder="Digite o ID (ex: 1, 2, 3, 4, 5)"
                className="w-full p-6 border-2 border-stone-300 rounded-2xl text-xl focus:ring-4 focus:ring-amber-200 focus:border-amber-400 transition-all shadow-md"
              />
            </div>

            {currentProduct ? (
              <div className="p-8 bg-emerald-100 border-4 border-emerald-400 rounded-3xl shadow-xl w-full lg:w-auto">
                <h3 className="text-3xl font-bold text-emerald-800 mb-4">
                  {currentProduct.name}
                </h3>
                <p className="text-2xl text-emerald-700 font-semibold">
                  {formatPrice(currentProduct.price)} / unid.
                </p>
              </div>
            ) : productId ? (
              <div className="p-8 bg-amber-100 border-4 border-amber-400 rounded-3xl shadow-xl w-full lg:w-auto text-center">
                <p className="text-xl font-medium text-amber-800">
                  Produto não encontrado.
                  <br />
                  <small>IDs disponíveis: 1, 2, 3, 4, 5</small>
                </p>
              </div>
            ) : null}

            <div className="w-full lg:w-auto">
              <label className="block text-2xl font-bold text-stone-700 mb-6 text-center">
                Quantidade
              </label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value) || 1)}
                className="w-full max-w-xs mx-auto block h-24 text-5xl font-mono font-bold text-center border-4 border-amber-400 rounded-3xl focus:border-amber-500 focus:ring-4 focus:ring-amber-300 shadow-2xl bg-amber-50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-12 border-t-4 border-stone-200">
            <button
              onClick={handleAdd}
              disabled={!currentProduct || quantity < 1}
              className="px-10 py-6 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ➕ Adicionar
            </button>
            <button
              onClick={handleOutro}
              className="px-10 py-6 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
            >
              🔄 Outro Produto
            </button>
            <button
              onClick={handleVerOrcamento}
              className="px-10 py-6 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white"
            >
              👁️ Ver Orçamento
            </button>
          </div>
        </section>

        {/* Seção Carrinho */}
        <section ref={cartRef} id="cart" className="">
          <h2 className="text-4xl font-bold text-stone-800 mb-8 text-center drop-shadow-lg">
            📋 Seu Orçamento
          </h2>

          {cart.length === 0 ? (
            <div className="bg-amber-100/80 backdrop-blur-sm p-16 rounded-3xl text-center border-4 border-amber-200 shadow-xl">
              <p className="text-2xl text-amber-800 font-semibold mb-4">
                Carrinho vazio
              </p>
              <p className="text-lg text-amber-700">
                Adicione produtos acima para gerar seu orçamento!
              </p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto rounded-3xl shadow-2xl border border-stone-200 bg-white/90 backdrop-blur-sm">
                <table className="w-full table-auto">
                  <thead>
                    <tr className="bg-gradient-to-r from-stone-100 to-stone-200">
                      <th className="py-6 px-6 text-left text-xl font-bold text-stone-800 rounded-tl-3xl">Produto</th>
                      <th className="py-6 px-6 text-left text-xl font-bold text-stone-800">Qtd</th>
                      <th className="py-6 px-6 text-left text-xl font-bold text-stone-800">Preço Unit.</th>
                      <th className="py-6 px-6 text-left text-xl font-bold text-stone-800">Subtotal</th>
                      <th className="py-6 px-6 text-left text-xl font-bold text-stone-800 rounded-tr-3xl">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item, index) => {
                      const subtotal = item.price * item.quantity;
                      return (
                        <tr key={item.id} className="hover:bg-amber-50 transition-colors border-t border-stone-100">
                          <td className="py-6 px-6 font-semibold text-lg text-stone-800">
                            {item.name}
                          </td>
                          <td className="py-6 px-6">
                            <input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) => updateCartItem(index, Number(e.target.value) || 1)}
                              className="w-24 h-12 text-2xl font-bold text-center border-2 border-amber-300 rounded-xl focus:border-amber-500 focus:ring-2 focus:ring-amber-300 bg-amber-50 shadow-inner"
                            />
                          </td>
                          <td className="py-6 px-6 font-medium text-stone-700">
                            {formatPrice(item.price)}
                          </td>
                          <td className="py-6 px-6 font-bold text-xl text-emerald-700">
                            {formatPrice(subtotal)}
                          </td>
                          <td className="py-6 px-6">
                            <button
                              onClick={() => setCart((prev) => prev.filter((_, i) => i !== index))}
                              className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all text-sm"
                            >
                              🗑️ Remover
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr className="bg-gradient-to-r from-amber-500 to-orange-500">
                      <td colSpan={4} className="py-8 px-6 text-right">
                        <span className="text-3xl font-black text-white drop-shadow-lg">Total:</span>
                      </td>
                      <td className="py-8 px-6 text-right">
                        <span className="text-4xl font-black text-white drop-shadow-2xl">
                          {formatPrice(total)}
                        </span>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="mt-12 flex justify-center">
                <button
                  onClick={handleWhatsApp}
                  disabled={cart.length === 0}
                  className="px-16 py-8 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-black text-2xl rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed w-full max-w-2xl"
                >
                  📱 Enviar Orçamento pelo WhatsApp
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
