import { getCookie, hasCookie, setCookie } from "cookies-next";

export interface ShoppingCart {
  [id: string]: number;
}

export const getCookieCart = async (): Promise<ShoppingCart> => {
  if (hasCookie("cart")) {
    const cookieCart = JSON.parse((await getCookie("cart")) ?? "{}");
    return cookieCart;
  }
  return {};
};

export const addProductToCart = async (productId: string) => {
  const cookieCart = await getCookieCart();

  cookieCart[productId] ? cookieCart[productId]++ : (cookieCart[productId] = 1);

  setCookie("cart", JSON.stringify(cookieCart));
};

export const removeProductFromCart = async (id: string) => {
  const cookieCart = await getCookieCart();
  delete cookieCart[id];
  setCookie("cart", JSON.stringify(cookieCart));
};

export const removeSingleItemFromCart = async (id: string) => {
  const cookieCart = await getCookieCart();
  if (!cookieCart[id]) return;

  const itemsInCart = cookieCart[id] - 1;

  if (itemsInCart <= 0) {
    delete cookieCart[id];
  } else {
    cookieCart[id] = itemsInCart;
  }

  setCookie("cart", JSON.stringify(cookieCart));
};
