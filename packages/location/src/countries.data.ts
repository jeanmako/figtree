export type CountryCurrency = {
  name: string
  symbol: string
}

export type CountryData = {
  code: string
  currencies: Record<string, CountryCurrency> | readonly []
  languages: readonly string[]
  flag: string
}

export const countries = [
  {
    code: "AW",
    currencies: {
      AWG: {
        name: "Aruban florin",
        symbol: "ƒ",
      },
    },
    languages: ["Dutch", "Papiamento"],
    flag: "🇦🇼",
  },
  {
    code: "AF",
    currencies: {
      AFN: {
        name: "Afghan afghani",
        symbol: "؋",
      },
    },
    languages: ["Dari", "Pashto", "Turkmen"],
    flag: "🇦🇫",
  },
  {
    code: "AO",
    currencies: {
      AOA: {
        name: "Angolan kwanza",
        symbol: "Kz",
      },
    },
    languages: ["Portuguese"],
    flag: "🇦🇴",
  },
  {
    code: "AI",
    currencies: {
      XCD: {
        name: "Eastern Caribbean dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇦🇮",
  },
  {
    code: "AX",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Swedish"],
    flag: "🇦🇽",
  },
  {
    code: "AL",
    currencies: {
      ALL: {
        name: "Albanian lek",
        symbol: "L",
      },
    },
    languages: ["Albanian"],
    flag: "🇦🇱",
  },
  {
    code: "AD",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Catalan"],
    flag: "🇦🇩",
  },
  {
    code: "AE",
    currencies: {
      AED: {
        name: "United Arab Emirates dirham",
        symbol: "د.إ",
      },
    },
    languages: ["Arabic"],
    flag: "🇦🇪",
  },
  {
    code: "AR",
    currencies: {
      ARS: {
        name: "Argentine peso",
        symbol: "$",
      },
    },
    languages: ["Guaraní", "Spanish"],
    flag: "🇦🇷",
  },
  {
    code: "AM",
    currencies: {
      AMD: {
        name: "Armenian dram",
        symbol: "֏",
      },
    },
    languages: ["Armenian"],
    flag: "🇦🇲",
  },
  {
    code: "AS",
    currencies: {
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["English", "Samoan"],
    flag: "🇦🇸",
  },
  {
    code: "AQ",
    currencies: [],
    languages: [],
    flag: "🇦🇶",
  },
  {
    code: "TF",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["French"],
    flag: "🇹🇫",
  },
  {
    code: "AG",
    currencies: {
      XCD: {
        name: "Eastern Caribbean dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇦🇬",
  },
  {
    code: "AU",
    currencies: {
      AUD: {
        name: "Australian dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇦🇺",
  },
  {
    code: "AT",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Austro-Bavarian German"],
    flag: "🇦🇹",
  },
  {
    code: "AZ",
    currencies: {
      AZN: {
        name: "Azerbaijani manat",
        symbol: "₼",
      },
    },
    languages: ["Azerbaijani", "Russian"],
    flag: "🇦🇿",
  },
  {
    code: "BI",
    currencies: {
      BIF: {
        name: "Burundian franc",
        symbol: "Fr",
      },
    },
    languages: ["French", "Kirundi"],
    flag: "🇧🇮",
  },
  {
    code: "BE",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["German", "French", "Dutch"],
    flag: "🇧🇪",
  },
  {
    code: "BJ",
    currencies: {
      XOF: {
        name: "West African CFA franc",
        symbol: "Fr",
      },
    },
    languages: ["French"],
    flag: "🇧🇯",
  },
  {
    code: "BF",
    currencies: {
      XOF: {
        name: "West African CFA franc",
        symbol: "Fr",
      },
    },
    languages: ["French"],
    flag: "🇧🇫",
  },
  {
    code: "BD",
    currencies: {
      BDT: {
        name: "Bangladeshi taka",
        symbol: "৳",
      },
    },
    languages: ["Bengali"],
    flag: "🇧🇩",
  },
  {
    code: "BG",
    currencies: {
      BGN: {
        name: "Bulgarian lev",
        symbol: "лв",
      },
    },
    languages: ["Bulgarian"],
    flag: "🇧🇬",
  },
  {
    code: "BH",
    currencies: {
      BHD: {
        name: "Bahraini dinar",
        symbol: ".د.ب",
      },
    },
    languages: ["Arabic"],
    flag: "🇧🇭",
  },
  {
    code: "BS",
    currencies: {
      BSD: {
        name: "Bahamian dollar",
        symbol: "$",
      },
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇧🇸",
  },
  {
    code: "BA",
    currencies: {
      BAM: {
        name: "Bosnia and Herzegovina convertible mark",
        symbol: "",
      },
    },
    languages: ["Bosnian", "Croatian", "Serbian"],
    flag: "🇧🇦",
  },
  {
    code: "BL",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["French"],
    flag: "🇧🇱",
  },
  {
    code: "SH",
    currencies: {
      GBP: {
        name: "Pound sterling",
        symbol: "£",
      },
      SHP: {
        name: "Saint Helena pound",
        symbol: "£",
      },
    },
    languages: ["English"],
    flag: "🇸🇭",
  },
  {
    code: "BY",
    currencies: {
      BYN: {
        name: "Belarusian ruble",
        symbol: "Br",
      },
    },
    languages: ["Belarusian", "Russian"],
    flag: "🇧🇾",
  },
  {
    code: "BZ",
    currencies: {
      BZD: {
        name: "Belize dollar",
        symbol: "$",
      },
    },
    languages: ["Belizean Creole", "English", "Spanish"],
    flag: "🇧🇿",
  },
  {
    code: "BM",
    currencies: {
      BMD: {
        name: "Bermudian dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇧🇲",
  },
  {
    code: "BO",
    currencies: {
      BOB: {
        name: "Bolivian boliviano",
        symbol: "Bs.",
      },
    },
    languages: ["Aymara", "Guaraní", "Quechua", "Spanish"],
    flag: "🇧🇴",
  },
  {
    code: "BQ",
    currencies: {
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["English", "Dutch", "Papiamento"],
    flag: "",
  },
  {
    code: "BR",
    currencies: {
      BRL: {
        name: "Brazilian real",
        symbol: "R$",
      },
    },
    languages: ["Portuguese"],
    flag: "🇧🇷",
  },
  {
    code: "BB",
    currencies: {
      BBD: {
        name: "Barbadian dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇧🇧",
  },
  {
    code: "BN",
    currencies: {
      BND: {
        name: "Brunei dollar",
        symbol: "$",
      },
      SGD: {
        name: "Singapore dollar",
        symbol: "$",
      },
    },
    languages: ["Malay"],
    flag: "🇧🇳",
  },
  {
    code: "BT",
    currencies: {
      BTN: {
        name: "Bhutanese ngultrum",
        symbol: "Nu.",
      },
      INR: {
        name: "Indian rupee",
        symbol: "₹",
      },
    },
    languages: ["Dzongkha"],
    flag: "🇧🇹",
  },
  {
    code: "BV",
    currencies: [],
    languages: ["Norwegian"],
    flag: "🇧🇻",
  },
  {
    code: "BW",
    currencies: {
      BWP: {
        name: "Botswana pula",
        symbol: "P",
      },
    },
    languages: ["English", "Tswana"],
    flag: "🇧🇼",
  },
  {
    code: "CF",
    currencies: {
      XAF: {
        name: "Central African CFA franc",
        symbol: "Fr",
      },
    },
    languages: ["French", "Sango"],
    flag: "🇨🇫",
  },
  {
    code: "CA",
    currencies: {
      CAD: {
        name: "Canadian dollar",
        symbol: "$",
      },
    },
    languages: ["English", "French"],
    flag: "🇨🇦",
  },
  {
    code: "CC",
    currencies: {
      AUD: {
        name: "Australian dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇨🇨",
  },
  {
    code: "CH",
    currencies: {
      CHF: {
        name: "Swiss franc",
        symbol: "Fr.",
      },
    },
    languages: ["French", "Swiss German", "Italian", "Romansh"],
    flag: "🇨🇭",
  },
  {
    code: "CL",
    currencies: {
      CLP: {
        name: "Chilean peso",
        symbol: "$",
      },
    },
    languages: ["Spanish"],
    flag: "🇨🇱",
  },
  {
    code: "CN",
    currencies: {
      CNY: {
        name: "Chinese yuan",
        symbol: "¥",
      },
    },
    languages: ["Chinese"],
    flag: "🇨🇳",
  },
  {
    code: "CI",
    currencies: {
      XOF: {
        name: "West African CFA franc",
        symbol: "Fr",
      },
    },
    languages: ["French"],
    flag: "🇨🇮",
  },
  {
    code: "CM",
    currencies: {
      XAF: {
        name: "Central African CFA franc",
        symbol: "Fr",
      },
    },
    languages: ["English", "French"],
    flag: "🇨🇲",
  },
  {
    code: "CD",
    currencies: {
      CDF: {
        name: "Congolese franc",
        symbol: "FC",
      },
    },
    languages: ["French", "Kikongo", "Lingala", "Tshiluba", "Swahili"],
    flag: "🇨🇩",
  },
  {
    code: "CG",
    currencies: {
      XAF: {
        name: "Central African CFA franc",
        symbol: "Fr",
      },
    },
    languages: ["French", "Kikongo", "Lingala"],
    flag: "🇨🇬",
  },
  {
    code: "CK",
    currencies: {
      CKD: {
        name: "Cook Islands dollar",
        symbol: "$",
      },
      NZD: {
        name: "New Zealand dollar",
        symbol: "$",
      },
    },
    languages: ["English", "Cook Islands Māori"],
    flag: "🇨🇰",
  },
  {
    code: "CO",
    currencies: {
      COP: {
        name: "Colombian peso",
        symbol: "$",
      },
    },
    languages: ["Spanish"],
    flag: "🇨🇴",
  },
  {
    code: "KM",
    currencies: {
      KMF: {
        name: "Comorian franc",
        symbol: "Fr",
      },
    },
    languages: ["Arabic", "French", "Comorian"],
    flag: "🇰🇲",
  },
  {
    code: "CV",
    currencies: {
      CVE: {
        name: "Cape Verdean escudo",
        symbol: "Esc",
      },
    },
    languages: ["Portuguese"],
    flag: "🇨🇻",
  },
  {
    code: "CR",
    currencies: {
      CRC: {
        name: "Costa Rican colón",
        symbol: "₡",
      },
    },
    languages: ["Spanish"],
    flag: "🇨🇷",
  },
  {
    code: "CU",
    currencies: {
      CUC: {
        name: "Cuban convertible peso",
        symbol: "$",
      },
      CUP: {
        name: "Cuban peso",
        symbol: "$",
      },
    },
    languages: ["Spanish"],
    flag: "🇨🇺",
  },
  {
    code: "CW",
    currencies: {
      ANG: {
        name: "Netherlands Antillean guilder",
        symbol: "ƒ",
      },
    },
    languages: ["English", "Dutch", "Papiamento"],
    flag: "🇨🇼",
  },
  {
    code: "CX",
    currencies: {
      AUD: {
        name: "Australian dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇨🇽",
  },
  {
    code: "KY",
    currencies: {
      KYD: {
        name: "Cayman Islands dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇰🇾",
  },
  {
    code: "CY",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Greek", "Turkish"],
    flag: "🇨🇾",
  },
  {
    code: "CZ",
    currencies: {
      CZK: {
        name: "Czech koruna",
        symbol: "Kč",
      },
    },
    languages: ["Czech", "Slovak"],
    flag: "🇨🇿",
  },
  {
    code: "DE",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["German"],
    flag: "🇩🇪",
  },
  {
    code: "DJ",
    currencies: {
      DJF: {
        name: "Djiboutian franc",
        symbol: "Fr",
      },
    },
    languages: ["Arabic", "French"],
    flag: "🇩🇯",
  },
  {
    code: "DM",
    currencies: {
      XCD: {
        name: "Eastern Caribbean dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇩🇲",
  },
  {
    code: "DK",
    currencies: {
      DKK: {
        name: "Danish krone",
        symbol: "kr",
      },
    },
    languages: ["Danish"],
    flag: "🇩🇰",
  },
  {
    code: "DO",
    currencies: {
      DOP: {
        name: "Dominican peso",
        symbol: "$",
      },
    },
    languages: ["Spanish"],
    flag: "🇩🇴",
  },
  {
    code: "DZ",
    currencies: {
      DZD: {
        name: "Algerian dinar",
        symbol: "د.ج",
      },
    },
    languages: ["Arabic"],
    flag: "🇩🇿",
  },
  {
    code: "EC",
    currencies: {
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["Spanish"],
    flag: "🇪🇨",
  },
  {
    code: "EG",
    currencies: {
      EGP: {
        name: "Egyptian pound",
        symbol: "£",
      },
    },
    languages: ["Arabic"],
    flag: "🇪🇬",
  },
  {
    code: "ER",
    currencies: {
      ERN: {
        name: "Eritrean nakfa",
        symbol: "Nfk",
      },
    },
    languages: ["Arabic", "English", "Tigrinya"],
    flag: "🇪🇷",
  },
  {
    code: "EH",
    currencies: {
      DZD: {
        name: "Algerian dinar",
        symbol: "دج",
      },
      MAD: {
        name: "Moroccan dirham",
        symbol: "DH",
      },
      MRU: {
        name: "Mauritanian ouguiya",
        symbol: "UM",
      },
    },
    languages: ["Berber", "Hassaniya", "Spanish"],
    flag: "🇪🇭",
  },
  {
    code: "ES",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Spanish"],
    flag: "🇪🇸",
  },
  {
    code: "EE",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Estonian"],
    flag: "🇪🇪",
  },
  {
    code: "ET",
    currencies: {
      ETB: {
        name: "Ethiopian birr",
        symbol: "Br",
      },
    },
    languages: ["Amharic"],
    flag: "🇪🇹",
  },
  {
    code: "FI",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Finnish", "Swedish"],
    flag: "🇫🇮",
  },
  {
    code: "FJ",
    currencies: {
      FJD: {
        name: "Fijian dollar",
        symbol: "$",
      },
    },
    languages: ["English", "Fijian", "Fiji Hindi"],
    flag: "🇫🇯",
  },
  {
    code: "FK",
    currencies: {
      FKP: {
        name: "Falkland Islands pound",
        symbol: "£",
      },
    },
    languages: ["English"],
    flag: "🇫🇰",
  },
  {
    code: "FR",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["French"],
    flag: "🇫🇷",
  },
  {
    code: "FO",
    currencies: {
      DKK: {
        name: "Danish krone",
        symbol: "kr",
      },
      FOK: {
        name: "Faroese króna",
        symbol: "kr",
      },
    },
    languages: ["Danish", "Faroese"],
    flag: "🇫🇴",
  },
  {
    code: "FM",
    currencies: [],
    languages: ["English"],
    flag: "🇫🇲",
  },
  {
    code: "GA",
    currencies: {
      XAF: {
        name: "Central African CFA franc",
        symbol: "Fr",
      },
    },
    languages: ["French"],
    flag: "🇬🇦",
  },
  {
    code: "GB",
    currencies: {
      GBP: {
        name: "British pound",
        symbol: "£",
      },
    },
    languages: ["English"],
    flag: "🇬🇧",
  },
  {
    code: "GE",
    currencies: {
      GEL: {
        name: "lari",
        symbol: "₾",
      },
    },
    languages: ["Georgian"],
    flag: "🇬🇪",
  },
  {
    code: "GG",
    currencies: {
      GBP: {
        name: "British pound",
        symbol: "£",
      },
      GGP: {
        name: "Guernsey pound",
        symbol: "£",
      },
    },
    languages: ["English", "French", "Guernésiais"],
    flag: "🇬🇬",
  },
  {
    code: "GH",
    currencies: {
      GHS: {
        name: "Ghanaian cedi",
        symbol: "₵",
      },
    },
    languages: ["English"],
    flag: "🇬🇭",
  },
  {
    code: "GI",
    currencies: {
      GIP: {
        name: "Gibraltar pound",
        symbol: "£",
      },
    },
    languages: ["English"],
    flag: "🇬🇮",
  },
  {
    code: "GN",
    currencies: {
      GNF: {
        name: "Guinean franc",
        symbol: "Fr",
      },
    },
    languages: ["French"],
    flag: "🇬🇳",
  },
  {
    code: "GP",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["French"],
    flag: "🇬🇵",
  },
  {
    code: "GM",
    currencies: {
      GMD: {
        name: "dalasi",
        symbol: "D",
      },
    },
    languages: ["English"],
    flag: "🇬🇲",
  },
  {
    code: "GW",
    currencies: {
      XOF: {
        name: "West African CFA franc",
        symbol: "Fr",
      },
    },
    languages: ["Portuguese", "Upper Guinea Creole"],
    flag: "🇬🇼",
  },
  {
    code: "GQ",
    currencies: {
      XAF: {
        name: "Central African CFA franc",
        symbol: "Fr",
      },
    },
    languages: ["French", "Portuguese", "Spanish"],
    flag: "🇬🇶",
  },
  {
    code: "GR",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Greek"],
    flag: "🇬🇷",
  },
  {
    code: "GD",
    currencies: {
      XCD: {
        name: "Eastern Caribbean dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇬🇩",
  },
  {
    code: "GL",
    currencies: {
      DKK: {
        name: "krone",
        symbol: "kr.",
      },
    },
    languages: ["Greenlandic"],
    flag: "🇬🇱",
  },
  {
    code: "GT",
    currencies: {
      GTQ: {
        name: "Guatemalan quetzal",
        symbol: "Q",
      },
    },
    languages: ["Spanish"],
    flag: "🇬🇹",
  },
  {
    code: "GF",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["French"],
    flag: "🇬🇫",
  },
  {
    code: "GU",
    currencies: {
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["Chamorro", "English", "Spanish"],
    flag: "🇬🇺",
  },
  {
    code: "GY",
    currencies: {
      GYD: {
        name: "Guyanese dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇬🇾",
  },
  {
    code: "HK",
    currencies: {
      HKD: {
        name: "Hong Kong dollar",
        symbol: "$",
      },
    },
    languages: ["English", "Chinese"],
    flag: "🇭🇰",
  },
  {
    code: "HM",
    currencies: [],
    languages: ["English"],
    flag: "🇭🇲",
  },
  {
    code: "HN",
    currencies: {
      HNL: {
        name: "Honduran lempira",
        symbol: "L",
      },
    },
    languages: ["Spanish"],
    flag: "🇭🇳",
  },
  {
    code: "HR",
    currencies: {
      HRK: {
        name: "Croatian kuna",
        symbol: "kn",
      },
    },
    languages: ["Croatian"],
    flag: "🇭🇷",
  },
  {
    code: "HT",
    currencies: {
      HTG: {
        name: "Haitian gourde",
        symbol: "G",
      },
    },
    languages: ["French", "Haitian Creole"],
    flag: "🇭🇹",
  },
  {
    code: "HU",
    currencies: {
      HUF: {
        name: "Hungarian forint",
        symbol: "Ft",
      },
    },
    languages: ["Hungarian"],
    flag: "🇭🇺",
  },
  {
    code: "ID",
    currencies: {
      IDR: {
        name: "Indonesian rupiah",
        symbol: "Rp",
      },
    },
    languages: ["Indonesian"],
    flag: "🇮🇩",
  },
  {
    code: "IM",
    currencies: {
      GBP: {
        name: "British pound",
        symbol: "£",
      },
      IMP: {
        name: "Manx pound",
        symbol: "£",
      },
    },
    languages: ["English", "Manx"],
    flag: "🇮🇲",
  },
  {
    code: "IN",
    currencies: {
      INR: {
        name: "Indian rupee",
        symbol: "₹",
      },
    },
    languages: ["English", "Hindi", "Tamil"],
    flag: "🇮🇳",
  },
  {
    code: "IO",
    currencies: {
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇮🇴",
  },
  {
    code: "IE",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["English", "Irish"],
    flag: "🇮🇪",
  },
  {
    code: "IR",
    currencies: {
      IRR: {
        name: "Iranian rial",
        symbol: "﷼",
      },
    },
    languages: ["Persian (Farsi)"],
    flag: "🇮🇷",
  },
  {
    code: "IQ",
    currencies: {
      IQD: {
        name: "Iraqi dinar",
        symbol: "ع.د",
      },
    },
    languages: ["Arabic", "Aramaic", "Sorani"],
    flag: "🇮🇶",
  },
  {
    code: "IS",
    currencies: {
      ISK: {
        name: "Icelandic króna",
        symbol: "kr",
      },
    },
    languages: ["Icelandic"],
    flag: "🇮🇸",
  },
  {
    code: "IL",
    currencies: {
      ILS: {
        name: "Israeli new shekel",
        symbol: "₪",
      },
    },
    languages: ["Arabic", "Hebrew"],
    flag: "🇮🇱",
  },
  {
    code: "IT",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Italian"],
    flag: "🇮🇹",
  },
  {
    code: "JM",
    currencies: {
      JMD: {
        name: "Jamaican dollar",
        symbol: "$",
      },
    },
    languages: ["English", "Jamaican Patois"],
    flag: "🇯🇲",
  },
  {
    code: "JE",
    currencies: {
      GBP: {
        name: "British pound",
        symbol: "£",
      },
      JEP: {
        name: "Jersey pound",
        symbol: "£",
      },
    },
    languages: ["English", "French", "Jèrriais"],
    flag: "🇯🇪",
  },
  {
    code: "JO",
    currencies: {
      JOD: {
        name: "Jordanian dinar",
        symbol: "د.ا",
      },
    },
    languages: ["Arabic"],
    flag: "🇯🇴",
  },
  {
    code: "JP",
    currencies: {
      JPY: {
        name: "Japanese yen",
        symbol: "¥",
      },
    },
    languages: ["Japanese"],
    flag: "🇯🇵",
  },
  {
    code: "KZ",
    currencies: {
      KZT: {
        name: "Kazakhstani tenge",
        symbol: "₸",
      },
    },
    languages: ["Kazakh", "Russian"],
    flag: "🇰🇿",
  },
  {
    code: "KE",
    currencies: {
      KES: {
        name: "Kenyan shilling",
        symbol: "Sh",
      },
    },
    languages: ["English", "Swahili"],
    flag: "🇰🇪",
  },
  {
    code: "KG",
    currencies: {
      KGS: {
        name: "Kyrgyzstani som",
        symbol: "с",
      },
    },
    languages: ["Kyrgyz", "Russian"],
    flag: "🇰🇬",
  },
  {
    code: "KH",
    currencies: {
      KHR: {
        name: "Cambodian riel",
        symbol: "៛",
      },
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["Khmer"],
    flag: "🇰🇭",
  },
  {
    code: "KI",
    currencies: {
      AUD: {
        name: "Australian dollar",
        symbol: "$",
      },
      KID: {
        name: "Kiribati dollar",
        symbol: "$",
      },
    },
    languages: ["English", "Gilbertese"],
    flag: "🇰🇮",
  },
  {
    code: "KN",
    currencies: {
      XCD: {
        name: "Eastern Caribbean dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇰🇳",
  },
  {
    code: "KR",
    currencies: {
      KRW: {
        name: "South Korean won",
        symbol: "₩",
      },
    },
    languages: ["Korean"],
    flag: "🇰🇷",
  },
  {
    code: "XK",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Albanian", "Serbian"],
    flag: "🇽🇰",
  },
  {
    code: "KW",
    currencies: {
      KWD: {
        name: "Kuwaiti dinar",
        symbol: "د.ك",
      },
    },
    languages: ["Arabic"],
    flag: "🇰🇼",
  },
  {
    code: "LA",
    currencies: {
      LAK: {
        name: "Lao kip",
        symbol: "₭",
      },
    },
    languages: ["Lao"],
    flag: "🇱🇦",
  },
  {
    code: "LB",
    currencies: {
      LBP: {
        name: "Lebanese pound",
        symbol: "ل.ل",
      },
    },
    languages: ["Arabic", "French"],
    flag: "🇱🇧",
  },
  {
    code: "LR",
    currencies: {
      LRD: {
        name: "Liberian dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇱🇷",
  },
  {
    code: "LY",
    currencies: {
      LYD: {
        name: "Libyan dinar",
        symbol: "ل.د",
      },
    },
    languages: ["Arabic"],
    flag: "🇱🇾",
  },
  {
    code: "LC",
    currencies: {
      XCD: {
        name: "Eastern Caribbean dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇱🇨",
  },
  {
    code: "LI",
    currencies: {
      CHF: {
        name: "Swiss franc",
        symbol: "Fr",
      },
    },
    languages: ["German"],
    flag: "🇱🇮",
  },
  {
    code: "LK",
    currencies: {
      LKR: {
        name: "Sri Lankan rupee",
        symbol: "Rs  රු",
      },
    },
    languages: ["Sinhala", "Tamil"],
    flag: "🇱🇰",
  },
  {
    code: "LS",
    currencies: {
      LSL: {
        name: "Lesotho loti",
        symbol: "L",
      },
      ZAR: {
        name: "South African rand",
        symbol: "R",
      },
    },
    languages: ["English", "Sotho"],
    flag: "🇱🇸",
  },
  {
    code: "LT",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Lithuanian"],
    flag: "🇱🇹",
  },
  {
    code: "LU",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["German", "French", "Luxembourgish"],
    flag: "🇱🇺",
  },
  {
    code: "LV",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Latvian"],
    flag: "🇱🇻",
  },
  {
    code: "MO",
    currencies: {
      MOP: {
        name: "Macanese pataca",
        symbol: "P",
      },
    },
    languages: ["Portuguese", "Chinese"],
    flag: "🇲🇴",
  },
  {
    code: "MF",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["French"],
    flag: "🇲🇫",
  },
  {
    code: "MA",
    currencies: {
      MAD: {
        name: "Moroccan dirham",
        symbol: "د.م.",
      },
    },
    languages: ["Arabic", "Berber"],
    flag: "🇲🇦",
  },
  {
    code: "MC",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["French"],
    flag: "🇲🇨",
  },
  {
    code: "MD",
    currencies: {
      MDL: {
        name: "Moldovan leu",
        symbol: "L",
      },
    },
    languages: ["Moldavian"],
    flag: "🇲🇩",
  },
  {
    code: "MG",
    currencies: {
      MGA: {
        name: "Malagasy ariary",
        symbol: "Ar",
      },
    },
    languages: ["French", "Malagasy"],
    flag: "🇲🇬",
  },
  {
    code: "MV",
    currencies: {
      MVR: {
        name: "Maldivian rufiyaa",
        symbol: ".ރ",
      },
    },
    languages: ["Maldivian"],
    flag: "🇲🇻",
  },
  {
    code: "MX",
    currencies: {
      MXN: {
        name: "Mexican peso",
        symbol: "$",
      },
    },
    languages: ["Spanish"],
    flag: "🇲🇽",
  },
  {
    code: "MH",
    currencies: {
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["English", "Marshallese"],
    flag: "🇲🇭",
  },
  {
    code: "MK",
    currencies: {
      MKD: {
        name: "denar",
        symbol: "den",
      },
    },
    languages: ["Macedonian"],
    flag: "🇲🇰",
  },
  {
    code: "ML",
    currencies: {
      XOF: {
        name: "West African CFA franc",
        symbol: "Fr",
      },
    },
    languages: ["French"],
    flag: "🇲🇱",
  },
  {
    code: "MT",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["English", "Maltese"],
    flag: "🇲🇹",
  },
  {
    code: "MM",
    currencies: {
      MMK: {
        name: "Burmese kyat",
        symbol: "Ks",
      },
    },
    languages: ["Burmese"],
    flag: "🇲🇲",
  },
  {
    code: "ME",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Montenegrin"],
    flag: "🇲🇪",
  },
  {
    code: "MN",
    currencies: {
      MNT: {
        name: "Mongolian tögrög",
        symbol: "₮",
      },
    },
    languages: ["Mongolian"],
    flag: "🇲🇳",
  },
  {
    code: "MP",
    currencies: {
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["Carolinian", "Chamorro", "English"],
    flag: "🇲🇵",
  },
  {
    code: "MZ",
    currencies: {
      MZN: {
        name: "Mozambican metical",
        symbol: "MT",
      },
    },
    languages: ["Portuguese"],
    flag: "🇲🇿",
  },
  {
    code: "MR",
    currencies: {
      MRU: {
        name: "Mauritanian ouguiya",
        symbol: "UM",
      },
    },
    languages: ["Arabic"],
    flag: "🇲🇷",
  },
  {
    code: "MS",
    currencies: {
      XCD: {
        name: "Eastern Caribbean dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇲🇸",
  },
  {
    code: "MQ",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["French"],
    flag: "🇲🇶",
  },
  {
    code: "MU",
    currencies: {
      MUR: {
        name: "Mauritian rupee",
        symbol: "₨",
      },
    },
    languages: ["English", "French", "Mauritian Creole"],
    flag: "🇲🇺",
  },
  {
    code: "MW",
    currencies: {
      MWK: {
        name: "Malawian kwacha",
        symbol: "MK",
      },
    },
    languages: ["English", "Chewa"],
    flag: "🇲🇼",
  },
  {
    code: "MY",
    currencies: {
      MYR: {
        name: "Malaysian ringgit",
        symbol: "RM",
      },
    },
    languages: ["English", "Malay"],
    flag: "🇲🇾",
  },
  {
    code: "YT",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["French"],
    flag: "🇾🇹",
  },
  {
    code: "NA",
    currencies: {
      NAD: {
        name: "Namibian dollar",
        symbol: "$",
      },
      ZAR: {
        name: "South African rand",
        symbol: "R",
      },
    },
    languages: [
      "Afrikaans",
      "German",
      "English",
      "Herero",
      "Khoekhoe",
      "Kwangali",
      "Lozi",
      "Ndonga",
      "Tswana",
    ],
    flag: "🇳🇦",
  },
  {
    code: "NC",
    currencies: {
      XPF: {
        name: "CFP franc",
        symbol: "₣",
      },
    },
    languages: ["French"],
    flag: "🇳🇨",
  },
  {
    code: "NE",
    currencies: {
      XOF: {
        name: "West African CFA franc",
        symbol: "Fr",
      },
    },
    languages: ["French"],
    flag: "🇳🇪",
  },
  {
    code: "NF",
    currencies: {
      AUD: {
        name: "Australian dollar",
        symbol: "$",
      },
    },
    languages: ["English", "Norfuk"],
    flag: "🇳🇫",
  },
  {
    code: "NG",
    currencies: {
      NGN: {
        name: "Nigerian naira",
        symbol: "₦",
      },
    },
    languages: ["English"],
    flag: "🇳🇬",
  },
  {
    code: "NI",
    currencies: {
      NIO: {
        name: "Nicaraguan córdoba",
        symbol: "C$",
      },
    },
    languages: ["Spanish"],
    flag: "🇳🇮",
  },
  {
    code: "NU",
    currencies: {
      NZD: {
        name: "New Zealand dollar",
        symbol: "$",
      },
    },
    languages: ["English", "Niuean"],
    flag: "🇳🇺",
  },
  {
    code: "NL",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Dutch"],
    flag: "🇳🇱",
  },
  {
    code: "NO",
    currencies: {
      NOK: {
        name: "Norwegian krone",
        symbol: "kr",
      },
    },
    languages: ["Norwegian Nynorsk", "Norwegian Bokmål", "Sami"],
    flag: "🇳🇴",
  },
  {
    code: "NP",
    currencies: {
      NPR: {
        name: "Nepalese rupee",
        symbol: "₨",
      },
    },
    languages: ["Nepali"],
    flag: "🇳🇵",
  },
  {
    code: "NR",
    currencies: {
      AUD: {
        name: "Australian dollar",
        symbol: "$",
      },
    },
    languages: ["English", "Nauru"],
    flag: "🇳🇷",
  },
  {
    code: "NZ",
    currencies: {
      NZD: {
        name: "New Zealand dollar",
        symbol: "$",
      },
    },
    languages: ["English", "Māori", "New Zealand Sign Language"],
    flag: "🇳🇿",
  },
  {
    code: "OM",
    currencies: {
      OMR: {
        name: "Omani rial",
        symbol: "ر.ع.",
      },
    },
    languages: ["Arabic"],
    flag: "🇴🇲",
  },
  {
    code: "PK",
    currencies: {
      PKR: {
        name: "Pakistani rupee",
        symbol: "₨",
      },
    },
    languages: ["English", "Urdu"],
    flag: "🇵🇰",
  },
  {
    code: "PA",
    currencies: {
      PAB: {
        name: "Panamanian balboa",
        symbol: "B/.",
      },
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["Spanish"],
    flag: "🇵🇦",
  },
  {
    code: "PN",
    currencies: {
      NZD: {
        name: "New Zealand dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇵🇳",
  },
  {
    code: "PE",
    currencies: {
      PEN: {
        name: "Peruvian sol",
        symbol: "S/.",
      },
    },
    languages: ["Aymara", "Quechua", "Spanish"],
    flag: "🇵🇪",
  },
  {
    code: "PH",
    currencies: {
      PHP: {
        name: "Philippine peso",
        symbol: "₱",
      },
    },
    languages: ["English", "Filipino"],
    flag: "🇵🇭",
  },
  {
    code: "PW",
    currencies: {
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["English", "Palauan"],
    flag: "🇵🇼",
  },
  {
    code: "PG",
    currencies: {
      PGK: {
        name: "Papua New Guinean kina",
        symbol: "K",
      },
    },
    languages: ["English", "Hiri Motu", "Tok Pisin"],
    flag: "🇵🇬",
  },
  {
    code: "PL",
    currencies: {
      PLN: {
        name: "Polish złoty",
        symbol: "zł",
      },
    },
    languages: ["Polish"],
    flag: "🇵🇱",
  },
  {
    code: "PR",
    currencies: {
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["English", "Spanish"],
    flag: "🇵🇷",
  },
  {
    code: "KP",
    currencies: {
      KPW: {
        name: "North Korean won",
        symbol: "₩",
      },
    },
    languages: ["Korean"],
    flag: "🇰🇵",
  },
  {
    code: "PT",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Portuguese"],
    flag: "🇵🇹",
  },
  {
    code: "PY",
    currencies: {
      PYG: {
        name: "Paraguayan guaraní",
        symbol: "₲",
      },
    },
    languages: ["Guaraní", "Spanish"],
    flag: "🇵🇾",
  },
  {
    code: "PS",
    currencies: {
      EGP: {
        name: "Egyptian pound",
        symbol: "E£",
      },
      ILS: {
        name: "Israeli new shekel",
        symbol: "₪",
      },
      JOD: {
        name: "Jordanian dinar",
        symbol: "JD",
      },
    },
    languages: ["Arabic"],
    flag: "🇵🇸",
  },
  {
    code: "PF",
    currencies: {
      XPF: {
        name: "CFP franc",
        symbol: "₣",
      },
    },
    languages: ["French"],
    flag: "🇵🇫",
  },
  {
    code: "QA",
    currencies: {
      QAR: {
        name: "Qatari riyal",
        symbol: "ر.ق",
      },
    },
    languages: ["Arabic"],
    flag: "🇶🇦",
  },
  {
    code: "RE",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["French"],
    flag: "🇷🇪",
  },
  {
    code: "RO",
    currencies: {
      RON: {
        name: "Romanian leu",
        symbol: "lei",
      },
    },
    languages: ["Romanian"],
    flag: "🇷🇴",
  },
  {
    code: "RU",
    currencies: {
      RUB: {
        name: "Russian ruble",
        symbol: "₽",
      },
    },
    languages: ["Russian"],
    flag: "🇷🇺",
  },
  {
    code: "RW",
    currencies: {
      RWF: {
        name: "Rwandan franc",
        symbol: "Fr",
      },
    },
    languages: ["English", "French", "Kinyarwanda"],
    flag: "🇷🇼",
  },
  {
    code: "SA",
    currencies: {
      SAR: {
        name: "Saudi riyal",
        symbol: "ر.س",
      },
    },
    languages: ["Arabic"],
    flag: "🇸🇦",
  },
  {
    code: "SD",
    currencies: {
      SDG: {
        name: "Sudanese pound",
        symbol: "",
      },
    },
    languages: ["Arabic", "English"],
    flag: "🇸🇩",
  },
  {
    code: "SN",
    currencies: {
      XOF: {
        name: "West African CFA franc",
        symbol: "Fr",
      },
    },
    languages: ["French"],
    flag: "🇸🇳",
  },
  {
    code: "SG",
    currencies: {
      SGD: {
        name: "Singapore dollar",
        symbol: "$",
      },
    },
    languages: ["Chinese", "English", "Malay", "Tamil"],
    flag: "🇸🇬",
  },
  {
    code: "GS",
    currencies: {
      SHP: {
        name: "Saint Helena pound",
        symbol: "£",
      },
    },
    languages: ["English"],
    flag: "🇬🇸",
  },
  {
    code: "SJ",
    currencies: {
      NOK: {
        name: "krone",
        symbol: "kr",
      },
    },
    languages: ["Norwegian"],
    flag: "🇸🇯",
  },
  {
    code: "SB",
    currencies: {
      SBD: {
        name: "Solomon Islands dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇸🇧",
  },
  {
    code: "SL",
    currencies: {
      SLL: {
        name: "Sierra Leonean leone",
        symbol: "Le",
      },
    },
    languages: ["English"],
    flag: "🇸🇱",
  },
  {
    code: "SV",
    currencies: {
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["Spanish"],
    flag: "🇸🇻",
  },
  {
    code: "SM",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Italian"],
    flag: "🇸🇲",
  },
  {
    code: "SO",
    currencies: {
      SOS: {
        name: "Somali shilling",
        symbol: "Sh",
      },
    },
    languages: ["Arabic", "Somali"],
    flag: "🇸🇴",
  },
  {
    code: "PM",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["French"],
    flag: "🇵🇲",
  },
  {
    code: "RS",
    currencies: {
      RSD: {
        name: "Serbian dinar",
        symbol: "дин.",
      },
    },
    languages: ["Serbian"],
    flag: "🇷🇸",
  },
  {
    code: "SS",
    currencies: {
      SSP: {
        name: "South Sudanese pound",
        symbol: "£",
      },
    },
    languages: ["English"],
    flag: "🇸🇸",
  },
  {
    code: "ST",
    currencies: {
      STN: {
        name: "São Tomé and Príncipe dobra",
        symbol: "Db",
      },
    },
    languages: ["Portuguese"],
    flag: "🇸🇹",
  },
  {
    code: "SR",
    currencies: {
      SRD: {
        name: "Surinamese dollar",
        symbol: "$",
      },
    },
    languages: ["Dutch"],
    flag: "🇸🇷",
  },
  {
    code: "SK",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Slovak"],
    flag: "🇸🇰",
  },
  {
    code: "SI",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Slovene"],
    flag: "🇸🇮",
  },
  {
    code: "SE",
    currencies: {
      SEK: {
        name: "Swedish krona",
        symbol: "kr",
      },
    },
    languages: ["Swedish"],
    flag: "🇸🇪",
  },
  {
    code: "SZ",
    currencies: {
      SZL: {
        name: "Swazi lilangeni",
        symbol: "L",
      },
      ZAR: {
        name: "South African rand",
        symbol: "R",
      },
    },
    languages: ["English", "Swazi"],
    flag: "🇸🇿",
  },
  {
    code: "SX",
    currencies: {
      ANG: {
        name: "Netherlands Antillean guilder",
        symbol: "ƒ",
      },
    },
    languages: ["English", "French", "Dutch"],
    flag: "🇸🇽",
  },
  {
    code: "SC",
    currencies: {
      SCR: {
        name: "Seychellois rupee",
        symbol: "₨",
      },
    },
    languages: ["Seychellois Creole", "English", "French"],
    flag: "🇸🇨",
  },
  {
    code: "SY",
    currencies: {
      SYP: {
        name: "Syrian pound",
        symbol: "£",
      },
    },
    languages: ["Arabic"],
    flag: "🇸🇾",
  },
  {
    code: "TC",
    currencies: {
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇹🇨",
  },
  {
    code: "TD",
    currencies: {
      XAF: {
        name: "Central African CFA franc",
        symbol: "Fr",
      },
    },
    languages: ["Arabic", "French"],
    flag: "🇹🇩",
  },
  {
    code: "TG",
    currencies: {
      XOF: {
        name: "West African CFA franc",
        symbol: "Fr",
      },
    },
    languages: ["French"],
    flag: "🇹🇬",
  },
  {
    code: "TH",
    currencies: {
      THB: {
        name: "Thai baht",
        symbol: "฿",
      },
    },
    languages: ["Thai"],
    flag: "🇹🇭",
  },
  {
    code: "TJ",
    currencies: {
      TJS: {
        name: "Tajikistani somoni",
        symbol: "ЅМ",
      },
    },
    languages: ["Russian", "Tajik"],
    flag: "🇹🇯",
  },
  {
    code: "TK",
    currencies: {
      NZD: {
        name: "New Zealand dollar",
        symbol: "$",
      },
    },
    languages: ["English", "Samoan", "Tokelauan"],
    flag: "🇹🇰",
  },
  {
    code: "TM",
    currencies: {
      TMT: {
        name: "Turkmenistan manat",
        symbol: "m",
      },
    },
    languages: ["Russian", "Turkmen"],
    flag: "🇹🇲",
  },
  {
    code: "TL",
    currencies: {
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["Portuguese", "Tetum"],
    flag: "🇹🇱",
  },
  {
    code: "TO",
    currencies: {
      TOP: {
        name: "Tongan paʻanga",
        symbol: "T$",
      },
    },
    languages: ["English", "Tongan"],
    flag: "🇹🇴",
  },
  {
    code: "TT",
    currencies: {
      TTD: {
        name: "Trinidad and Tobago dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇹🇹",
  },
  {
    code: "TN",
    currencies: {
      TND: {
        name: "Tunisian dinar",
        symbol: "د.ت",
      },
    },
    languages: ["Arabic"],
    flag: "🇹🇳",
  },
  {
    code: "TR",
    currencies: {
      TRY: {
        name: "Turkish lira",
        symbol: "₺",
      },
    },
    languages: ["Turkish"],
    flag: "🇹🇷",
  },
  {
    code: "TV",
    currencies: {
      AUD: {
        name: "Australian dollar",
        symbol: "$",
      },
      TVD: {
        name: "Tuvaluan dollar",
        symbol: "$",
      },
    },
    languages: ["English", "Tuvaluan"],
    flag: "🇹🇻",
  },
  {
    code: "TW",
    currencies: {
      TWD: {
        name: "New Taiwan dollar",
        symbol: "$",
      },
    },
    languages: ["Chinese"],
    flag: "🇹🇼",
  },
  {
    code: "TZ",
    currencies: {
      TZS: {
        name: "Tanzanian shilling",
        symbol: "Sh",
      },
    },
    languages: ["English", "Swahili"],
    flag: "🇹🇿",
  },
  {
    code: "UG",
    currencies: {
      UGX: {
        name: "Ugandan shilling",
        symbol: "Sh",
      },
    },
    languages: ["English", "Swahili"],
    flag: "🇺🇬",
  },
  {
    code: "UA",
    currencies: {
      UAH: {
        name: "Ukrainian hryvnia",
        symbol: "₴",
      },
    },
    languages: ["Ukrainian"],
    flag: "🇺🇦",
  },
  {
    code: "UM",
    currencies: {
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇺🇲",
  },
  {
    code: "UY",
    currencies: {
      UYU: {
        name: "Uruguayan peso",
        symbol: "$",
      },
    },
    languages: ["Spanish"],
    flag: "🇺🇾",
  },
  {
    code: "US",
    currencies: {
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇺🇸",
  },
  {
    code: "UZ",
    currencies: {
      UZS: {
        name: "Uzbekistani soʻm",
        symbol: "so'm",
      },
    },
    languages: ["Russian", "Uzbek"],
    flag: "🇺🇿",
  },
  {
    code: "VA",
    currencies: {
      EUR: {
        name: "Euro",
        symbol: "€",
      },
    },
    languages: ["Italian", "Latin"],
    flag: "🇻🇦",
  },
  {
    code: "VC",
    currencies: {
      XCD: {
        name: "Eastern Caribbean dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇻🇨",
  },
  {
    code: "VE",
    currencies: {
      VES: {
        name: "Venezuelan bolívar soberano",
        symbol: "Bs.S.",
      },
    },
    languages: ["Spanish"],
    flag: "🇻🇪",
  },
  {
    code: "VG",
    currencies: {
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇻🇬",
  },
  {
    code: "VI",
    currencies: {
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
    },
    languages: ["English"],
    flag: "🇻🇮",
  },
  {
    code: "VN",
    currencies: {
      VND: {
        name: "Vietnamese đồng",
        symbol: "₫",
      },
    },
    languages: ["Vietnamese"],
    flag: "🇻🇳",
  },
  {
    code: "VU",
    currencies: {
      VUV: {
        name: "Vanuatu vatu",
        symbol: "Vt",
      },
    },
    languages: ["Bislama", "English", "French"],
    flag: "🇻🇺",
  },
  {
    code: "WF",
    currencies: {
      XPF: {
        name: "CFP franc",
        symbol: "₣",
      },
    },
    languages: ["French"],
    flag: "🇼🇫",
  },
  {
    code: "WS",
    currencies: {
      WST: {
        name: "Samoan tālā",
        symbol: "T",
      },
    },
    languages: ["English", "Samoan"],
    flag: "🇼🇸",
  },
  {
    code: "YE",
    currencies: {
      YER: {
        name: "Yemeni rial",
        symbol: "﷼",
      },
    },
    languages: ["Arabic"],
    flag: "🇾🇪",
  },
  {
    code: "ZA",
    currencies: {
      ZAR: {
        name: "South African rand",
        symbol: "R",
      },
    },
    languages: [
      "Afrikaans",
      "English",
      "Southern Ndebele",
      "Northern Sotho",
      "Southern Sotho",
      "Swazi",
      "Tswana",
      "Tsonga",
      "Venda",
      "Xhosa",
      "Zulu",
    ],
    flag: "🇿🇦",
  },
  {
    code: "ZM",
    currencies: {
      ZMW: {
        name: "Zambian kwacha",
        symbol: "ZK",
      },
    },
    languages: ["English"],
    flag: "🇿🇲",
  },
  {
    code: "ZW",
    currencies: {
      BWP: {
        name: "Botswana pula",
        symbol: "P",
      },
      CNY: {
        name: "Chinese yuan",
        symbol: "¥",
      },
      EUR: {
        name: "Euro",
        symbol: "€",
      },
      GBP: {
        name: "British pound",
        symbol: "£",
      },
      INR: {
        name: "Indian rupee",
        symbol: "₹",
      },
      JPY: {
        name: "Japanese yen",
        symbol: "¥",
      },
      USD: {
        name: "United States dollar",
        symbol: "$",
      },
      ZAR: {
        name: "South African rand",
        symbol: "Rs",
      },
      ZWB: {
        name: "Zimbabwean bonds",
        symbol: "$",
      },
    },
    languages: [
      "Chibarwe",
      "English",
      "Kalanga",
      "Khoisan",
      "Ndau",
      "Northern Ndebele",
      "Chewa",
      "Shona",
      "Sotho",
      "Tonga",
      "Tswana",
      "Tsonga",
      "Venda",
      "Xhosa",
      "Zimbabwean Sign Language",
    ],
    flag: "🇿🇼",
  },
] as const satisfies readonly CountryData[]

export type Country = (typeof countries)[number]
export type CountryCode = Country["code"]

type CurrencyCodes<T> = T extends { currencies: infer C }
  ? C extends readonly unknown[]
    ? never
    : keyof C
  : never

export type CountryCurrencyCode = CurrencyCodes<Country>
