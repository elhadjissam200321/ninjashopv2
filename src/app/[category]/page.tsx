import { Suspense } from 'react';
import CategoryContent from './CategoryContent';

export default function CategoryPage({ params }: { params: { category: string } }) {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#CB1A1D] border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <CategoryContent slug={params.category} />
    </Suspense>
  );
}
