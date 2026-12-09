import { CategoryCard } from './CategoryCard';
import { categories } from '@/data/categories';
import { products } from '@/data/products';

export function CategoryGrid() {
  return (
    <section aria-labelledby="categories-title" className="bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-12 lg:py-16">
        <header className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="font-sans text-caption font-semibold uppercase tracking-[0.18em] text-accent">
              Explorar
            </p>
            <h2
              id="categories-title"
              className="mt-2 font-display text-display-md text-text"
            >
              Categorías
            </h2>
          </div>
        </header>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {categories.map((category) => {
            const count = products.filter(
              (p) => p.category === category.id,
            ).length;

            return (
              <li key={category.id}>
                <CategoryCard category={category} count={count} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
