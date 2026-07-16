import { IMAGES } from './images.js'

export const BLOG_POSTS = [
  {
    slug: 'kamar-terbaik-kebanggaan-keluarga',
    image: IMAGES.blogSofaMonstera,
    tags: ['General', 'Modern'],
    title: 'Kamar Terbaik Kebanggaan Keluarga',
    excerpt: 'Pastinya keluarga pada pengen dong punya Rumah idaman yang bi..',
    author: 'Tim HOUSE',
    date: '12 Jan 2026',
    content: [
      'Pastinya keluarga pada pengen dong punya rumah idaman yang bisa jadi kebanggaan bersama. Memilih apartemen yang tepat bukan hanya soal lokasi, tapi juga soal kenyamanan ruang untuk seluruh anggota keluarga.',
      'Di HOUSE, kami memastikan setiap unit yang kami tawarkan sudah melalui proses kurasi ketat: mulai dari kualitas bangunan, sirkulasi udara, hingga tata ruang yang ramah anak dan lansia.',
      'Tak hanya itu, fasilitas pendukung seperti area bermain, ruang komunal, dan keamanan 24 jam menjadi pertimbangan utama kami sebelum sebuah apartemen masuk ke dalam daftar rekomendasi.',
      'Jadi, kalau Anda sedang mencari kamar terbaik yang bisa jadi kebanggaan keluarga, HOUSE siap membantu menemukan pilihan paling sesuai dengan kebutuhan dan anggaran Anda.',
    ],
  },
  {
    slug: '10-apartemen-paling-nyaman-di-indonesia',
    image: IMAGES.blogPatio,
    tags: ['Nyaman', 'Elegan'],
    title: '10 Apartemen Paling Nyaman Di Indonesia',
    excerpt: 'Indonesia adalah negara yang punya alam yang indah sekali di sel..',
    author: 'Tim HOUSE',
    date: '18 Jan 2026',
    content: [
      'Indonesia adalah negara yang punya alam yang indah sekali di setiap sudutnya. Tak heran jika semakin banyak apartemen yang dirancang untuk menyatu dengan pemandangan alam sekitarnya.',
      'Dalam daftar ini, kami merangkum sepuluh apartemen paling nyaman berdasarkan ulasan penghuni, kualitas fasilitas, dan desain interior yang modern namun tetap hangat.',
      'Setiap unit dipilih dengan mempertimbangkan pencahayaan alami, sirkulasi udara, serta kedekatan dengan pusat kota tanpa mengorbankan ketenangan.',
      'Semoga daftar ini membantu Anda menemukan apartemen impian yang benar-benar nyaman untuk ditinggali dalam jangka panjang.',
    ],
  },
  {
    slug: 'apartemen-terbaik-di-tengah-kota-jakarta',
    image: IMAGES.blogCurtains,
    tags: ['Sunyi', 'Adem'],
    title: 'Apartemen Terbaik Di Tengah Kota Jakarta',
    excerpt: 'Kamu tau dong kota jakarta itu tempatnya panas banget, kalau ka..',
    author: 'Tim HOUSE',
    date: '02 Feb 2026',
    content: [
      'Kamu tau dong kota Jakarta itu tempatnya panas banget, kalau kamu salah pilih hunian bisa-bisa aktivitas harianmu jadi kurang nyaman.',
      'Untungnya, ada beberapa apartemen di tengah kota yang dirancang khusus untuk tetap sejuk dan tenang meski berada di jantung ibu kota yang sibuk.',
      'Ventilasi silang, taman vertikal, dan material bangunan yang tepat menjadi kunci utama kenyamanan termal pada unit-unit ini.',
      'HOUSE merekomendasikan beberapa pilihan terbaik yang sudah terbukti nyaman dihuni sepanjang tahun, lengkap dengan akses mudah ke pusat perbelanjaan dan transportasi umum.',
    ],
  },
  {
    slug: 'tips-menata-apartemen-studio-mungil',
    image: IMAGES.aboutLivingGallery,
    tags: ['Tips', 'Studio'],
    title: 'Tips Menata Apartemen Studio Mungil',
    excerpt: 'Apartemen studio sering dianggap sempit, padahal dengan tata leta..',
    author: 'Tim HOUSE',
    date: '14 Feb 2026',
    content: [
      'Apartemen studio sering dianggap sempit, padahal dengan tata letak yang tepat, ruang mungil bisa terasa jauh lebih luas dan fungsional.',
      'Gunakan furnitur multifungsi seperti sofa bed atau meja lipat untuk memaksimalkan ruang gerak tanpa mengorbankan kenyamanan.',
      'Warna netral pada dinding dan pencahayaan yang cukup juga terbukti efektif membuat ruangan terasa lebih terang dan lapang.',
      'Dengan beberapa trik sederhana ini, apartemen studio Anda bisa tetap stylish sekaligus nyaman untuk ditinggali sehari-hari.',
    ],
  },
  {
    slug: 'panduan-memilih-apartemen-pertama-anda',
    image: IMAGES.galleryShelfDecor,
    tags: ['Panduan', 'Pemula'],
    title: 'Panduan Memilih Apartemen Pertama Anda',
    excerpt: 'Membeli atau menyewa apartemen pertama bisa terasa membingungka..',
    author: 'Tim HOUSE',
    date: '27 Feb 2026',
    content: [
      'Membeli atau menyewa apartemen pertama bisa terasa membingungkan, apalagi dengan banyaknya pilihan lokasi dan tipe unit yang tersedia.',
      'Mulailah dengan menentukan anggaran, lalu prioritaskan lokasi yang dekat dengan tempat kerja atau kampus untuk menghemat waktu dan biaya transportasi.',
      'Jangan lupa periksa reputasi pengelola gedung, biaya perawatan bulanan, serta fasilitas yang benar-benar Anda butuhkan.',
      'Dengan panduan ini, semoga proses pencarian apartemen pertama Anda menjadi lebih mudah dan terarah.',
    ],
  },
  {
    slug: 'apartemen-ramah-hewan-peliharaan',
    image: IMAGES.galleryDiningStairs,
    tags: ['Pet Friendly', 'Nyaman'],
    title: 'Apartemen Ramah Hewan Peliharaan',
    excerpt: 'Punya kucing atau anjing di rumah? Ini daftar apartemen yang men..',
    author: 'Tim HOUSE',
    date: '09 Mar 2026',
    content: [
      'Punya kucing atau anjing di rumah? Ini daftar apartemen yang mendukung gaya hidup pemilik hewan peliharaan tanpa aturan yang terlalu ketat.',
      'Beberapa gedung kini menyediakan taman khusus hewan, akses lift ramah hewan, dan lantai yang mudah dibersihkan dari bulu maupun kotoran.',
      'Pastikan Anda tetap mematuhi aturan komunitas terkait ukuran dan jenis hewan yang diperbolehkan sebelum memutuskan untuk pindah.',
      'Dengan hunian yang tepat, Anda dan hewan kesayangan bisa hidup berdampingan dengan nyaman di tengah kota.',
    ],
  },
]

export function getBlogPostBySlug(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug)
}
