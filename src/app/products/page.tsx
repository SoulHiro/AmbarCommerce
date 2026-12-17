import { getWishlistIds } from '@/actions/get-wishlist-ids'
import { Footer } from '@/components/common/footer'
import Header from '@/components/common/header'
import { PageContainer } from '@/components/common/page-container'
import { Pagination } from '@/components/common/pagination'
import { ProductItem } from '@/components/common/products-item'
import { paginate } from '@/helpers/pagination'
import { getCatalogProducts } from '@/lib/dal/catalog'

export const metadata = { title: 'Coleção — Âmbar' }

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const [products, wishlistIds, params] = await Promise.all([
    getCatalogProducts(),
    getWishlistIds(),
    searchParams,
  ])
  const page = Number(params.page)
  const { items, currentPage, totalPages } = paginate(
    products,
    Number.isInteger(page) ? page : 1
  )

  return (
    <>
      <Header />
      <main>
        <PageContainer className="space-y-8 py-12">
          <h1 className="font-heading text-2xl font-semibold">
            A coleção Âmbar
          </h1>
          {items.length ? (
            <>
              <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4">
                {items.map((product) => (
                  <ProductItem
                    key={product.id}
                    product={product}
                    isFavorited={wishlistIds.includes(product.id)}
                  />
                ))}
              </div>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                searchParams={params}
              />
            </>
          ) : (
            <p className="text-muted-foreground text-sm">
              Nenhuma peça disponível.
            </p>
          )}
        </PageContainer>
      </main>
      <Footer />
    </>
  )
}
