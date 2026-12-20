
// ====================================
// 1. STATE APLIKASI
// ====================================

let appState = {
    balance: localStorage.getItem("balance") !== null
    ? Number(localStorage.getItem("balance"))
    : 5000000,

    transactions: JSON.parse(
        localStorage.getItem("transactions") || "[]"
    )
};


// ====================================
// 2. NAVIGASI HALAMAN
// ====================================

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const pageTitle = document.getElementById("page-title");


function showPage(pageId) {

    pages.forEach(page => {
        page.classList.remove("active");
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) return;

    selectedPage.classList.add("active");

    const selectedLink = document.querySelector(
        `.nav-link[data-page="${pageId}"]`
    );

    if (selectedLink) {
        selectedLink.classList.add("active");
    }

    pageTitle.textContent = selectedLink
        ? selectedLink.textContent.trim()
        : "Dashboard";
}


// Klik navbar
navLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const target = this.dataset.page;

        showPage(target);

    });

});


// Klik menu layanan dashboard
document.querySelectorAll(".service-card").forEach(button => {

    button.addEventListener("click", function() {

        showPage(this.dataset.target);

    });

});


// ====================================
// 3. UPDATE SALDO
// ====================================

function updateBalance() {

    document.getElementById("balance").textContent =
        "Rp" + appState.balance.toLocaleString("id-ID");

    localStorage.setItem("balance", appState.balance);

}


// ====================================
// 4. NOTIFIKASI TOAST
// ====================================

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}


// ====================================
// 5. DARK MODE
// ====================================

const themeButton = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

}

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem(
        "theme",
        isDark ? "dark" : "light"
    );

    themeButton.innerHTML = isDark
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';

});


// ====================================
// 6. TAMPILKAN SALDO
// ====================================

updateBalance();

// ======================================
// 7. FORMAT RUPIAH
// ======================================

function formatRupiah(amount) {

    return "Rp" + amount.toLocaleString("id-ID");

}


// ======================================
// 8. CEK TAGIHAN
// ======================================

const checkBillButton = document.getElementById("check-bill");

let currentBill = null;


checkBillButton.addEventListener("click", function() {

    const category = document.getElementById("bill-category").value;

    const customerNumber = document.getElementById("customer-number").value.trim();

    const resultContainer = document.getElementById("bill-result");


    // Validasi nomor pelanggan

    if (category === "seminar") {

        if (!/^[a-zA-Z0-9]{8,12}$/.test(customerNumber)) {

            showToast("Nomor referensi seminar harus 8-12 karakter.");

            return;

        }

    } else {

        if (!/^[0-9]{8,12}$/.test(customerNumber)) {

            showToast("Nomor pelanggan harus 8-12 digit angka.");

            return;

        }

    }


    // Tampilkan loading

    resultContainer.innerHTML = `
        <div class="loading-state">

            <div class="spinner"></div>

            <p>Sedang mengecek tagihan...</p>

        </div>
    `;

    checkBillButton.disabled = true;

    checkBillButton.textContent = "Memeriksa...";


    // Simulasi proses pengecekan

    setTimeout(function() {

        const customer = billData[category][customerNumber];

        checkBillButton.disabled = false;

        checkBillButton.textContent = "Cek Tagihan";


        // Jika data tidak ditemukan

        if (!customer) {

            currentBill = null;

            resultContainer.innerHTML = `
                <div class="empty-message">
                    <i class="fa-solid fa-circle-exclamation"></i>

                    Nomor pelanggan tidak ditemukan.
                    Silakan periksa kembali nomor yang kamu masukkan.
                </div>
            `;

            return;

        }


        // Simpan data tagihan aktif

        currentBill = {

            ...customer,

            category: category,

            customerNumber: customerNumber,

            total: customer.amount + customer.penalty

        };


        // Tampilkan hasil tagihan

        renderBillResult();

    }, 1000);

});


// ======================================
// 9. TAMPILKAN DETAIL TAGIHAN
// ======================================

function renderBillResult() {

    if (!currentBill) return;

    const resultContainer = document.getElementById("bill-result");

    const bill = currentBill;

   const categoryNames = {

    pln: "Listrik PLN",

    pdam: "PDAM",

    internet: "Internet",

    seminar: "Seminar / Event",

    spp: "Biaya Kuliah / SPP"

};


    // Tentukan status pembayaran

    const statusHTML = bill.status === "paid"

        ? `<span class="status-paid">LUNAS</span>`

        : `<span class="status-unpaid">BELUM LUNAS</span>`;


    resultContainer.innerHTML = `

        <div class="result-card">

            <h3>
                <i class="fa-solid fa-file-invoice"></i>
                Detail Tagihan
            </h3>

            <div class="result-row">
                <span>Kategori</span>
                <strong>${categoryNames[bill.category]}</strong>
            </div>

            <div class="result-row">
                <span>Nomor Pelanggan</span>
                <strong>${bill.customerNumber}</strong>
            </div>

            <div class="result-row">
                <span>Nama Pelanggan</span>
                <strong>${bill.name}</strong>
            </div>

            <div class="result-row">
                <span>Alamat / Event</span>
                <strong>${bill.address}</strong>
            </div>

            <div class="result-row">
                <span>Periode</span>
                <strong>${bill.period}</strong>
            </div>

            <div class="result-row">
                <span>Tagihan Pokok</span>
                <strong>${formatRupiah(bill.amount)}</strong>
            </div>

            <div class="result-row">
                <span>Denda</span>
                <strong>${formatRupiah(bill.penalty)}</strong>
            </div>

            <div class="result-row">
                <span>Jatuh Tempo</span>
                <strong>${bill.dueDate}</strong>
            </div>

            <div class="result-row">
                <span>Status</span>
                ${statusHTML}
            </div>

            <div class="result-total">

                <span>Total Pembayaran</span>

                <strong>${formatRupiah(bill.total)}</strong>

            </div>

            ${
                bill.status === "unpaid"

                ? `
                    <button
                        class="primary-button"
                        onclick="showPaymentMethods()"
                    >
                        Lanjutkan Pembayaran
                        <i class="fa-solid fa-arrow-right"></i>
                    </button>
                `

                : `
                    <div class="empty-message">
                        Tagihan ini sudah lunas dan tidak dapat dibayar kembali.
                    </div>
                `
            }

        </div>

    `;

}

