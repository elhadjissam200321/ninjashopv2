import { products, categories } from '@/data';
import CategoryClient from './CategoryClient';

interface Props {
  slug: string;
}

export default function CategoryContent({ slug }: Props) {
  const category = categories.find((c) => c.slug === slug);
  const categoryProducts = products.filter((p) => p.category === slug);

  return (
    <CategoryClient 
      slug={slug}
      category={category}
      products={categoryProducts}
    />
  );
}
