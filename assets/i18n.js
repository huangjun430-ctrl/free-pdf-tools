(function (global) {
  "use strict";

  const STORAGE_KEY = "free_pdf_tools_lang";

  const TRANSLATIONS = {
    en: {
      siteName: "Free Tools",
      navHome: "Home",
      navPdfToWord: "PDF to Word",
      navPdfToExcel: "PDF to Excel",
      navMergePdf: "Merge PDF",
      navCompressPdf: "Compress PDF",
      navSplitPdf: "Split PDF",
      navJpgToPdf: "JPG to PDF",
      navWordToPdf: "Word to PDF",

      homePageTitle: "Free Tools — PDF Tools, Background Remover, Math Solver & Text to Speech, 100% Browser-Based",
      homeMetaDesc: "Free online tools that run entirely in your browser: PDF to Word, Word to PDF, PDF to Excel, Merge, Compress, Split, JPG to PDF, plus a Background Remover, Math Solver, and Text to Speech. No uploads, no sign-up.",
      heroTitle: "Free, Fast, Local Tools",
      heroSubtitle: "10 free tools that run entirely in your browser. No uploads, no accounts, no popups.",
      privacyBadge: "🔒 Promise: Your files never leave your computer",
      openTool: "Open Tool →",

      trustLocalTitle: "100% Client-Side",
      trustLocalDesc: "All parsing and conversion happens in your browser memory. Nothing is sent to any server.",
      trustFreeTitle: "Truly Free",
      trustFreeDesc: "No sign-up walls, no daily limits, and no pay-to-download tricks.",
      trustFastTitle: "Open-Source Powered",
      trustFastDesc: "Built with proven browser libraries including pdf.js, pdf-lib, SheetJS, jsPDF, Mammoth, Nerdamer, and @imgly/background-removal.",

      footerPromise: "🔒 Privacy Promise: All files are processed locally in your browser and never leave your device.",
      footerNote: "Pure static site · Zero uploads · Zero tracking",

      backHome: "← Back to all tools",
      localNotice: "🔒 Files are processed locally in your browser and are never uploaded to any server.",

      // Common upload & actions
      dropTitleSingle: "Drag & drop a file here, or click to select",
      dropTitleMulti: "Drag & drop multiple files here, or click to select",
      dropHintPdf: "Supports .pdf files (up to 50 MB recommended for smooth browser processing)",
      dropHintImages: "Supports .jpg / .jpeg / .png images (select multiple at once)",
      chooseFileBtn: "Select File",
      chooseFilesBtn: "Add More Files",
      clearBtn: "Clear",
      removeBtn: "Remove",
      moveUpBtn: "Up",
      moveDownBtn: "Down",
      rotateBtn: "Rotate 90°",
      optionsTitle: "Options",
      progressWorking: "Processing...",
      progressDone: "Done!",
      resultTitle: "Ready to Download",
      downloadBtn: "Download",
      downloadZipBtn: "Download All (.zip)",
      previewLabel: "Preview",
      fileInfoPages: "{pages} pages · {size}",
      dragReorderHint: "Tip: Drag items or use the arrow buttons to reorder",
      gameBreakExpand: "🎮 Converting? Take a Break",
      gameBreakCollapse: "🎮 Hide Game",

      // Common errors
      errInvalidPdf: "Please select a valid PDF file (.pdf).",
      errInvalidImage: "Please select valid image files (.jpg, .jpeg, or .png).",
      errEmptyFile: "File \"{name}\" is empty (0 bytes) and cannot be processed.",
      errTooLarge: "File \"{name}\" exceeds 50 MB, which may freeze your browser tab. Please use a smaller file or split it first.",
      errEncryptedPdf: "File \"{name}\" is encrypted or password-protected. Please unlock it first.",
      errReadPdf: "Could not read PDF \"{name}\". It may be corrupted or unsupported.",
      errNoTextScanned: "This PDF appears to be a scanned image with no selectable text; converting it would produce an empty document.",
      errLibMissing: "Required library failed to load. Please check your internet connection and refresh.",
      errGeneric: "Processing failed: {msg}",

      // Tool 1: PDF to Word
      wordPageTitle: "PDF to Word (.docx) — Free Tools",
      wordMetaDesc: "Convert PDF text and basic paragraphs to an editable Word (.docx) document directly in your browser.",
      wordTitle: "PDF to Word",
      wordDesc: "Extract text from PDF into an editable .docx document (preserves text and basic paragraphs; complex layouts are simplified).",
      wordOptPageBreak: "Insert page break between PDF pages",
      wordOptMergeLines: "Smartly merge wrapped lines into paragraphs",
      wordBtn: "Convert to Word",
      wordProgressPage: "Extracting text from page {current} of {total}...",
      wordProgressBuild: "Building .docx document...",
      wordResultMeta: "Converted {pages} pages, extracted {paragraphs} paragraphs ({chars} characters).",
      wordDownloadBtn: "Download Word (.docx)",

      // Tool 2: PDF to Excel
      excelPageTitle: "PDF to Excel (.xlsx) — Free Tools",
      excelMetaDesc: "Extract tabular text from PDF files into an Excel (.xlsx) spreadsheet locally in your browser.",
      excelTitle: "PDF to Excel",
      excelDesc: "Extract rows and columns from text-based PDFs into an .xlsx Excel spreadsheet.",
      excelOptSheetMode: "Worksheet mode",
      excelOptPerPage: "One sheet per PDF page (Sheet1, Sheet2...)",
      excelOptSingleSheet: "Merge all pages into one sheet",
      excelOptGapSensitivity: "Column split sensitivity",
      excelOptAuto: "Standard (automatic gap detection)",
      excelOptTight: "Fine (for dense tables)",
      excelOptLoose: "Loose (fewer splits)",
      excelBtn: "Convert to Excel",
      excelProgressPage: "Parsing table structure on page {current} of {total}...",
      excelProgressBuild: "Generating .xlsx workbook...",
      excelResultMeta: "Generated {sheets} sheet(s) with {rows} total rows.",
      excelDownloadBtn: "Download Excel (.xlsx)",

      // Tool 3: Merge PDF
      mergePageTitle: "Merge PDF — Free Tools",
      mergeMetaDesc: "Combine multiple PDF files into one PDF in any order, locally in your browser.",
      mergeTitle: "Merge PDF",
      mergeDesc: "Upload multiple PDFs, drag to reorder them, and combine them into a single PDF file.",
      mergeOptFilename: "Output filename",
      mergeBtn: "Merge PDFs",
      mergeErrNeedTwo: "Please add at least 2 PDF files to merge.",
      mergeProgressFile: "Merging file {current} of {total}...",
      mergeProgressSave: "Saving merged PDF...",
      mergeResultMeta: "Successfully merged {files} files ({pages} pages total, {size}).",
      mergeDownloadBtn: "Download Merged PDF",

      // Tool 4: Compress PDF
      compressPageTitle: "Compress PDF — Free Tools",
      compressMetaDesc: "Compress PDF files locally in your browser with target size presets (100KB, 500KB, 1MB, or custom).",
      compressTitle: "Compress PDF",
      compressDesc: "Shrink PDF file size toward a chosen target (100KB / 500KB / 1MB / custom; rasterizes pages when needed to reach strict targets).",
      compressOptTarget: "Target file size",
      compressOptCustomLabel: "Custom target (KB)",
      compressOptCustomPlaceholder: "e.g. 300",
      compressOptModeNote: "Note: Lossless optimization runs first. If the file still exceeds the target size, pages are re-encoded as compressed JPEG images to fit.",
      compressBtn: "Compress PDF",
      compressErrInvalidTarget: "Please enter a valid target size (at least 20 KB).",
      compressProgressLossless: "Running lossless structural optimization...",
      compressProgressRender: "Compressing page {current} of {total} ({attempt})...",
      compressProgressPack: "Finalizing compressed PDF...",
      compressResultMeta: "Original: {before} → Compressed: {after} ({percent}% smaller)",
      compressResultBigger: "Original: {before} → Result: {after} (already well-compressed; kept the smallest version)",
      compressWarnAboveTarget: "Note: Could not shrink below {target} without making text unreadable; saved the smallest readable result ({actual}).",
      compressDownloadBtn: "Download Compressed PDF",

      // Tool 5: Split PDF
      splitPageTitle: "Split PDF — Free Tools",
      splitMetaDesc: "Split PDF files by page ranges or every N pages directly in your browser.",
      splitTitle: "Split PDF",
      splitDesc: "Extract specific page ranges or split a PDF into multiple files every N pages.",
      splitOptMode: "Split method",
      splitModeRange: "By page range",
      splitModeEveryN: "Every N pages",
      splitOptRangeLabel: "Page ranges (e.g. 1-3, 5, 7-9)",
      splitOptRangePlaceholder: "e.g. 1-3, 5",
      splitOptRangeOutput: "Range output",
      splitOptRangePerSegment: "One separate PDF per range",
      splitOptRangeCombined: "Combine selected pages into one PDF",
      splitOptEveryNLabel: "Pages per split file (N)",
      splitBtn: "Split PDF",
      splitErrBadRange: "Invalid page range or out of bounds (total pages: {total}). Example: 1-3, 5",
      splitErrBadN: "Please enter a whole number N of at least 1.",
      splitProgressPart: "Building output file {current} of {total}...",
      splitResultMeta: "Split complete: created {count} PDF file(s).",
      splitDownloadSingle: "Download Split PDF",

      // Tool 6: JPG to PDF
      jpgPageTitle: "JPG to PDF — Free Tools",
      jpgMetaDesc: "Convert multiple JPG or PNG images into a single PDF with custom page size and ordering.",
      backgroundRemoverPageTitle: "Background Remover — Free Tools",
      backgroundRemoverMetaDesc: "Remove the background from any photo in your browser with AI. Free, no sign-up, no upload — the model runs locally and your image never leaves your device.",
      mathSolverPageTitle: "Math Solver — Free Tools",
      mathSolverMetaDesc: "Free online math solver: solve equations, simplify, factor, differentiate, integrate, and plot — in your browser, no sign-up, no upload.",
      ttsPageTitle: "Text to Speech — Free Tools",
      ttsMetaDesc: "Free text to speech in your browser: paste any text and listen with natural voices. No sign-up, no upload, no cost.",
      jpgTitle: "JPG to PDF",
      jpgDesc: "Combine multiple JPG / PNG images into a PDF with custom ordering, page size, and margins.",
      jpgOptPageSize: "Page size",
      jpgSizeA4: "A4 (210 × 297 mm)",
      jpgSizeLetter: "Letter (215.9 × 279.4 mm)",
      jpgSizeFit: "Fit to each image",
      jpgOptOrientation: "Orientation",
      jpgOrientAuto: "Auto (match image)",
      jpgOrientPortrait: "Portrait",
      jpgOrientLandscape: "Landscape",
      jpgOptMargin: "Margins",
      jpgMarginNone: "None (0 mm)",
      jpgMarginSmall: "Small (10 mm)",
      jpgMarginNormal: "Normal (20 mm)",
      jpgBtn: "Create PDF",
      jpgErrNoImages: "Please add at least 1 image.",
      jpgProgressImg: "Processing image {current} of {total}...",
      jpgProgressSave: "Generating PDF file...",
      jpgResultMeta: "Combined {count} image(s) into PDF ({size}).",
      jpgDownloadBtn: "Download PDF",

      // FAQ
      faqHeading: "Frequently Asked Questions",

      homeFaqQ1: "Do I need to sign up or create an account?",
      homeFaqA1: "No. All 10 tools are ready to use immediately with no sign-up, no login, and no daily limits.",
      homeFaqQ2: "Are my PDF files uploaded to a server?",
      homeFaqA2: "Never. All parsing, conversion, merging, splitting, and compression run locally in your browser memory—your files never leave your device.",
      homeFaqQ3: "Are these online PDF tools completely free?",
      homeFaqA3: "Yes. Every tool on this site is 100% free with no paywalls, watermarks, or popups.",
      homeFaqQ4: "What tools are included?",
      homeFaqA4: "PDF tools: convert PDF to Word (.docx), Word (.docx) to PDF, PDF to Excel (.xlsx), merge PDFs, compress PDFs to a target size, split PDFs, and convert JPG/PNG images to PDF. AI tools: a Background Remover, a Math Solver, and Text to Speech.",

      wordFaqQ1: "Does this tool output an editable Word (.docx) document?",
      wordFaqA1: "Yes. It extracts text and basic paragraphs from your PDF into a standard .docx file you can edit in Microsoft Word, Google Docs, or WPS.",
      wordFaqQ2: "Can it convert scanned PDFs?",
      wordFaqA2: "No. This tool runs without OCR, so a scanned image PDF has no selectable text and would produce an empty document—the tool will warn you if no text is found.",
      wordFaqQ3: "Will complex PDF formatting be preserved?",
      wordFaqA3: "It preserves text and basic paragraph structure (with options to merge wrapped lines and insert page breaks), while complex multi-column layouts or graphics are simplified.",
      wordFaqQ4: "Is PDF to Word conversion free and private?",
      wordFaqA4: "Yes. Conversion runs locally in your browser with no file uploads, no sign-up, and no watermarks.",

      excelFaqQ1: "Can it restore tables from a PDF into Excel?",
      excelFaqA1: "For text-based PDFs, yes—it analyzes text coordinates to group rows and align columns into an .xlsx spreadsheet, and offers standard, fine, and loose column split sensitivity.",
      excelFaqQ2: "Does each PDF page become its own sheet or merge into one sheet?",
      excelFaqA2: "You can choose either mode before converting: export one worksheet per PDF page (Page_1, Page_2...) or merge all pages into a single sheet.",
      excelFaqQ3: "Does it work on scanned PDF tables?",
      excelFaqA3: "No. Only text-based PDFs with selectable text are supported; scanned images without embedded text cannot be parsed into spreadsheet cells.",
      excelFaqQ4: "Can I preview the extracted table before downloading?",
      excelFaqA4: "Yes. After conversion finishes, a preview of the extracted rows and columns appears right below the download button.",

      mergeFaqQ1: "Can I reorder the PDF files before merging?",
      mergeFaqA1: "Yes. After adding your PDFs, you can drag and drop items in the list or use the up/down arrow buttons to set the exact merge order.",
      mergeFaqQ2: "Is there a page count or file count limit?",
      mergeFaqA2: "There is no artificial page limit or daily quota. Because processing runs in browser memory, we recommend keeping individual files within 50 MB for smooth performance.",
      mergeFaqQ3: "Can I customize the merged PDF filename?",
      mergeFaqA3: "Yes. You can enter any output filename in the options panel before clicking Merge PDFs (defaults to merged.pdf).",
      mergeFaqQ4: "Are my PDFs uploaded during merging?",
      mergeFaqA4: "No. Merging happens 100% locally in your browser, so your documents stay on your device.",

      compressFaqQ1: "Can it compress a PDF down to 100KB?",
      compressFaqA1: "Yes, you can pick 100 KB, 500 KB, 1 MB, or a custom target in KB (minimum 20 KB). If lossless optimization alone is still above your target, the tool progressively downsamples pages as JPEG images to reach it—though very large multi-page PDFs may stay above 100 KB to remain readable.",
      compressFaqQ2: "Will compressing my PDF reduce image or text quality?",
      compressFaqA2: "Lossless structural optimization runs first with zero quality loss. If the file still exceeds your target size, pages are re-encoded as compressed JPEG images—the smaller the target size you choose, the lower the image quality and resolution.",
      compressFaqQ3: "What happens if my PDF is already smaller or heavily compressed?",
      compressFaqA3: "If the compressed result is not smaller than the original file, the tool keeps and outputs the smaller version so your file never gets larger.",
      compressFaqQ4: "Is PDF compression done locally?",
      compressFaqA4: "Yes, it is completely local. All compression takes place in your browser with no server uploads and no sign-up.",

      splitFaqQ1: "Can I split by specific page ranges or every N pages?",
      splitFaqA1: "Both are supported. You can enter custom page ranges (such as 1-3, 5, 7-9) to extract each range separately or combined into one PDF, or split automatically every N pages.",
      splitFaqQ2: "How do I download the files after splitting?",
      splitFaqA2: "If the split produces one file, you get a single download button. If multiple PDFs are created, you can download them individually or click \"Download All (.zip)\" to get everything in one archive.",
      splitFaqQ3: "Does splitting alter the quality of the original PDF pages?",
      splitFaqA3: "No. Pages are copied structurally into new PDF files without re-rendering, preserving original text and image quality.",
      splitFaqQ4: "Do I need to install software or sign up to split a PDF?",
      splitFaqA4: "No. Splitting runs directly in your browser for free with zero uploads, no watermarks, and no account required.",

      jpgFaqQ1: "Does it support PNG or other image formats besides JPG?",
      jpgFaqA1: "Yes. You can add .jpg, .jpeg, .png, and .webp images, and mix different formats in the same PDF.",
      jpgFaqQ2: "Can I adjust the PDF page size, orientation, and margins?",
      jpgFaqA2: "Yes. You can choose A4, Letter, or \"Fit to each image\", set orientation (Auto, Portrait, or Landscape), and pick None (0 mm), Small (10 mm), or Normal (20 mm) margins.",
      jpgFaqQ3: "Can I reorder or rotate images before creating the PDF?",
      jpgFaqA3: "Yes. After uploading, you can drag and drop images or use the up/down buttons to reorder them, and click the \"Rotate 90°\" button on any image.",
      jpgFaqQ4: "Are my photos uploaded to any server?",
      jpgFaqA4: "No. Image reading, rotation, and PDF generation run entirely inside your browser, keeping your photos private on your device."
    }
  };

  function detectDefaultLang() {
    return "en";
  }

  let currentLang = detectDefaultLang();
  const listeners = new Set();

  function t(key, params) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    let str = dict[key] !== undefined ? dict[key] : (TRANSLATIONS.en[key] !== undefined ? TRANSLATIONS.en[key] : key);
    if (params) {
      Object.keys(params).forEach((k) => {
        str = str.replaceAll("{" + k + "}", String(params[k]));
      });
    }
    return str;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";

    const pageTitleKey = document.documentElement.dataset.i18nTitle;
    if (pageTitleKey) {
      document.title = t(pageTitleKey);
    }

    const metaDescKey = document.documentElement.dataset.i18nDesc;
    if (metaDescKey) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", t(metaDescKey));
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      if (key) el.setAttribute("title", t(key));
    });
  }

  function setLang(lang) {
    if (lang !== "zh" && lang !== "en") return;
    currentLang = lang;
    try {
      global.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage access restrictions
    }
    applyTranslations();
    listeners.forEach((fn) => {
      try {
        fn(currentLang);
      } catch (_) {}
    });
  }

  function toggleLang() {
    setLang(currentLang === "zh" ? "en" : "zh");
  }

  function getLang() {
    return currentLang;
  }

  function onChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  global.PDFToolsI18n = {
    TRANSLATIONS,
    t,
    getLang,
    setLang,
    toggleLang,
    applyTranslations,
    onChange
  };
})(window);