// ==========================================
// 10. SISTEM PEMBAYARAN BAYARKITA
// ==========================================

// Status pembayaran yang disimpan di browser

let paidBillKeys = JSON.parse(
    localStorage.getItem("paidBills") || "[]"
);


// Pulihkan status tagihan yang sudah dibayar

Object.keys(billData).forEach(category => {

    Object.keys(billData[category]).forEach(number => {

        const key = category + "-" + number;

        if (paidBillKeys.includes(key)) {

            billData[category][number].status = "paid";

        }

    });

});


// Variabel pembayaran aktif

let selectedPaymentMethod = null;

let activePaymentCode = "";

let paymentCountdown = null;


// ==========================================
// 11. MEMBUKA PILIHAN PEMBAYARAN
// ==========================================

function showPaymentMethods() {

    if (!currentBill) {

        showToast("Silakan cek tagihan terlebih dahulu.");

        return;

    }

    if (currentBill.status === "paid") {

        showToast("Tagihan ini sudah lunas.");

        return;

    }

    selectedPaymentMethod = null;

    document.getElementById("payment-detail").innerHTML = "";

    document.getElementById("payment-modal").classList.add("show");

    document.getElementById("payment-modal").setAttribute(
        "aria-hidden",
        "false"
    );

}


// ==========================================
// 12. MENUTUP MODAL PEMBAYARAN
// ==========================================

function closePaymentModal() {

    document.getElementById("payment-modal").classList.remove("show");

    document.getElementById("payment-modal").setAttribute(
        "aria-hidden",
        "true"
    );

    clearInterval(paymentCountdown);

}


// Tombol tutup

document.getElementById("close-payment").addEventListener(
    "click",
    closePaymentModal
);


// ==========================================
// 13. MEMILIH METODE PEMBAYARAN
// ==========================================

document.querySelectorAll(".method-card").forEach(button => {

    button.addEventListener("click", function() {

        const method = this.dataset.method;

        selectedPaymentMethod = method;

        // Tampilkan pilihan yang aktif

        document.querySelectorAll(".method-card").forEach(card => {

            card.classList.remove("selected");

        });

        this.classList.add("selected");

        // Buat detail metode

        renderPaymentDetail(method);

    });

});


// ==========================================
// 14. MEMBUAT KODE PEMBAYARAN
// ==========================================

function generatePaymentCode(prefix) {

    const randomNumber = Math.floor(
        1000000000 + Math.random() * 9000000000
    );

    return prefix + randomNumber;

}


// ==========================================
// 15. MENAMPILKAN DETAIL METODE
// ==========================================

