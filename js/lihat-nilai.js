// lihat-nilai.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('Lihat-nilai.js loaded');
    
    let db;
    try {
        db = firebase.firestore();
        console.log('Firestore database initialized in lihat-nilai');
    } catch (error) {
        console.error('Error initializing Firestore in lihat-nilai:', error);
        showError('Database tidak terhubung');
        return;
    }

    // Fungsi untuk memuat data dari Firestore
    function loadData() {
        const tableBody = document.querySelector('#nilai-table tbody');
        
        if (!tableBody) {
            console.error('Table body not found');
            return;
        }
        
        // Tampilkan loading
        tableBody.innerHTML = '<tr><td colspan="4" style="text-align: center;">Memuat data...</td></tr>';

        if (!db) {
            showError('Firestore database tidak tersedia');
            return;
        }

        console.log('Loading data from Firestore...');
        
        db.collection('nilai_mahasiswa').orderBy('tanggal_input', 'desc').get()
            .then((querySnapshot) => {
                console.log('Data loaded successfully, documents:', querySnapshot.size);
                
                tableBody.innerHTML = ''; // Kosongkan loading
                
                if (querySnapshot.empty) {
                    tableBody.innerHTML = '<tr><td colspan="4" style="text-align: center;">Tidak ada data nilai</td></tr>';
                    return;
                }

                querySnapshot.forEach((doc) => {
                    const data = doc.data();
                    console.log('Document data:', data);
                    
                    const row = document.createElement('tr');
                    
                    row.innerHTML = `
                        <td>${data.nim || '-'}</td>
                        <td>${data.nama || '-'}</td>
                        <td>${getNamaMataKuliah(data.mata_kuliah)}</td>
                        <td>${data.nilai || '0'}</td>
                    `;
                    
                    tableBody.appendChild(row);
                });
            })
            .catch((error) => {
                console.error('Error mengambil data:', error);
                showError('Error mengambil data: ' + error.message);
            });
    }

    function showError(message) {
        const tableBody = document.querySelector('#nilai-table tbody');
        if (tableBody) {
            tableBody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: red;">' + message + '</td></tr>';
        }
    }

    // Fungsi untuk mendapatkan nama mata kuliah dari kode
    function getNamaMataKuliah(kode) {
        const mataKuliah = {
            'MK001': 'Algoritma dan Pemrograman',
            'MK002': 'Basis Data',
            'MK003': 'Rekayasa Perangkat Lunak',
            'MK004': 'Pemrograman Web',
            'MK005': 'Pemrograman Mobile'
        };
        return mataKuliah[kode] || kode || 'Mata Kuliah Tidak Diketahui';
    }

    // Memuat data
    loadData();
});