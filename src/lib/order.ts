import type { CartItem, OrderRequest, Product } from "@/types/store";

export type CartLine = {
  product: Product;
  quantity: number;
  lineTotalNok: number;
};

export type OrderSummary = {
  lines: CartLine[];
  itemCount: number;
  totalNok: number;
};

const CURRENCY_FORMATTER = new Intl.NumberFormat("nb-NO", {
  style: "currency",
  currency: "NOK",
  maximumFractionDigits: 0,
});

export const formatNok = (value: number): string => CURRENCY_FORMATTER.format(value);

export const buildOrderSummary = (
  cartItems: CartItem[],
  productCatalog: Product[],
): OrderSummary => {
  const catalogMap = new Map(productCatalog.map((product) => [product.id, product]));

  const lines = cartItems.reduce<CartLine[]>((accumulator, cartItem) => {
    const product = catalogMap.get(cartItem.productId);

    if (!product || cartItem.quantity < 1) {
      return accumulator;
    }

    accumulator.push({
      product,
      quantity: cartItem.quantity,
      lineTotalNok: product.priceNok * cartItem.quantity,
    });

    return accumulator;
  }, []);

  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const totalNok = lines.reduce((sum, line) => sum + line.lineTotalNok, 0);

  return { lines, itemCount, totalNok };
};

export const validateOrderRequest = (
  request: OrderRequest,
): { valid: true } | { valid: false; reason: string } => {
  if (!request.customerName.trim()) {
    return { valid: false, reason: "Navn er påkrevd." };
  }

  if (!request.email.includes("@")) {
    return { valid: false, reason: "Gyldig e-post er påkrevd." };
  }

  if (!request.phone.trim()) {
    return { valid: false, reason: "Telefonnummer er påkrevd." };
  }

  if (request.items.length < 1) {
    return { valid: false, reason: "Handlekurven er tom." };
  }

  return { valid: true };
};
