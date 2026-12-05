# Birim Bulut — Instagram Reels Tanıtım Videosu

30 saniyelik, 1080×1920 (9:16), 30 FPS (900 kare) tanıtım videosu. Saf **HTML5 Canvas + Web Audio API** ile yazıldı: kütüphane yok, kurulum yok.

| Dosya | Ne işe yarar |
|---|---|
| `birim-bulut-reels.mp4` | Hazır video (H.264 + AAC, müzik ve efektler gömülü) — doğrudan Reels'e yüklenebilir |
| `birim-bulut-reels.html` | Videonun kaynağı. Tarayıcıda açın: sesli önizleme, kare kare gezinme, video olarak kaydetme, WAV indirme, kapak PNG'si |
| `render.cjs` | HTML'den kare-kusursuz MP4 üretir (Playwright + ffmpeg) |
| `VOICEOVER.md` | Sahnelere saniyesi saniyesine oturan Türkçe dış ses metni + ElevenLabs/CapCut ipuçları |
| `altyazi.srt` | Ek altyazı dosyası (altyazılar videoya zaten gömülü) |

## Sahne akışı
| Zaman | Sahne |
|---|---|
| 00:00–00:04 | Kaos (fişler, sipariş tabletleri, uyarılar) → logo patlaması |
| 00:04–00:10 | POS: barkod lazeri + BEEP, sepete ekleme, terazi gramajı, kartla ödeme |
| 00:10–00:16 | Masa planı → garson siparişi → KDS'e düşen fiş → hesap bölme |
| 00:16–00:22 | 4 yemek platformundan siparişler tek ekranda → Yeni Nesil ÖKC'ye aktarım + mali fiş |
| 00:22–00:26 | Telefonda canlı ciro grafiği, stok uyarısı, cari/veresiye |
| 00:26–00:30 | Logo, "Ücretsiz Demo & Kurulum" rozeti, web adresi |

## Düzenleme
- Web adresi ve slogan: `birim-bulut-reels.html` içindeki `CONFIG` (şu an `www.birimbulut.com`, **gerçek adresinizle değiştirin**).
- Altyazı metinleri ve vurgulu kelimeler: `SCENES` dizisi (`sub`, `kw`).
- Müzik/efekt zamanlaması: `buildEvents()`. Müzik 120 BPM, her sahne geçişi tam ölçü başına denk gelir.

## Yeniden MP4 üretmek
```bash
npm i playwright && npx playwright install chromium   # bir kez
node render.cjs birim-bulut-reels.mp4                  # ffmpeg gerekir
```
Kurulum istemiyorsanız HTML'yi Chrome/Edge'de açıp **"Video Olarak Kaydet"** düğmesine basın. Video gerçek zamanlı kaydedilir; tarayıcı destekliyorsa MP4, değilse WebM olarak iner.

> Platform ve yazarkasa markaları yalnızca düz metin etiketleri olarak geçer, resmi logolar kullanılmadı. Logoları kullanmak isterseniz ilgili markaların izin ve kurallarını kontrol edin.
