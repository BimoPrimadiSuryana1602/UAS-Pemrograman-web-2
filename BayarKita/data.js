
/*
========================================
DATABASE SIMULASI BAYARKITA
========================================

Seluruh data di bawah merupakan data dummy.
Tidak terhubung dengan PLN, PDAM, kampus,
operator seluler, atau layanan sungguhan.
*/


// ======================================
// 1. DATA TAGIHAN PLN
// ======================================

const billData = {

    pln: {

        "123456789012": {
            name: "Andi Saputra",
            address: "Jakarta Selatan",
            period: "Desember 2026",
            amount: 245000,
            penalty: 0,
            dueDate: "25 Desember 2026",
            status: "unpaid"
        },

        "123456789013": {
            name: "Budi Santoso",
            address: "Jakarta Timur",
            period: "Desember 2026",
            amount: 350000,
            penalty: 15000,
            dueDate: "20 Desember 2026",
            status: "unpaid"
        },

        "123456789014": {
            name: "Citra Lestari",
            address: "Jakarta Barat",
            period: "Desember 2026",
            amount: 180000,
            penalty: 0,
            dueDate: "27 Desember 2026",
            status: "unpaid"
        },

        "123456789015": {
            name: "Dedi Firmansyah",
            address: "Bekasi",
            period: "Desember 2026",
            amount: 425000,
            penalty: 10000,
            dueDate: "18 Desember 2026",
            status: "unpaid"
        },

        "123456789016": {
            name: "Eka Putri",
            address: "Depok",
            period: "Desember 2026",
            amount: 275000,
            penalty: 0,
            dueDate: "28 Desember 2026",
            status: "unpaid"
        }

    },


    // ==================================
    // 2. DATA PDAM
    // ==================================

    pdam: {

        "987654321001": {
            name: "Rizky Pratama",
            address: "Jakarta Pusat",
            period: "Desember 2026",
            amount: 125000,
            penalty: 0,
            dueDate: "24 Desember 2026",
            status: "unpaid"
        },

        "987654321002": {
            name: "Siti Aminah",
            address: "Jakarta Utara",
            period: "Desember 2026",
            amount: 175000,
            penalty: 5000,
            dueDate: "21 Desember 2026",
            status: "unpaid"
        },

        "987654321003": {
            name: "Agus Setiawan",
            address: "Tangerang",
            period: "Desember 2026",
            amount: 95000,
            penalty: 0,
            dueDate: "26 Desember 2026",
            status: "unpaid"
        }

    },


    // ==================================
    // 3. DATA INTERNET
    // ==================================

    internet: {

        "555555555001": {
            name: "Fajar Nugraha",
            address: "Jakarta Selatan",
            period: "Desember 2026",
            amount: 350000,
            penalty: 0,
            dueDate: "23 Desember 2026",
            status: "unpaid"
        },

        "555555555002": {
            name: "Maya Sari",
            address: "Jakarta Timur",
            period: "Desember 2026",
            amount: 450000,
            penalty: 10000,
            dueDate: "19 Desember 2026",
            status: "unpaid"
        },

        "555555555003": {
            name: "Doni Kurniawan",
            address: "Bekasi",
            period: "Desember 2026",
            amount: 300000,
            penalty: 0,
            dueDate: "27 Desember 2026",
            status: "unpaid"
        }

    },


    // ==================================
    // 4. DATA SEMINAR / EVENT
    // ==================================

    seminar: {

        "SEM20260001": {
            name: "Nadia Permata",
            address: "Seminar Teknologi Nasional",
            period: "Tiket Seminar 2026",
            amount: 150000,
            penalty: 0,
            dueDate: "30 Desember 2026",
            status: "unpaid"
        },

        "SEM20260002": {
            name: "Rafi Maulana",
            address: "Workshop Digital Marketing",
            period: "Tiket Workshop 2026",
            amount: 200000,
            penalty: 0,
            dueDate: "30 Desember 2026",
            status: "unpaid"
        }

    }

};


// ======================================
// 5. DATA MAHASISWA / SPP
// ======================================

// ======================================
// DATABASE MAHASISWA DAN CICILAN SPP
// ======================================

