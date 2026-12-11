import { CAFE_INFO } from '../data/cafeInfo';
import { CartItem, OrderType } from '../types/menu';

export interface WhatsAppOrderPayload {
  customerName: string;
  customerPhone: string;
  orderType: OrderType;
  deliveryAddress: string;
  notes?: string;
  items: CartItem[];
  subtotal: number;
}

const ORDER_TYPE_LABELS: Record<OrderType, string> = {
  'dine-in': 'Dine-In (At Cafe)',
  takeaway: 'Takeaway (Cafe Pickup)',
  delivery: 'Home Delivery',
};

export function buildWhatsAppOrderMessage(payload: WhatsAppOrderPayload): string {
  const { customerName, customerPhone, orderType, deliveryAddress, notes, items, subtotal } = payload;
  const isFreeDelivery = subtotal >= CAFE_INFO.freeDeliveryThreshold;

  const lines: string[] = [
    '*BAITHAK CAFE (RATH) - NEW ORDER*',
    '--------------------------------',
    `*Customer:* ${customerName.trim()}`,
    `*Mobile:* ${customerPhone.trim()}`,
    `*Order Type:* ${ORDER_TYPE_LABELS[orderType]}`,
  ];

  if (orderType === 'delivery') {
    lines.push(`*Delivery Address:* ${deliveryAddress.trim()}`);
  }

  if (notes && notes.trim()) {
    lines.push(`*Special Note:* ${notes.trim()}`);
  }

  lines.push('--------------------------------');
  lines.push('*ORDER ITEMS:*');

  items.forEach((item, index) => {
    const details: string[] = [];
    if (item.size) details.push(`Size: ${item.size}`);
    if (item.addonLabel) details.push(`Extra: ${item.addonLabel} (+Rs.${item.addonPrice})`);
    const detailSuffix = details.length > 0 ? ` (${details.join(', ')})` : '';
    const lineTotal = item.unitPrice * item.quantity;
    lines.push(
      `${index + 1}. ${item.name}${detailSuffix} x ${item.quantity} = Rs.${lineTotal} (Rs.${item.unitPrice}/ea)`
    );
  });

  lines.push('--------------------------------');
  lines.push(`*Grand Total:* Rs.${subtotal}`);

  if (orderType === 'delivery') {
    lines.push(
      isFreeDelivery
        ? '*Delivery:* FREE Home Delivery (Order above Rs.499)'
        : `*Delivery:* Standard delivery applicable (Free above Rs.${CAFE_INFO.freeDeliveryThreshold})`
    );
  } else if (orderType === 'dine-in') {
    lines.push('*Location:* Dine-In at Baithak Cafe, Kurra Road, Rath');
  } else {
    lines.push('*Pickup:* In front of Shivam Palace, Kurra Road, Rath');
  }

  lines.push('');
  lines.push('Please confirm my order. Thank you!');

  return lines.join('\n');
}

export function getWhatsAppOrderUrl(payload: WhatsAppOrderPayload): string {
  const message = buildWhatsAppOrderMessage(payload);
  return `https://api.whatsapp.com/send?phone=${CAFE_INFO.phoneRaw}&text=${encodeURIComponent(message)}`;
}
