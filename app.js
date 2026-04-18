const hospital = {
  name: "Goyal Hospital",
  phones: ["0129-4883584", "9312294755"],
  whatsapp: "919312294755",
  email: "infogoyalhospital@gmail.com",
  location: "Plot No. 2 Opposite Hanuman Temple, Sector 8, Surdas Park, Faridabad, Haryana 121006",
  hours: "24/7 Open",
  about: "Trusted multispeciality hospital and 50-bedded surgical center in Faridabad.",
  services: [
    "Piles treatment",
    "Gallstone surgery",
    "Gynecology and delivery care",
    "Paediatrics",
    "Urology",
    "Radiology",
    "Orthopaedics",
    "Internal medicine",
    "Pathology",
    "Non-invasive cardiology",
    "24/7 emergency",
    "24/7 pharmacy",
    "Smart ICU",
    "Preventive health checkup",
    "Modular operation theater",
  ],
  doctors: [
    "Dr. Kulbhushan Bhartiya - General and Laparoscopic Surgeon",
    "Dr. Bijaya Shalini - Gynecology",
    "Dr. Anju Dhiman - Radiology and Ultrasonography",
    "Dr. Manish Jain - Medicine and Cardio-diabetology",
    "Dr. Abhishek Kumar Aditya - Medicine",
    "Dr Indra K. Bansal - Orthopaedics",
    "Dr. Vinit Vimal Karn - Orthopaedics",
    "Dr. Rahul Chaudhary - Anesthesia and Critical Care",
  ],
};

const departments = {
  piles: "Piles treatment ke liye Goyal Hospital ka strong focus area piles and general surgery hai. Aap piles symptoms, bleeding, pain, fissure ya surgery options ke liye surgical consultation le sakte hain.",
  surgery: "General surgery aur laparoscopic surgery support available hai. Gallstone surgery aur piles-related treatment bhi highlighted services mein dikhte hain.",
  gynecology: "Gynecology aur delivery care available hai. Pregnancy, normal delivery, C-section, women's health concerns ke liye gynecology department se connect kiya ja sakta hai.",
  paediatrics: "Childcare department infants, children, aur adolescents ke care ke liye available hai.",
  urology: "Urology urinary tract aur related male and female conditions handle karta hai.",
  radiology: "Radiology aur imaging support available hai. Ultrasound aur diagnostic imaging ke liye radiology department relevant hai.",
  orthopaedics: "Orthopaedics musculoskeletal pain, bones, joints, tendons, ligaments, spine, sports injury aur trauma-related issues ke liye suitable hai.",
  medicine: "Internal medicine general adult health, fever, diabetes, hypertension, COPD jaise chronic disease management aur physician consultation ke liye useful hai.",
  pathology: "Lab testing aur diagnostic sample examination pathology department ke through hota hai.",
  cardiology: "Non-invasive cardiology heart health assessment aur monitoring ke liye available hai.",
};

const emergencyKeywords = [
  "emergency",
  "urgent",
  "severe",
  "bleeding",
  "blood",
  "chest pain",
  "heart attack",
  "stroke",
  "breathing",
  "saans",
  "accident",
  "behosh",
  "unconscious",
  "emergency number",
];

const keywordMap = [
  { keywords: ["appointment", "book", "booking", "consult", "consultation", "book kar"], intent: "appointment" },
  { keywords: ["contact", "phone", "call", "number", "email", "address", "location", "map"], intent: "contact" },
  { keywords: ["doctor", "team", "specialist", "dr", "doctors"], intent: "doctors" },
  { keywords: ["department", "services", "speciality", "specialities"], intent: "departments" },
  { keywords: ["piles", "bawasir", "hemorrhoid", "fissure"], intent: "piles" },
  { keywords: ["gynae", "gyne", "pregnancy", "delivery", "c-section", "women"], intent: "gynecology" },
  { keywords: ["ortho", "joint", "bone", "fracture", "knee", "back pain"], intent: "orthopaedics" },
  { keywords: ["urine", "urology", "kidney", "urinary"], intent: "urology" },
  { keywords: ["x-ray", "ultrasound", "scan", "radiology", "imaging"], intent: "radiology" },
  { keywords: ["child", "baby", "kid", "pediatric", "paediatric"], intent: "paediatrics" },
  { keywords: ["fever", "sugar", "bp", "physician", "medicine", "diabetes"], intent: "medicine" },
  { keywords: ["lab", "test", "pathology", "blood test"], intent: "pathology" },
  { keywords: ["heart", "cardio", "ecg", "cardiology"], intent: "cardiology" },
  { keywords: ["icu", "critical care", "pharmacy"], intent: "facilities" },
];

