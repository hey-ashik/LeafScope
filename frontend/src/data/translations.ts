export type Lang = "en" | "bn";

export const UI_TEXT = {
  en: {
    brandSub: "GoogLeNet · PlantVillage",
    navDiagnose: "Diagnose",
    navHistory: "History",
    navChooseImages: "Choose Images",
    navGuide: "Disease Guide",
    statusChecking: "Checking API…",
    statusReady: "GoogLeNet Ready",
    statusMissing: "Model Missing",
    statusOffline: "Flask Offline",
    heroTag: "Mohanty et al. (2016) Implementation",
    heroTitle: "Plant Disease Detection",
    heroDescStart:
      "Upload a leaf photo to classify 15 Bell Pepper, Potato, and Tomato conditions locally using a lightweight ",
    heroDescBold: "GoogLeNet (Inception v1)",
    heroDescEnd: " model served over Flask.",
    browseAll: "Browse all 15 classes",
    uploadTitle: "Leaf Image Input",
    uploadSub: "Upload a clear photo of a single Bell Pepper, Potato, or Tomato leaf.",
    choosePresetBtn: "Choose preset",
    clearBtn: "Clear",
    dropTitle: "Drop a leaf image here, or",
    browseFiles: "browse files",
    dropHint: "Supports JPG, PNG, WEBP, or BMP (max 15 MB)",
    replacePhoto: "Replace photo",
    analyzeBtn: "Run Disease Diagnosis",
    analyzingBtn: "Analyzing with GoogLeNet…",
    statParams: "Parameters",
    statInput: "Input Size",
    statClasses: "Leaf Classes",
    readyTitle: "Ready for Diagnosis",
    readySub:
      "Results will display the predicted crop-disease pair, confidence ring, top-5 class probabilities, and agronomic treatment guidance.",
    cardSingleTitle: "Single Leaf",
    cardSingleDesc:
      "Keep one leaf centered, well-lit, and facing up on a plain background.",
    cardInceptionTitle: "9 Inception Modules",
    cardInceptionDesc:
      "Parallel 1×1, 3×3, and 5×5 filters capture leaf lesions at multiple scales.",
    cardLocalTitle: "100% Local",
    cardLocalDesc:
      "Images are analyzed on your local Flask server and never leave your machine.",
    errorTitle: "Prediction failed",
    errorHintStart: "Make sure the Flask server is running on",
    errorHintMid: "with your trained",
    errorHintEnd: "inside backend/.",
    confidence: "Confidence",
    pathogen: "Pathogen",
    lowConfMsg:
      "Confidence is below 60%. Try capturing a sharper, closer photo of a single leaf against a plain background for a more reliable reading.",
    top5Title: "Top-5 Class Probabilities",
    symptomsTitle: "Key Symptoms",
    actionsTitle: "Recommended Actions",
    preventionTitle: "Prevention Tips",
    metaInput: "Input",
    metaTime: "Time",
    metaOriginal: "Original",
    pickerTitle: "Choose Preset Leaf Images",
    pickerSub: "Real PlantVillage sample images covering all 15 classes (Pepper, Potato & Tomato).",
    pickerLoadErr: "Could not load this preset image. Please try another.",
    filterAll: "All (15)",
    filterPepper: "Bell Pepper",
    filterPotato: "Potato",
    filterTomato: "Tomato",
    guideTitle: "Plant Disease Reference Guide",
    guideSub: "All 15 crop-disease categories in the Kaggle",
    guideSubEnd: "dataset.",
    guideAction: "Action",
    historyTitle: "Local Scan History",
    historySub: "Recent diagnoses stored privately in your browser's local storage.",
    historyClear: "Clear All",
    historyEmptyTitle: "No scans saved yet",
    historyEmptySub:
      "Run a leaf diagnosis on the home page and it will appear here automatically.",
    footerBased: "Based on",
    footerPaper: "Mohanty, Hughes & Salathé (2016)",
    footerJournal: "Frontiers in Plant Science 7:1419",
    severityLabels: {
      none: "No Disease Detected",
      medium: "Moderate Risk",
      high: "High Risk",
      critical: "Critical Risk",
    },
  },
  bn: {
    brandSub: "GoogLeNet · প্ল্যান্টভিলেজ",
    navDiagnose: "রোগ নির্ণয়",
    navHistory: "ইতিহাস",
    navChooseImages: "ছবি বাছুন",
    navGuide: "রোগ নির্দেশিকা",
    statusChecking: "API যাচাই হচ্ছে…",
    statusReady: "GoogLeNet প্রস্তুত",
    statusMissing: "মডেল নেই",
    statusOffline: "Flask অফলাইন",
    heroTag: "মোহান্তি ও সহকর্মী (২০১৬) বাস্তবায়ন",
    heroTitle: "উদ্ভিদের রোগ নির্ণয়",
    heroDescStart:
      "বেল পেপার, আলু ও টমেটোর ১৫টি পাতা-রোগ লোকালভাবে শনাক্ত করতে একটি পাতার ছবি আপলোড করুন — হালকা ওজনের ",
    heroDescBold: "GoogLeNet (Inception v1)",
    heroDescEnd: " মডেল ও Flask API দ্বারা পরিচালিত।",
    browseAll: "১৫টি শ্রেণি দেখুন",
    uploadTitle: "পাতার ছবি ইনপুট",
    uploadSub: "বেল পেপার, আলু বা টমেটোর একটি পরিষ্কার পাতার ছবি আপলোড করুন।",
    choosePresetBtn: "নমুনা ছবি বাছুন",
    clearBtn: "মুছুন",
    dropTitle: "এখানে পাতার ছবি ছেড়ে দিন, অথবা",
    browseFiles: "ফাইল নির্বাচন করুন",
    dropHint: "JPG, PNG, WEBP, বা BMP সমর্থিত (সর্বোচ্চ ১৫ MB)",
    replacePhoto: "ছবি পরিবর্তন করুন",
    analyzeBtn: "রোগ নির্ণয় শুরু করুন",
    analyzingBtn: "GoogLeNet বিশ্লেষণ করছে…",
    statParams: "প্যারামিটার",
    statInput: "ইনপুট আকার",
    statClasses: "মোট শ্রেণি",
    readyTitle: "নির্ণয়ের জন্য প্রস্তুত",
    readySub:
      "ফলাফলে শনাক্তকৃত ফসল-রোগের নাম, কনফিডেন্স রিং, শীর্ষ-৫ সম্ভাবনা এবং কৃষি পরামর্শ দেখানো হবে।",
    cardSingleTitle: "একটি পাতা",
    cardSingleDesc:
      "একটি পাতা স্পষ্ট ও ভালো আলোতে সাধারণ ব্যাকগ্রাউন্ডের সামনে রাখুন।",
    cardInceptionTitle: "৯টি ইনসেপশন মডিউল",
    cardInceptionDesc:
      "সমান্তরাল 1×1, 3×3 এবং 5×5 ফিল্টার একাধিক স্কেলে পাতার দাগ শনাক্ত করে।",
    cardLocalTitle: "১০০% লোকাল",
    cardLocalDesc:
      "ছবিগুলো আপনার লোকাল Flask সার্ভারে বিশ্লেষিত হয় এবং বাইরে পাঠানো হয় না।",
    errorTitle: "রোগ নির্ণয় ব্যর্থ হয়েছে",
    errorHintStart: "নিশ্চিত করুন Flask সার্ভার চালু আছে",
    errorHintMid: "এবং প্রশিক্ষিত ফাইল",
    errorHintEnd: "backend/ ফোল্ডারে রয়েছে।",
    confidence: "নিশ্চয়তা",
    pathogen: "জীবাণু",
    lowConfMsg:
      "নিশ্চয়তা ৬০%-এর নিচে। আরও নির্ভরযোগ্য ফলাফলের জন্য একটি পাতার স্পষ্ট ও কাছের ছবি ব্যবহার করুন।",
    top5Title: "শীর্ষ-৫ শ্রেণির সম্ভাবনা",
    symptomsTitle: "প্রধান লক্ষণসমূহ",
    actionsTitle: "করণীয় ব্যবস্থা",
    preventionTitle: "প্রতিরোধের উপায়",
    metaInput: "ইনপুট",
    metaTime: "সময়",
    metaOriginal: "মূল আকার",
    pickerTitle: "নমুনা পাতার ছবি নির্বাচন করুন",
    pickerSub: "১৫টি শ্রেণির (বেল পেপার, আলু ও টমেটো) আসল PlantVillage নমুনা ছবি।",
    pickerLoadErr: "নমুনা ছবিটি লোড করা যায়নি। অনুগ্রহ করে অন্য একটি চেষ্টা করুন।",
    filterAll: "সব (১৫)",
    filterPepper: "বেল পেপার",
    filterPotato: "আলু",
    filterTomato: "টমেটো",
    guideTitle: "উদ্ভিদের রোগ নির্দেশিকা",
    guideSub: "Kaggle",
    guideSubEnd: "ডেটাসেটের ১৫টি ফসল-রোগ শ্রেণির সম্পূর্ণ তালিকা।",
    guideAction: "ব্যবস্থা",
    historyTitle: "লোকাল স্ক্যান ইতিহাস",
    historySub: "আপনার ব্রাউজারে সংরক্ষিত সাম্প্রতিক রোগ নির্ণয়ের ফলাফল।",
    historyClear: "সব মুছুন",
    historyEmptyTitle: "এখনো কোনো স্ক্যান সংরক্ষিত নেই",
    historyEmptySub:
      "হোম পেজে একটি পাতার রোগ নির্ণয় করুন — ফলাফল স্বয়ংক্রিয়ভাবে এখানে জমা হবে।",
    footerBased: "ভিত্তি:",
    footerPaper: "মোহান্তি, হিউজ ও সালাথে (২০১৬)",
    footerJournal: "Frontiers in Plant Science 7:1419",
    severityLabels: {
      none: "কোনো রোগ নেই",
      medium: "মাঝারি ঝুঁকি",
      high: "উচ্চ ঝুঁকি",
      critical: "অতি ঝুঁকিপূর্ণ",
    },
  },
} as const;

