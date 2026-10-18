export const WA_NUMBER = "62816594873";
export const WA_DISPLAY = "+62 816 594 873";
export const INSTAGRAM = "https://www.instagram.com/lunaandsol_bali/";
export const SITE = "https://lunaandsol.id";

export function waLink(message = "Hi Luna & Sol, I'd like to book a class.") {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}
