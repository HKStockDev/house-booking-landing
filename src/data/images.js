// Centralized Unsplash imagery used across the landing page.
// Using a helper keeps query params (sizing/format) consistent everywhere.
const unsplash = (id, w = 800, h) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}${
    h ? `&h=${h}` : ''
  }&q=80`

export const IMAGES = {
  heroBedroom: unsplash('photo-1616486338812-3dadae4b4ace', 1400, 1000),
  aboutLivingOrange: unsplash('photo-1615874959474-d609969a20ed', 500, 420),
  aboutLivingGallery: unsplash('photo-1600210492486-724fe5c67fb0', 500, 420),
  aboutLivingPlant: unsplash('photo-1616594039964-ae9021a400a0', 500, 420),
  serviceKitchen: unsplash('photo-1600585154340-be6161a56a0c', 500, 620),
  serviceStaircase: unsplash('photo-1600566753086-00f18fb6b3ea', 500, 620),
  whyUsLiving: unsplash('photo-1600607687939-ce8a6c25118c', 700, 560),
  galleryModernKitchen: unsplash('photo-1600121848594-d8644e57abab', 900, 620),
  galleryGalleryWall: unsplash('photo-1522708323590-d24dbb6b0267', 700, 620),
  galleryLivingBright: unsplash('photo-1493809842364-78817add7ffb', 700, 620),
  galleryBlueSofa: unsplash('photo-1583847268964-b28dc8f51f92', 700, 620),
  galleryShelfDecor: unsplash('photo-1615873968403-89e068629265', 700, 620),
  galleryDiningStairs: unsplash('photo-1502672260266-1c1ef2d93688', 700, 620),
  testimonialLiving: unsplash('photo-1560448204-e02f11c3d0e2', 700, 620),
  testimonialLiving2: unsplash('photo-1484154218962-a197022b5858', 700, 620),
  ctaBanner: unsplash('photo-1512918728675-ed5a9ecdebfd', 1600, 480),
  blogSofaMonstera: unsplash('photo-1522771739844-6a9f6d5f14af', 500, 340),
  blogPatio: unsplash('photo-1571508601891-ca5e7a713859', 500, 340),
  blogCurtains: unsplash('photo-1594026112284-02bb6f3352fe', 500, 340),
}

export const AVATARS = {
  johnDoe1: 'https://i.pravatar.cc/150?img=12',
  johnDoe2: 'https://i.pravatar.cc/150?img=52',
  najwa: 'https://i.pravatar.cc/150?img=32',
}
