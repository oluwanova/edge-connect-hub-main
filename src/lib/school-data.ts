export interface Institution {
    name: string;
    lat: number;
    lng: number;
}

export const NIGERIAN_INSTITUTIONS: Institution[] = [
    { name: "University of Lagos (UNILAG)", lat: 6.5157, lng: 3.3897 },
    { name: "Lagos State University (LASU)", lat: 6.4646, lng: 3.1852 },
    { name: "University of Ibadan (UI)", lat: 7.4443, lng: 3.8995 },
    { name: "Obafemi Awolowo University (OAU)", lat: 7.5189, lng: 4.5243 },
    { name: "Ahmadu Bello University (ABU)", lat: 11.1517, lng: 7.6534 },
    { name: "University of Nigeria, Nsukka (UNN)", lat: 6.8645, lng: 7.4083 },
    { name: "Federal University of Agriculture, Abeokuta (FUNAAB)", lat: 7.2245, lng: 3.4447 },
    { name: "Covenant University", lat: 6.6726, lng: 3.1613 },
    { name: "Babcock University", lat: 6.8929, lng: 3.7214 },
    { name: "Federal University of Technology, Akure (FUTA)", lat: 7.3034, lng: 5.1388 },
    { name: "Ladoke Akintola University of Technology (LAUTECH)", lat: 8.1610, lng: 4.2638 },
    { name: "University of Benin (UNIBEN)", lat: 6.3984, lng: 5.6111 },
    { name: "University of Ilorin (UNILORIN)", lat: 8.4799, lng: 4.6746 },
    { name: "Other (Manual Location)", lat: 9.0765, lng: 7.3986 } // Default to Abuja
].sort((a, b) => a.name.localeCompare(b.name));