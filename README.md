# 🎨 Qreative QR

> **Customized, designer QR codes with rounded modules, gradient maps, and center logo overlays—built with scan reliability in mind.**

---

[![License](https://img.shields.io/github/license/Ritabanm/QreativeQR?style=flat-round&color=blue)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-Client--Side-violet?style=flat-round)](#)
[![Library](https://img.shields.io/badge/Engine-QR--Code--Styling-deeppink?style=flat-round)](#)

Qreative QR is an interactive browser utility designed to replace boring, default black-and-white QR barcodes with styled, branded codes. Easily load logos, configure gradients, round corners, and automatically maintain 100% scanning safety.

---

## 💎 Features

*   **🧩 Curved Matrix Nodes**: Select dot pattern configurations: square, rounded, dots, classy, classy-rounded, or extra-rounded.
*   **👁️ Customized Eye Frames**: Style the outer corner squares and inner corner dots independently.
*   **🌈 Linear & Radial Gradients**: Apply multi-color diagonal gradients or radial glow flows.
*   **🛡️ Diagnostic Validation**: Automatically upgrades Error Correction to **Level H (30%)** when center images are loaded.
*   **🖼️ Centered Logo Overlays**: Upload custom PNG/JPG logos, scale their sizes (10% to 25%), and select whether to clear background patterns behind the logo.
*   **💾 High-Res Downloads**: Export vector **SVG** (for print sizing) or **PNG** (for web layouts).

---

## 📐 Layout & File Structure

```
qreative-qr/
├── index.html       # Content strings, shape selects, color picker, and preview card
├── style.css        # Dashboard grids, customized forms, and diagnostic checklist
└── app.js           # FileReader loaders, ECC handlers, and download hooks
```

---

## 📊 Breakpoint Specifications

Customize the QR pattern properties using these parameters:

| Dot Style | Inner Eye Style | Outer Frame Style | ECC Level |
| :--- | :--- | :--- | :--- |
| Rounded | Dot (Circular) | Extra Rounded | Level M (15% default) |
| Dots (Circles) | Square | Square | Level H (30% with logo) |
| Classy | | Out Rounded | |

---

## 🚀 Running Locally

Open `index.html` in your browser to run 100% client-side. No databases, accounts, or analytics scripts.

> [!IMPORTANT]
> **Contrast Notice:** Ensure there is high contrast between the background and foreground colors. Extremely light foreground colors on a white background can make the barcode unscannable by smartphone cameras.

---

> [!TIP]
> Use a local web server to prevent browser resource caching issues:
> ```bash
> npx serve .
> # OR
> python3 -m http.server 8000
> ```
>
> 
*   ## 💖 Support the Project

Qreative QR is built and maintained as a completely free, open-source tool. If it saves you time, helps your business, or you just want to support the project, feel free to buy me a coffee!

☕ **[Buy Me A Coffee](https://buymeacoffee.com/ritabanm)**
