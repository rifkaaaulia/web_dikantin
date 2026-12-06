const fotoDepan = document.getElementById('fotoDepan');
const fotoBelakang = document.getElementById('fotoBelakang');

if (fotoDepan && fotoBelakang) {
    
    fotoDepan.addEventListener('click', function() {
        fotoDepan.classList.toggle('tukar');
        fotoBelakang.classList.toggle('tukar');
    });

    fotoBelakang.addEventListener('click', function() {
        fotoDepan.classList.toggle('tukar');
        fotoBelakang.classList.toggle('tukar');
    });
}


