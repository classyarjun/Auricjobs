export const NOINDEX_METADATA = {
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
};

export const serializeJsonLd = (value) => JSON.stringify(value).replace(/</g, '\\u003c');
