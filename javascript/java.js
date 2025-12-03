// 1. KHAI BÁO BIẾN TOÀN CỤC (Lưu trữ thông tin suốt quá trình chơi)
let soDu = 10000000; // 10 triệu
let cuaDatCuoc = ""; // Người dùng chọn 'TAI' hay 'XỈU'

// Hàm format tiền cho đẹp (VD: 10000000 -> 10.000.000)
function formatTien(tien) {
  return tien.toLocaleString("vi-VN");
}

// Hàm lấy hình ảnh (Giữ nguyên như cũ)
function layHinhAnh(so) {
  let linkAnh = "";
  switch (so) {
    case 1:
      linkAnh =
        "https://upload.wikimedia.org/wikipedia/commons/1/1b/Dice-1-b.svg";
      break;
    case 2:
      linkAnh =
        "https://upload.wikimedia.org/wikipedia/commons/5/5f/Dice-2-b.svg";
      break;
    case 3:
      linkAnh =
        "https://upload.wikimedia.org/wikipedia/commons/b/b1/Dice-3-b.svg";
      break;
    case 4:
      linkAnh =
        "https://upload.wikimedia.org/wikipedia/commons/f/fd/Dice-4-b.svg";
      break;
    case 5:
      linkAnh =
        "https://upload.wikimedia.org/wikipedia/commons/0/08/Dice-5-b.svg";
      break;
    case 6:
      linkAnh =
        "https://upload.wikimedia.org/wikipedia/commons/2/26/Dice-6-b.svg";
      break;
  }
  return `<img src="${linkAnh}" alt="Mặt ${so}">`;
}

// Hàm xử lý khi người chơi bấm nút chọn Tài hoặc Xỉu
function chonCua(loai) {
  cuaDatCuoc = loai; // Lưu lựa chọn

  // Cập nhật giao diện (Thêm viền vàng cho nút được chọn)
  document.getElementById("btnTai").classList.remove("selected");
  document.getElementById("btnXiu").classList.remove("selected");

  if (loai === "TAI") {
    document.getElementById("btnTai").classList.add("selected");
  } else {
    document.getElementById("btnXiu").classList.add("selected");
  }

  document.getElementById("thongBaoCuoc").innerText = `Đang đặt: ${loai}`;
}

function choiTaiXiu() {
  let tienCuocInput = document.getElementById("tienCuoc").value;
  let tienCuoc = parseInt(tienCuocInput); // Chuyển chữ thành số

  // --- BƯỚC KIỂM TRA ĐIỀU KIỆN (VALIDATION) ---
  // 1. Kiểm tra tiền nhập vào
  if (!tienCuoc || tienCuoc < 100000) {
    alert("Vui lòng cược tối thiểu 100.000 VNĐ!");
    return; // Dừng hàm, không lắc
  }

  // 2. Kiểm tra số dư
  if (tienCuoc > soDu) {
    alert("Bạn không đủ tiền!");
    return;
  }

  // 3. Kiểm tra đã chọn cửa chưa
  if (cuaDatCuoc === "") {
    alert("Vui lòng chọn TÀI hoặc XỈU trước khi lắc!");
    return;
  }
  // ----------------------------------------------

  // Lấy các phần tử giao diện
  let die1 = document.getElementById("die1");
  let die2 = document.getElementById("die2");
  let die3 = document.getElementById("die3");
  let resultBox = document.getElementById("result");
  let btnPlay = document.querySelector("button[onclick='choiTaiXiu()']"); // Nút Lắc

  // Khóa giao diện
  btnPlay.disabled = true;
  btnPlay.innerText = "Đang lắc...";

  // Trừ tiền tạm thời (hoặc giữ nguyên chờ kết quả, ở đây ta chờ kết quả mới trừ/cộng)
  resultBox.innerHTML = `Đã cược ${formatTien(
    tienCuoc
  )} vào cửa ${cuaDatCuoc}...`;

  // Hiệu ứng rung và nháy hình
  die1.classList.add("dang-lac");
  die2.classList.add("dang-lac");
  die3.classList.add("dang-lac");

  let hieuUngNhaySo = setInterval(function () {
    die1.innerHTML = layHinhAnh(Math.floor(Math.random() * 6) + 1);
    die2.innerHTML = layHinhAnh(Math.floor(Math.random() * 6) + 1);
    die3.innerHTML = layHinhAnh(Math.floor(Math.random() * 6) + 1);
  }, 50);

  // Hẹn giờ trả kết quả (1.5 giây)
  setTimeout(function () {
    clearInterval(hieuUngNhaySo);
    die1.classList.remove("dang-lac");
    die2.classList.remove("dang-lac");
    die3.classList.remove("dang-lac");

    // Sinh kết quả thật
    let so1 = Math.floor(Math.random() * 6) + 1;
    let so2 = Math.floor(Math.random() * 6) + 1;
    let so3 = Math.floor(Math.random() * 6) + 1;
    die1.innerHTML = layHinhAnh(so1);
    die2.innerHTML = layHinhAnh(so2);
    die3.innerHTML = layHinhAnh(so3);

    // Tính toán thắng thua
    let tong = so1 + so2 + so3;
    let ketQuaVang = "";

    if (tong === 3 || tong === 18) {
      ketQuaVang = "BAO";
    } else if (tong >= 11 && tong <= 17) {
      ketQuaVang = "TAI"; // Khớp với nút chọn TÀI
    } else {
      // [SỬA DÒNG NÀY]
      // Cũ: ketQuaVang = "XIU";
      // Mới: Thêm dấu hỏi vào để khớp với nút bấm bên HTML
      ketQuaVang = "XỈU";
    }

    // Xử lý tiền
    let thongBao = "";

    if (ketQuaVang === "BAO") {
      // Vào bão thì luôn thua
      soDu = soDu - tienCuoc;
      thongBao = "NHÀ CÁI ĂN HẾT (BÃO)! Bạn mất cược.";
    } else if (ketQuaVang === cuaDatCuoc) {
      // Thắng: Cộng thêm tiền cược
      soDu = soDu + tienCuoc;
      thongBao = `CHÚC MỪNG! Bạn thắng ${formatTien(tienCuoc)} VNĐ`;
    } else {
      // Thua: Trừ tiền cược
      soDu = soDu - tienCuoc;
      thongBao = "RẤT TIẾC! Bạn đã đoán sai.";
    }

    // Cập nhật số dư mới lên màn hình
    document.getElementById("balance-display").innerText = `Số dư: ${formatTien(
      soDu
    )} VNĐ`;

    // Hiển thị kết quả text
    let tenKetQuaTV =
      ketQuaVang === "TAI" ? "TÀI" : ketQuaVang === "XỈU" ? "XỈU" : "BÃO";
    resultBox.innerHTML = `Tổng: <b>${tong} (${tenKetQuaTV})</b><br>${thongBao}`;

    // Mở khóa nút
    btnPlay.disabled = false;
    btnPlay.innerText = "Lắc Xúc Xắc";

    // Reset lựa chọn để bắt buộc chọn lại (tùy chọn)
    cuaDatCuoc = "";
    document.getElementById("thongBaoCuoc").innerText =
      "Hãy chọn cửa cho ván mới";
    document.getElementById("btnTai").classList.remove("selected");
    document.getElementById("btnXiu").classList.remove("selected");
  }, 1500);
}
