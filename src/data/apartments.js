const unsplash = (id, w = 800, h) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}${
    h ? `&h=${h}` : ''
  }&q=80`

export const APARTMENTS = [
  {
    slug: 'griya-senja-residence',
    name: 'Griya Senja Residence',
    location: 'Jakarta Selatan',
    price: 4500000,
    rating: 4.9,
    beds: 2,
    baths: 1,
    area: 45,
    tag: 'Terpopuler',
    image: unsplash('photo-1600585154340-be6161a56a0c', 800, 600),
  },
  {
    slug: 'kayu-manis-apartment',
    name: 'Kayu Manis Apartment',
    location: 'Bandung',
    price: 3200000,
    rating: 4.7,
    beds: 1,
    baths: 1,
    area: 32,
    tag: 'Baru',
    image: unsplash('photo-1493809842364-78817add7ffb', 800, 600),
  },
  {
    slug: 'the-emerald-suites',
    name: 'The Emerald Suites',
    location: 'Surabaya',
    price: 5100000,
    rating: 4.8,
    beds: 3,
    baths: 2,
    area: 68,
    tag: 'Mewah',
    image: unsplash('photo-1600607687939-ce8a6c25118c', 800, 600),
  },
  {
    slug: 'taman-langit-residence',
    name: 'Taman Langit Residence',
    location: 'Yogyakarta',
    price: 2800000,
    rating: 4.6,
    beds: 1,
    baths: 1,
    area: 30,
    tag: 'Hemat',
    image: unsplash('photo-1600121848594-d8644e57abab', 800, 600),
  },
  {
    slug: 'senayan-park-view',
    name: 'Senayan Park View',
    location: 'Jakarta Pusat',
    price: 6200000,
    rating: 4.9,
    beds: 2,
    baths: 2,
    area: 55,
    tag: 'Terpopuler',
    image: unsplash('photo-1600566753086-00f18fb6b3ea', 800, 600),
  },
  {
    slug: 'bukit-hijau-apartment',
    name: 'Bukit Hijau Apartment',
    location: 'Bogor',
    price: 2400000,
    rating: 4.5,
    beds: 1,
    baths: 1,
    area: 28,
    tag: 'Hemat',
    image: unsplash('photo-1522708323590-d24dbb6b0267', 800, 600),
  },
  {
    slug: 'menteng-residence-tower',
    name: 'Menteng Residence Tower',
    location: 'Jakarta Pusat',
    price: 7300000,
    rating: 5.0,
    beds: 3,
    baths: 2,
    area: 72,
    tag: 'Mewah',
    image: unsplash('photo-1512918728675-ed5a9ecdebfd', 800, 600),
  },
  {
    slug: 'pesona-riverside',
    name: 'Pesona Riverside',
    location: 'Semarang',
    price: 3000000,
    rating: 4.6,
    beds: 2,
    baths: 1,
    area: 42,
    tag: 'Baru',
    image: unsplash('photo-1583847268964-b28dc8f51f92', 800, 600),
  },
  {
    slug: 'kebayoran-city-loft',
    name: 'Kebayoran City Loft',
    location: 'Jakarta Selatan',
    price: 5800000,
    rating: 4.8,
    beds: 2,
    baths: 2,
    area: 50,
    tag: 'Terpopuler',
    image: unsplash('photo-1615873968403-89e068629265', 800, 600),
  },
]

export function getApartmentBySlug(slug) {
  return APARTMENTS.find((apartment) => apartment.slug === slug)
}

export function formatRupiah(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
}
