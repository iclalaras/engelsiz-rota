export const features = [
  { key: 'level', label: 'Basamaksız giriş', icon: 'door' },
  { key: 'ramp', label: 'Giriş rampası', icon: 'ramp' },
  { key: 'wc', label: 'Tuvalete basamaksız erişim', icon: 'wc' },
  { key: 'quiet', label: 'Sakin saatler', icon: 'quiet' },
  { key: 'light', label: 'Loş ışık', icon: 'sun' },
  { key: 'rail', label: 'Tuvalette tutunma barı', icon: 'rail' }
];

export const states = { yes: 'Var', no: 'Yok', unknown: 'Bilinmiyor' };

export const samples = [
  { id: 'atolye', name: 'Talas Kahve Atölyesi', city: 'Kayseri', district: 'Talas', address: 'Bahçelievler Mahallesi', photo: 'kahve-atolyesi', sample: true,
    features: { ramp: 'yes', quiet: 'yes', rail: 'yes' }, note: 'Örnek kayıtta rampa yan girişte. Sakin saatler 09.00–12.00.' },
  { id: 'pencere', name: 'Pencere Kahve', city: 'Kayseri', district: 'Melikgazi', address: 'Köşk Mahallesi', photo: 'pencere', sample: true,
    features: { level: 'yes', wc: 'yes', light: 'yes', ramp: 'no' }, note: '' },
  { id: 'cadde', name: 'Cadde Kahvecisi', city: 'Kayseri', district: 'Talas', address: 'Mevlana Mahallesi', photo: 'cadde', sample: true,
    features: { ramp: 'yes', wc: 'yes', quiet: 'no' }, note: '' }
];

export function searchText(value) {
  return value.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ı', 'i');
}

export const storageKey = 'engelsiz-rota:rehber:v1';

export function readGuide() {
  const raw = localStorage.getItem(storageKey);
  if (raw === null) return { cafes: samples, saved: [] };
  const guide = JSON.parse(raw);
  if (!Array.isArray(guide?.cafes) || !Array.isArray(guide?.saved) ||
      !guide.cafes.every(cafe => cafe && ['id','name','city','district','address'].every(key => typeof cafe[key] === 'string') && cafe.features && typeof cafe.features === 'object')) {
    throw new Error('Kayıt biçimi okunamadı.');
  }
  return guide;
}
