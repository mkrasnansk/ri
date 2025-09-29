import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { Workbook } from "exceljs";
import { saveAs } from "file-saver";

// convert this date format | 2024-03-13T14:00:03Z | into timestamp
export const toTimestamp = (dateString) => new Date(dateString).getTime();

export function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export const cn = (...inputs) => {
  return twMerge(clsx(inputs));
};

export const mergeArrayOfObjects = (arr1, arr2, mergeBy) => {
  // this function merges two arrays together without duplicates
  // example usage :
  // const values = mergeArrayOfObjects(options, selectedoptions, 'Id');
  const map = new Map();

  arr1.forEach((obj) => {
    map.set(obj[mergeBy], obj);
  });
  arr2.forEach((obj) => {
    if (!map.has(obj[mergeBy])) {
      map.set(obj[mergeBy], obj);
    }
  });

  return Array.from(map.values());
};

export function zIndex(val) {
  return "z-[" + val + "]";
}

export const getSegmentTypeName = (id) => {
  let segmentName;
  switch (id) {
    case 1:
      segmentName = "transactions";
      break;
    case 2:
      segmentName = "seasonTickets";
      break;
    case 3:
      segmentName = "customers";
      break;
    case 4:
      segmentName = "events";
      break;
    case 5:
      segmentName = "cashless";
      break;
    default:
      segmentName = "customers";
      break;
  }
  return segmentName;
};

//check if object is empty
export function isEmptyObject(obj) {
  return Object.keys(obj).length === 0;
}

export const fetcher = async (url) => {
  try {
    const res = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      // next: { revalidate: 0 },
      cache: "no-store",
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
  }
};

export const noCacheFetcher = async (url) => {
  try {
    const res = await fetch(url, {
      method: "get",
      cache: "no-store",
    });
    if (!res.ok) {
      const error = new Error("An error occurred while fetching the data.");
      error.info = await res.json();
      error.status = res.status;
      throw error;
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
  }
};

export const wait = (ms) => new Promise((res) => setTimeout(res, ms));

export const getBase64String = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
  });

export const getUniqueOptions = (data, column) => {
  if (!Array.isArray(data)) {
    return null;
  }

  const uniqueVals = new Set(
    data
      .map((obj) => obj[column])
      .filter((value) => value !== null && value !== undefined)
  );

  return Array.from(uniqueVals).map((u) => ({ value: u, label: u }));
};

export const exportToExcel = (
  table,
  filetype = "csv",
  filename = "table",
  setCurrentStatus,
  customId = ""
) => {
  const wb = new Workbook();
  const ws = wb.addWorksheet("Table");
  const rawTable = document.getElementById(customId);

  const data = table.getFilteredRowModel().rows;

  if (data.length === 0) {
    setCurrentStatus("error");
    return;
  }

  const tableCols = table
    .getAllColumns()
    .filter((h) => h.id !== "actions" && h.id !== "Actions")
    .map((h) => ({
      header: h.id,
      id: h.id,
    }));

  if (!rawTable) {
    const headerRow = tableCols.map((col) => col.header);
    ws.addRow(headerRow);
  } else {
    const headerRow = Array.from(rawTable.querySelectorAll("thead th")).map(
      (th) => th.textContent
    );
    ws.addRow(headerRow);
  }

  data.forEach((row) => {
    const rowValues = tableCols.map((col) => row.getValue(col.id));
    ws.addRow(rowValues);
  });

  ws.getRow(1).eachCell((cell) => {
    cell.font = { bold: true };
  });

  const saveFile = (buffer, extension) => {
    const mimeType =
      extension === "xlsx"
        ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        : "text/csv;charset=utf-8;";
    const content =
      extension === "csv"
        ? new Uint8Array([0xef, 0xbb, 0xbf, ...new Uint8Array(buffer)])
        : buffer;
    saveAs(new Blob([content], { type: mimeType }), `${filename}.${extension}`);
    setCurrentStatus("completed");
  };

  const handleError = (error) => {
    setCurrentStatus("error");
  };

  if (filetype === "xlsx") {
    wb.xlsx
      .writeBuffer()
      .then((buffer) => saveFile(buffer, "xlsx"))
      .catch(handleError);
  } else if (filetype === "csv") {
    wb.csv
      .writeBuffer({ encoding: "utf-8" })
      .then((buffer) => saveFile(buffer, "csv"))
      .catch(handleError);
  }
};