export const CLASS_LABELS_BN: Record<
  string,
  { crop: string; disease: string; short: string }
> = {
  Pepper__bell___Bacterial_spot: {
    crop: "বেল পেপার",
    disease: "ব্যাকটেরিয়াল স্পট",
    short: "বেল পেপার ব্যাকটেরিয়াল স্পট",
  },
  Pepper__bell___healthy: {
    crop: "বেল পেপার",
    disease: "সুস্থ",
    short: "সুস্থ বেল পেপার",
  },
  Potato___Early_blight: {
    crop: "আলু",
    disease: "আর্লি ব্লাইট (আগাম ধসা)",
    short: "আলু আর্লি ব্লাইট",
  },
  Potato___Late_blight: {
    crop: "আলু",
    disease: "লেট ব্লাইট (নাবি ধসা)",
    short: "আলু লেট ব্লাইট",
  },
  Potato___healthy: {
    crop: "আলু",
    disease: "সুস্থ",
    short: "সুস্থ আলু",
  },
  Tomato_Bacterial_spot: {
    crop: "টমেটো",
    disease: "ব্যাকটেরিয়াল স্পট",
    short: "টমেটো ব্যাকটেরিয়াল স্পট",
  },
  Tomato_Early_blight: {
    crop: "টমেটো",
    disease: "আর্লি ব্লাইট (আগাম ধসা)",
    short: "টমেটো আর্লি ব্লাইট",
  },
  Tomato_Late_blight: {
    crop: "টমেটো",
    disease: "লেট ব্লাইট (নাবি ধসা)",
    short: "টমেটো লেট ব্লাইট",
  },
  Tomato_Leaf_Mold: {
    crop: "টমেটো",
    disease: "লিফ মোল্ড (পাতার ছত্রাক)",
    short: "টমেটো লিফ মোল্ড",
  },
  Tomato_Septoria_leaf_spot: {
    crop: "টমেটো",
    disease: "সেপ্টোরিয়া লিফ স্পট",
    short: "টমেটো সেপ্টোরিয়া লিফ স্পট",
  },
  Tomato_Spider_mites_Two_spotted_spider_mite: {
    crop: "টমেটো",
    disease: "টু-স্পটেড স্পাইডার মাইট",
    short: "স্পাইডার মাইট",
  },
  Tomato__Target_Spot: {
    crop: "টমেটো",
    disease: "টার্গেট স্পট",
    short: "টমেটো টার্গেট স্পট",
  },
  Tomato__Tomato_YellowLeaf__Curl_Virus: {
    crop: "টমেটো",
    disease: "ইয়েলো লিফ কার্ল ভাইরাস (TYLCV)",
    short: "টমেটো TYLCV",
  },
  Tomato__Tomato_mosaic_virus: {
    crop: "টমেটো",
    disease: "টমেটো মোজাইক ভাইরাস (ToMV)",
    short: "টমেটো মোজাইক ভাইরাস",
  },
  Tomato_healthy: {
    crop: "টমেটো",
    disease: "সুস্থ",
    short: "সুস্থ টমেটো",
  },
};

export function localizeCropName(crop: string, lang: Lang): string {
  if (lang === "en") return crop;
  if (crop === "Bell Pepper") return "বেল পেপার";
  if (crop === "Potato") return "আলু";
  if (crop === "Tomato") return "টমেটো";
  return crop;
}

export function localizeClassShort(label: string, fallback: string, lang: Lang): string {
  if (lang === "bn" && CLASS_LABELS_BN[label]) {
    return CLASS_LABELS_BN[label].short;
  }
  return fallback;
}
