// app.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('App.js loaded');
    
    // Inisialisasi Firebase
    let db;
    try {
        // Firebase sudah diinisialisasi di firebase-config.js
        db = firebase.firestore();
        console.log('Firestore database initialized');
    } catch (error) {
        console.error('Error initializing Firestore:', error);
        showNotification('Error: Database tidak terhubung', 'error');
        return;
    }

    // Fungsi untuk menampilkan notifikasi
    function showNotification(message, type = 'success') {
        const notification = document.getElementById('notification');
        if (notification) {
            notification.textContent = message;
            notification.className = `notification ${type}`;
            notification.style.display = 'block';
            
            setTimeout(() => {
                notification.style.display = 'none';
            }, 5000);
        } else {
            console.log('Notification element not found');
        }
    }

    // Event listener untuk form input nilai
    const form = document.getElementById('nilai-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!db) {
                showNotification('Error: Database tidak terhubung', 'error');
                return;
            }
            
            const nama = document.getElementById('nama').value.trim();
            const nim = document.getElementById('nim').value.trim();
            const mata_kuliah = document.getElementById('mata_kuliah').value;
            const nilai = parseFloat(document.getElementById('nilai').value);
            
            console.log('Form submitted with data:', { nama, nim, mata_kuliah, nilai });
            
            // Validasi input
            if (!nama || !nim || !mata_kuliah || isNaN(nilai)) {
                showNotification('Harap isi semua field dengan benar!', 'error');
                return;
            }
            
            if (nilai < 0 || nilai > 100) {
                showNotification('Nilai harus antara 0 dan 100!', 'error');
                return;
            }
            
            // Tampilkan loading
            const submitBtn = document.querySelector('.btn-primary');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Menyimpan...';
            submitBtn.disabled = true;
            
            // Simpan data ke Firestore
            db.collection('nilai_mahasiswa').add({
                nama: nama,
                nim: nim,
                mata_kuliah: mata_kuliah,
                nilai: nilai,
                tanggal_input: firebase.firestore.FieldValue.serverTimestamp()
            })
            .then((docRef) => {
                console.log('Data berhasil disimpan dengan ID: ', docRef.id);
                showNotification('Data nilai berhasil disimpan! ID: ' + docRef.id);
                document.getElementById('nilai-form').reset();
            })
            .catch((error) => {
                console.error('Error menyimpan data:', error);
                showNotification('Terjadi kesalahan saat menyimpan data: ' + error.message, 'error');
            })
            .finally(() => {
                // Reset button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
        });
    } else {
        console.error('Form not found!');
    }
});