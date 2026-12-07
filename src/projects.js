// Edit file ini untuk menambah, menghapus, atau mengubah project.
// Gunakan production URL bila tersedia; fallback ke repository GitHub.
// `image` (opsional): screenshot statis di public/shots; tanpanya kartu memakai inisial `mark`.
// Jumlah project yang langsung tampil; sisanya masuk arsip.
export const VISIBLE_COUNT = 5

export const projects = [
  {
    name: '3ZA Digital',
    kind: { id: 'Platform Social Commerce', en: 'Social Commerce Platform' },
    year: '2026',
    description: {
      id: 'Platform social commerce dengan wallet, pembayaran, katalog layanan, dan operasional berbasis permission.',
      en: 'A social commerce platform with wallets, payments, service catalogs, and permission-based operations.'
    },
    productionUrl: 'https://digital.zzaz.tech/',
    image: '/shots/3za-digital.webp',
    repositoryUrl: 'https://github.com/zazhedho/3za-digital',
    palette: 'vermillion',
    mark: '3ZA',
    featured: true,
  },
  {
    name: 'Family Assistant',
    kind: { id: 'MCP Server & Bot WhatsApp', en: 'MCP Server & WhatsApp Bot' },
    year: '2026',
    description: {
      id: 'MCP server dan backend bot WhatsApp agar asisten AI bisa mencatat aktivitas keluarga di Space pribadi atau bersama, lalu mengirim pengingat lewat chat.',
      en: 'An MCP server and WhatsApp bot backend that lets an AI assistant log family activities in personal or shared Spaces and send reminders by chat.'
    },
    repositoryUrl: 'https://github.com/zazhedho/family-assistant',
    palette: 'cobalt',
    mark: 'FA',
  },
  {
    name: 'Yourz Gift',
    kind: { id: 'Digital Commerce', en: 'Digital Commerce' },
    year: '2026',
    description: {
      id: 'Pengalaman memilih hadiah yang terasa personal, tenang, dan tidak transaksional.',
      en: 'A gift-picking experience that feels personal, calm, and non-transactional.'
    },
    productionUrl: 'https://gift.imyourz.com/',
    image: '/shots/yourz-gift.webp',
    repositoryUrl: 'https://github.com/zazhedho/yourz-gift',
    palette: 'citron',
    mark: 'YG',
  },
  {
    name: 'Format Forge',
    kind: { id: 'Developer Tools', en: 'Developer Tools' },
    year: '2026',
    description: {
      id: 'Tool lokal untuk memformat JSON dan data terstruktur dengan cepat.',
      en: 'A local-first tool for formatting JSON and structured data quickly.'
    },
    productionUrl: 'https://jsonformatter.imyourz.com',
    image: '/shots/format-forge.webp',
    repositoryUrl: 'https://github.com/zazhedho/format-forge',
    palette: 'cobalt',
    mark: 'FF',
  },
  {
    name: 'Yourz Itinerary',
    kind: { id: 'Perencana Perjalanan', en: 'Travel Planner' },
    year: '2026',
    description: {
      id: 'Ruang kerja untuk menyusun rencana perjalanan tanpa spreadsheet yang berantakan.',
      en: 'A workspace to organize travel plans without messy spreadsheets.'
    },
    productionUrl: 'https://yourz-itinerary.vercel.app/',
    image: '/shots/yourz-itinerary.webp',
    repositoryUrl: 'https://github.com/zazhedho/yourz-itinerary',
    palette: 'cobalt',
    mark: 'YI',
  },
  {
    name: 'Location Service',
    kind: { id: 'Public API & Explorer', en: 'Public API & Explorer' },
    year: '2026',
    description: {
      id: 'API wilayah Indonesia yang rapi, cepat, dan mudah dijelajahi langsung dari browser.',
      en: 'A neat, fast, and easy-to-explore Indonesian region API straight from your browser.'
    },
    productionUrl: 'https://indonesia.imyourz.com/',
    image: '/shots/location-service.webp',
    repositoryUrl: 'https://github.com/zazhedho/location-service',
    palette: 'citron',
    mark: 'LOC',
  },
  {
    name: 'Songket Dashboard',
    kind: { id: 'Dashboard Data', en: 'Data Dashboard' },
    year: '2026',
    description: {
      id: 'Dashboard untuk menyajikan data Songket secara ringkas, terstruktur, dan mudah dipantau.',
      en: 'A dashboard that presents Songket data in a concise, structured, and monitorable format.'
    },
    productionUrl: 'https://songketdashboard.com/',
    image: '/shots/songket.webp',
    repositoryUrl: 'https://github.com/zazhedho/service-songket',
    palette: 'cobalt',
    mark: 'SD',
  },
  {
    name: 'Anniversary Site',
    kind: { id: 'Pengalaman Interaktif', en: 'Interactive Experience' },
    year: '2026',
    description: {
      id: 'Pengalaman digital personal untuk merayakan momen anniversary melalui cerita dan interaksi.',
      en: 'A personal digital experience celebrating an anniversary through storytelling and interaction.'
    },
    productionUrl: 'https://zaiduszh.tech/',
    image: '/shots/anniversary.webp',
    repositoryUrl: 'https://github.com/zazhedho/anniversary-site',
    palette: 'vermillion',
    mark: 'ANV',
  },
  {
    name: 'Safety Riding',
    kind: { id: 'Platform Operasional', en: 'Operations Platform' },
    year: '2025',
    description: {
      id: 'Sistem operasional pelatihan berkendara dengan alur kerja yang jelas untuk setiap peran.',
      en: 'A riding training operational system with clear workflows for every role.'
    },
    repositoryUrl: 'https://github.com/zazhedho/safety-riding',
    palette: 'lavender',
    mark: 'SR',
  },
  {
    name: 'Vendor Management System',
    kind: { id: 'Sistem Operasional', en: 'Operations System' },
    year: '2026',
    description: {
      id: 'Sistem terpusat untuk mengelola vendor, akses pengguna, dan proses operasional perusahaan.',
      en: 'A centralized system for managing vendors, user access, and company operations.'
    },
    productionUrl: 'https://vms-astrantb.online/',
    image: '/shots/vms.webp',
    repositoryUrl: 'https://github.com/zazhedho/vendor-management-system',
    palette: 'lavender',
    mark: 'VMS',
  },
  {
    name: 'Kota Siaga',
    kind: { id: 'Civic Data Backend', en: 'Civic Data Backend' },
    year: '2026',
    description: {
      id: 'Backend untuk lokasi, cuaca, peringatan, gempa, dan pencarian fasilitas kesehatan.',
      en: 'A backend for locations, weather, warnings, earthquakes, and health-facility search.'
    },
    repositoryUrl: 'https://github.com/zazhedho/kota-siaga',
    palette: 'lavender',
    mark: 'KS',
  },
  {
    name: 'zegrow',
    kind: { id: 'Pelacak Tumbuh Kembang', en: 'Child Growth Tracker' },
    year: '2026',
    description: {
      id: 'Catatan tumbuh kembang anak yang dikelola bersama oleh kedua orang tua.',
      en: "A child's growth and development log that both parents maintain together."
    },
    productionUrl: 'https://zegrow.imyourz.com/',
    image: '/shots/zegrow.webp',
    repositoryUrl: 'https://github.com/zazhedho/growth-tracker',
    palette: 'vermillion',
    mark: 'ZG',
  },
]
