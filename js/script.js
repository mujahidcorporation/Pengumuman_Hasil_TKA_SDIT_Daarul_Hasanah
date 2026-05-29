let siswaData = [];

fetch("data/siswa.json")
  .then(response => response.json())
  .then(data => {
    siswaData = data;
  });

function cekHasil() {

  const nisnInput =
    document.getElementById("nisn").value.trim();

  const namaInput =
    document.getElementById("nama").value
    .trim()
    .toLowerCase();

  const hasil =
    document.getElementById("hasil");

  const siswa = siswaData.find(
    item =>
      item.nisn === nisnInput &&
      item.nama.toLowerCase() === namaInput
  );

  if (siswa) {

    hasil.innerHTML = `
      <div
        id="pdf-area"
        class="hasil-card"
      >
        <img
        src="assets/1.png"
        alt="Logo Sekolah"class="logo-sekolah"/>
        <div class="pdf-header">
          <h2>HASIL TKA</h2>
          <p>SDIT DAARUL HASANAH</p>
        </div>

        <div class="pdf-body">
          <p><strong>NISN:</strong> ${siswa.nisn}</p>
          <p><strong>Nama:</strong> ${siswa.nama}</p>
          <p><strong>Nilai Matematika:</strong> ${siswa.matematika}</p>
          <p><strong>Nilai Bahasa Indonesia:</strong> ${siswa.bahasaIndonesia}</p>
          <p><strong>Keterangan:</strong> ${siswa.keterangan}</p>
        </div>

        <button
          class="download-btn"
          onclick="downloadPDF()"
        >
          Download PDF
        </button>

      </div>
    `;

  } else {

    hasil.innerHTML = `
      <p style="color:red;text-align:center;">
        Data tidak ditemukan
      </p>
    `;
  }
}

async function downloadPDF() {
  const area = document.getElementById("pdf-area");

  // tombol download
  const tombol = area.querySelector(".download-btn");

  // sembunyikan tombol sebelum capture
  tombol.style.display = "none";

  const canvas = await html2canvas(area, {
    scale: 2
  });

  const imgData = canvas.toDataURL("image/png");

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF("p", "mm", "a4");

  const pdfWidth = 190;
  const pdfHeight =
    (canvas.height * pdfWidth) / canvas.width;

  pdf.addImage(
    imgData,
    "PNG",
    10,
    10,
    pdfWidth,
    pdfHeight
  );

  pdf.save("hasil-tka.pdf");

  // tampilkan lagi setelah selesai
  tombol.style.display = "block";
}