const inputText = document.getElementById('inputText');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const qrImage = document.getElementById('qrImage');
const status = document.getElementById('status');
let currentQrData = '';

generateBtn.addEventListener('click', async () => {
  const text = inputText.value.trim();
  if (!text) {
    status.textContent = 'Please enter text or a website link first.';
    qrImage.style.display = 'none';
    downloadBtn.style.display = 'none';
    return;
  }
  try {
    status.textContent = 'Generating QR code...';
    currentQrData = await window.qrApp.generate(text);
    qrImage.src = currentQrData;
    qrImage.style.display = 'block';
    status.textContent = 'QR code generated successfully!';
    downloadBtn.style.display = 'block';
  } catch (error) {
    status.textContent = error.message || 'Could not generate QR code.';
  }
});

downloadBtn.addEventListener('click', () => {
  if (!currentQrData) return;
  const link = document.createElement('a');
  link.href = currentQrData;
  link.download = 'my-qr-code.png';
  link.click();
});