function renderPaymentDetail(method) {

    const container = document.getElementById("payment-detail");

    const total = currentBill.total;

    clearInterval(paymentCountdown);


    // ------------------------------
    // VIRTUAL ACCOUNT
    // ------------------------------

    if (method === "va") {

        activePaymentCode = generatePaymentCode("880");

        container.innerHTML = `

            <div class="payment-info">

                <h3>
                    <i class="fa-solid fa-building-columns"></i>
                    Virtual Account
                </h3>

                <p>Bank pilihan: Bank BCA (SIMULASI)</p>

                <p>Nomor Virtual Account:</p>

                <div class="payment-number">
                    ${activePaymentCode}
                </div>

                <button class="copy-button" id="copy-payment-code">
                    <i class="fa-solid fa-copy"></i>
                    Salin Nomor VA
                </button>

                <hr style="margin:15px 0;border:0;border-top:1px solid #dce9e2">

                <p><strong>Instruksi pembayaran:</strong></p>

                <p>1. Buka menu transfer pada aplikasi bank.</p>

                <p>2. Pilih menu Virtual Account.</p>

                <p>3. Masukkan nomor VA di atas.</p>

                <p>4. Periksa nominal pembayaran.</p>

                <p>5. Dalam aplikasi demo ini, tekan tombol konfirmasi di bawah untuk menyelesaikan simulasi.</p>

                <h3 style="margin-top:18px">
                    Total: ${formatRupiah(total)}
                </h3>

                <button class="primary-button" id="confirm-payment">
                    Konfirmasi Pembayaran
                </button>

            </div>

        `;

    }


    // ------------------------------
    // QRIS
    // ------------------------------

    else if (method === "qris") {

        activePaymentCode = generatePaymentCode("QR");

        container.innerHTML = `

            <div class="payment-info">

                <h3>
                    <i class="fa-solid fa-qrcode"></i>
                    Pembayaran QRIS
                </h3>

                <p>Scan QR berikut untuk simulasi pembayaran.</p>

                <div class="qr-container">
                    <div id="qrcode"></div>
                </div>

                <div class="countdown" id="qr-countdown">
                    Berlaku selama 05:00
                </div>

                <h3 style="text-align:center;margin-top:15px">
                    ${formatRupiah(total)}
                </h3>

                <p style="text-align:center">
                    Kode transaksi: ${activePaymentCode}
                </p>

                <p style="text-align:center">
                    QR ini hanya untuk demonstrasi. Tidak dapat digunakan
                    untuk melakukan pembayaran sungguhan.
                </p>

                <button class="primary-button" id="confirm-payment">
                    Simulasikan Pembayaran Berhasil
                </button>

            </div>

        `;


        // Generate QR

        const qrContainer = document.getElementById("qrcode");

        if (typeof QRCode !== "undefined") {

            new QRCode(qrContainer, {

                text: "BAYARKITA-DEMO-" + activePaymentCode
                    + "-TOTAL-" + total,

                width: 180,

                height: 180,

                colorDark: "#087e68",

                colorLight: "#ffffff"

            });

        } else {

            qrContainer.textContent = "QR Code tidak dapat dimuat.";

        }


        // Countdown 5 menit

        startQRCountdown(300);

    }


    // ------------------------------
    // TELLER / KASIR
    // ------------------------------

    else if (method === "teller") {

        activePaymentCode = generatePaymentCode("77");

        container.innerHTML = `

            <div class="payment-info">

                <h3>
                    <i class="fa-solid fa-store"></i>
                    Pembayaran Teller / Kasir
                </h3>

                <p>Kode pembayaran kamu:</p>

                <div class="payment-number">
                    ${activePaymentCode}
                </div>

                <button class="copy-button" id="copy-payment-code">
                    <i class="fa-solid fa-copy"></i>
                    Salin Kode Pembayaran
                </button>

                <hr style="margin:15px 0;border:0;border-top:1px solid #dce9e2">

                <p><strong>Lokasi pembayaran simulasi:</strong></p>

                <p>BayarKita Payment Center</p>

                <p>Jl. Jenderal Sudirman No. 10, Jakarta Pusat</p>

                <p>Jam operasional: 08.00 - 17.00 WIB</p>

                <h3 style="margin-top:18px">
                    Total: ${formatRupiah(total)}
                </h3>

                <p>Gunakan kode tersebut sebagai referensi pembayaran demo.</p>

                <button class="primary-button" id="confirm-payment">
                    Simulasikan Pembayaran di Kasir
                </button>

            </div>

        `;

    }


    // Aktifkan tombol salin jika tersedia

    const copyButton = document.getElementById("copy-payment-code");

    if (copyButton) {

        copyButton.addEventListener("click", function() {

            navigator.clipboard.writeText(activePaymentCode)
                .then(() => showToast("Kode berhasil disalin!"))
                .catch(() => showToast("Tidak dapat menyalin kode."));

        });

    }


    // Aktifkan konfirmasi

    const confirmButton = document.getElementById("confirm-payment");

    if (confirmButton) {

        confirmButton.addEventListener("click", processPayment);

    }

}


// ==========================================
// 16. COUNTDOWN QRIS
// ==========================================

function startQRCountdown(seconds) {

    let remaining = seconds;

    const countdownElement = document.getElementById("qr-countdown");

    paymentCountdown = setInterval(function() {

        remaining--;

        const minutes = Math.floor(remaining / 60);

        const secondsLeft = remaining % 60;

        countdownElement.textContent =

            "Berlaku selama " +

            String(minutes).padStart(2, "0") +

            ":" +

            String(secondsLeft).padStart(2, "0");


        if (remaining <= 0) {

            clearInterval(paymentCountdown);

            countdownElement.textContent = "QRIS sudah kedaluwarsa.";

            document.getElementById("confirm-payment").disabled = true;

            document.getElementById("confirm-payment").textContent =
                "QRIS Kedaluwarsa";

        }

    }, 1000);

}


// ==========================================
// 17. PROSES PEMBAYARAN
// ==========================================