export const exportDataToExcel = (
  data,
  filetype = "csv",
  filename = "table",
  setCurrentStatus,
  cols
) => {
  const wb = new Workbook();
  const ws = wb.addWorksheet("Table");

  if (data.length === 0) {
    setCurrentStatus("error");
    return;
  }

  ws.addRow(cols);

  data.map((row) => {
    const rowValues = Object.values(row);
    ws.addRow(rowValues);
  });

  ws.getRow(1).eachCell((cell) => {
    cell.font = { bold: true };
  });

  const saveFile = (buffer, extension) => {
    const mimeType =
      extension === "xlsx"
        ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        : "text/csv";
    saveAs(new Blob([buffer], { type: mimeType }), `${filename}.${extension}`);
    setCurrentStatus("completed");
  };

  const handleError = (error) => {
    setCurrentStatus("error");
  };

  if (filetype === "xlsx") {
    wb.xlsx
      .writeBuffer()
      .then((buffer) => saveFile(buffer, "xlsx"))
      .catch(handleError);
  } else if (filetype === "csv") {
    wb.csv
      .writeBuffer()
      .then((buffer) => saveFile(buffer, "csv"))
      .catch(handleError);
  }
};

export const transformLocaleString = (locale, cs, enUS, sk) => {
  switch (locale) {
    case "sk":
      return sk;
      break;
    case "cz":
      return cs;
      break;
    case "en":
      return enUS;
    default:
      cs;
  }
};

export const loadFile = async (fileExt) => {
  return new Promise((resolve, reject) => {
    const input = document.createElement("input");
    input.type = "file";
    if (fileExt) input.accept = `.${fileExt}`;

    input.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return false;
      const reader = new FileReader();
      reader.onload = (e) =>
        resolve({
          content: e.target.result,
          name: file.name.split(".")[0],
          type: file.type,
        });
      reader.readAsText(file);
    });

    input.click();
  });
};

export const calculatePercentage = (prev, current) => {
  if (isNaN(prev)) {
    return 0;
  }

  if (isNaN(current)) {
    return 0;
  }

  if (prev === 0) {
    if (current === 0) {
      return 0;
    } else {
      return 100;
    }
  }

  const percentage = ((current - prev) * 100) / prev;
  return Math.round(percentage * 100) / 100;
};

export const getInputTypeForSegmentDetail = (name) => {
  switch (name) {
    case "CommonText":
    case "FirstName":
    case "LastName":
    case "Address":
    case "Row":
    case "Seat":
      return "String";
    case "Seasons":
    case "ProductGroups":
    case "SeasonTicketSubProducts":
    case "Products":
    case "Categories":
    case "Tags":
    case "Cities":
    case "Sectors":
    case "ExcludedProductGroups":
      return "Select";
    case "Gender":
    case "ProductCities":
      return "SelectSingle";
    case "RegistrationDate":
    case "TransactionDate":
    case "ExcludedTransactionDate":
    case "ShowTime":
      return "FromToDateValue";
    case "TicketsCount":
    case "ProductsCount":
    case "Age":
    case "NotAttendedCount":
      return "FromToValue<int?>";
    case "TransactionTurnover":
    case "Turnover":
      return "FromToValue<currency>";
    case "IsAttended":
    case "IsReturned":
    case "IsDonated":
    case "IsLastChanceSold":
    case "HasApplication":
    case "HasSeasonTicketAssignedInApp":
    case "IsAllSubproducts":
      return "Bool";
    case "ProductIdsOrShowTimeRange":
    case "ExcludedProductIdsOrShowTimeRange":
      return "SelectOrDateRange";
    case "all":
      return "";
    default:
      return `err => getInputTypeForSegmentDetail() => missing type => ${name}`;
  }
};

export const updateWidget = (size, details) => {
  const { widget, smallWidgets, bigWidgets, setSmallWidgets, setBigWidgets } =
    details;

  if (size === 0) {
    const filteredWidgets = smallWidgets.filter(
      (obj) =>
        !(
          obj.componentName === widget.componentName &&
          obj.index === widget.index &&
          obj.title === widget.title
        )
    );
    setSmallWidgets(filteredWidgets);

    const updatedWidgets = [...bigWidgets, widget];
    setBigWidgets(updatedWidgets);
  } else {
    const filteredWidgets = bigWidgets.filter(
      (obj) =>
        !(
          obj.componentName === widget.componentName &&
          obj.index === widget.index &&
          obj.title === widget.title
        )
    );
    setBigWidgets(filteredWidgets);

    const updatedWidgets = [...smallWidgets, widget];
    setSmallWidgets(updatedWidgets);
  }
};

