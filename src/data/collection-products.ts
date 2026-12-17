import type { COLLECTIONS } from './collections'

type CollectionProduct = {
  slug: string
  name: string
  description: string
  category: (typeof COLLECTIONS)[number]['slug']
  gender: 'feminino' | 'masculino' | 'unissex'
  color: string
  sizes: readonly string[]
  priceInCents: number
}

export const COLLECTION_PRODUCTS = [
  {
    slug: 'trench-cedro',
    name: 'Trench Cedro',
    description:
      'Trench de sarja em cognac com lapelas amplas, cinto na cintura e comprimento abaixo do joelho.',
    category: 'outono',
    gender: 'feminino',
    color: 'Cognac',
    sizes: ['P', 'M', 'G'],
    priceInCents: 58900,
  },
  {
    slug: 'casaco-nogueira',
    name: 'Casaco Nogueira',
    description:
      'Sobretudo em lã mista escovada, com lapelas clássicas e fechamento frontal de dois botões.',
    category: 'outono',
    gender: 'masculino',
    color: 'Oliva Escuro',
    sizes: ['P', 'M', 'G', 'GG'],
    priceInCents: 74900,
  },
  {
    slug: 'bolsa-sela',
    name: 'Bolsa Sela',
    description:
      'Bolsa estruturada de couro liso em cognac, com alça de mão, aba envelope e fecho de metal envelhecido.',
    category: 'novidades',
    gender: 'unissex',
    color: 'Cognac',
    sizes: [],
    priceInCents: 42900,
  },
  {
    slug: 'trico-aveia',
    name: 'Tricô Aveia',
    description:
      'Suéter canelado em lã mista, com gola alta, punhos marcados e caimento reto.',
    category: 'basicos',
    gender: 'feminino',
    color: 'Aveia',
    sizes: ['P', 'M', 'G'],
    priceInCents: 27900,
  },
  {
    slug: 'camisa-duna',
    name: 'Camisa Duna',
    description:
      'Camisa de linho leve em tom areia, com gola clássica, manga longa e fechamento frontal.',
    category: 'ferias',
    gender: 'masculino',
    color: 'Areia',
    sizes: ['P', 'M', 'G', 'GG'],
    priceInCents: 24900,
  },
  {
    slug: 'calca-salina',
    name: 'Calça Salina',
    description:
      'Calça de alfaiataria em tom cru, com cintura alta, pregas frontais e perna reta.',
    category: 'ferias',
    gender: 'feminino',
    color: 'Cru',
    sizes: ['36', '38', '40', '42', '44'],
    priceInCents: 32900,
  },
  {
    slug: 'vestido-brisa',
    name: 'Vestido Brisa',
    description:
      'Vestido midi em linho misto terracota, com alças finas, decote quadrado e saia evasê.',
    category: 'ferias',
    gender: 'feminino',
    color: 'Terracota',
    sizes: ['P', 'M', 'G'],
    priceInCents: 36900,
  },
  {
    slug: 'bermuda-restinga',
    name: 'Bermuda Restinga',
    description:
      'Bermuda reta em linho misto verde-oliva, com pregas frontais e barra logo acima do joelho.',
    category: 'ferias',
    gender: 'masculino',
    color: 'Oliva',
    sizes: ['38', '40', '42', '44', '46'],
    priceInCents: 22900,
  },
] as const satisfies readonly CollectionProduct[]
