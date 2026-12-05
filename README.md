# Engelsiz Rota

Engelsiz Rota, React ve saf CSS ile geliştirilmiş bir kafe rehberidir.

## Projenin amacı

Engelsiz Rota, engelli bireylerin bir kafeye gitmeden önce o mekanın kendi ihtiyaçlarına uygun olup olmadığını değerlendirebilmesini amaçlar. Arkadaşlarıyla buluşacak bir kişi girişte rampa olup olmadığını, tuvalete basamaksız ulaşılıp ulaşılamadığını veya kafenin hangi saatlerde daha sakin olduğunu aynı rehberden inceleyebilir. Böylece buluşma yerini seçerken kendisi için önemli olan ayrıntıları önceden hesaba katabilir.

Rehberde her özellik ayrı gösterilir. Örneğin, bir ziyaretçi girişte rampayı gördüyse bunu kayda ekleyebilir ve tuvalet hakkında bilgisi yoksa o alanı **Bilinmiyor** olarak bırakabilir.

Örnek kafeler ve fotoğraflar eğitim amaçlıdır. Başlangıç verileri Kayseri çevresinden esinlenilerek hazırlanmıştır. Yeni kayıtlar her il ve ilçe için eklenebilir.

## Çalıştırma

Node.js 22.12+ ile bu proje klasöründe çalıştırın.

```sh
npm ci
npm run dev
```

## Rehberi kullanma

1. **Mekan ekle** düğmesiyle kafe adını, ili, ilçeyi ve açık adresi girin.
2. Her erişilebilirlik özelliği için **Var**, **Yok** veya **Bilinmiyor** seçin. Sakin saatlerin aralığını veya rampanın konumunu ek nota yazabilirsiniz.
3. **Mekanı kaydet** düğmesiyle kaydı listeye ekleyin. Ad veya konuma göre arayın ve birden çok erişilebilirlik filtresini birlikte uygulayın.
4. **Mekan detayları** üzerinden özellikleri inceleyin. **Düzenle** ile güncelleyin veya **Mekanı sil** ile silme onayını açın.
5. Karttaki ayraç simgesiyle bir kafeyi kişisel listenize ekleyin. **Kaydedilenler** üzerinden listeye dönün.

Kafe kayıtları ve favoriler tarayıcının localStorage alanında saklanır. Sayfa yenilendiğinde korunur. Her tarayıcı kendi kayıtlarını tutar.

## Ekran görüntüsü

![Kafe rehberinin ana sayfasında konum araması, erişilebilirlik filtreleri ve üç örnek kafe kartı](docs/rehber.png)

## Yayın ve teslim

Üretim sürümünü hazırlamak için `npm run build` çalıştırın. Çıktı klasörü `dist` olur. Bu klasör statik web yayınına hazırdır. Netlify üzerinden kaynak depodan derleme yapılacaksa derleme komutu `npm run build`, yayın klasörü `dist` olmalıdır.

Yönergedeki teslim için projeyi herkese açık bir GitHub deposuna yükleyin. GitHub bağlantısını teslim formuna ekleyin ve canlı uygulama bağlantısını teslim sırasında paylaşın.