export const hasErrorAttributes = (obj) => {
  if (obj === undefined) {
    return true;
  }
  const requiredAttributes = ["status", "message", "url", "data"];
  for (const attr of requiredAttributes) {
    if (!(attr in obj)) {
      return false;
    }
  }
  return true;
};

export const formatDate = (dateString) => {
  if (dateString == "Invalid date") return "Invalid date";
  const date = dateString?.split("-")[0];
  const time = dateString?.split("-")[1];
  const fDate = date?.split(".");
  const fTime = time?.split(":");
  return `${fDate[0]}. ${
    fDate[1]
  }. ${fDate[2]?.trim()} - ${fTime[0]?.trim()}: ${fTime[1]}`;
};

export const fd = (utcIsoDateString) => {
  const dateWithTz = new Date(
    new Date(utcIsoDateString) - new Date().getTimezoneOffset() * 60000
  );
  const day = dateWithTz.getDate();
  const month = dateWithTz.getMonth() + 1;
  const year = dateWithTz.getFullYear();
  const hours = dateWithTz.getHours();
  const minutes = dateWithTz.getMinutes();
  const formattedDate = `${day}. ${month}. ${year} ${hours}:${minutes
    .toString()
    .padStart(2, "0")}`;
  return formattedDate;
};

const BREAKPOINTS = {
  lg: 1280,
  md: 768,
};

export const getWidgetCols = () => {
  const width = window.innerWidth;

  if (width >= BREAKPOINTS.lg) {
    return { cols: 3, tag: "lg" };
  }

  if (width >= BREAKPOINTS.md) {
    return { cols: 2, tag: "md" };
  }

  return { cols: 1, tag: "sm" };
};

export const round = (number) => {
  return (Math.round(number * 100 + Number.EPSILON) / 100).toLocaleString(
    "fr-FR"
  );
};

export function extractYear(str) {
  const yearMatch = str.match(/\d{4}/);
  return yearMatch ? parseInt(yearMatch[0], 10) : null;
}

