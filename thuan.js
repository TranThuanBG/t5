function openPopup() {
    document.getElementById("SECTION_POPUP").style.display = "flex";
}

function closePopup() {
    document.getElementById("SECTION_POPUP").style.display = "none";
}

// Đóng khi click ra ngoài
window.onclick = function(e) {
    if (e.target.id === "SECTION_POPUP") {
        closePopup();
    }
}


document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector(".ladi-form");

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        // Lấy dữ liệu từ form
        const data = {
            maThe: form.form_item10.value,
            hoTen: form.form_item11.value,
            soDienThoai: form.form_item12.value,
            soDTNguoiThan: form.form_item13.value,
            cccd: form.form_item14.value,
            diaChiThuongTru: form.form_item15.value,
            diaChiTamTru: form.form_item16.value,
            soDTChuTro: form.form_item17.value
        };

        // 🔑 Thay link này bằng URL Web App của Google Apps Script (deploy dạng doPost)
        const scriptURL = "https://script.google.com/macros/s/AKfycbwMnj-wR-TvrdacZYBdXmcO84W0m2IcwlI2H5qaOYaH85PzhQ00iIOimp8yEBoPSpQxIg/exec";
        fetch(scriptURL, {
                method: "POST",
                body: JSON.stringify(data)
            })
            .then(response => response.text())
            .then(result => {
                alert("✅ Gửi thành công!");
                form.reset();
            })
            .catch(error => {
                console.error("Error!", error.message);
                alert("❌ Có lỗi xảy ra, vui lòng thử lại.");
            });
    });
});