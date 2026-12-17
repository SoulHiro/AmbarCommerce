import { access } from 'node:fs/promises'
import { join } from 'node:path'

import { and, inArray, isNull } from 'drizzle-orm'

import { COLLECTION_PRODUCTS } from '../data/collection-products'
import { COLLECTIONS } from '../data/collections'
import { db } from '.'
import { categoryTable, productTable, productVariantTable } from './schema'

// Slugs gravados pelo seed anterior, incluindo a grafia histórica sem acentos.
const LEGACY_PRODUCT_SLUGS = [
  'bermuda-premier',
  'bon-curvo',
  'bon-nocta',
  'cala-brooklin',
  'cala-jordan',
  'cala-knit',
  'cala-nike-club',
  'camiseta-acg',
  'camiseta-active',
  'camiseta-nature',
  'camiseta-run',
  'corta-vento',
  'jaqueta-nike-club',
  'jaqueta-style',
  'jaqueta-windrunner',
  'meia-alta',
  'mochila',
  'shorts-active',
  'shorts-challenger',
  'shorts-core',
  'tnis-nike-air-force',
  'tnis-nike-dunk-low',
  'tnis-nike-panda',
  'tnis-nike-vomero',
]

async function seedCollection() {
  const productImages = COLLECTION_PRODUCTS.map(
    ({ slug }) => `/images/colecao/produtos/${slug}.webp`
  )
  await Promise.all(
    [...productImages, ...COLLECTIONS.map(({ image }) => image)].map((image) =>
      access(join(process.cwd(), 'public', image))
    )
  )

  return db.transaction(async (tx) => {
    const categories = await tx
      .insert(categoryTable)
      .values(COLLECTIONS.map(({ name, slug }) => ({ name, slug })))
      .onConflictDoNothing({ target: categoryTable.slug })
      .returning({ id: categoryTable.id })

    const categoryRows = await tx.query.categoryTable.findMany({
      where: inArray(
        categoryTable.slug,
        COLLECTIONS.map(({ slug }) => slug)
      ),
      columns: { id: true, slug: true },
    })
    const categoryIds = new Map(categoryRows.map(({ slug, id }) => [slug, id]))
    let variantCount = 0

    for (const [index, item] of COLLECTION_PRODUCTS.entries()) {
      const categoryId = categoryIds.get(item.category)
      if (!categoryId) throw new Error(`Categoria ausente: ${item.category}`)

      const product = {
        categoryId,
        gender: item.gender,
        name: item.name,
        description: item.description,
        slug: item.slug,
        archivedAt: null,
      }
      const [{ id: productId }] = await tx
        .insert(productTable)
        .values(product)
        .onConflictDoUpdate({ target: productTable.slug, set: product })
        .returning({ id: productTable.id })

      const sizes = item.sizes.length ? item.sizes : [null]
      for (const size of sizes) {
        const variant = {
          productId,
          slug: size ? `${item.slug}-${size.toLowerCase()}` : item.slug,
          name: size ? `${item.color} — ${size}` : item.color,
          color: item.color,
          size,
          priceInCents: item.priceInCents,
          imageUrl: productImages[index],
        }
        await tx
          .insert(productVariantTable)
          .values(variant)
          .onConflictDoUpdate({
            target: productVariantTable.slug,
            set: variant,
          })
        variantCount++
      }
    }

    const archived = await tx
      .update(productTable)
      .set({ archivedAt: new Date() })
      .where(
        and(
          isNull(productTable.archivedAt),
          inArray(productTable.slug, LEGACY_PRODUCT_SLUGS)
        )
      )
      .returning({ id: productTable.id })

    return {
      categoriasCriadas: categories.length,
      produtosDaColecao: COLLECTION_PRODUCTS.length,
      variantesDaColecao: variantCount,
      produtosArquivados: archived.length,
    }
  })
}

seedCollection()
  .then(console.log)
  .catch((error: unknown) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(() => db.$client.end())