//----------------clientDownloadImage
const download = (filename, content) => {
  let element = document.createElement("a");
  element.setAttribute("href", content);
  element.setAttribute("download", filename);
  element.style.display = "none";
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};
export const clientDownloadImage = async (link, title) => {
  try {
    const result = await fetch(link, {
      method: "GET",
      headers: {},
    });
    if (result.status !== 200) {
      return { state: "error", status: result.status };
    }

    const blob = await result.blob();
    const url = URL.createObjectURL(blob);
    download(title, url);
    URL.revokeObjectURL(url);

    return { state: "ok", status: result.status };
  } catch (error) {
    console.error(error, "err DownloadImage");
    return { state: "error", status: 500 };
  }
};
//----------------clientDownloadImage --/
//----------------EMAILS VALIDATION
export const validateEmail = (email) => {
  const re =
    /^(([^<>()[\]\\.,;:¨\s@"]+(\.[^<>()[\]\\.,;:¨\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  const mail = email.toLowerCase().replace(/['"]/g, "");
  return re.test(mail);
};

export const validateEmailsArr = (arr) => {
  if (!arr.length) {
    return;
  }
  const res = { invalidEmails: [], emails: [] };
  const uniqueEmails = new Set(arr);
  uniqueEmails.forEach((email) => {
    if (validateEmail(email)) {
      res.emails.push(email);
    } else {
      res.invalidEmails.push(email);
    }
  });
  return res;
};
//----------------EMAILS VALIDATION END

export const getLocaleForEmailEditor = (locale) => {
  switch (locale) {
    case "sk":
      return "sk-SK";
      break;
    case "cz":
      return "cs-CZ";
      break;
    case "en":
      return "en-US";
    default:
      "cs-CZ";
  }
};

export const isObjectEmpty = (obj) => {
  if (obj === null || obj === undefined) return false;
  return Object.keys(obj).length === 0 && obj.constructor === Object;
};

export const moneyFormatter = new Intl.NumberFormat("fr-FR", {
  notation: "compact",
  compactDisplay: "short",
});

// GENERATE ARCHIVE
const monthsSK = [
  "Január",
  "Február",
  "Marec",
  "Apríl",
  "Máj",
  "Jún",
  "Júl",
  "August",
  "September",
  "Október",
  "November",
  "December",
];

// Vytvorenie množiny unikátnych mesiacov a rokov
const archiveMap = new Map();

export const generateArchive = (posts) => {
  posts.forEach(({ date }) => {
    const d = new Date(date);
    const month = d.getMonth(); // 0-based index
    const year = d.getFullYear();
    const id = `${month + 1}-${year}`;

    if (!archiveMap.has(id)) {
      archiveMap.set(id, {
        id,
        month: monthsSK[month],
        year: String(year),
        date: date,
      });
    }
  });

  // Výsledné pole zoradené zostupne podľa dátumu
  const archive = Array.from(archiveMap.values()).sort((a, b) => {
    const [ma, ya] = a.id.split("-").map(Number);
    const [mb, yb] = b.id.split("-").map(Number);
    return yb - ya || mb - ma;
  });
  return archive;
};
// END GENERATE ARCHIVE

/* ------------------------------- search utils ------------------------------- */

// Regex – keep only Unicode letters & digits; drop punct/trim edges; collapse gaps
const STRIP_PUNCT = /(^[^\p{L}\p{N}]+)|([^\p{L}\p{N}]+$)|[^\p{L}\p{N}]+/gu;

/**
 * Normalizes a string for search:
 * - to lowercase
 * - (optionally) strips diacritics
 * - removes punctuation and collapses to single spaces
 */
export const normalizeForSearch = (str, stripDia = true) => {
  let s = str.toLowerCase();
  if (stripDia) s = s.normalize("NFD").replace(/\p{M}/gu, "");
  return s.replace(STRIP_PUNCT, (_, lead, trail) => (lead || trail ? "" : " "));
};

export const kalkulaciaZakladov = (options) => {
  const {
    dlzka, // dĺžka domu v metroch
    sirka, // šírka domu v metroch
    radyDT = 2, // počet radov DT
    extraRady = 0, // rady navyše kvôli terénu
    pristupnost = "normal", // easy | normal | tazka
    rezerva = 0.1, // základná rezerva
  } = options;

  // Prístupnosť pridáva k základnej rezerve
  let pristupBonus = 0;
  switch (pristupnost) {
    case "easy":
      pristupBonus = 0.05;
      break; // dobrý prístup
    case "normal":
      pristupBonus = 0.1;
      break; // normál
    case "tazka":
      pristupBonus = 0.2;
      break; // komplikované
  }

  // Obvod základov
  const obvod = 2 * (dlzka + sirka);

  // Počet DT na jeden rad (štandard 0.5m dĺžka)
  const dtNaRad = obvod / 0.5;

  // Celkový počet radov
  const spoluRady = radyDT + extraRady;

  // DT bez rezervy
  const dtBezRezervy = dtNaRad * spoluRady;

  // DT s rezervou a prístupnosťou
  const dtSRezerou = Math.ceil(dtBezRezervy * (1 + rezerva + pristupBonus));

  return {
    obvod: obvod.toFixed(2) + " m",
    dtNaRad: Math.ceil(dtNaRad) + " ks",
    radyDT: spoluRady,
    dtBezRezervy: Math.ceil(dtBezRezervy) + " ks",
    dtSRezerou: dtSRezerou + " ks (s rezervou a prístupnosťou)",
  };
};

export const kalkulaciaDosky = (options) => {
  const {
    dlzka, // m
    sirka, // m
    radyDT = 2, // štandardne 2 rady
    extraRady = 0, // ďalšie rady kvôli terénu
    pristupnost = "normal", // easy | normal | tazka
    cenaZaM2 = 100, // priemerná cena €/m2 základovej dosky
    cenaDTRad = 60, // cena €/bm za 1 rad DT
    rezerva = 0.1, // rezerva +10 %
  } = options;

  const plocha = dlzka * sirka;
  const obvod = 2 * (dlzka + sirka);

  // základová doska
  let cenaDoska = plocha * cenaZaM2;

  // DT
  const spoluRady = radyDT + extraRady;
  const cenaDT = obvod * cenaDTRad * spoluRady;

  // prístupnosť
  let bonus = 0;
  switch (pristupnost) {
    case "easy":
      bonus = 0.05;
      break;
    case "normal":
      bonus = 0.1;
      break;
    case "tazka":
      bonus = 0.25;
      break;
  }

  // výsledok
  let suma =
    (cenaDoska + cenaDT) * (1 + rezerva + bonus + (plocha < 110 ? 0.1 : 0));

  return {
    plocha: plocha + " m²",
    obvod: obvod + " m",
    radyDT: spoluRady,
    cenaDoska: cenaDoska.toFixed(2) + " €",
    cenaDT: cenaDT.toFixed(2) + " €",
    pristupnost: pristupnost,
    spolu: suma.toFixed(2) + " €",
  };
};

export const estimateFoundationWithExtras = (opts = {}) => {
  const {
    dlzka = 9,
    sirka = 12,
    radyDT = 1,
    extraRady = 0,
    pristupnost = "easy", // "easy"|"normal"|"tazka"
    rezerva = 0.1, // 10% rezerva
    cenaZaM2 = 100, // cena dosky (€/m2)
    cenaDTRad = 65, // cena DT (€/bm/rad)
    // referenčné položky z tvojho príkladu (pre 9x12)
    ref = {
      length: 9,
      width: 12,
      slabItem: 15430.2,
      sewerItem: 561.0,
      waterproofItem: 2227.5,
    },
    sewerFixed = true, // true = použijeme ref.sewerItem ako fix
    sewerPerMeter = null, // ak zadáš, bude použitá jednotková cena €/bm
    waterproofPerM2 = null, // ak zadáš, použije sa, inak vypočítame z ref
  } = opts;

  // základné veľkosti
  const area = dlzka * sirka;
  const perim = 2 * (dlzka + sirka);

  // referenčné rozmery
  const refArea = ref.length * ref.width;
  const refPerim = 2 * (ref.length + ref.width);

  // vypočítané jednotkové ceny z referencie (ak nie sú explicitne zadané)
  const inferredWaterproofPerM2 =
    waterproofPerM2 !== null
      ? waterproofPerM2
      : ref.waterproofItem / Math.max(refArea, 1);
  const inferredSewerPerMeter =
    sewerPerMeter !== null
      ? sewerPerMeter
      : ref.sewerItem / Math.max(refPerim, 1);

  // 1) hlavné položky
  const baseSlabCost =
    area * (cenaZaM2 + (area < 100 ? 20 : area > 150 ? -10 : 0)); // cena za m2 dosky ak je plocha <100m2 +20€/m2, >150m2 -10€/m2

  const slabDTcost = perim * cenaDTRad * (radyDT + extraRady); // DT cena (€/bm * m * rady)
  // ak chceme dt ako súčasť slabItem inak používame cenaDTRad

  // 2) sewer: buď fixná cena z referencie, alebo škálovaná podľa meterov
  const sewerCost = sewerFixed ? ref.sewerItem : inferredSewerPerMeter * perim;

  // 3) waterproof (izolácia) škáluje s plochou
  const waterproofCost = inferredWaterproofPerM2 * area;

  // 4) medzisúčet (pred modifikátormi)
  const subtotal = baseSlabCost + slabDTcost + sewerCost + waterproofCost;

  // 5) pristupnost -> percentny bonus (môžeš upraviť podľa reality)
  let pristupBonus = 0;
  if (pristupnost === "easy") pristupBonus = 0.0; // malý bonus
  if (pristupnost === "normal") pristupBonus = 0.1; // štandard (10%)
  if (pristupnost === "tazka") pristupBonus = 0.25; // veľký bonus (25%)

  const pristupExtra = subtotal * pristupBonus;
  const rezervaExtra = subtotal * rezerva;

  const total = subtotal + pristupExtra + rezervaExtra;

  // zaokrúhlenie
  const round2 = (v) => Math.round(v * 100) / 100;

  return {
    input: {
      dlzka: dlzka + " m",
      sirka: sirka + " m",
      radyDT: radyDT + " radov DT",
      extraRady: extraRady + " extra rád",
      pristupnost: pristupnost,
      rezerva: rezerva + "% rezerva",
      cenaZaM2doska: cenaZaM2 + " €/m² doska",
      cenaDTRad: cenaDTRad + " €/bm/rad",
    },
    plocha: round2(area) + " m²",
    perimeter: round2(perim) + " m",
    units: {
      izolaciaPerM2: round2(inferredWaterproofPerM2) + " €/m²", // cena izolácie
      kanalizaciaPerMeter: round2(inferredSewerPerMeter) + " €/bm", // cena kanalizácie
    },
    breakdown: {
      // jednotlivé položky
      cenaDoska: round2(baseSlabCost) + " €", // cena dosky
      cenaDT: round2(slabDTcost) + " €", // cena DT
      cenaKanalizacia: round2(sewerCost) + " €", // kanalizácia
      cenaIzolacia: round2(waterproofCost) + " €", // izolácia
      medzisucet: round2(subtotal) + " €", // medzisúčet
      pristupPercent: pristupBonus * 100 + " %", // bonus za prístupnosť v %
      pristupCena: round2(pristupExtra) + " €", // bonus za prístupnosť v €
      rezervaPercent: rezerva * 100 + " %", // rezerva v %
      rezervaCena: round2(rezervaExtra) + " €", // rezerva v €
      total: round2(total) + " €", // celkom
    },
  };
};
