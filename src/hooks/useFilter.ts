import { useState, useEffect } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';

export function useFilter(basePath?: string) {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const pathSegments = location.pathname.split('/').filter(Boolean);
  const slug = pathSegments[pathSegments.length - 1] ?? '';

  const [activeCategory, setActiveCategory] = useState<string>('all');

  useEffect(() => {
    const categorySlug = searchParams.get('category_slug');
    setActiveCategory(categorySlug || 'all');
  }, [searchParams]);

  const handleCategoryClick = (categorySlug: string | 'all') => {
    const params = new URLSearchParams(searchParams);

    if (categorySlug === 'all') {
      params.delete('category_slug');
    } else {
      const cleanSlug = categorySlug.replace(/^\//, '');
      params.set('category_slug', cleanSlug);
    }

    const base = basePath ?? slug; // or use location.pathname to keep current path
    const query = params.toString();
    const target = query ? `${base}?${query}` : base;

    navigate(target);
  };

  const isActive = (categorySlug: string) => activeCategory === categorySlug;

  return { activeCategory, handleCategoryClick, isActive };
}
