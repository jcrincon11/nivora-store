const cop = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

export const formatPrice = (n: number) => cop.format(n);

/** Price as shown to a customer: 0 means the price is not set yet. */
export const showPrice = (n: number) => (n > 0 ? cop.format(n) : "Precio por confirmar");

/** Orders at or above this subtotal ship free (the "Envío gratis +$200K" promise). */
export const FREE_SHIPPING_FROM = 200_000;
/** Flat shipping below the threshold. Confirm with the business before launch. */
export const SHIPPING_COST = 15_000;

export const shippingFor = (subtotal: number) =>
  subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
