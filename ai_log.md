Bu dosyaya web projesi dersi boyunca hafta hafta yapay zekaya yazdığımız protnları 
ve bize verdiği cevapları ve bu cevaplardan nasıl faydalandığımızı not edeceğiz
16 ekim görevi
Ai a sorduğum soru: Ön lisans öğrencisiyim html css biliyorum hoca bize ödev olarak bir site oluşturmamızı istedi ama sitenin içeriği ne olsun bilmiyorum 
bana site içeriği önerir misin mesela bir sorun ve o sorunu çözmek için bir site
Verdiği cevap:Ön lisans web programcılığı seviyesine çok uygun, hem CSS/HTML yeteneklerini rahatça sergileyebileceğin hem de sunum yaparken hocanın "İşte bu fikir çok iyi!" diyeceği sorun-çözüm odaklı site konseptleri:

1. "Kampüs Eşya Paylaşım ve Takas Platformu"
Sorun: Üniversitelerde öğrencilerin dönem bitince çöpe attığı veya oda boşaltırken satamadığı eşyalar (ders notları, kettle, masa lambası, mini buzdolabı) var. Diğer yandan alt sınıflar da bunları pahalıya almaya çalışıyor.

Çözüm: Kampüs içi ücretsiz/ucuz eşya ve not paylaşım sitesi.

Sitede Olacak Sayfalar:

Ana Sayfa: Son eklenen eşyaların kart (card) tasarımları.

İlan Ekle Sayfası: Form elemanları (input, select, file upload).

Kategoriler: Notlar, Ev/Yurt Eşyaları, Kitaplar.

Detay Sayfası: Eşya görseli, durumu, iletişim bilgileri.

2. "Yerel Otobüs ve Dolmuş Saatleri Rehbenerim"
Sorun: Küçük/orta ölçekli şehirlerde veya kampüs hatlarında dolmuş saatleri sık sık değişir, durağa gidince saatlerce beklenir veya durağın durağan panosu yetersiz kalır.

Çözüm: Şehrin/kampüsün anlık ve güncel hat-saat rehberi.

Sitede Olacak Sayfalar:

Ana Sayfa: Hızlı hat arama kutusu ve popüler hatlar.

Hat Detay Sayfası: Hafta içi / Hafta sonu kalkış saatleri tablosu (table etiketleri için birebir).

Durak Haritası / Bilgi: Durak konumları ve güzergah listesi.

Duyurular Sayfası: Sınav haftası ek seferleri vb.

3. "Oto Garaj & Bakım Takip Asistanı"
Sorun: Araç sahipleri periyodik bakımlarını (yağ değişimi, triger, muayene, filtreler) ne zaman yaptırdıklarını ve bir sonraki bakımın kaç km/tarihte olduğunu sürekli unuturlar.

Çözüm: Sürücüler için dijital bakım günlüğü ve arıza arama rehberi.

Sitede Olacak Sayfalar:

Ana Sayfa: Sık karşılaşılan araç arızaları ve çözüm rehberleri.

Bakım Cetveli Sayfası: Hangi kilometrede ne değişmeli? (Güzel bir CSS zaman çizelgesi / timeline yapılabilir).

Maliyet/Hesaplama Şablonu: HTML formları ile oluşturulmuş tahmini bakım masrafı arayüzü.

4. "Yazılımcı Hazır CSS & HTML Kod Deposu (Snippet Hub)"
Sorun: Yazılıma yeni başlayan öğrenciler sürekli aynı temel CSS bileşenlerini (button tasarımları, navbar, modal, card yapıları) sıfırdan yazmakla zaman kaybeder.

Çözüm: Öğrencilerin sık kullandığı hazır kod parçacıklarını görsel kopyala-yapıştır yapabileceği bir kütüphane.

Sitede Olacak Sayfalar:

Ana Sayfa: Bileşen kategorileri (Butonlar, Formlar, Kartlar, Navigasyon).

Bileşen Detayı: Sol tarafta butonun/kartın canlı önizlemesi, sağ tarafta kopyalanabilir HTML/CSS kodu.

web projesi yönetimi dersi için bir site yapacağım sitenin içeriği kampüslerin içinde ikinci el bir taksa ağı satış ağı kurmak bunun için bana bir prototip oalcak görsel oluşturur musun

Ve bu cevabı nasıl kullandım:3. Kampüs İkinci El & Eşya Takas Pazarı bu konuda karar verdim

## 11 Aralık 2026 - Haftalık AI Kullanım Kaydı
- **Ne İstendi:** Web sitesine arama kutusu, kampüs filtreleme ve sıralama özellikleri eklenmesi; GitHub üzerinde 4 issue oluşturma, branch ilişkilendirme ve VS Code push adımları.
- **Ne Cevap Alındı:** HTML/JS dinamik arama-filtreleme-sıralama kod yapısı ve Git terminal (`checkout`, `commit`, `push`) komutları alındı.
- **Ne Kadarı Kullanıldı:** Verilen arayüz ve filtreleme mantığının tamamı projeye uyarlanarak entegre edildi.