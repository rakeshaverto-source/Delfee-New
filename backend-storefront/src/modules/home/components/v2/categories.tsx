import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type Category = { name: string; handle: string; cover_image: string }

/** Round category photos with the name below: every category visible at once. */
export default function CategoriesV2({
  categories,
}: {
  categories: Category[]
}) {
  if (!categories.length) return null

  return (
    <section className="bg-white py-14 small:py-20">
      <div className="page-container">
        <div className="mb-10 small:mb-12 text-center">
          <h2 className="font-display font-medium text-[2.25rem] small:text-[2.75rem] leading-none text-[var(--color-plum-deep)]">
            Shop by Category
          </h2>
          <div className="mx-auto mt-4 h-[2px] w-12 rounded-full bg-[var(--color-gold)]" />
        </div>

        <div className="grid grid-cols-3 small:grid-cols-6 gap-x-4 gap-y-8 small:gap-x-8">
          {categories.map((cat) => (
            <LocalizedClientLink
              key={cat.handle}
              href={`/categories/${cat.handle}`}
              className="group flex flex-col items-center text-center"
            >
              <div className="w-full max-w-[170px] aspect-square rounded-full p-1 ring-2 ring-transparent transition-all duration-300 group-hover:ring-[var(--color-gold)]">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-[var(--color-bg-secondary)] shadow-md">
                  <Image
                    src={cat.cover_image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 1024px) 33vw, 170px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
              <p className="mt-3 text-[0.875rem] small:text-[1rem] font-medium text-[var(--color-plum-deep)] transition-colors group-hover:text-[var(--color-gold-dark)]">
                {cat.name}
              </p>
            </LocalizedClientLink>
          ))}
        </div>

        <div className="mt-10 text-center">
          <LocalizedClientLink
            href="/store"
            className="inline-flex rounded-full border border-[var(--color-plum-deep)] px-8 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-plum-deep)] hover:bg-[var(--color-plum-deep)] hover:text-white transition-colors"
          >
            View All
          </LocalizedClientLink>
        </div>
      </div>
    </section>
  )
}
