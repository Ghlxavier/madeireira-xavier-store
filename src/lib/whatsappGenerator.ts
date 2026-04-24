export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface ClientData {
  name: string;
  email: string;
  tel: string;
}

const PHONE = '556199961228';

const formatCurrency = (value: number): string =>
  value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

export const generateWhatsAppMessage = (
  clientData: ClientData,
  cart: CartItem[],
  subtotal: number,
  icms: number,
  total: number
): string => {
  const productLines = cart
    .map(
      (item) =>
        `- ${item.name} x${item.quantity} ${formatCurrency(
          item.price
        )} = ${formatCurrency(item.price * item.quantity)}`
    )
    .join('\n');

  return `Olá! Solicitação de orçamento:\n\nCliente: ${clientData.name}\nE-mail: ${clientData.email}\nTelefone: ${clientData.tel}\n\nProdutos:\n${productLines}\n\nSubtotal: ${formatCurrency(subtotal)}\nICMS 18%: ${formatCurrency(icms)}\nTotal: ${formatCurrency(total)}\n\nAguardo seu retorno!`;
};

export const generateWhatsAppLink = (message: string): string => {
  return `https://www.whatsapp.com/send?phone=${PHONE}&text=${encodeURIComponent(message)}`;
};