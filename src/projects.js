// Edit file ini untuk menambah, menghapus, atau mengubah project.
// Gunakan production URL bila tersedia; fallback ke repository GitHub.
export const projects = [
  {
    number: '01',
    name: '3ZA Digital',
    kind: { id: 'Platform Social Commerce', en: 'Social Commerce Platform' },
    year: '2026',
    description: {
      id: 'Platform social commerce dengan wallet, pembayaran, katalog layanan, dan operasional berbasis permission.',
      en: 'A social commerce platform with wallets, payments, service catalogs, and permission-based operations.'
    },
    productionUrl: 'https://digital.zzaz.tech/',
    repositoryUrl: 'https://github.com/zazhedho/3za-digital',
    palette: 'vermillion',
    mark: '3ZA',
    featured: true,
  },
  {
    number: '02',
    name: 'Family Assistant',
    kind: { id: 'Asisten Keluarga', en: 'Family Assistant' },
    year: '2026',
    description: {
      id: 'Backend asisten privat dengan Space pribadi dan bersama, aktivitas, serta pengingat lewat WhatsApp.',
      en: 'A private assistant backend with personal and shared Spaces, activities, and WhatsApp reminders.'
    },
    repositoryUrl: 'https://github.com/zazhedho/family-assistant',
    palette: 'cobalt',
    mark: 'FA',
  },
  {
    number: '03',
    name: 'Yourz Gift',
    kind: { id: 'Digital Commerce', en: 'Digital Commerce' },
    year: '2026',
    description: {
      id: 'Pengalaman memilih hadiah yang terasa personal, tenang, dan tidak transaksional.',
      en: 'A gift-picking experience that feels personal, calm, and non-transactional.'
    },
    productionUrl: 'https://gift.imyourz.com/',
    repositoryUrl: 'https://github.com/zazhedho/yourz-gift',
    palette: 'citron',
    mark: 'YG',
  },
  {
    number: '04',
    name: 'Format Forge',
    kind: { id: 'Developer Tools', en: 'Developer Tools' },
    year: '2026',
    description: {
      id: 'Tool lokal untuk memformat JSON dan data terstruktur dengan cepat.',
      en: 'A local-first tool for formatting JSON and structured data quickly.'
    },
    productionUrl: 'https://jsonformatter.imyourz.com',
    repositoryUrl: 'https://github.com/zazhedho/format-forge',
    palette: 'cobalt',
    mark: 'FF',
  },
  {
    number: '05',
    name: 'Yourz Itinerary',
    kind: { id: 'Perencana Perjalanan', en: 'Travel Planner' },
    year: '2026',
    description: {
      id: 'Ruang kerja untuk menyusun rencana perjalanan tanpa spreadsheet yang berantakan.',
      en: 'A workspace to organize travel plans without messy spreadsheets.'
    },
    productionUrl: 'https://yourz-itinerary.vercel.app/',
    repositoryUrl: 'https://github.com/zazhedho/yourz-itinerary',
    palette: 'cobalt',
    mark: 'YI',
  },
  {
    number: '06',
    name: 'Location Service',
    kind: { id: 'Public API & Explorer', en: 'Public API & Explorer' },
    year: '2026',
    description: {
      id: 'API wilayah Indonesia yang rapi, cepat, dan mudah dijelajahi langsung dari browser.',
      en: 'A neat, fast, and easy-to-explore Indonesian region API straight from your browser.'
    },
    productionUrl: 'https://indonesia.imyourz.com/',
    repositoryUrl: 'https://github.com/zazhedho/location-service',
    palette: 'citron',
    mark: 'LOC',
  },
  {
    number: '07',
    name: 'Songket Dashboard',
    kind: { id: 'Dashboard Data', en: 'Data Dashboard' },
    year: '2026',
    description: {
      id: 'Dashboard untuk menyajikan data Songket secara ringkas, terstruktur, dan mudah dipantau.',
      en: 'A dashboard that presents Songket data in a concise, structured, and monitorable format.'
    },
    productionUrl: 'https://songketdashboard.com/',
    repositoryUrl: 'https://github.com/zazhedho/service-songket',
    palette: 'cobalt',
    mark: 'SD',
  },
  {
    number: '08',
    name: 'Anniversary Site',
    kind: { id: 'Pengalaman Interaktif', en: 'Interactive Experience' },
    year: '2026',
    description: {
      id: 'Pengalaman digital personal untuk merayakan momen anniversary melalui cerita dan interaksi.',
      en: 'A personal digital experience celebrating an anniversary through storytelling and interaction.'
    },
    productionUrl: 'https://zaiduszh.tech/',
    repositoryUrl: 'https://github.com/zazhedho/anniversary-site',
    palette: 'vermillion',
    mark: 'ANV',
  },
  {
    number: '09',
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
    number: '10',
    name: 'Vendor Management System',
    kind: { id: 'Sistem Operasional', en: 'Operations System' },
    year: '2026',
    description: {
      id: 'Sistem terpusat untuk mengelola vendor, akses pengguna, dan proses operasional perusahaan.',
      en: 'A centralized system for managing vendors, user access, and company operations.'
    },
    productionUrl: 'https://vms-astrantb.online/',
    repositoryUrl: 'https://github.com/zazhedho/vendor-management-system',
    palette: 'lavender',
    mark: 'VMS',
  },
  {
    number: '11',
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
    number: '12',
    name: 'Growth Tracker',
    kind: { id: 'Pelacak Tumbuh Kembang', en: 'Child Growth Tracker' },
    year: '2026',
    description: {
      id: 'Catatan tumbuh kembang anak yang dikelola bersama oleh kedua orang tua.',
      en: "A child's growth and development log that both parents maintain together."
    },
    repositoryUrl: 'https://github.com/zazhedho/growth-tracker',
    palette: 'vermillion',
    mark: 'GT',
  },
]
