import { COLLECTION_PRODUCTS } from './collection-products'
import { COLLECTIONS } from './collections'

interface NavLink {
  label: string
  href: string
}

interface NavColumn {
  title: string
  items: NavLink[]
}

export interface NavCategory extends NavLink {
  columns: NavColumn[]
  spotlight: { image: string; title: string }
}

const spotlightTitles = {
  novidades: 'Bolsa Sela',
  ferias: 'Linho para dias de sol',
  outono: 'Lã, couro e cognac',
  basicos: 'Tricô para todo dia',
} satisfies Record<(typeof COLLECTIONS)[number]['slug'], string>

export const NAV_CATEGORIES: NavCategory[] = COLLECTIONS.map(
  ({ slug, name, image }) => ({
    label: name,
    href: `/category/${slug}`,
    columns: [
      {
        title: 'Peças da coleção',
        items: COLLECTION_PRODUCTS.filter(
          (product) => product.category === slug
        ).map((product) => ({
          label: product.name,
          href: `/products/${product.slug}`,
        })),
      },
      {
        title: 'Outras coleções',
        items: COLLECTIONS.filter((collection) => collection.slug !== slug).map(
          (collection) => ({
            label: collection.name,
            href: `/category/${collection.slug}`,
          })
        ),
      },
    ],
    spotlight: { image, title: spotlightTitles[slug] },
  })
)

export const GENDER_LINKS = [
  { label: 'Mulher', href: '/gender/feminino' },
  { label: 'Homem', href: '/gender/masculino' },
  { label: 'Todos', href: '/products' },
]
