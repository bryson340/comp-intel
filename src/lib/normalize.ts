const companyNameMap: Record<string, string> = {
  google: "Google",
  microsoft: "Microsoft",
  amazon: "Amazon",
  flipkart: "Flipkart",
  razorpay: "Razorpay",
  zepto: "Zepto",
  phonepe: "PhonePe",
  swiggy: "Swiggy",
  meesho: "Meesho",
  atlassian: "Atlassian",
  meta: "Meta",
  facebook: "Meta",
  apple: "Apple",
  netflix: "Netflix",
  uber: "Uber",
  twitter: "Twitter",
  x: "Twitter",
  linkedin: "LinkedIn",
  salesforce: "Salesforce",
  oracle: "Oracle",
  ibm: "IBM",
  intel: "Intel",
  cisco: "Cisco",
  adobe: "Adobe",
  paytm: "Paytm",
  byju: "Byju's",
  byjus: "Byju's",
  ola: "Ola",
  oyo: "OYO",
  zomato: "Zomato",
  cred: "CRED",
  groww: "Groww",
  upstox: "Upstox",
  zerodha: "Zerodha",
  dunzo: "Dunzo",
  sharechat: "ShareChat",
  dailyhunt: "DailyHunt",
  freshworks: "Freshworks",
  chargebee: "Chargebee",
  postman: "Postman",
  browserstack: "BrowserStack",
}

export function normalizeCompanyName(name: string): string {
  const trimmed = name.trim()
  const lower = trimmed.toLowerCase()
  if (companyNameMap[lower]) return companyNameMap[lower]
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1)
}

export function slugify(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-")
}
