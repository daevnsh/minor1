// Internationalization utilities and translations

export type Language = "en" | "hi" | "pa" | "mr" | "gu" | "ta" | "te" | "kn" | "bn"

export interface Translation {
  [key: string]: string | Translation
}

export const languages: Record<Language, { name: string; nativeName: string }> = {
  en: { name: "English", nativeName: "English" },
  hi: { name: "Hindi", nativeName: "हिंदी" },
  pa: { name: "Punjabi", nativeName: "ਪੰਜਾਬੀ" },
  mr: { name: "Marathi", nativeName: "मराठी" },
  gu: { name: "Gujarati", nativeName: "ગુજરાતી" },
  ta: { name: "Tamil", nativeName: "தமிழ்" },
  te: { name: "Telugu", nativeName: "తెలుగు" },
  kn: { name: "Kannada", nativeName: "ಕನ್ನಡ" },
  bn: { name: "Bengali", nativeName: "বাংলা" },
}

export const translations: Record<Language, Translation> = {
  en: {
    common: {
      loading: "Loading...",
      error: "Error",
      success: "Success",
      cancel: "Cancel",
      save: "Save",
      delete: "Delete",
      edit: "Edit",
      view: "View",
      download: "Download",
      upload: "Upload",
      search: "Search",
      filter: "Filter",
      back: "Back",
      next: "Next",
      previous: "Previous",
      close: "Close",
    },
    header: {
      title: "CropGuard AI",
      diseaseDetection: "Disease Detection",
      features: "Features",
      dashboard: "Dashboard",
      about: "About",
      signIn: "Sign In",
      getStarted: "Get Started",
    },
    hero: {
      title: "AI-Driven Crop Disease",
      subtitle: "Prediction & Management",
      description:
        "Detect crop diseases early, get instant treatment recommendations, and protect your harvest with our advanced AI technology. Trusted by farmers and agricultural experts worldwide.",
      startDetection: "Start Disease Detection",
      viewDashboard: "View Dashboard",
      instantAnalysis: "Instant Analysis",
      instantAnalysisDesc: "Get disease predictions in under 3 seconds",
      accuracy: "95% Accuracy",
      accuracyDesc: "Trained on thousands of crop images",
      expertApproved: "Expert Approved",
      expertApprovedDesc: "Validated by agricultural specialists",
    },
    upload: {
      title: "Upload Crop Image for Analysis",
      description: "Get instant AI-powered disease detection and treatment recommendations",
      imageUpload: "Image Upload",
      imageUploadDesc: "Upload a clear image of your crop leaves",
      dropImage: "Drop your image here",
      clickToBrowse: "or click to browse",
      chooseFile: "Choose File",
      supportedFormats: "Supports JPG, PNG, WebP (max 10MB)",
      analyzing: "Analyzing image...",
      processingAI: "Processing with AI models...",
      analysisResults: "Analysis Results",
      analysisResultsDesc: "AI-powered disease detection and recommendations",
      uploadToSeeResults: "Upload an image to see analysis results",
      additionalInfo: "Additional Information (Optional)",
      cropType: "Crop Type",
      location: "Location",
      growthStage: "Growth Stage",
      confidence: "confidence",
      severity: "Severity",
      symptomsDetected: "Symptoms Detected",
      treatmentRecommendations: "Treatment Recommendations",
      maintenanceRecommendations: "Maintenance Recommendations",
      preventionMeasures: "Prevention Measures",
      findLocalExpert: "Find Local Expert",
      downloadReport: "Download Report",
      analysisCompleted: "Analysis completed at",
    },
    diseases: {
      "Tomato Late Blight": "टमाटर लेट ब्लाइट",
      "Wheat Rust": "गेहूं रस्ट",
      "Rice Blast": "चावल ब्लास्ट",
      "Healthy Plant": "स्वस्थ पौधा",
    },
  },
  hi: {
    common: {
      loading: "लोड हो रहा है...",
      error: "त्रुटि",
      success: "सफलता",
      cancel: "रद्द करें",
      save: "सहेजें",
      delete: "हटाएं",
      edit: "संपादित करें",
      view: "देखें",
      download: "डाउनलोड",
      upload: "अपलोड",
      search: "खोजें",
      filter: "फिल्टर",
      back: "वापस",
      next: "अगला",
      previous: "पिछला",
      close: "बंद करें",
    },
    header: {
      title: "क्रॉपगार्ड AI",
      diseaseDetection: "रोग पहचान",
      features: "विशेषताएं",
      dashboard: "डैशबोर्ड",
      about: "के बारे में",
      signIn: "साइन इन",
      getStarted: "शुरू करें",
    },
    hero: {
      title: "AI-संचालित फसल रोग",
      subtitle: "पूर्वानुमान और प्रबंधन",
      description:
        "फसल की बीमारियों का जल्दी पता लगाएं, तुरंत उपचार की सिफारिशें प्राप्त करें, और हमारी उन्नत AI तकनीक से अपनी फसल की सुरक्षा करें। दुनिया भर के किसानों और कृषि विशेषज्ञों द्वारा भरोसेमंद।",
      startDetection: "रोग पहचान शुरू करें",
      viewDashboard: "डैशबोर्ड देखें",
      instantAnalysis: "तत्काल विश्लेषण",
      instantAnalysisDesc: "3 सेकंड से कम में रोग की भविष्यवाणी प्राप्त करें",
      accuracy: "95% सटीकता",
      accuracyDesc: "हजारों फसल छवियों पर प्रशिक्षित",
      expertApproved: "विशेषज्ञ अनुमोदित",
      expertApprovedDesc: "कृषि विशेषज्ञों द्वारा सत्यापित",
    },
    upload: {
      title: "विश्लेषण के लिए फसल की छवि अपलोड करें",
      description: "तत्काल AI-संचालित रोग पहचान और उपचार सिफारिशें प्राप्त करें",
      imageUpload: "छवि अपलोड",
      imageUploadDesc: "अपनी फसल के पत्तों की स्पष्ट छवि अपलोड करें",
      dropImage: "अपनी छवि यहाँ छोड़ें",
      clickToBrowse: "या ब्राउज़ करने के लिए क्लिक करें",
      chooseFile: "फ़ाइल चुनें",
      supportedFormats: "JPG, PNG, WebP समर्थित (अधिकतम 10MB)",
      analyzing: "छवि का विश्लेषण कर रहे हैं...",
      processingAI: "AI मॉडल के साथ प्रसंस्करण...",
      analysisResults: "विश्लेषण परिणाम",
      analysisResultsDesc: "AI-संचालित रोग पहचान और सिफारिशें",
      uploadToSeeResults: "परिणाम देखने के लिए एक छवि अपलोड करें",
      additionalInfo: "अतिरिक्त जानकारी (वैकल्पिक)",
      cropType: "फसल का प्रकार",
      location: "स्थान",
      growthStage: "विकास चरण",
      confidence: "विश्वास",
      severity: "गंभीरता",
      symptomsDetected: "लक्षण पाए गए",
      treatmentRecommendations: "उपचार सिफारिशें",
      maintenanceRecommendations: "रखरखाव सिफारिशें",
      preventionMeasures: "रोकथाम के उपाय",
      findLocalExpert: "स्थानीय विशेषज्ञ खोजें",
      downloadReport: "रिपोर्ट डाउनलोड करें",
      analysisCompleted: "विश्लेषण पूर्ण हुआ",
    },
    diseases: {
      "Tomato Late Blight": "टमाटर लेट ब्लाइट",
      "Wheat Rust": "गेहूं रस्ट",
      "Rice Blast": "चावल ब्लास्ट",
      "Healthy Plant": "स्वस्थ पौधा",
    },
  },
  pa: {
    common: {
      loading: "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
      error: "ਗਲਤੀ",
      success: "ਸਫਲਤਾ",
      cancel: "ਰੱਦ ਕਰੋ",
      save: "ਸੇਵ ਕਰੋ",
      delete: "ਮਿਟਾਓ",
      edit: "ਸੰਪਾਦਨ",
      view: "ਵੇਖੋ",
      download: "ਡਾਊਨਲੋਡ",
      upload: "ਅਪਲੋਡ",
      search: "ਖੋਜ",
      filter: "ਫਿਲਟਰ",
      back: "ਵਾਪਸ",
      next: "ਅਗਲਾ",
      previous: "ਪਿਛਲਾ",
      close: "ਬੰਦ ਕਰੋ",
    },
    header: {
      title: "ਕ੍ਰਾਪਗਾਰਡ AI",
      diseaseDetection: "ਬਿਮਾਰੀ ਪਛਾਣ",
      features: "ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ",
      dashboard: "ਡੈਸ਼ਬੋਰਡ",
      about: "ਬਾਰੇ",
      signIn: "ਸਾਈਨ ਇਨ",
      getStarted: "ਸ਼ੁਰੂ ਕਰੋ",
    },
    hero: {
      title: "AI-ਸੰਚਾਲਿਤ ਫਸਲ ਰੋਗ",
      subtitle: "ਪੂਰਵਾਨੁਮਾਨ ਅਤੇ ਪ੍ਰਬੰਧਨ",
      description:
        "ਫਸਲ ਦੀਆਂ ਬਿਮਾਰੀਆਂ ਦਾ ਜਲਦੀ ਪਤਾ ਲਗਾਓ, ਤੁਰੰਤ ਇਲਾਜ ਦੀਆਂ ਸਿਫਾਰਸ਼ਾਂ ਪ੍ਰਾਪਤ ਕਰੋ, ਅਤੇ ਸਾਡੀ ਉੱਨਤ AI ਤਕਨਾਲੋਜੀ ਨਾਲ ਆਪਣੀ ਫਸਲ ਦੀ ਸੁਰੱਖਿਆ ਕਰੋ।",
      startDetection: "ਰੋਗ ਪਛਾਣ ਸ਼ੁਰੂ ਕਰੋ",
      viewDashboard: "ਡੈਸ਼ਬੋਰਡ ਵੇਖੋ",
      instantAnalysis: "ਤੁਰੰਤ ਵਿਸ਼ਲੇਸ਼ਣ",
      instantAnalysisDesc: "3 ਸਕਿੰਟ ਤੋਂ ਘੱਟ ਵਿੱਚ ਰੋਗ ਦੀ ਭਵਿੱਖਬਾਣੀ",
      accuracy: "95% ਸਟੀਕਤਾ",
      accuracyDesc: "ਹਜ਼ਾਰਾਂ ਫਸਲ ਚਿੱਤਰਾਂ ਤੇ ਸਿਖਲਾਈ",
      expertApproved: "ਮਾਹਰ ਮਨਜ਼ੂਰ",
      expertApprovedDesc: "ਖੇਤੀਬਾੜੀ ਮਾਹਰਾਂ ਦੁਆਰਾ ਪ੍ਰਮਾਣਿਤ",
    },
    upload: {
      title: "ਵਿਸ਼ਲੇਸ਼ਣ ਲਈ ਫਸਲ ਦੀ ਤਸਵੀਰ ਅਪਲੋਡ ਕਰੋ",
      description: "ਤੁਰੰਤ AI-ਸੰਚਾਲਿਤ ਰੋਗ ਪਛਾਣ ਅਤੇ ਇਲਾਜ ਦੀਆਂ ਸਿਫਾਰਸ਼ਾਂ ਪ੍ਰਾਪਤ ਕਰੋ",
      imageUpload: "ਚਿੱਤਰ ਅਪਲੋਡ",
      imageUploadDesc: "ਆਪਣੀ ਫਸਲ ਦੇ ਪੱਤਿਆਂ ਦੀ ਸਪਸ਼ਟ ਤਸਵੀਰ ਅਪਲੋਡ ਕਰੋ",
      dropImage: "ਆਪਣੀ ਤਸਵੀਰ ਇੱਥੇ ਛੱਡੋ",
      clickToBrowse: "ਜਾਂ ਬ੍ਰਾਊਜ਼ ਕਰਨ ਲਈ ਕਲਿੱਕ ਕਰੋ",
      chooseFile: "ਫਾਈਲ ਚੁਣੋ",
      supportedFormats: "JPG, PNG, WebP ਸਮਰਥਿਤ (ਅਧਿਕਤਮ 10MB)",
      analyzing: "ਤਸਵੀਰ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰ ਰਹੇ ਹਾਂ...",
      processingAI: "AI ਮਾਡਲਾਂ ਨਾਲ ਪ੍ਰਕਿਰਿਆ...",
      analysisResults: "ਵਿਸ਼ਲੇਸ਼ਣ ਨਤੀਜੇ",
      analysisResultsDesc: "AI-ਸੰਚਾਲਿਤ ਰੋਗ ਪਛਾਣ ਅਤੇ ਸਿਫਾਰਸ਼ਾਂ",
      uploadToSeeResults: "ਨਤੀਜੇ ਵੇਖਣ ਲਈ ਇੱਕ ਤਸਵੀਰ ਅਪਲੋਡ ਕਰੋ",
      additionalInfo: "ਵਾਧੂ ਜਾਣਕਾਰੀ (ਵਿਕਲਪਿਕ)",
      cropType: "ਫਸਲ ਦੀ ਕਿਸਮ",
      location: "ਸਥਾਨ",
      growthStage: "ਵਿਕਾਸ ਪੜਾਅ",
      confidence: "ਭਰੋਸਾ",
      severity: "ਗੰਭੀਰਤਾ",
      symptomsDetected: "ਲੱਛਣ ਮਿਲੇ",
      treatmentRecommendations: "ਇਲਾਜ ਦੀਆਂ ਸਿਫਾਰਸ਼ਾਂ",
      maintenanceRecommendations: "ਰੱਖ-ਰਖਾਅ ਸਿਫਾਰਸ਼ਾਂ",
      preventionMeasures: "ਰੋਕਥਾਮ ਦੇ ਉਪਾਅ",
      findLocalExpert: "ਸਥਾਨਕ ਮਾਹਰ ਲੱਭੋ",
      downloadReport: "ਰਿਪੋਰਟ ਡਾਊਨਲੋਡ ਕਰੋ",
      analysisCompleted: "ਵਿਸ਼ਲੇਸ਼ਣ ਪੂਰਾ ਹੋਇਆ",
    },
    diseases: {
      "Tomato Late Blight": "ਟਮਾਟਰ ਲੇਟ ਬਲਾਈਟ",
      "Wheat Rust": "ਕਣਕ ਰਸਟ",
      "Rice Blast": "ਚਾਵਲ ਬਲਾਸਟ",
      "Healthy Plant": "ਸਿਹਤਮੰਦ ਪੌਧਾ",
    },
  },
  // Add more languages with basic translations
  mr: { common: { loading: "लोड होत आहे..." }, header: { title: "क्रॉपगार्ड AI" }, hero: {}, upload: {}, diseases: {} },
  gu: { common: { loading: "લોડ થઈ રહ્યું છે..." }, header: { title: "ક્રોપગાર્ડ AI" }, hero: {}, upload: {}, diseases: {} },
  ta: { common: { loading: "ஏற்றுகிறது..." }, header: { title: "க்ராப்கார்ட் AI" }, hero: {}, upload: {}, diseases: {} },
  te: { common: { loading: "లోడ్ అవుతోంది..." }, header: { title: "క్రాప్‌గార్డ్ AI" }, hero: {}, upload: {}, diseases: {} },
  kn: { common: { loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ..." }, header: { title: "ಕ್ರಾಪ್‌ಗಾರ್ಡ್ AI" }, hero: {}, upload: {}, diseases: {} },
  bn: { common: { loading: "লোড হচ্ছে..." }, header: { title: "ক্রপগার্ড AI" }, hero: {}, upload: {}, diseases: {} },
}

export class I18nService {
  private static instance: I18nService
  private currentLanguage: Language = "en"

  static getInstance(): I18nService {
    if (!I18nService.instance) {
      I18nService.instance = new I18nService()
    }
    return I18nService.instance
  }

  setLanguage(language: Language) {
    this.currentLanguage = language
    if (typeof window !== "undefined") {
      localStorage.setItem("cropguard-language", language)
    }
  }

  getLanguage(): Language {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("cropguard-language") as Language
      if (saved && languages[saved]) {
        this.currentLanguage = saved
      }
    }
    return this.currentLanguage
  }

  translate(key: string, fallback?: string): string {
    const keys = key.split(".")
    let value: any = translations[this.currentLanguage]

    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = value[k]
      } else {
        // Fallback to English if translation not found
        value = translations.en
        for (const k of keys) {
          if (value && typeof value === "object" && k in value) {
            value = value[k]
          } else {
            return fallback || key
          }
        }
        break
      }
    }

    return typeof value === "string" ? value : fallback || key
  }

  t = this.translate.bind(this)
}

export const i18n = I18nService.getInstance()
