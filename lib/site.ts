export const SITE_URL = "https://evacuator-4you.md";
export const SITE_NAME = "Evacuator 4You";

export const PHONE_E164 = "+37360551000";
export const PHONE_LOCAL = "060 55 1000";

export const links = {
  tel: `tel:${PHONE_E164}`,
  viber: `viber://chat?number=${encodeURIComponent(PHONE_E164)}`,
  whatsapp: `https://wa.me/${PHONE_E164.slice(1)}`,
  facebook: "https://www.facebook.com/profile.php?id=61582050736921",
};

// Social preview for every page. app/opengraph-image.jpg sits outside the [lang] layout, so Next does not attach it on its own;
// each page's openGraph lists it explicitly.
export const OG_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Evacuatorul 4You noaptea în Chișinău, cu o mașină pe platformă — tractări auto 24/7, 060 55 1000",
};
