import { getWishlistIds } from '@/actions/get-wishlist-ids'
import { CategoryGrid } from '@/components/common/category-grid'
import { EditorialBanner } from '@/components/common/editorial-banner'
import { Footer } from '@/components/common/footer'
import Header from '@/components/common/header'
import { PageContainer } from '@/components/common/page-container'
import { ProductList } from '@/components/common/products-list'
import { COLLECTIONS } from '@/data/collections'
import { getHomeCollections } from '@/lib/dal/catalog'

const categories = COLLECTIONS.map(({ slug, name, image }) => ({
  name,
  image,
  href: `/category/${slug}`,
}))

export default async function Home() {
  const [{ season, vacations }, wishlistIds] = await Promise.all([
    getHomeCollections(),
    getWishlistIds(),
  ])

  return (
    <>
      <Header />

      <main>
        <EditorialBanner
          image="/images/banner.webp"
          imageClassName="object-[85%_center] md:object-center"
          eyebrow="Coleção de outono"
          title="Curadoria para quem veste com intenção"
          headingLevel="h1"
          href="/products"
          linkLabel="Explorar a coleção"
          className="min-h-[600px] md:min-h-[720px]"
          priority
        />

        <PageContainer className="space-y-20 py-16">
          <section className="space-y-8">
            <h2 className="font-heading max-w-[260px] text-2xl leading-snug font-semibold">
              As peças que estamos amando esta temporada
            </h2>
            <ProductList
              products={season}
              seeAllHref="/products"
              wishlistIds={wishlistIds}
            />
          </section>
        </PageContainer>

        <EditorialBanner
          image="/images/colecao/editorial.webp"
          imageClassName="object-right md:object-center"
          eyebrow="Outono Âmbar"
          title="Lã, couro e tons de cognac"
          href="/category/outono"
          linkLabel="Ver peças de outono"
        />

        <PageContainer className="space-y-20 py-16">
          <ProductList
            title="Férias"
            products={vacations}
            seeAllHref="/category/ferias"
            wishlistIds={wishlistIds}
          />

          <CategoryGrid title="Em alta" categories={categories} />
        </PageContainer>
      </main>

      <Footer />
    </>
  )
}