const chatLog = document.querySelector("#chatLog");
const chatForm = document.querySelector("#chatForm");
const messageInput = document.querySelector("#userMessage");
const messageTemplate = document.querySelector("#messageTemplate");
const chipRow = document.querySelector("#chipRow");
const leadForm = document.querySelector("#leadForm");
const leadStatus = document.querySelector("#leadStatus");
const leadDepartment = document.querySelector("#leadDepartment");
const leadConcern = document.querySelector("#leadConcern");

const departmentOptions = {
  piles: "Piles / General Surgery",
  surgery: "Piles / General Surgery",
  gynecology: "Gynecology",
  orthopaedics: "Orthopaedics",
  urology: "Urology",
  radiology: "Radiology",
  paediatrics: "Paediatrics",
  medicine: "Internal Medicine",
  pathology: "Pathology",
  cardiology: "Cardiology",
};

function addMessage(author, text) {
  const fragment = messageTemplate.content.cloneNode(true);
  const article = fragment.querySelector(".message");
  const authorNode = fragment.querySelector(".message-author");
  const bodyNode = fragment.querySelector(".message-body");

  article.classList.add(author);
  authorNode.textContent = author === "assistant" ? "Goyal Hospital AI" : "Visitor";
  bodyNode.textContent = text;
  chatLog.appendChild(fragment);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function includesAny(text, words) {
  return words.some((word) => text.includes(word));
}

function findIntent(text) {
  const normalized = text.toLowerCase();

  if (includesAny(normalized, emergencyKeywords)) {
    return "emergency";
  }

  const match = keywordMap.find((item) => includesAny(normalized, item.keywords));
  return match ? match.intent : "fallback";
}

function focusLeadForm(prefillIntent) {
  const mappedDepartment = departmentOptions[prefillIntent];
  if (mappedDepartment) {
    leadDepartment.value = mappedDepartment;
  }

  if (!leadConcern.value && prefillIntent && prefillIntent !== "appointment") {
    leadConcern.value = `Need help for ${mappedDepartment || prefillIntent}.`;
  }

  leadForm.scrollIntoView({ behavior: "smooth", block: "center" });
}

function buildWhatsAppUrl(formData) {
  const lines = [
    "Hello Goyal Hospital, I want to request an appointment.",
    `Patient Name: ${formData.name}`,
    `Phone: ${formData.phone}`,
    `Age: ${formData.age || "Not provided"}`,
    `Department: ${formData.department || "Not selected"}`,
    `Problem/Symptoms: ${formData.concern || "Not provided"}`,
    `Preferred Time: ${formData.time || "Not provided"}`,
  ];

  return `https://wa.me/${hospital.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function validateLeadForm(formData) {
  if (!formData.name || !formData.phone) {
    return "Name aur phone number required hain.";
  }

  const digits = formData.phone.replace(/\D/g, "");
  if (digits.length < 10) {
    return "Valid phone number daliyega.";
  }

  return "";
}

function buildReply(message) {
  const intent = findIntent(message);

  if (intent === "emergency") {
    return [
      "Agar ye emergency hai ya severe symptoms hain, please chat par depend mat kijiye.",
      `Turant call kariye: ${hospital.phones.join(" / ")}.`,
      `Hospital ${hospital.hours} available hai.`,
      "Agar patient ko chest pain, heavy bleeding, breathing difficulty, unconsciousness, ya accident hua hai to immediate medical help lijiye.",
    ].join("\n");
  }

  if (intent === "appointment") {
    focusLeadForm("appointment");
    return [
      "Appointment ke liye maine neeche lead form ready rakha hai.",
      "Form bharte hi WhatsApp mein prefilled appointment message open ho jayega.",
      `Call: ${hospital.phones.join(" / ")}`,
      `Email: ${hospital.email}`,
      "Aap apna naam, age, problem, preferred department, aur preferred time bhar sakte hain.",
    ].join("\n");
  }

  if (intent === "contact") {
    return [
      `Phone: ${hospital.phones.join(" / ")}`,
      `Email: ${hospital.email}`,
      `Address: ${hospital.location}`,
      `Hours: ${hospital.hours}`,
    ].join("\n");
  }

  if (intent === "doctors") {
    return [
      "Site par listed key doctors:",
      ...hospital.doctors.map((doctor) => `- ${doctor}`),
      "Agar aap symptom batayenge to main suggest kar sakta hoon kis specialty ko contact karna better rahega.",
    ].join("\n");
  }

  if (intent === "departments") {
    return [
      "Available/highlighted departments and services:",
      ...hospital.services.map((service) => `- ${service}`),
      "Aap symptom ya requirement type kar dijiye, main right department suggest kar dunga.",
    ].join("\n");
  }

  if (intent === "facilities") {
    return [
      "Hospital highlights:",
      "- 24/7 emergency service",
      "- 24/7 pharmacy",
      "- Smart ICU",
      "- Preventive health checkup",
      "- Modular operation theater",
      "Facility-specific availability confirm karne ke liye call karna best rahega.",
    ].join("\n");
  }

  if (departments[intent]) {
    focusLeadForm(intent);
    return [
      departments[intent],
      `Appointment ya availability ke liye call: ${hospital.phones[0]}`,
      "Maine related department ko appointment form ke liye pre-select kar diya hai.",
      "Note: Ye general website guidance hai, final medical advice doctor hi denge.",
    ].join("\n");
  }

  return [
    `${hospital.name} AI aapko department, doctor, appointment, address, aur emergency information mein help kar sakta hai.`,
    "Aap ye pooch sakte hain:",
    "- appointment kaise book karun",
    "- piles treatment ke liye kaun sa department",
    "- doctor list batao",
    "- emergency number kya hai",
    "- gynecology ya orthopaedics info",
    "Medical emergency ya severe symptoms mein please turant hospital ko call kijiye.",
  ].join("\n");
}

function handleMessage(text) {
  addMessage("user", text);

  window.setTimeout(() => {
    addMessage("assistant", buildReply(text));
  }, 180);
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = messageInput.value.trim();
  if (!text) {
    return;
  }

  messageInput.value = "";
  handleMessage(text);
});

leadForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = {
    name: document.querySelector("#leadName").value.trim(),
    phone: document.querySelector("#leadPhone").value.trim(),
    age: document.querySelector("#leadAge").value.trim(),
    department: document.querySelector("#leadDepartment").value,
    concern: document.querySelector("#leadConcern").value.trim(),
    time: document.querySelector("#leadTime").value.trim(),
  };

  const error = validateLeadForm(formData);
  if (error) {
    leadStatus.textContent = error;
    return;
  }

  const whatsappUrl = buildWhatsAppUrl(formData);
  leadStatus.textContent = "WhatsApp message ready hai. Agar popup block ho to button dubara dabaiye.";
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");

  addMessage(
    "assistant",
    [
      "Lead captured for appointment request.",
      `Patient: ${formData.name}`,
      `Department: ${formData.department || "Not selected"}`,
      "WhatsApp handoff open kar diya gaya hai.",
    ].join("\n")
  );
});

chipRow.addEventListener("click", (event) => {
  const target = event.target.closest(".chip");
  if (!target) {
    return;
  }

  handleMessage(target.dataset.question);
});

addMessage(
  "assistant",
  [
    `Namaste, main ${hospital.name} ka demo AI agent hoon.`,
    "Main appointment help, lead capture, department guidance, doctor info, contact details, aur emergency routing mein assist kar sakta hoon.",
    "Severe symptoms ya emergency ho to please turant hospital ko call kariye.",
  ].join("\n")
);
