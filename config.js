/* ==========================================================================
   config.js : YOUR DETAILS (this is the file you edit most)
   --------------------------------------------------------------------------
   Change the text between the quotes. Keep the quotes, commas and brackets.
   Save the file, refresh the page, and everything updates by itself:
   the names, dates, venues, QR codes, FAQs, countdown and so on.
   ========================================================================== */

const CONFIG = {
  weddingDate: "2027-01-10T15:00:00+08:00",       // ceremony date and time (Philippine time)
  bride: "Nicole",
  groom: "Hanes",
  city: "San Jose del Monte, Bulacan",

  arrivalTime: "2:30 PM",
  ceremonyTime: "3:00 PM",
  receptionTime: "5:00 PM",
  receptionEnd: "10:00 PM",

  ceremony:  { name: "Capilla de Sta. Rita de Cascia", address: "San Jose del Monte, Bulacan", map: "https://maps.app.goo.gl/MbW8D1U3Pui7ymQH8" },
  reception: { name: "Catalina Events Place Rental",  address: "San Jose del Monte, Bulacan", map: "https://maps.app.goo.gl/7eY4jj8LQwDornxM8" },
  // map: paste a Google Maps share link. Leave "" to search by venue name and address.

  rsvpDeadline: "December 15, 2026",
  contacts: [ { name: "Hanes", phone: "+63 9XX XXX XXXX" }, { name: "Nicole", phone: "+63 9XX XXX XXXX" } ],

  scriptUrl: "https://script.google.com/macros/s/AKfycbxBcGo0zJOqXq9m2CE9_pE33AGjhcOUMJJaAIkYwwQz4uh6p-GHzVKa1jpnfU6NXWaIrA/exec",                                   // your Google Apps Script Web App URL (ends in /exec)
  fallbackEmail: "yourname@gmail.com",             // used only if scriptUrl is empty
  accessCode: ""                                   // optional: guests must type this code to see the RSVP form
};

const ENTOURAGE = {
  officiator: "",   // PDF left this blank. Type the officiant's name (e.g. "Rev. Fr. Full Name"); leave "" to hide it
  groomFull: "Hanes Laurence S. San Diego",
  brideFull: "Nicole Armie Jane S. Somido",
  groomParents: ["Jenalyn S. San Diego", "Godfrey P. San Diego"],
  brideParents: ["Armie S. Somido", "In memoriam, Romeo C. Somido"],
  principal: [   // [ gentleman, lady ] pairs
    ["Jay Morales", "Leonora Morales"],
    ["Jonah Mariano", "Nymfa Credo"],
    ["Glennford San Diego", "Aijene Serrano"],
    ["Mark Anthony Pastor", "Aireen Abes"],
    ["Manuel Jamora", "Marites Navarro"],
    ["Edwin Cruz", "Marinette Indoma"],
    ["Timothy San Diego", "Jean Rose Gavino"],
    ["Allan Coronado", "Angielyn Alberio"]
  ],
  candle: ["Prince Isaiah San Diego", "Angela Mae Acibal"],
  veil:   ["Christian Jay Emmanuel Morales", "Arish Janae Beri"],
  cord:   ["Mart Jayzon Navarro", "Irish Cabatingan"],
  bestMen: ["Jefferson Andaya"],
  maidOfHonor: ["Catherine Joan Villa"],
  groomsmen:   ["Rolando Ramos Jr.", "Guile Jimenez", "Jose Charlie Gallego", "Jasper David Abes"],
  bridesmaids: ["Queency Khen Gulay", "Jaymee Figueroa", "Joanna Marie Bungualan", "Kirsten Chloe Bautista"],
  flowerGirls: ["Michaela Angel Acibal", "Mera Feliz Cosico", "Ysabella Louise Gabat", "Kaela Elish Gallardo", "Cia Joie San Diego"],
  escorts: ["Roshan Zett Serrano", "Harris Earl Bernardo", "Zeke Gaius Gallardo", "Yoshiro Kaibara", "Aehan James Lozano"],
  ringBearer: "Mike Angelo Acibal",
  bibleBearer: "Riyuki Somido",
  coinBearer: "Rosh Jibriel Serrano"
};
