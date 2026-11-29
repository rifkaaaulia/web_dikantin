// DATA KANTIN
// Foto menu ada di img/menu/kantin-N/ , foto stan di img/stan/
// Kalau mau tambah/ganti menu: edit nama, harga, dan nama file foto di bawah.
const dataKantin = {
    1: {
        nama: "Kantin 1",
        desc: "Menyediakan masakan rumahan dengan cita rasa khas Jawa yang lezat dan murah.",
        gambar: "img/stan/kantin-1.jpeg",
        makanan: [
            { nama: "Nasi Lalapan Ayam Betutu Pedas", harga: "Rp 15.000", foto: "img/menu/kantin-1/nasi-lalapan-ayam-betutu-pedas.jpg" },
            { nama: "Nasi Lalapan Wader", harga: "Rp 13.000", foto: "img/menu/kantin-1/nasi-lalapan-wader.jpg" },
            { nama: "Nasi Lalapan Lele Crispy", harga: "Rp 14.000", foto: "img/menu/kantin-1/nasi-lalapan-lele-crispy.jpg" },
            { nama: "Nasi Rames Telur Bali", harga: "Rp 15.000", foto: "img/menu/kantin-1/nasi-rames-telur-bali.jpg" },
            { nama: "Nasi Sayur Tumis", harga: "Rp 12.000", foto: "img/menu/kantin-1/nasi-sayur-tumis.jpg" },
            { nama: "Nasi Soto Babat", harga: "Rp 14.000", foto: "img/menu/kantin-1/nasi-soto-babat.jpg" },
            { nama: "Nasi Ayam Goreng Kremes", harga: "Rp 15.000", foto: "img/menu/kantin-1/nasi-ayam-goreng-kremes.jpg" },
            { nama: "Tahu Telur Banyuwangi", harga: "Rp 10.000", foto: "img/menu/kantin-1/tahu-telur-banyuwangi.jpg" },
            { nama: "Telur Ceplok", harga: "Rp 6.000", foto: "img/menu/kantin-1/telur-ceplok.jpg" }
        ],
        minuman: [
            { nama: "Es Jeruk / Jeruk Hangat", harga: "Rp 6.000", foto: "img/menu/minuman/es-jeruk.jpg" },
            { nama: "Es Teh / Teh Hangat", harga: "Rp 5.000", foto: "img/menu/minuman/es-teh.jpg" },
            { nama: "Good Day", harga: "Rp 5.000", foto: "img/menu/minuman/good-day.jpg" },
            { nama: "Kopi Hitam / Kopi Susu", harga: "Rp 5.000", foto: "img/menu/minuman/kopi.jpg" },
            { nama: "Wedang Jahe", harga: "Rp 5.000", foto: "img/menu/minuman/wedang-jahe.jpg" }
        ]
    },

    2: {
        nama: "Kantin 2",
        desc: "Menyediakan mie ayam, nasi rawon, dan nasi kuning dengan porsi mantap.",
        gambar: "img/stan/kantin-2.jpeg",
        makanan: [
            { nama: "Mie Ayam", harga: "Rp 12.000", foto: "img/menu/kantin-2/mie-ayam.jpg" },
            { nama: "Mie Ayam Solo", harga: "Rp 13.000", foto: "img/menu/kantin-2/mie-ayam-solo.jpg" },
            { nama: "Nasi Daun Jeruk Ayam Crispy", harga: "Rp 14.000", foto: "img/menu/kantin-2/nasi-daun-jeruk-ayam-crispy.jpg" },
            { nama: "Nasi Kuning Ayam Bali", harga: "Rp 14.000", foto: "img/menu/kantin-2/nasi-kuning-ayam-bali.jpg" },
            { nama: "Nasi Kuning Telur Bali", harga: "Rp 12.000", foto: "img/menu/kantin-2/nasi-kuning-telur-bali.jpg" },
            { nama: "Nasi Rawon Jumbo", harga: "Rp 17.000", foto: "img/menu/kantin-2/nasi-rawon-jumbo.jpg" },
            { nama: "Nasi Rawon Sedang", harga: "Rp 14.000", foto: "img/menu/kantin-2/nasi-rawon-sedang.jpg" }
        ],
        minuman: [
            { nama: "Es Jeruk / Jeruk Hangat", harga: "Rp 6.000", foto: "img/menu/minuman/es-jeruk.jpg" },
            { nama: "Es Teh / Teh Hangat", harga: "Rp 5.000", foto: "img/menu/minuman/es-teh.jpg" },
            { nama: "Good Day", harga: "Rp 5.000", foto: "img/menu/minuman/good-day.jpg" },
            { nama: "Kopi Hitam / Kopi Susu", harga: "Rp 5.000", foto: "img/menu/minuman/kopi.jpg" },
            { nama: "Wedang Jahe", harga: "Rp 5.000", foto: "img/menu/minuman/wedang-jahe.jpg" }
        ]
    },

    3: {
        nama: "Kantin 3",
        desc: "Menyediakan nasi pecel, sayur lodeh, dan aneka lauk rumahan yang lezat.",
        gambar: "img/stan/kantin-3.jpeg",
        makanan: [
            { nama: "Dadar Jagung Sambel", harga: "Rp 8.000", foto: "img/menu/kantin-3/dadar-jagung-sambel.jpg" },
            { nama: "Nasi Pecel Telur", harga: "Rp 12.000", foto: "img/menu/kantin-3/nasi-pecel-telur.jpg" },
            { nama: "Nasi Pecel Madiun", harga: "Rp 12.000", foto: "img/menu/kantin-3/nasi-pecel-madiun.jpg" },
            { nama: "Nasi Sayur Lodeh Telur", harga: "Rp 12.000", foto: "img/menu/kantin-3/nasi-sayur-lodeh-telur.jpg" },
            { nama: "Nasi Sayur Lodeh Tongkol Teri", harga: "Rp 13.000", foto: "img/menu/kantin-3/nasi-sayur-lodeh-tongkol-teri.jpg" },
            { nama: "Nasi Sayur Lodeh Tahu Terong", harga: "Rp 12.000", foto: "img/menu/kantin-3/nasi-sayur-lodeh-tahu-terong.jpg" },
            { nama: "Nasi Sayur Tumis Tongkol", harga: "Rp 13.000", foto: "img/menu/kantin-3/nasi-sayur-tumis-tongkol.jpg" },
            { nama: "Nasi Sayur Tumis Tempe Telur", harga: "Rp 12.000", foto: "img/menu/kantin-3/nasi-sayur-tumis-tempe-telur.jpg" },
            { nama: "Soto Ayam", harga: "Rp 13.000", foto: "img/menu/kantin-3/soto-ayam.jpg" }
        ],
        minuman: [
            { nama: "Es Jeruk / Jeruk Hangat", harga: "Rp 6.000", foto: "img/menu/minuman/es-jeruk.jpg" },
            { nama: "Es Teh / Teh Hangat", harga: "Rp 5.000", foto: "img/menu/minuman/es-teh.jpg" },
            { nama: "Good Day", harga: "Rp 5.000", foto: "img/menu/minuman/good-day.jpg" },
            { nama: "Kopi Hitam / Kopi Susu", harga: "Rp 5.000", foto: "img/menu/minuman/kopi.jpg" },
            { nama: "Wedang Jahe", harga: "Rp 5.000", foto: "img/menu/minuman/wedang-jahe.jpg" }
        ]
    },

    4: {
        nama: "Kantin 4",
        desc: "Menyediakan aneka macam makanan dan minuman dengan cita rasa rumahan yang lezat dan harga bersahabat.",
        gambar: "img/stan/kantin-4.jpeg",
        makanan: [
            { nama: "Lontong Tahu Tek", harga: "Rp 10.000", foto: "img/menu/kantin-4/lontong-tahu-tek.jpg" },
            { nama: "Nasi Tahu Tek", harga: "Rp 10.000", foto: "img/menu/kantin-4/nasi-tahu-tek.jpg" },
            { nama: "Nasi Lalapan Ayam Telur", harga: "Rp 12.000", foto: "img/menu/kantin-4/nasi-lalapan-ayam-telur.jpg" },
            { nama: "Nasi Lalapan Sosis Tahu Tempe", harga: "Rp 11.000", foto: "img/menu/kantin-4/nasi-lalapan-sosis-tahu-tempe.jpg" },
            { nama: "Tahu Tempe Sambel Ijo", harga: "Rp 8.000", foto: "img/menu/kantin-4/tahu-tempe-sambel-ijo.jpg" }
        ],
        minuman: [
            { nama: "Es Jeruk / Jeruk Hangat", harga: "Rp 6.000", foto: "img/menu/minuman/es-jeruk.jpg" },
            { nama: "Es Teh / Teh Hangat", harga: "Rp 5.000", foto: "img/menu/minuman/es-teh.jpg" },
            { nama: "Good Day", harga: "Rp 5.000", foto: "img/menu/minuman/good-day.jpg" },
            { nama: "Kopi Hitam / Kopi Susu", harga: "Rp 5.000", foto: "img/menu/minuman/kopi.jpg" },
            { nama: "Wedang Jahe", harga: "Rp 5.000", foto: "img/menu/minuman/wedang-jahe.jpg" }
        ]
    },

    5: {
        nama: "Kantin 5",
        desc: "Menyediakan aneka nasi lalapan, ayam geprek, dan cwie mie dengan harga terjangkau.",
        gambar: "img/stan/kantin-5.jpeg",
        makanan: [
            { nama: "Cwie Mie", harga: "Rp 13.000", foto: "img/menu/kantin-5/cwie-mie.jpg" },
            { nama: "Nasi Ayam Geprek", harga: "Rp 14.000", foto: "img/menu/kantin-5/nasi-ayam-geprek.jpg" },
            { nama: "Nasi Lalapan Nugget", harga: "Rp 13.000", foto: "img/menu/kantin-5/nasi-lalapan-nugget.jpg" },
            { nama: "Nasi Lalapan Rempelo Ati", harga: "Rp 12.000", foto: "img/menu/kantin-5/nasi-lalapan-rempelo-ati.jpg" },
            { nama: "Nugget", harga: "Rp 8.000", foto: "img/menu/kantin-5/nugget.jpg" }
        ],
        minuman: [
            { nama: "Es Jeruk / Jeruk Hangat", harga: "Rp 6.000", foto: "img/menu/minuman/es-jeruk.jpg" },
            { nama: "Es Teh / Teh Hangat", harga: "Rp 5.000", foto: "img/menu/minuman/es-teh.jpg" },
            { nama: "Good Day", harga: "Rp 5.000", foto: "img/menu/minuman/good-day.jpg" },
            { nama: "Kopi Hitam / Kopi Susu", harga: "Rp 5.000", foto: "img/menu/minuman/kopi.jpg" },
            { nama: "Wedang Jahe", harga: "Rp 5.000", foto: "img/menu/minuman/wedang-jahe.jpg" }
        ]
    },

    6: {
        nama: "Kantin 6",
        desc: "Menyediakan bakmi, nasi goreng, dan kari ayam yang lezat.",
        gambar: "img/stan/kantin-6.jpeg",
        makanan: [
            { nama: "Bakmi Goreng", harga: "Rp 14.000", foto: "img/menu/kantin-6/bakmi-goreng.jpg" },
            { nama: "Bakmi Kuah", harga: "Rp 14.000", foto: "img/menu/kantin-6/bakmi-kuah.jpg" },
            { nama: "Cwie Mie", harga: "Rp 13.000", foto: "img/menu/kantin-6/cwie-mie.jpg" },
            { nama: "Nasi Goreng", harga: "Rp 13.000", foto: "img/menu/kantin-6/nasi-goreng.jpg" },
            { nama: "Kari Ayam", harga: "Rp 15.000", foto: "img/menu/kantin-6/kari-ayam.jpg" },
            { nama: "Nasi Kari Ayam", harga: "Rp 15.000", foto: "img/menu/kantin-6/nasi-kari-ayam.jpg" },
            { nama: "Lalapan Ayam Laos", harga: "Rp 15.000", foto: "img/menu/kantin-6/lalapan-ayam-laos.jpg" }
        ],
        minuman: [
            { nama: "Es Jeruk / Jeruk Hangat", harga: "Rp 6.000", foto: "img/menu/minuman/es-jeruk.jpg" },
            { nama: "Es Teh / Teh Hangat", harga: "Rp 5.000", foto: "img/menu/minuman/es-teh.jpg" },
            { nama: "Good Day", harga: "Rp 5.000", foto: "img/menu/minuman/good-day.jpg" },
            { nama: "Kopi Hitam / Kopi Susu", harga: "Rp 5.000", foto: "img/menu/minuman/kopi.jpg" },
            { nama: "Wedang Jahe", harga: "Rp 5.000", foto: "img/menu/minuman/wedang-jahe.jpg" }
        ]
    },

    7: {
        nama: "Kantin 7",
        desc: "Menyediakan aneka lalapan ayam, bakso campur, dan soto daging dengan sambal khas.",
        gambar: "img/stan/kantin-7.jpeg",
        makanan: [
            { nama: "Bakso Campur", harga: "Rp 13.000", foto: "img/menu/kantin-7/bakso-campur.jpg" },
            { nama: "Lalapan Ayam Bakar", harga: "Rp 16.000", foto: "img/menu/kantin-7/lalapan-ayam-bakar.jpg" },
            { nama: "Lalapan Ayam Goreng Kalasan", harga: "Rp 16.000", foto: "img/menu/kantin-7/lalapan-ayam-goreng-kalasan.jpg" },
            { nama: "Lalapan Jamur Crispy", harga: "Rp 12.000", foto: "img/menu/kantin-7/lalapan-jamur-crispy.jpg" },
            { nama: "Lalapan Pentol Bakar", harga: "Rp 12.000", foto: "img/menu/kantin-7/lalapan-pentol-bakar.jpg" },
            { nama: "Tahu Tempe Sambel Ijo", harga: "Rp 8.000", foto: "img/menu/kantin-7/tahu-tempe-sambel-ijo.jpg" },
            { nama: "Soto Daging", harga: "Rp 15.000", foto: "img/menu/kantin-7/soto-daging.jpg" }
        ],
        minuman: [
            { nama: "Es Jeruk / Jeruk Hangat", harga: "Rp 6.000", foto: "img/menu/minuman/es-jeruk.jpg" },
            { nama: "Es Teh / Teh Hangat", harga: "Rp 5.000", foto: "img/menu/minuman/es-teh.jpg" },
            { nama: "Good Day", harga: "Rp 5.000", foto: "img/menu/minuman/good-day.jpg" },
            { nama: "Kopi Hitam / Kopi Susu", harga: "Rp 5.000", foto: "img/menu/minuman/kopi.jpg" },
            { nama: "Wedang Jahe", harga: "Rp 5.000", foto: "img/menu/minuman/wedang-jahe.jpg" }
        ]
    },

    8: {
        nama: "Kantin 8",
        desc: "Menyediakan mie hot plate, sate ayam, dan steak dengan porsi puas.",
        gambar: "img/stan/kantin-8.jpeg",
        makanan: [
            { nama: "Mie Hot Plate Seafood", harga: "Rp 16.000", foto: "img/menu/kantin-8/mie-hot-plate-seafood.jpg" },
            { nama: "Mie Hot Plate Jamur", harga: "Rp 15.000", foto: "img/menu/kantin-8/mie-hot-plate-jamur.jpg" },
            { nama: "Sate Ayam", harga: "Rp 15.000", foto: "img/menu/kantin-8/sate-ayam.jpg" },
            { nama: "Steak", harga: "Rp 25.000", foto: "img/menu/kantin-8/steak.jpg" }
        ],
        minuman: [
            { nama: "Es Jeruk / Jeruk Hangat", harga: "Rp 6.000", foto: "img/menu/minuman/es-jeruk.jpg" },
            { nama: "Es Teh / Teh Hangat", harga: "Rp 5.000", foto: "img/menu/minuman/es-teh.jpg" },
            { nama: "Good Day", harga: "Rp 5.000", foto: "img/menu/minuman/good-day.jpg" },
            { nama: "Kopi Hitam / Kopi Susu", harga: "Rp 5.000", foto: "img/menu/minuman/kopi.jpg" },
            { nama: "Wedang Jahe", harga: "Rp 5.000", foto: "img/menu/minuman/wedang-jahe.jpg" }
        ]
    },

    9: {
        nama: "Kantin 9",
        desc: "Menyediakan gado-gado, lalapan, dan sop kikil dengan cita rasa rumahan.",
        gambar: "img/stan/kantin-9.jpeg",
        makanan: [
            { nama: "Gado-Gado", harga: "Rp 12.000", foto: "img/menu/kantin-9/gado-gado.jpg" },
            { nama: "Lalapan Ayam Pedas", harga: "Rp 14.000", foto: "img/menu/kantin-9/lalapan-ayam-pedas.jpg" },
            { nama: "Lalapan Tahu Tempe Telur", harga: "Rp 12.000", foto: "img/menu/kantin-9/lalapan-tahu-tempe-telur.jpg" },
            { nama: "Lalapan Telur Tahu Tempe Terong", harga: "Rp 12.000", foto: "img/menu/kantin-9/lalapan-telur-tahu-tempe-terong.jpg" },
            { nama: "Lontong Sop Kikil", harga: "Rp 14.000", foto: "img/menu/kantin-9/lontong-sop-kikil.jpg" },
            { nama: "Sop Kikil", harga: "Rp 14.000", foto: "img/menu/kantin-9/sop-kikil.jpg" },
            { nama: "Tahu Walik", harga: "Rp 5.000", foto: "img/menu/kantin-9/tahu-walik.jpg" }
        ],
        minuman: [
            { nama: "Es Jeruk / Jeruk Hangat", harga: "Rp 6.000", foto: "img/menu/minuman/es-jeruk.jpg" },
            { nama: "Es Teh / Teh Hangat", harga: "Rp 5.000", foto: "img/menu/minuman/es-teh.jpg" },
            { nama: "Good Day", harga: "Rp 5.000", foto: "img/menu/minuman/good-day.jpg" },
            { nama: "Kopi Hitam / Kopi Susu", harga: "Rp 5.000", foto: "img/menu/minuman/kopi.jpg" },
            { nama: "Wedang Jahe", harga: "Rp 5.000", foto: "img/menu/minuman/wedang-jahe.jpg" }
        ]
    },

    10: {
        nama: "Kantin 10",
        desc: "Menyediakan aneka jajanan dan camilan gorengan untuk teman santai di kampus.",
        gambar: "img/stan/kantin-10.jpeg",
        makanan: [
            { nama: "Makaroni Telur (Maklor)", harga: "Rp 10.000", foto: "img/menu/kantin-10/makaroni-telur-maklor.jpg" },
            { nama: "Pentol Tahu Bakar", harga: "Rp 8.000", foto: "img/menu/kantin-10/pentol-tahu-bakar.jpg" },
            { nama: "Tahu Kucek", harga: "Rp 8.000", foto: "img/menu/kantin-10/tahu-kucek.jpg" },
            { nama: "Tela Tela", harga: "Rp 7.000", foto: "img/menu/kantin-10/tela-tela.jpg" },
            { nama: "Lumpia Goreng", harga: "Rp 6.000", foto: "img/menu/kantin-10/lumpia-goreng.jpg" }
        ],
        minuman: []
    }

};


