import { Metadata } from "next"

import HeroV2 from "@modules/home/components/v2/hero"
import { fromCms } from "@modules/home/components/v2/hero-data"
import Marquee from "@modules/home/components/v2/marquee"
import CategoriesV2 from "@modules/home/components/v2/categories"
import NewArrivalsV2 from "@modules/home/components/v2/new-arrivals"
import EditsV2 from "@modules/home/components/v2/edits"
import PromiseV2 from "@modules/home/components/v2/promise"
import GiftForV2 from "@modules/home/components/v2/gift-for"
import ShopForV2 from "@modules/home/components/v2/shop-for"
import OccasionsV2 from "@modules/home/components/v2/occasions"
import StoryV2 from "@modules/home/components/v2/story"
import ReviewsV2 from "@modules/home/components/v2/reviews"
import VisitV2 from "@modules/home/components/v2/visit"
import MobileBottomNav from "@modules/home/components/mobile-bottom-nav"
import Reveal from "@modules/home/components/reveal"
import { listProducts } from "@lib/data/products"
import { listCategories } from "@lib/data/categories"
import { visibleCategoriesFor } from "@lib/util/category-visibility"
import { getRegion } from "@lib/data/regions"
import {
  getPromoBanners,
  getExperienceFeatures,
  getReviewSource,
  getReviews,
  getDynamicReviews,
  getHeroSlides,
} from "@lib/data/cms"
import { BRAND } from "@lib/constants.brand"

export const metadata: Metadata = {
  title: BRAND.meta.title,
  description: BRAND.description,
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params
  const { countryCode } = params

  const [
    region,
    categories,
    featuredProductsData,
    promoBanners,
    experienceFeatures,
    reviewSource,
    heroRows,
  ] = await Promise.all([
    getRegion(countryCode),
    listCategories(),
    // Newest first — the carousel is labelled "New Arrivals".
    listProducts({
      countryCode,
      queryParams: { limit: 13, order: "-created_at" },
    }),
    getPromoBanners(),
    getExperienceFeatures(),
    getReviewSource(),
    // Editable in CMS Admin → Homepage → Hero Slides. Falls back to the
    // built-in slides when none are active (or the CMS is unreachable).
    getHeroSlides(),
  ])

  const reviews =
    reviewSource === "dynamic" ? await getDynamicReviews() : await getReviews()

  // "Shop by Category" is a curated homepage module, not a full index. Which
  // categories appear is per-category admin config — see lib/util/category-
  // visibility. The `tiles` surface additionally requires a cover image, so an
  // imageless category can't render a grey placeholder card here.
  const topLevelCategories = visibleCategoriesFor(categories, "tiles").map(
    (c) => ({
      name: c.name,
      handle: c.handle,
      cover_image: c.metadata!.cover_image as string,
    })
  )

  // The ₹1 live-smoke-test product is published (the weekly e2e run needs to
  // buy it) and, being the newest, would otherwise lead "New Arrivals".
  const featuredProducts = (featuredProductsData?.response?.products || [])
    .filter((p) => !p.metadata?.is_automation_test_product)
    .slice(0, 12)

  if (!region) {
    return null
  }

  // Editorial redesign (v2). The previous section components are still in
  // modules/home/components if any are wanted back.
  return (
    <div className="font-outfit bg-[var(--color-bg-primary)]">
      <HeroV2 slides={fromCms(heroRows)} />
      <Marquee features={experienceFeatures} />
      {/* What → new → who → when → trust (promise, reviews) → brand → edits */}
      <Reveal>
        <CategoriesV2 categories={topLevelCategories} />
      </Reveal>
      <Reveal>
        <NewArrivalsV2 products={featuredProducts} />
      </Reveal>
      <Reveal>
        <ShopForV2 countryCode={countryCode} />
      </Reveal>
      <Reveal>
        <GiftForV2 countryCode={countryCode} />
      </Reveal>
      <Reveal>
        <OccasionsV2 />
      </Reveal>
      <PromiseV2 />
      <Reveal>
        <ReviewsV2 reviews={reviews} />
      </Reveal>
      <Reveal>
        <StoryV2 />
      </Reveal>
      <Reveal>
        <EditsV2 banners={promoBanners} />
      </Reveal>
      <VisitV2 />
      <MobileBottomNav />
    </div>
  )
}