function processPayment() {

    if (!currentBill || !selectedPaymentMethod) {
        showToast("Silakan pilih metode pembayaran.");
        return;
    }

    if (currentBill.status === "paid") {
        showToast("Tagihan sudah lunas.");
        return;
    }

    if (appState.balance < currentBill.total) {
        showToast("Saldo simulasi tidak mencukupi.");
        return;
    }

    // Cegah klik pembayaran berulang
    const confirmButton = document.getElementById("confirm-payment");

    if (!confirmButton || confirmButton.disabled) {
        return;
    }

    // Loading pembayaran
    confirmButton.disabled = true;

    confirmButton.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
        Memproses pembayaran...
    `;

    // Simulasi proses pembayaran selama 1,5 detik
    setTimeout(function() {

        // Selesaikan transaksi
        completePayment();

    }, 1500);

}


// ==========================================
// 18. MENYELESAIKAN PEMBAYARAN
// ==========================================


// ==========================================
// 27. MENYELESAIKAN PEMBAYARAN TAGIHAN
// ==========================================

function completePayment() {

    const bill = currentBill;

    const paymentMethods = {

        va: "Virtual Account",

        qris: "QRIS",

        teller: "Teller / Kasir"

    };


    // Kurangi saldo simulasi

    appState.balance -= bill.total;

    updateBalance();


    // ==================================
    // JIKA PEMBAYARAN SPP
    // ==================================

    if (bill.category === "spp") {

        const student = sppData[bill.customerNumber];


        // Ubah status setiap cicilan terpilih

        bill.sppBillIds.forEach(id => {

            const sppBill = student.bills.find(
                item => item.id === id
            );

            if (sppBill && sppBill.status === "unpaid") {

                sppBill.status = "paid";

                if (!paidSppIds.includes(id)) {

                    paidSppIds.push(id);

                }

            }

        });


        // Simpan status cicilan

        localStorage.setItem(
            "paidSppIds",
            JSON.stringify(paidSppIds)
        );

    }


    // ==================================
    // JIKA PEMBAYARAN TAGIHAN UMUM
    // ==================================

    else {

        const billKey = bill.category + "-" + bill.customerNumber;

        bill.status = "paid";

        billData[bill.category][bill.customerNumber].status = "paid";


        if (!paidBillKeys.includes(billKey)) {

            paidBillKeys.push(billKey);

        }

        localStorage.setItem(
            "paidBills",
            JSON.stringify(paidBillKeys)
        );

    }


    // ==================================
    // SIMPAN TRANSAKSI
    // ==================================

    const transaction = {

        id: "TRX" + Date.now(),

        name: bill.name,

        category: bill.category,

        customerNumber: bill.customerNumber,

        amount: bill.amount,

        penalty: bill.penalty,

        total: bill.total,

        method: paymentMethods[selectedPaymentMethod],

        paymentCode: activePaymentCode,

        description: bill.sppDescriptions
            ? bill.sppDescriptions.join(", ")
            : bill.period,

        date: new Date().toLocaleString("id-ID"),

        status: "Berhasil"

    };


    appState.transactions.unshift(transaction);


    localStorage.setItem(
        "transactions",
        JSON.stringify(appState.transactions)
    );


    // Tutup modal pembayaran

    closePaymentModal();


    // Jika pembayaran SPP

    if (bill.category === "spp") {

        renderSppBills();

    } else {

        renderBillResult();

    }


    // Tampilkan bukti pembayaran

    showReceipt(transaction);


    showToast("Pembayaran berhasil!");

}



// ==========================================
// 19. MEMBUAT STRUK PEMBAYARAN
// ==========================================

function showReceipt(transaction) {

    const receiptModal = document.getElementById("receipt-modal");

    const receiptContent = document.getElementById("receipt-content");

    const categoryNames = {

    pln: "Listrik PLN",

    pdam: "PDAM",

    internet: "Internet",

    seminar: "Seminar / Event",

    spp: "Biaya Kuliah / SPP",

    pulsa: "Pulsa",
    
    data: "Paket Data"

};


    receiptContent.innerHTML = `

        <div class="receipt-header">

            <i class="fa-solid fa-circle-check"></i>

            <h2>BayarKita</h2>

            <p>Bukti Pembayaran Digital</p>

        </div>

        <div class="receipt-status">
            PEMBAYARAN BERHASIL
        </div>

        <div class="receipt-row">
            <span>ID Transaksi</span>
            <strong>${transaction.id}</strong>
        </div>

        <div class="receipt-row">
            <span>Tanggal</span>
            <strong>${transaction.date}</strong>
        </div>

        <div class="receipt-row">
            <span>Kategori</span>
            <strong>${categoryNames[transaction.category]}</strong>
        </div>

        <div class="receipt-row">
            <span>Nama Pelanggan</span>
            <strong>${transaction.name}</strong>
        </div>

        <div class="receipt-row">
            <span>Nomor Pelanggan</span>
            <strong>${transaction.customerNumber}</strong>
        </div>

        <div class="receipt-row">
            <span>Detail Tagihan</span>
            <strong>${transaction.description || "-"}</strong>
        </div>

        <div class="receipt-row">
            <span>Tagihan Pokok</span>
            <strong>${formatRupiah(transaction.amount)}</strong>
        </div>

        <div class="receipt-row">
            <span>Denda</span>
            <strong>${formatRupiah(transaction.penalty)}</strong>
        </div>

        <div class="receipt-row">
            <span>Metode Pembayaran</span>
            <strong>${transaction.method}</strong>
        </div>

        <div class="receipt-row">
            <span>Kode Pembayaran</span>
            <strong>${transaction.paymentCode}</strong>
        </div>

        <div class="receipt-total">
            <span>Total Dibayar</span>
            <strong>${formatRupiah(transaction.total)}</strong>
        </div>

        <p style="text-align:center;font-size:11px;color:#82918c;margin-top:20px">
            Terima kasih telah menggunakan BayarKita.
            <br>
            Ini adalah bukti transaksi simulasi.
        </p>

    `;


    receiptModal.classList.add("show");

    receiptModal.setAttribute("aria-hidden", "false");

}


// ==========================================
// 20. MENUTUP MODAL STRUK
// ==========================================

document.getElementById("close-receipt").addEventListener(
    "click",
    function() {

        document.getElementById("receipt-modal").classList.remove("show");

        document.getElementById("receipt-modal").setAttribute(
            "aria-hidden",
            "true"
        );

    }
);


// ==========================================
// 21. SISTEM SPP MAHASISWA
// ==========================================


// Menyimpan data cicilan yang sudah lunas

let paidSppIds = JSON.parse(
    localStorage.getItem("paidSppIds") || "[]"
);


// Pulihkan status pembayaran SPP

Object.values(sppData).forEach(student => {

    student.bills.forEach(bill => {

        if (paidSppIds.includes(bill.id)) {

            bill.status = "paid";

        }

    });

});


// Mahasiswa yang sedang diperiksa

let currentStudent = null;


// Tagihan SPP yang sedang dipilih

let selectedSppBills = [];


// ==========================================
// 22. TOMBOL CEK NIM
// ==========================================

document.getElementById("check-spp").addEventListener(
    "click",
    function() {

        const nimInput = document.getElementById("nim");

        const nim = nimInput.value.trim();

        const result = document.getElementById("spp-result");


        // Validasi NIM

        if (!/^[0-9]{12}$/.test(nim)) {

            result.innerHTML = `
                <div class="empty-message">
                    NIM harus terdiri dari 12 digit angka.
                </div>
            `;

            currentStudent = null;

            return;

        }


        // Loading

        result.innerHTML = `
            <div class="loading-state">

                <div class="spinner"></div>

                <p>Sedang mencari data mahasiswa...</p>

            </div>
        `;


        setTimeout(function() {

            const student = sppData[nim];


            // NIM tidak ditemukan

            if (!student) {

                currentStudent = null;

                result.innerHTML = `
                    <div class="empty-message">
                        Data mahasiswa tidak ditemukan.
                        Periksa kembali NIM kamu.
                    </div>
                `;

                return;

            }


            // Simpan mahasiswa aktif

            currentStudent = {

                nim: nim,

                ...student

            };


            selectedSppBills = [];


            // Tampilkan daftar cicilan

            renderSppBills();

        }, 1000);

    }
);


// ==========================================
// 23. MENAMPILKAN DAFTAR CICILAN
// ==========================================

function renderSppBills() {

    if (!currentStudent) return;

    const result = document.getElementById("spp-result");

    const student = currentStudent;


    // Informasi mahasiswa

    let html = `

        <div class="student-card">

            <h3>
                <i class="fa-solid fa-user-graduate"></i>
                Informasi Mahasiswa
            </h3>

            <div class="student-info">

                <div>
                    <small>NIM</small>
                    <strong>${student.nim}</strong>
                </div>

                <div>
                    <small>Nama Mahasiswa</small>
                    <strong>${student.name}</strong>
                </div>

                <div>
                    <small>Program Studi</small>
                    <strong>${student.major}</strong>
                </div>

                <div>
                    <small>Semester</small>
                    <strong>${student.semester}</strong>
                </div>

            </div>

        </div>


        <h3 style="margin-top:20px">
            Daftar Tagihan Semester
        </h3>

        <p style="font-size:12px;color:var(--muted);margin-top:5px">
            Pilih cicilan yang ingin dibayar.
        </p>

        <div class="spp-list">
    `;


    // Loop seluruh tagihan mahasiswa

    student.bills.forEach((bill, index) => {

        const isPaid = bill.status === "paid";

        const isSelected = selectedSppBills.includes(bill.id);


        html += `

            <div class="spp-item ${isPaid ? "paid" : ""}">

                <input

                    type="checkbox"

                    id="spp-${bill.id}"

                    value="${bill.id}"

                    ${isPaid ? "disabled" : ""}

                    ${isSelected ? "checked" : ""}

                    onchange="updateSppSelection()"

                    aria-label="Pilih ${bill.desc}"

                >

                <div class="spp-item-info">

                    <strong>
                        ${index + 1}. ${bill.desc}
                    </strong>

                    <small>
                        Kode Tagihan: ${bill.id}
                    </small>

                </div>

                <div class="spp-item-price">

                    <strong>
                        ${formatRupiah(bill.amount)}
                    </strong>

                    <span class="${isPaid ? "status-paid" : "status-unpaid"}">

                        ${isPaid ? "LUNAS" : "BELUM LUNAS"}

                    </span>

                </div>

            </div>

        `;

    });


    html += `

        </div>


        <div class="spp-search-code">

            <div>

                <label for="spp-bill-code">
                    Cari Kode Tagihan
                </label>

                <input
                    type="text"
                    id="spp-bill-code"
                    placeholder="Masukkan kode tagihan"
                >

            </div>

            <button
                class="primary-button"
                id="search-spp-code"
                type="button"
            >
                Cari
            </button>

        </div>


        <div id="spp-code-detail"></div>


        <div class="spp-total">

            <div>

                <span>Total Tagihan Dipilih</span>

                <strong id="spp-total-amount">
                    Rp0
                </strong>

            </div>

            <button
                class="primary-button"
                id="pay-spp"
                disabled
                type="button"
            >
                Pilih Tagihan Dahulu
            </button>

        </div>

    `;


    result.innerHTML = html;


    // Aktifkan pencarian kode

    document.getElementById("search-spp-code").addEventListener(
        "click",
        searchSppBill
    );


    // Aktifkan pembayaran

    document.getElementById("pay-spp").addEventListener(
        "click",
        prepareSppPayment
    );


    // Perbarui total

    updateSppSelection();

}


// ==========================================
// 24. MENGHITUNG TOTAL CICILAN
// ==========================================

function updateSppSelection() {

    if (!currentStudent) return;


    // Ambil semua checkbox terpilih

    const checkboxes = document.querySelectorAll(
        "#spp-result .spp-item input:checked:not(:disabled)"
    );


    selectedSppBills = Array.from(checkboxes).map(
        checkbox => checkbox.value
    );


    // Hitung total

    let total = 0;


    selectedSppBills.forEach(id => {

        const bill = currentStudent.bills.find(
            item => item.id === id
        );

        if (bill && bill.status === "unpaid") {

            total += bill.amount;

        }

    });


    document.getElementById("spp-total-amount").textContent =
        formatRupiah(total);


    // Atur tombol bayar

    const payButton = document.getElementById("pay-spp");

    payButton.disabled = total === 0;

    payButton.textContent = total > 0

        ? "Bayar " + formatRupiah(total)

        : "Pilih Tagihan Dahulu";

}


// ==========================================
// 25. PENCARIAN KODE TAGIHAN
// ==========================================


function searchSppBill() {

    // Pastikan mahasiswa sudah dicari
    if (!currentStudent) {
        showToast("Cari NIM mahasiswa terlebih dahulu.");
        return;
    }

    // Ambil elemen input dan tempat hasil pencarian
    const input = document.getElementById("spp-bill-code");
    const detail = document.getElementById("spp-code-detail");

    // Ambil kode yang dimasukkan
    const code = input.value.trim();

    // Validasi input kosong
    if (code === "") {
        detail.innerHTML = `
            <div class="empty-message">
                Masukkan kode tagihan terlebih dahulu.
            </div>
        `;
        return;
    }

    // Cari kode berdasarkan data mahasiswa aktif
    const bill = currentStudent.bills.find(item => {
        return String(item.id) === code;
    });

    // Jika kode tidak ditemukan
    if (!bill) {
        detail.innerHTML = `
            <div class="empty-message">
                <strong>Kode tagihan tidak ditemukan!</strong>
                <p>Periksa kembali kode tagihan kamu.</p>
                <p>NIM: ${currentStudent.nim}</p>
                <p>Kode: ${code}</p>
            </div>
        `;
        return;
    }

    // Tentukan status tagihan
    const isPaid = bill.status === "paid";

    // Tampilkan detail tagihan
    detail.innerHTML = `
        <div class="result-card">

            <h3>
                <i class="fa-solid fa-file-invoice"></i>
                Detail Kode Tagihan
            </h3>

            <div class="result-row">
                <span>Kode Tagihan</span>
                <strong>${bill.id}</strong>
            </div>

            <div class="result-row">
                <span>Nama Mahasiswa</span>
                <strong>${currentStudent.name}</strong>
            </div>

            <div class="result-row">
                <span>NIM</span>
                <strong>${currentStudent.nim}</strong>
            </div>

            <div class="result-row">
                <span>Deskripsi</span>
                <strong>${bill.desc}</strong>
            </div>

            <div class="result-row">
                <span>Semester</span>
                <strong>${currentStudent.semester}</strong>
            </div>

            <div class="result-row">
                <span>Jumlah Tagihan</span>
                <strong>${formatRupiah(bill.amount)}</strong>
            </div>

            <div class="result-row">
                <span>Status</span>
                <strong class="${isPaid ? "status-paid" : "status-unpaid"}">
                    ${isPaid ? "LUNAS" : "BELUM LUNAS"}
                </strong>
            </div>

        </div>
    `;

    // Jika tagihan sudah lunas, jangan pilih checkbox
    if (isPaid) {
        showToast("Tagihan ini sudah lunas.");
        return;
    }

    // Pilih checkbox secara otomatis
    const checkbox = document.getElementById("spp-" + bill.id);

    if (checkbox) {
        checkbox.checked = true;

        // Hitung ulang total pembayaran
        updateSppSelection();
    }

    showToast("Tagihan berhasil ditemukan!");
}

// ==========================================
// 26. MENYIAPKAN PEMBAYARAN SPP
// ==========================================

function prepareSppPayment() {

    if (!currentStudent || selectedSppBills.length === 0) {

        showToast("Pilih minimal satu tagihan.");

        return;

    }


    const selectedBills = currentStudent.bills.filter(
        bill =>
            selectedSppBills.includes(bill.id) &&
            bill.status === "unpaid"
    );


    if (selectedBills.length === 0) {

        showToast("Tidak ada tagihan yang belum lunas.");

        return;

    }


    const total = selectedBills.reduce(
        (sum, bill) => sum + bill.amount,
        0
    );


    // Gunakan sistem pembayaran yang sudah dibuat

    currentBill = {

        category: "spp",

        name: currentStudent.name,

        address: currentStudent.major,

        period: currentStudent.semester,

        customerNumber: currentStudent.nim,

        amount: total,

        penalty: 0,

        total: total,

        status: "unpaid"

    };


    // Simpan detail cicilan yang dipilih

    currentBill.sppBillIds = selectedBills.map(
        bill => bill.id
    );

    currentBill.sppDescriptions = selectedBills.map(
        bill => bill.desc
    );


    // Buka tiga metode pembayaran

    showPaymentMethods();

}


// ==========================================
// 28. SISTEM PULSA DAN PAKET DATA
// ==========================================

let selectedMobileProduct = null;
let detectedProvider = null;
let mobilePurchaseInProgress = false;


// ==========================================
// 29. ELEMEN HALAMAN PULSA
// ==========================================

const phoneInput = document.getElementById("phone-number");
const providerSelect = document.getElementById("provider");
const productTypeSelect = document.getElementById("product-type");
const productSelect = document.getElementById("pulsa-nominal");
const productPrice = document.getElementById("pulsa-price");
const phoneMessage = document.getElementById("phone-message");
const buyPulsaButton = document.getElementById("buy-pulsa");
const pulsaResult = document.getElementById("pulsa-result");


// ==========================================
// 30. DETEKSI PROVIDER OTOMATIS
// ==========================================

function detectProvider(phoneNumber) {

    for (const provider in providerPrefixes) {

        const prefixes = providerPrefixes[provider];

        const found = prefixes.some(prefix =>
            phoneNumber.startsWith(prefix)
        );

        if (found) {
            return provider;
        }

    }

    return null;

}


// ==========================================
// 31. VALIDASI NOMOR HP
// ==========================================

function validatePhoneNumber() {

    const phone = phoneInput.value.trim();

    detectedProvider = null;

    providerSelect.value = "";

    if (phone === "") {

        phoneMessage.textContent =
            "Masukkan nomor HP yang diawali angka 08.";

        phoneMessage.style.color = "";

        return false;

    }

    if (!/^08[0-9]{8,11}$/.test(phone)) {

        phoneMessage.textContent =
            "Nomor HP harus terdiri dari 10-13 digit dan diawali 08.";

        phoneMessage.style.color = "#e53935";

        return false;

    }

    detectedProvider = detectProvider(phone);

    if (!detectedProvider) {

        phoneMessage.textContent =
            "Provider tidak dikenali. Periksa kembali nomor HP.";

        phoneMessage.style.color = "#e53935";

        return false;

    }

    providerSelect.value = detectedProvider;

    phoneMessage.textContent =
        "Provider terdeteksi: " + detectedProvider;

    phoneMessage.style.color = "#087e68";

    return true;

}


// Deteksi saat nomor diketik

phoneInput.addEventListener("input", function() {

    validatePhoneNumber();

    pulsaResult.innerHTML = "";

});


// ==========================================
// 32. MENAMPILKAN PILIHAN PRODUK
// ==========================================

function renderMobileProducts() {

    const type = productTypeSelect.value;

    const products = mobileProducts[type];

    selectedMobileProduct = null;

    productSelect.innerHTML =
        '<option value="">Pilih produk</option>';

    productPrice.innerHTML = "";

    pulsaResult.innerHTML = "";

    products.forEach((product, index) => {

        const option = document.createElement("option");

        option.value = index;

        option.textContent =
            product.name + " - " + formatRupiah(product.price);

        productSelect.appendChild(option);

    });

}


// ==========================================
// 33. MENAMPILKAN HARGA PRODUK
// ==========================================

function updateMobilePrice() {

    const type = productTypeSelect.value;

    const index = productSelect.value;

    if (index === "") {

        selectedMobileProduct = null;

        productPrice.innerHTML = "";

        return;

    }

    selectedMobileProduct = mobileProducts[type][Number(index)];

    productPrice.innerHTML = `

        <div class="result-total">

            <span>Harga Produk</span>

            <strong>
                ${formatRupiah(selectedMobileProduct.price)}
            </strong>

        </div>

    `;

}


// Event perubahan jenis produk

productTypeSelect.addEventListener(
    "change",
    renderMobileProducts
);


// Event perubahan pilihan produk

productSelect.addEventListener(
    "change",
    updateMobilePrice
);


// ==========================================
// 34. KONFIRMASI PEMBELIAN
// ==========================================

buyPulsaButton.addEventListener("click", function() {

    if (!validatePhoneNumber()) {

        showToast("Periksa kembali nomor HP.");

        return;

    }

    if (!selectedMobileProduct) {

        showToast("Silakan pilih produk terlebih dahulu.");

        return;

    }

    if (mobilePurchaseInProgress) return;

    const phone = phoneInput.value.trim();

    const product = selectedMobileProduct;

    const type = productTypeSelect.value;

    const typeName = type === "pulsa"
        ? "Pulsa"
        : "Paket Data";

    pulsaResult.innerHTML = `

        <div class="result-card">

            <h3>
                <i class="fa-solid fa-mobile-screen"></i>
                Konfirmasi Pembelian
            </h3>

            <div class="result-row">
                <span>Nomor HP</span>
                <strong>${phone}</strong>
            </div>

            <div class="result-row">
                <span>Provider</span>
                <strong>${detectedProvider}</strong>
            </div>

            <div class="result-row">
                <span>Jenis Produk</span>
                <strong>${typeName}</strong>
            </div>

            <div class="result-row">
                <span>Produk</span>
                <strong>${product.name}</strong>
            </div>

            <div class="result-total">
                <span>Total Pembayaran</span>
                <strong>${formatRupiah(product.price)}</strong>
            </div>

            <p style="font-size:12px;color:var(--muted)">
                Pembayaran menggunakan saldo simulasi BayarKita.
            </p>

            <button
                class="primary-button"
                id="confirm-mobile-purchase"
                type="button"
            >
                Konfirmasi Pembelian
            </button>

            <button
                class="secondary-button"
                id="cancel-mobile-purchase"
                type="button"
            >
                Batalkan
            </button>

        </div>

    `;


    document.getElementById("confirm-mobile-purchase")
        .addEventListener("click", processMobilePurchase);

    document.getElementById("cancel-mobile-purchase")
        .addEventListener("click", function() {

            pulsaResult.innerHTML = "";

            showToast("Pembelian dibatalkan.");

        });

});


// ==========================================
// 35. PROSES PEMBELIAN PULSA DAN DATA
// ==========================================

function processMobilePurchase() {

    if (mobilePurchaseInProgress) return;

    if (!validatePhoneNumber() || !selectedMobileProduct) {

        showToast("Data pembelian tidak valid.");

        return;

    }

    const product = selectedMobileProduct;

    const phone = phoneInput.value.trim();

    const type = productTypeSelect.value;

    // Validasi saldo

    if (appState.balance < product.price) {

        showToast("Saldo simulasi tidak mencukupi.");

        return;

    }

    mobilePurchaseInProgress = true;

    const confirmButton = document.getElementById(
        "confirm-mobile-purchase"
    );

    confirmButton.disabled = true;

    confirmButton.textContent = "Memproses pembelian...";


    // Simulasi proses pembelian

    setTimeout(function() {

        // Kurangi saldo

        appState.balance -= product.price;

        updateBalance();


        // Buat transaksi

        const transaction = {

            id: "TRX" + Date.now(),

            name: "Pengisian " +
                (type === "pulsa" ? "Pulsa" : "Paket Data"),

            category: type,

            customerNumber: phone,

            amount: product.price,

            penalty: 0,

            total: product.price,

            method: "Saldo Simulasi",

            paymentCode: "MOB" + Date.now(),

            description:
                product.name + " - " + detectedProvider,

            date: new Date().toLocaleString("id-ID"),

            status: "Berhasil"

        };


        // Simpan transaksi

        appState.transactions.unshift(transaction);

        localStorage.setItem(
            "transactions",
            JSON.stringify(appState.transactions)
        );


        // Tampilkan hasil

        pulsaResult.innerHTML = `

            <div class="result-card">

                <h3 style="color:#087e68">
                    <i class="fa-solid fa-circle-check"></i>
                    Pembelian Berhasil!
                </h3>

                <p>
                    ${product.name} berhasil dibeli untuk nomor
                    ${phone}.
                </p>

                <div class="result-total">

                    <span>Total Pembayaran</span>

                    <strong>${formatRupiah(product.price)}</strong>

                </div>

                <p style="font-size:12px;color:var(--muted)">
                    Transaksi berhasil disimpan ke riwayat.
                </p>

            </div>

        `;


        // Reset proses

        mobilePurchaseInProgress = false;

        selectedMobileProduct = null;

        productSelect.value = "";

        productPrice.innerHTML = "";


        // Tampilkan struk

        showReceipt(transaction);

        showToast("Pembelian berhasil!");

    }, 1500);

};


// ==========================================
// 36. INISIALISASI PRODUK
// ==========================================

renderMobileProducts();


// ==========================================
// 37. SISTEM RIWAYAT TRANSAKSI
// ==========================================


// ==========================================
// 38. FORMAT KATEGORI TRANSAKSI
// ==========================================

function getCategoryName(category) {

    const categories = {

        pln: "Listrik PLN",
        pdam: "PDAM",
        internet: "Internet",
        seminar: "Seminar / Event",
        spp: "Biaya Kuliah / SPP",
        pulsa: "Pulsa",
        data: "Paket Data"

    };

    return categories[category] || category;

}


// ==========================================
// 39. KEAMANAN TAMPILAN TEKS
// ==========================================

function escapeHistoryText(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];

    });

}


// ==========================================
// 40. MENAMPILKAN RIWAYAT TRANSAKSI
// ==========================================

function renderHistory(searchKeyword = "") {

    const historyList = document.getElementById("history-list");

    if (!historyList) return;

    const keyword = searchKeyword.toLowerCase().trim();

    // Ambil transaksi dari state aplikasi

    const transactions = appState.transactions.filter(transaction => {

        const searchableText = [

            transaction.id,
            transaction.name,
            transaction.customerNumber,
            transaction.category,
            getCategoryName(transaction.category),
            transaction.method

        ].join(" ").toLowerCase();

        return searchableText.includes(keyword);

    });


    // Jika tidak ada transaksi

    if (transactions.length === 0) {

        historyList.innerHTML = keyword

            ? `
                <div class="empty-message">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    Transaksi yang kamu cari tidak ditemukan.
                </div>
            `

            : `
                <div class="empty-message">
                    <i class="fa-solid fa-clock-rotate-left"></i>
                    <p>Belum ada transaksi.</p>
                    <small>
                        Transaksi yang berhasil dilakukan akan muncul di sini.
                    </small>
                </div>
            `;

        return;

    }


    // Buat tabel riwayat

    let html = `

        <div class="history-table-wrapper">

            <table class="history-table">

                <thead>

                    <tr>
                        <th>No</th>
                        <th>ID Transaksi</th>
                        <th>Tanggal</th>
                        <th>Nama</th>
                        <th>Kategori</th>
                        <th>Nomor Pelanggan</th>
                        <th>Metode</th>
                        <th>Total</th>
                        <th>Status</th>
                    </tr>

                </thead>

                <tbody>

    `;


    transactions.forEach((transaction, index) => {

        html += `

            <tr>

                <td>${index + 1}</td>

                <td>
                    <strong>
                        ${escapeHistoryText(transaction.id)}
                    </strong>
                </td>

                <td>
                    ${escapeHistoryText(transaction.date)}
                </td>

                <td>
                    ${escapeHistoryText(transaction.name)}
                </td>

                <td>
                    ${escapeHistoryText(
                        getCategoryName(transaction.category)
                    )}
                </td>

                <td>
                    ${escapeHistoryText(transaction.customerNumber)}
                </td>

                <td>
                    ${escapeHistoryText(transaction.method)}
                </td>

                <td>
                    <strong>
                        ${formatRupiah(Number(transaction.total) || 0)}
                    </strong>
                </td>

                <td>
                    <span class="status-paid">
                        ${escapeHistoryText(transaction.status)}
                    </span>
                </td>

            </tr>

        `;

    });


    html += `

                </tbody>

            </table>

        </div>

        <p class="history-total">
            Menampilkan ${transactions.length} transaksi.
        </p>

    `;


    historyList.innerHTML = html;

}


// ==========================================
// 41. PENCARIAN RIWAYAT TRANSAKSI
// ==========================================

const historySearch = document.getElementById("history-search");

if (historySearch) {

    historySearch.addEventListener("input", function() {

        renderHistory(this.value);

    });

}


// ==========================================
// 42. MENGHAPUS SELURUH RIWAYAT
// ==========================================

const clearHistoryButton = document.getElementById("clear-history");

if (clearHistoryButton) {

    clearHistoryButton.addEventListener("click", function() {

        if (appState.transactions.length === 0) {

            showToast("Belum ada riwayat transaksi.");

            return;

        }

        const confirmation = confirm(
            "Apakah kamu yakin ingin menghapus seluruh riwayat transaksi?"
        );

        if (!confirmation) return;


        // Kosongkan transaksi

        appState.transactions = [];


        // Simpan perubahan ke LocalStorage

        localStorage.setItem(
            "transactions",
            JSON.stringify(appState.transactions)
        );


        // Perbarui tampilan

        renderHistory();

        showToast("Seluruh riwayat transaksi berhasil dihapus!");

    });

}


// ==========================================
// 43. INISIALISASI RIWAYAT TRANSAKSI
// ==========================================

renderHistory();
