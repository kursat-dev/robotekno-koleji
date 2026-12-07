// Üretimde __Host- öneki: çerez yalnızca HTTPS'te, bu alan adında ve "/" yolunda geçerli olur.
export const CEREZ = process.env.NODE_ENV === "production" ? "__Host-oturum" : "oturum";
