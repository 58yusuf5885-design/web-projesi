/* =========================================================
   data.js  -  KampüsTakas ortak veri katmanı (localStorage)
   Hem index.html (ana site) hem admin.html (yönetim paneli)
   bu dosyayı kullanır. Böylece iki sayfa aynı veriyi paylaşır.
   ========================================================= */

const DB = (() => {
    const KEY = "kampustakas_ilanlar";

    const CAMPUSES = ["Kırşehir Ahi Evran", "Sivas Cumhuriyet", "İTÜ Ayazağa", "ODTÜ Merkez"];
    const DEFAULT_IMG = "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80";

    // localStorage ilk kez boşsa yüklenecek başlangıç verileri
    const SEED = [
        { id: 1, title: "Bilgisayar Programcılığı Ders Kitabı", type: "Satılık", price: "₺99", campus: "Kırşehir Ahi Evran",
          img: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80",
          desc: "Temiz, not alınmamış. Bu dönem kullandım.", createdAt: "2026-12-01T09:00:00.000Z", fav: false },
        { id: 2, title: "Kampüs Bisikleti (21 Vites)", type: "Takaslık", price: "Takaslık", campus: "Sivas Cumhuriyet",
          img: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=400&q=80",
          desc: "Fren ve vitesleri yeni bakımdan geçti.", createdAt: "2026-12-01T10:00:00.000Z", fav: false },
        { id: 3, title: "Çalışma Masası Lambası (LED)", type: "Takaslık", price: "Takaslık", campus: "Kırşehir Ahi Evran",
          img: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&w=400&q=80",
          desc: "3 parlaklık seviyeli, USB şarjlı.", createdAt: "2026-12-01T11:00:00.000Z", fav: false },
        { id: 4, title: "Akustik Gitar & Kılıf", type: "Takaslık", price: "Takaslık", campus: "Sivas Cumhuriyet",
          img: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=400&q=80",
          desc: "Başlangıç seviyesi için ideal, kılıfı ile birlikte.", createdAt: "2026-12-01T12:00:00.000Z", fav: false },
        { id: 5, title: "Mühendislik Hesap Makinesi (Casio)", type: "Satılık", price: "₺250", campus: "Kırşehir Ahi Evran",
          img: "https://images.unsplash.com/photo-1611125832047-1d7ad1e8e48a?auto=format&fit=crop&w=400&q=80",
          desc: "Sınavlarda kullanılabilen model.", createdAt: "2026-12-02T09:00:00.000Z", fav: false },
        { id: 6, title: "Kablosuz Kulak Üstü Kulaklık", type: "Takaslık", price: "Takaslık", campus: "Sivas Cumhuriyet",
          img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
          desc: "Bluetooth 5.0, pil ömrü iyi.", createdAt: "2026-12-02T10:00:00.000Z", fav: false },
        { id: 7, title: "Üniversite Ders Kitabı Seti", type: "Satılık", price: "₺120", campus: "İTÜ Ayazağa",
          img: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&q=80",
          desc: "1. sınıf mühendislik kitapları, 4 adet.", createdAt: "2026-12-03T09:00:00.000Z", fav: false },
        { id: 8, title: "Mimarlık Çizim Masası", type: "Takaslık", price: "Takaslık", campus: "ODTÜ Merkez",
          img: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=400&q=80",
          desc: "A2 boyutunda, açısı ayarlanabilir.", createdAt: "2026-12-03T10:00:00.000Z", fav: false }
    ];

    const clone = (x) => JSON.parse(JSON.stringify(x));

    // Tüm kayıtları okur. İlk açılışta başlangıç verilerini yazar.
    function all() {
        try {
            const raw = localStorage.getItem(KEY);
            if (raw === null) {
                save(SEED);
                return clone(SEED);
            }
            const data = JSON.parse(raw);
            return Array.isArray(data) ? data : [];
        } catch (e) {
            console.error("localStorage okunamadı:", e);
            return clone(SEED);
        }
    }

    function save(list) {
        try {
            localStorage.setItem(KEY, JSON.stringify(list));
            return true;
        } catch (e) {
            console.error("localStorage yazılamadı:", e);
            return false;
        }
    }

    // Benzersiz ID: mevcut en büyük ID + 1
    function nextId(list) {
        return list.length ? Math.max(...list.map(x => Number(x.id) || 0)) + 1 : 1;
    }

    // CREATE
    function add(data) {
        const list = all();
        const item = Object.assign({ fav: false }, data, { id: nextId(list), createdAt: new Date().toISOString() });
        list.unshift(item);              // en yeni en başa
        save(list);
        return item;
    }

    // READ (tek kayıt)
    function get(id) {
        return all().find(x => x.id === Number(id)) || null;
    }

    // UPDATE
    function update(id, changes) {
        const list = all();
        const i = list.findIndex(x => x.id === Number(id));
        if (i === -1) return null;
        list[i] = Object.assign({}, list[i], changes, { id: list[i].id });
        save(list);
        return list[i];
    }

    // DELETE
    function remove(id) {
        const list = all().filter(x => x.id !== Number(id));
        save(list);
    }

    // Başlangıç verilerine döner
    function reset() {
        save(SEED);
    }

    return { KEY, CAMPUSES, DEFAULT_IMG, all, get, add, update, remove, reset };
})();

// HTML kaçış fonksiyonu: kullanıcıdan gelen metni güvenle sayfaya basmak için
function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
}
