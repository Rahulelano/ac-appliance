export type District = {
  slug: string;
  name: string;
  region: string;
  nearby: string[];
  cities: { slug: string; name: string; landmarks: string[] }[];
};

const d = (
  slug: string,
  name: string,
  region: string,
  nearby: string[],
  cities: { slug: string; name: string; landmarks: string[] }[] = []
): District => ({ slug, name, region, nearby, cities });

export const districts: District[] = [
  d("chennai", "Chennai", "North Tamil Nadu", ["Tiruvallur", "Chengalpattu", "Kanchipuram"], [
    { slug: "anna-nagar", name: "Anna Nagar", landmarks: ["Anna Nagar Tower Park", "Chinthamani"] },
    { slug: "velachery", name: "Velachery", landmarks: ["Phoenix MarketCity", "Vijayanagar"] },
    { slug: "tambaram", name: "Tambaram", landmarks: ["Tambaram Sanatorium", "Selaiyur"] },
    { slug: "t-nagar", name: "T Nagar", landmarks: ["Pondy Bazaar", "Panagal Park"] },
    { slug: "porur", name: "Porur", landmarks: ["Porur Junction", "Mount Poonamallee Road"] },
    { slug: "adyar", name: "Adyar", landmarks: ["Adyar Signal", "Theosophical Society"] },
    { slug: "omr", name: "OMR", landmarks: ["Sholinganallur", "Thoraipakkam"] },
  ]),
  d("coimbatore", "Coimbatore", "West Tamil Nadu", ["Tiruppur", "Erode", "Nilgiris"], [
    { slug: "gandhipuram", name: "Gandhipuram", landmarks: ["Cross Cut Road", "Gandhipuram Bus Stand"] },
    { slug: "peelamedu", name: "Peelamedu", landmarks: ["PSG College", "Hope College"] },
    { slug: "rs-puram", name: "RS Puram", landmarks: ["DB Road", "Cross Cut Road"] },
    { slug: "saravanampatti", name: "Saravanampatti", landmarks: ["Bosch", "Kalapatti"] },
    { slug: "singanallur", name: "Singanallur", landmarks: ["Singanallur Lake", "Trichy Road"] },
  ]),
  d("madurai", "Madurai", "South Tamil Nadu", ["Theni", "Dindigul", "Sivagangai"], [
    { slug: "kk-nagar", name: "KK Nagar", landmarks: ["KK Nagar Bus Stop", "Pasumalai"] },
    { slug: "anna-nagar-madurai", name: "Anna Nagar Madurai", landmarks: ["Anna Nagar Park", "Tirupparankundram Road"] },
    { slug: "mattuthavani", name: "Mattuthavani", landmarks: ["Integrated Bus Stand", "Vilangudi"] },
    { slug: "thirupparankundram", name: "Thirupparankundram", landmarks: ["Murugan Temple", "Thiruparankundram Hills"] },
  ]),
  d("salem", "Salem", "Central Tamil Nadu", ["Namakkal", "Dharmapuri", "Krishnagiri"], [
    { slug: "hasthampatti", name: "Hasthampatti", landmarks: ["Old Bus Stand", "Five Roads"] },
    { slug: "fairlands", name: "Fairlands", landmarks: ["Fairlands Junction", "Saradha College"] },
  ]),
  d("tiruppur", "Tiruppur", "West Tamil Nadu", ["Coimbatore", "Erode"], [
    { slug: "avinashi-road", name: "Avinashi Road", landmarks: ["Avinashi Road", "PN Road"] },
  ]),
  d("erode", "Erode", "West Tamil Nadu", ["Tiruppur", "Salem"], []),
  d("trichy", "Trichy", "Central Tamil Nadu", ["Pudukkottai", "Karur", "Perambalur"], [
    { slug: "srirangam", name: "Srirangam", landmarks: ["Ranganathaswamy Temple", "Amma Mandapam"] },
    { slug: "thillai-nagar", name: "Thillai Nagar", landmarks: ["11th Cross", "Femina Shopping Mall"] },
  ]),
  d("tirunelveli", "Tirunelveli", "South Tamil Nadu", ["Tenkasi", "Thoothukudi"], []),
  d("vellore", "Vellore", "North Tamil Nadu", ["Ranipet", "Tirupattur"], []),
  d("thanjavur", "Thanjavur", "Central Tamil Nadu", ["Tiruvarur", "Pudukkottai"], []),
  d("kanyakumari", "Kanyakumari", "South Tamil Nadu", ["Tirunelveli"], []),
  d("dindigul", "Dindigul", "South Tamil Nadu", ["Madurai", "Karur"], []),
  d("namakkal", "Namakkal", "Central Tamil Nadu", ["Salem", "Karur"], []),
  d("karur", "Karur", "Central Tamil Nadu", ["Trichy", "Namakkal"], []),
  d("cuddalore", "Cuddalore", "North Tamil Nadu", ["Villupuram", "Mayiladuthurai"], []),
  d("villupuram", "Villupuram", "North Tamil Nadu", ["Cuddalore", "Kallakurichi"], []),
  d("dharmapuri", "Dharmapuri", "Central Tamil Nadu", ["Krishnagiri", "Salem"], []),
  d("krishnagiri", "Krishnagiri", "Central Tamil Nadu", ["Dharmapuri", "Vellore"], []),
  d("sivagangai", "Sivagangai", "South Tamil Nadu", ["Madurai", "Ramanathapuram"], []),
  d("virudhunagar", "Virudhunagar", "South Tamil Nadu", ["Madurai", "Tirunelveli"], []),
  d("ramanathapuram", "Ramanathapuram", "South Tamil Nadu", ["Sivagangai"], []),
  d("nagapattinam", "Nagapattinam", "Central Tamil Nadu", ["Mayiladuthurai", "Tiruvarur"], []),
  d("mayiladuthurai", "Mayiladuthurai", "Central Tamil Nadu", ["Nagapattinam", "Cuddalore"], []),
  d("nilgiris", "Nilgiris", "West Tamil Nadu", ["Coimbatore"], []),
  d("ariyalur", "Ariyalur", "Central Tamil Nadu", ["Perambalur", "Cuddalore"], []),
  d("perambalur", "Perambalur", "Central Tamil Nadu", ["Ariyalur", "Trichy"], []),
  d("tenkasi", "Tenkasi", "South Tamil Nadu", ["Tirunelveli"], []),
  d("ranipet", "Ranipet", "North Tamil Nadu", ["Vellore"], []),
  d("tirupattur", "Tirupattur", "North Tamil Nadu", ["Vellore", "Krishnagiri"], []),
  d("chengalpattu", "Chengalpattu", "North Tamil Nadu", ["Chennai", "Kanchipuram"], []),
  d("kallakurichi", "Kallakurichi", "North Tamil Nadu", ["Villupuram"], []),
  d("tiruvallur", "Tiruvallur", "North Tamil Nadu", ["Chennai"], []),
  d("theni", "Theni", "South Tamil Nadu", ["Madurai", "Dindigul"], []),
  d("pudukkottai", "Pudukkottai", "Central Tamil Nadu", ["Trichy", "Thanjavur"], []),
  d("thoothukudi", "Thoothukudi", "South Tamil Nadu", ["Tirunelveli"], []),
  d("tiruvannamalai", "Tiruvannamalai", "North Tamil Nadu", ["Vellore", "Villupuram"], []),
  d("kanchipuram", "Kanchipuram", "North Tamil Nadu", ["Chennai", "Chengalpattu"], []),
  d("tiruvarur", "Tiruvarur", "Central Tamil Nadu", ["Nagapattinam", "Thanjavur"], []),
];

export const getDistrict = (slug: string) => districts.find((x) => x.slug === slug);
export const getCity = (district: District, citySlug: string) =>
  district.cities.find((c) => c.slug === citySlug);

export const PHONE = "+917418897158";
export const PHONE_DISPLAY = "+91 74188 97158";
export const WHATSAPP = "917418897158";
export const BUSINESS_NAME = "TN Appliance Care";
