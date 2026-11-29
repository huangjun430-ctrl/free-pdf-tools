# Free PDF Tools

A 100% client-side, zero-backend static website offering 7 essential PDF tools. All file parsing, conversion, and generation happen directly in your browser — **your files never leave your computer**.

The site interface is English-only. Word to PDF also handles Chinese documents (an embedded Chinese font subset keeps the text selectable in the PDF).

## Included Tools

1. **PDF to Word (`pdf-to-word.html`)** — Extract text and basic paragraphs from PDF into an editable `.docx` file (`pdf.js` + `docx`).
2. **JPG to PDF (`jpg-to-pdf.html`)** — Convert multiple JPG/PNG/WebP images into PDF with reordering, rotation, page size (`A4` / `Letter` / `Fit`), orientation, and margins (`jsPDF`).
3. **Word to PDF (`word-to-pdf.html`)** — Convert a Word (`.docx`) document into a PDF file. Simplified version: preserves text, paragraphs, headings, lists, tables and images; complex layouts may not render faithfully (`mammoth` + `jsPDF` + embedded Chinese font subset).
4. **PDF to Excel (`pdf-to-excel.html`)** — Reconstruct rows and columns from text-based PDFs into `.xlsx` (`pdf.js` + `SheetJS / xlsx`).
5. **Merge PDF (`merge-pdf.html`)** — Combine multiple PDFs with drag-and-drop reordering (`pdf-lib`).
6. **Compress PDF (`compress-pdf.html`)** — Compress PDFs toward a target size (`100 KB` / `500 KB` / `1 MB` / custom) using lossless optimization and adaptive JPEG page re-encoding (`pdf-lib` + `pdf.js`).
7. **Split PDF (`split-pdf.html`)** — Split by page ranges (`1-3, 5`) or every `N` pages, with single-PDF or `.zip` batch download (`pdf-lib` + `JSZip`).

## Pinned Client-Side CDN Libraries

- `pdfjs-dist@3.11.174` (jsDelivr)
- `pdf-lib@1.17.1` (jsDelivr)
- `docx@8.5.0` (jsDelivr)
- `xlsx@0.18.5` (jsDelivr)
- `jspdf@2.5.1` (jsDelivr)
- `jszip@3.10.1` (jsDelivr)
- `mammoth@1.6.0` (jsDelivr)

## Local Usage & Deployment

- **Local**: Open `index.html` directly in a modern browser, or serve via any static file server (e.g., `python3 -m http.server 8080`).
- **GitHub Pages**: Push this directory to the `huangjun430-ctrl/free-pdf-tools` public repository and enable GitHub Pages on the default branch (`https://huangjun430-ctrl.github.io/free-pdf-tools/`).
