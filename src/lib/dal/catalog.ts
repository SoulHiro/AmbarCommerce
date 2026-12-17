import 'server-only'

import { and, asc, inArray, isNull } from 'drizzle-orm'

import { COLLECTION_PRODUCTS } from '@/data/collection-products'
import { db, productTable } from '@/db'

export const activeProduct = isNull(productTable.archivedAt)

export async function getHomeCollections() {
  const products = await db.query.productTable.findMany({
    where: and(
      activeProduct,
      inArray(
        productTable.slug,
        COLLECTION_PRODUCTS.map(({ slug }) => slug)
      )
    ),
    with: { variants: true },
  })
  const bySlug = new Map(products.map((product) => [product.slug, product]))

  const season = []
  const vacations = []
  for (const { slug, category } of COLLECTION_PRODUCTS) {
    const product = bySlug.get(slug)
    if (!product) continue
    if (category === 'ferias') vacations.push(product)
    else season.push(product)
  }

  return { season, vacations }
}

export function getCatalogProducts() {
  return db.query.productTable.findMany({
    where: activeProduct,
    orderBy: asc(productTable.name),
    with: { variants: true },
  })
}
