export interface OrderDetails {
  productName: string;
  quantity: number;
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
  specialInstructions?: string;
}

const WHATSAPP_NUMBER = '234912113016'; // Nigeria country code + number without +
const BUSINESS_NAME = 'EDUSON WINERY & SPIRITS';

export function generateWhatsAppMessage(order: OrderDetails): string {
  const lines = [
    `Hello ${BUSINESS_NAME},`,
    `I would like to order the following:`,
    ``,
    `Product: ${order.productName}`,
    `Quantity: ${order.quantity}`,
  ];

  if (order.customerName) {
    lines.push(`Customer Name: ${order.customerName}`);
  }

  if (order.customerPhone) {
    lines.push(`Phone: ${order.customerPhone}`);
  }

  if (order.customerEmail) {
    lines.push(`Email: ${order.customerEmail}`);
  }

  if (order.specialInstructions) {
    lines.push(`Special Instructions: ${order.specialInstructions}`);
  }

  lines.push(``);
  lines.push(`Please confirm availability and provide delivery details.`);
  lines.push(`Thank you!`);

  return lines.join('\n');
}

export function openWhatsApp(order: OrderDetails): void {
  const message = generateWhatsAppMessage(order);
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
  
  window.open(whatsappUrl, '_blank');
}

export function getWhatsAppLink(order: OrderDetails): string {
  const message = generateWhatsAppMessage(order);
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

export function formatOrderSummary(order: OrderDetails): string {
  const lines = [
    `Order Summary`,
    `Product: ${order.productName}`,
    `Quantity: ${order.quantity}`,
  ];

  if (order.customerName) {
    lines.push(`Name: ${order.customerName}`);
  }

  if (order.customerPhone) {
    lines.push(`Phone: ${order.customerPhone}`);
  }

  if (order.customerEmail) {
    lines.push(`Email: ${order.customerEmail}`);
  }

  return lines.join('\n');
}
