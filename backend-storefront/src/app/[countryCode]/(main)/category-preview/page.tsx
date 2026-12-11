import { Metadata } from "next"
import { listCategories } from "@lib/data/categories"
import { visibleCategoriesFor } from "@lib/util/category-visibility"
import {
  VariantA,
  VariantB,
  VariantC,
  VariantD,
} from "@modules/home/components/category-variants"

// Temporary design-comparison page for the homepage category section.
// Not linked anywhere; delete once a design is picked.
export const metadata: Metadata = {
  title: "Category section preview",
  robots: { index: false, follow: false },
}

export default async function CategoryPreview() {
  const categories = visibleCategoriesFor(await listCategories(), "tiles").map(
    (c) => ({
      name: c.name,
      handle: c.handle,
      cover_image: c.metadata!.cover_image as string,
    })
  )

  const Label = ({ letter, text }: { letter: string; text: string }) => (
    <div className="bg-[var(--color-plum-deep)] text-white text-center py-3 font-semibold tracking-wide">
      Option {letter} — {text}
    </div>
  )

  return (
    <div className="font-outfit">
      <Label letter="A" text="Pastel gradient + white waves, white cards" />
      <VariantA categories={categories} />
      <Label letter="B" text="Polaroids on dotted paper" />
      <VariantB categories={categories} />
      <Label letter="C" text="Gem-cut gold frames, diamond facets background" />
      <VariantC categories={categories} />
      <Label letter="D" text="Pastel colour blocks" />
      <VariantD categories={categories} />
    </div>
  )
}
