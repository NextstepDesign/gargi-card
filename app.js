const contact = {
  name: "Gargi Chandane",
  phone: "+91 77180 17546",
  phoneCompact: "+917718017546",
  emails: ["gargic@nextstepdesign.in", "gvchandane@gmail.com"],
  organization: "The Nextstep Engineering Services",
  address: "B202, Vijay CHS, Link road, Malad (W), Mumbai, MH, India 400064",
  roles: ["KPMG | Subject Matter Expert", "Forestbound | COO"],
};

const vcard = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  "N:Chandane;Gargi;;;",
  "FN:Gargi Chandane",
  "ORG:The Nextstep Engineering Services",
  "TITLE:KPMG | Subject Matter Expert; Forestbound | COO",
  `TEL;TYPE=CELL:${contact.phoneCompact}`,
  `EMAIL;TYPE=WORK:${contact.emails[0]}`,
  `EMAIL;TYPE=HOME:${contact.emails[1]}`,
  "ADR;TYPE=WORK:;;B202, Vijay CHS, Link road, Malad (W);Mumbai;MH;400064;India",
  "NOTE:KPMG | Subject Matter Expert; Forestbound | COO",
  "END:VCARD",
].join("\n");

const whatsappMessage = `Hello Gargi, I found your e-visiting card and would like to connect.`;
const whatsappUrl = `https://wa.me/${contact.phoneCompact.replace("+", "")}?text=${encodeURIComponent(whatsappMessage)}`;
const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=480x480&margin=16&data=${encodeURIComponent(vcard)}`;
const toast = document.querySelector("#toast");
const shareSheet = document.querySelector("#shareSheet");
const nativeShareOption = document.querySelector("#nativeShareOption");
const copyLinkOption = document.querySelector("#copyLinkOption");
const copyContactOption = document.querySelector("#copyContactOption");
const installAppOption = document.querySelector("#installAppOption");
let installPromptEvent;

document.querySelector("#qrCode").src = qrUrl;
const whatsappLink = document.querySelector("#whatsappLink");
const waSecondary = document.querySelector("#waSecondary");
if (whatsappLink) whatsappLink.href = whatsappUrl;
if (waSecondary) waSecondary.href = whatsappUrl;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function openShareSheet() {
  shareSheet.hidden = false;
}

function closeShareSheet() {
  shareSheet.hidden = true;
}

async function copyText(text, successMessage) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMessage);
    closeShareSheet();
  } catch {
    showToast("Copy is unavailable in this browser.");
  }
}

const copyVcard = document.querySelector("#copyVcard");
if (copyVcard) {
  copyVcard.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(vcard);
      showToast("Contact data copied. Write it to an NFC tag as text/vCard.");
    } catch {
      showToast("Clipboard is unavailable. Use the download button instead.");
    }
  });
}

async function shareContact() {
  const vcardFile = new File([vcard], "gargi-chandane.vcf", { type: "text/vcard" });
  const fileShareData = {
    title: "Gargi Chandane",
    text: "Save Gargi Chandane's contact details.",
    files: [vcardFile],
  };
  const linkShareData = {
    title: "Gargi Chandane",
    text: `${contact.name}\n${contact.phone}\n${contact.emails.join(" | ")}\n${window.location.href}`,
  };

  if (navigator.share && (!navigator.canShare || navigator.canShare(fileShareData))) {
    try {
      await navigator.share(fileShareData);
      closeShareSheet();
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }

  if (navigator.share) {
    try {
      await navigator.share(linkShareData);
      closeShareSheet();
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }

  openShareSheet();
}

document.querySelector("#shareButton").addEventListener("click", shareContact);
nativeShareOption.addEventListener("click", shareContact);
copyLinkOption.addEventListener("click", () => copyText(window.location.href, "Card link copied."));
copyContactOption.addEventListener("click", () => {
  copyText(`${contact.name}\n${contact.phone}\n${contact.emails.join("\n")}\n${contact.organization}\n${contact.address}`, "Contact details copied.");
});
document.querySelectorAll("[data-close-share]").forEach((element) => {
  element.addEventListener("click", closeShareSheet);
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPromptEvent = event;
  installAppOption.hidden = false;
});

installAppOption.addEventListener("click", async () => {
  if (!installPromptEvent) {
    showToast("Open this page in Android Chrome and choose Install app.");
    return;
  }

  installPromptEvent.prompt();
  const choice = await installPromptEvent.userChoice;
  installPromptEvent = null;
  installAppOption.hidden = true;
  if (choice.outcome === "accepted") {
    closeShareSheet();
  }
});

window.addEventListener("appinstalled", () => {
  installPromptEvent = null;
  installAppOption.hidden = true;
  showToast("App installed.");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
