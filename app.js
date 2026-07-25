document.addEventListener('DOMContentLoaded', () => {
  // --- UI Elements ---
  const qrTextInput = document.getElementById('qr-text');
  const dotStyleSelect = document.getElementById('dot-style');
  const cornerSquareSelect = document.getElementById('corner-square-style');
  const cornerDotSelect = document.getElementById('corner-dot-style');
  
  const bgColorInput = document.getElementById('bg-color');
  const bgColorHex = document.getElementById('bg-color-hex');
  const fgTypeSelect = document.getElementById('fg-type');
  
  const fgColor1Input = document.getElementById('fg-color-1');
  const fgColor1Hex = document.getElementById('fg-color-1-hex');
  const fgColor1Label = document.getElementById('fg-color-1-label');
  
  const fgColor2Row = document.getElementById('fg-color-2-row');
  const fgColor2Input = document.getElementById('fg-color-2');
  const fgColor2Hex = document.getElementById('fg-color-2-hex');
  
  const gradientTypeGroup = document.getElementById('gradient-type-group');
  const gradientTypeSelect = document.getElementById('gradient-type');
  
  const logoFileInput = document.getElementById('logo-file');
  const logoBrowseBtn = document.getElementById('logo-browse-btn');
  const logoClearBtn = document.getElementById('logo-clear-btn');
  const fileNameLabel = document.getElementById('file-name');
  const logoSizeInput = document.getElementById('logo-size');
  const logoSizeValue = document.getElementById('logo-size-value');
  const logoBgClearCheckbox = document.getElementById('logo-bg-clear');
  
  const previewContainer = document.getElementById('qr-preview-container');
  const downloadPngBtn = document.getElementById('download-png');
  const downloadSvgBtn = document.getElementById('download-svg');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const toastContainer = document.getElementById('toast-container');
  
  const eccLevelLabel = document.getElementById('ecc-level');
  const reliabilityBadge = document.getElementById('reliability-badge');
  const reliabilityLogoTip = document.getElementById('reliability-logo-tip');

  // --- App State ---
  let logoDataUrl = '';
  let activeTheme = 'dark';

  // Initialize Lucide Icons
  lucide.createIcons();

  // --- Helper: Format and Sync Hex Labels ---
  function syncHexLabel(pickerInput, labelElement) {
    labelElement.textContent = pickerInput.value.toUpperCase();
  }

  // --- Initialize styled QR Code Instance ---
  const qrCode = new QRCodeStyling({
    width: 280,
    height: 280,
    type: 'canvas',
    data: qrTextInput.value,
    image: '',
    dotsOptions: {
      color: '#6366f1',
      type: 'rounded'
    },
    backgroundOptions: {
      color: '#ffffff'
    },
    imageOptions: {
      crossOrigin: 'anonymous',
      margin: 5,
      hideBackgroundDots: true,
      imageSize: 0.15
    },
    cornersSquareOptions: {
      type: 'extra-rounded',
      color: '#6366f1'
    },
    cornersDotOptions: {
      type: 'dot',
      color: '#6366f1'
    },
    qrOptions: {
      typeNumber: 0,
      mode: 'Byte',
      errorCorrectionLevel: 'M' // Default to Medium (15% coverage recovery)
    }
  });

  // Render QR Code inside preview container
  qrCode.append(previewContainer);

  // --- Update QR Code Logic ---
  function updateQrCode() {
    const textContent = qrTextInput.value.trim() || ' ';
    const dotStyle = dotStyleSelect.value;
    const cornerSquareStyle = cornerSquareSelect.value;
    const cornerDotStyle = cornerDotSelect.value;
    const backgroundCol = bgColorInput.value;
    const fgType = fgTypeSelect.value;
    const fgCol1 = fgColor1Input.value;
    const fgCol2 = fgColor2Input.value;
    const gradType = gradientTypeSelect.value;
    const logoSize = parseInt(logoSizeInput.value, 10) / 100;
    const clearBgBehindLogo = logoBgClearCheckbox.checked;

    // Sync Hex text badges
    syncHexLabel(bgColorInput, bgColorHex);
    syncHexLabel(fgColor1Input, fgColor1Hex);
    syncHexLabel(fgColor2Input, fgColor2Hex);

    // Determine Error Correction Level (ECC)
    // We upgrade to Level H (30%) if a logo is loaded or if scale size is high
    let eccLevel = 'M';
    if (logoDataUrl) {
      eccLevel = 'H';
      eccLevelLabel.textContent = 'Level H (30% - High)';
      reliabilityLogoTip.classList.remove('hidden');
      
      // If logo is very large, warn user about scan reliability
      if (logoSize > 0.22) {
        reliabilityBadge.textContent = 'Scan Warning';
        reliabilityBadge.className = 'reliability-badge warn';
        reliabilityBadge.querySelector('i').setAttribute('data-lucide', 'alert-triangle');
      } else {
        reliabilityBadge.textContent = 'Scan Reliable';
        reliabilityBadge.className = 'reliability-badge';
        reliabilityBadge.querySelector('i').setAttribute('data-lucide', 'check');
      }
    } else {
      eccLevel = 'M';
      eccLevelLabel.textContent = 'Level M (15% - Medium)';
      reliabilityLogoTip.classList.add('hidden');
      reliabilityBadge.textContent = 'Scan Reliable';
      reliabilityBadge.className = 'reliability-badge';
      reliabilityBadge.querySelector('i').setAttribute('data-lucide', 'check');
    }
    lucide.createIcons();

    // Toggle gradient control input rows visibility
    if (fgType === 'solid') {
      fgColor2Row.classList.add('hidden');
      gradientTypeGroup.classList.add('hidden');
      fgColor1Label.textContent = 'Foreground Color:';
    } else {
      fgColor2Row.classList.remove('hidden');
      gradientTypeGroup.classList.remove('hidden');
      fgColor1Label.textContent = 'Gradient Start Color:';
    }

    // Build dots styling and colors options
    const dotsOptions = {
      type: dotStyle
    };

    if (fgType === 'solid') {
      dotsOptions.color = fgCol1;
      dotsOptions.gradient = null;
    } else {
      dotsOptions.color = null;
      dotsOptions.gradient = {
        type: gradType,
        colorStops: [
          { offset: 0, color: fgCol1 },
          { offset: 1, color: fgCol2 }
        ]
      };
    }

    // Apply color values to corners for consistency
    const cornersSquareOptions = {
      type: cornerSquareStyle
    };
    const cornersDotOptions = {
      type: cornerDotStyle
    };

    if (fgType === 'solid') {
      cornersSquareOptions.color = fgCol1;
      cornersSquareOptions.gradient = null;
      cornersDotOptions.color = fgCol1;
      cornersDotOptions.gradient = null;
    } else {
      cornersSquareOptions.color = null;
      cornersSquareOptions.gradient = dotsOptions.gradient;
      cornersDotOptions.color = null;
      cornersDotOptions.gradient = dotsOptions.gradient;
    }

    // Apply updates directly to library class instance
    qrCode.update({
      data: textContent,
      image: logoDataUrl,
      dotsOptions: dotsOptions,
      cornersSquareOptions: cornersSquareOptions,
      cornersDotOptions: cornersDotOptions,
      backgroundOptions: {
        color: backgroundCol
      },
      imageOptions: {
        hideBackgroundDots: clearBgBehindLogo,
        imageSize: logoSize
      },
      qrOptions: {
        errorCorrectionLevel: eccLevel
      }
    });

    // Clear the container and re-append to force a redraw
    previewContainer.innerHTML = "";
    qrCode.append(previewContainer);
  }

  // --- Form Controls Listeners ---
  [
    qrTextInput, dotStyleSelect, cornerSquareSelect, cornerDotSelect,
    bgColorInput, fgTypeSelect, fgColor1Input, fgColor2Input,
    gradientTypeSelect, logoSizeInput, logoBgClearCheckbox
  ].forEach(element => {
    element.addEventListener('input', updateQrCode);
    element.addEventListener('change', updateQrCode);
  });

  // Sync range slider badge value labels
  logoSizeInput.addEventListener('input', (e) => {
    logoSizeValue.textContent = `${e.target.value}%`;
  });

  // --- File Uploader Logic ---
  logoBrowseBtn.addEventListener('click', () => logoFileInput.click());

  logoFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        showToast('Please select a valid image logo.', 'fail');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (event) => {
        logoDataUrl = event.target.result;
        fileNameLabel.textContent = file.name;
        logoClearBtn.classList.remove('hidden');
        
        updateQrCode();
        showToast('Logo loaded successfully!', 'success');
      };
      reader.readAsDataURL(file);
    }
  });

  logoClearBtn.addEventListener('click', () => {
    logoDataUrl = '';
    logoFileInput.value = '';
    fileNameLabel.textContent = 'No file selected';
    logoClearBtn.classList.add('hidden');
    
    updateQrCode();
    showToast('Logo removed from QR code.', 'success');
  });

  // --- Downloads Actions ---
  downloadPngBtn.addEventListener('click', () => {
    showToast('Downloading PNG...', 'success');
    qrCode.download({ name: 'qreative-qr', extension: 'png' });
  });

  downloadSvgBtn.addEventListener('click', () => {
    showToast('Downloading SVG...', 'success');
    qrCode.download({ name: 'qreative-qr', extension: 'svg' });
  });

  // --- Theme Toggle ---
  themeToggleBtn.addEventListener('click', () => {
    const body = document.body;
    if (body.classList.contains('dark-theme')) {
      body.classList.remove('dark-theme');
      body.classList.add('light-theme');
      localStorage.setItem('qreative-theme', 'light');
    } else {
      body.classList.remove('light-theme');
      body.classList.add('dark-theme');
      localStorage.setItem('qreative-theme', 'dark');
    }
  });

  // Restore Theme
  const savedTheme = localStorage.getItem('qreative-theme');
  if (savedTheme === 'light') {
    document.body.classList.remove('dark-theme');
    document.body.classList.add('light-theme');
  }

  // --- Toast Popup Alert ---
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast`;
    
    const icon = type === 'success' ? 'check-circle' : 'alert-circle';
    toast.innerHTML = `
      <i data-lucide="${icon}"></i>
      <span class="toast-message">${message}</span>
    `;

    toastContainer.appendChild(toast);
    lucide.createIcons();

    setTimeout(() => {
      toast.classList.add('visible');
    }, 10);

    setTimeout(() => {
      toast.classList.add('fade-out');
      toast.addEventListener('animationend', () => {
        toast.remove();
      });
    }, 2500);
  }

  // Initial updates run
  updateQrCode();
});