// MENGAMBIL ELEMEN HTML
const viewDaftar = document.getElementById("daftar-kantin-view");
const viewDetail = document.getElementById("detail-stan-view");


// FUNGSI MEMBUKA DETAIL KANTIN
function bukaKantin(id) {

    const data = dataKantin[id];

    if (!data) {
        alert("Data kantin belum tersedia.");
        return;
    }

    viewDaftar.style.display = "none";
    viewDetail.style.display = "block";

    window.scrollTo(0, 0);

    document.getElementById("nama-stan").innerText = data.nama;
    document.getElementById("desc-stan").innerText = data.desc;
    document.getElementById("img-stan").src = data.gambar;

    tampilkanMenu(data.makanan, "list-makanan", "makanan");
    tampilkanMenu(data.minuman, "list-minuman", "minuman");
}


// FUNGSI MENAMPILKAN MENU
function tampilkanMenu(daftarMenu, idElemen, jenis) {

    const tempatMenu = document.getElementById(idElemen);

    tempatMenu.innerHTML = "";

    if (daftarMenu.length === 0) {
        tempatMenu.innerHTML = "<p>Belum ada menu " + jenis + " tersedia.</p>";
        return;
    }

    daftarMenu.forEach(function(item) {

        tempatMenu.innerHTML += `
            <div class="m-card">
                <img src="${item.foto}" alt="${item.nama}" onerror="this.onerror=null;this.src='img/placeholder.svg';">
                
                <div class="m-card-info">
                    <h4>${item.nama}</h4>
                    <p class="price">${item.harga}</p>
                </div>
            </div>
        `;

    });
}


// FUNGSI KEMBALI KE DAFTAR KANTIN
function kembaliKeDaftar() {

    viewDetail.style.display = "none";
    viewDaftar.style.display = "block";

    window.scrollTo(0, 0);
}
