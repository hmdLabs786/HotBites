import { useEffect } from 'react';

/**
 * Custom React hook to dynamically update document.title and meta description per route.
 * @param {string} title - Page title prefix
 * @param {string} description - Optional meta description
 */
export const usePageTitle = (title, description = null) => {
  useEffect(() => {
    const baseTitle = 'Hot Bites — Nazimabad No. 5, Karachi';
    const finalTitle = title
      ? title.includes('Hot Bites') ? title : `${title} | Hot Bites Karachi`
      : 'Hot Bites | Spice Up Your Bites — Nazimabad No. 5, Karachi';

    document.title = finalTitle;

    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);
    }
  }, [title, description]);
};

export default usePageTitle;