const sppData = {

    "202310000001": {

        name: "Ahmad Fauzi",
        major: "Teknik Informatika",
        semester: "Semester 6",

        bills: [

            {
                id: "986248962486438",
                desc: "SPP Semester Ganjil 2025/2026 - Cicilan 1",
                amount: 2500000,
                status: "paid"
            },

            {
                id: "986248962486439",
                desc: "SPP Semester Ganjil 2025/2026 - Cicilan 2",
                amount: 2500000,
                status: "paid"
            },

            {
                id: "986248962486440",
                desc: "SPP Semester Ganjil 2025/2026 - Cicilan 3",
                amount: 2500000,
                status: "unpaid"
            },

            {
                id: "986248962486441",
                desc: "SPP Semester Ganjil 2025/2026 - Cicilan 4",
                amount: 2500000,
                status: "unpaid"
            },

            {
                id: "986248962486442",
                desc: "SPP Semester Ganjil 2025/2026 - Cicilan 5",
                amount: 1000000,
                status: "unpaid"
            },

            {
                id: "986248962486443",
                desc: "Biaya UTS Semester 6",
                amount: 350000,
                status: "unpaid"
            },

            {
                id: "986248962486444",
                desc: "Biaya UAS Semester 6",
                amount: 350000,
                status: "unpaid"
            },

            {
                id: "986248962486445",
                desc: "Biaya Praktikum Semester 6",
                amount: 500000,
                status: "unpaid"
            }

        ]

    },


    "202310000002": {

        name: "Dewi Anggraini",
        major: "Sistem Informasi",
        semester: "Semester 6",

        bills: [

            {
                id: "986248962486501",
                desc: "SPP Semester Ganjil 2025/2026 - Cicilan 1",
                amount: 2000000,
                status: "paid"
            },

            {
                id: "986248962486502",
                desc: "SPP Semester Ganjil 2025/2026 - Cicilan 2",
                amount: 2000000,
                status: "unpaid"
            },

            {
                id: "986248962486503",
                desc: "SPP Semester Ganjil 2025/2026 - Cicilan 3",
                amount: 2000000,
                status: "unpaid"
            },

            {
                id: "986248962486504",
                desc: "SPP Semester Ganjil 2025/2026 - Cicilan 4",
                amount: 2000000,
                status: "unpaid"
            },

            {
                id: "986248962486505",
                desc: "Biaya UTS Semester 6",
                amount: 300000,
                status: "unpaid"
            },

            {
                id: "986248962486506",
                desc: "Biaya UAS Semester 6",
                amount: 300000,
                status: "unpaid"
            }

        ]

    },


    "202310000003": {

        name: "Reza Ramadhan",
        major: "Manajemen",
        semester: "Semester 6",

        bills: [

            {
                id: "986248962486601",
                desc: "SPP Semester Ganjil 2025/2026 - Cicilan 1",
                amount: 1800000,
                status: "unpaid"
            },

            {
                id: "986248962486602",
                desc: "SPP Semester Ganjil 2025/2026 - Cicilan 2",
                amount: 1800000,
                status: "unpaid"
            },

            {
                id: "986248962486603",
                desc: "SPP Semester Ganjil 2025/2026 - Cicilan 3",
                amount: 1800000,
                status: "unpaid"
            },

            {
                id: "986248962486604",
                desc: "SPP Semester Ganjil 2025/2026 - Cicilan 4",
                amount: 1800000,
                status: "unpaid"
            },

            {
                id: "986248962486605",
                desc: "Biaya UTS Semester 6",
                amount: 250000,
                status: "unpaid"
            },

            {
                id: "986248962486606",
                desc: "Biaya UAS Semester 6",
                amount: 250000,
                status: "unpaid"
            }

        ]

    }

};


// ======================================
// 6. DATA PRODUK PULSA DAN PAKET DATA
// ======================================

const mobileProducts = {

    pulsa: [
        { name: "Pulsa 10.000", price: 12000, nominal: 10000 },
        { name: "Pulsa 25.000", price: 27000, nominal: 25000 },
        { name: "Pulsa 50.000", price: 52000, nominal: 50000 },
        { name: "Pulsa 100.000", price: 102000, nominal: 100000 },
        { name: "Pulsa 200.000", price: 202000, nominal: 200000 }
    ],

    data: [
        { name: "Paket 5 GB", price: 25000, nominal: 5 },
        { name: "Paket 10 GB", price: 45000, nominal: 10 },
        { name: "Paket 20 GB", price: 75000, nominal: 20 },
        { name: "Paket 30 GB", price: 100000, nominal: 30 }
    ]

};


// ======================================
// 7. PREFIX PROVIDER
// ======================================

const providerPrefixes = {

    Telkomsel: ["0811", "0812", "0813", "0821", "0822", "0852", "0853"],

    XL: ["0817", "0818", "0819", "0859", "0877", "0878"],

    Indosat: ["0814", "0815", "0816", "0855", "0856", "0857", "0858"],

    Tri: ["0895", "0896", "0897", "0898", "0899"],

    Smartfren: ["0881", "0882", "0883", "0884", "0885", "0886", "0887", "0888"],

    Axis: ["0831", "0832", "0833", "0838"]

};
