export interface Institution {
    name: string;
    lat: number;
    lng: number;
    state: string;
    city: string;
    category?: 'UNIVERSITY' | 'POLYTECHNIC' | 'COLLEGE';
}
// Nigerian states for dropdown (Accurate 36 + FCT)
export const NIGERIAN_STATES = [
    "ABIA", "ADAMAWA", "AKWA IBOM", "ANAMBRA", "BAUCHI", "BAYELSA", "BENUE", "BORNO",
    "CROSS RIVER", "DELTA", "EBONYI", "EDO", "EKITI", "ENUGU", "FCT - ABUJA", "GOMBE",
    "IMO", "JIGAWA", "KADUNA", "KANO", "KATSINA", "KEBBI", "KOGI", "KWARA", "LAGOS",
    "NASARAWA", "NIGER", "OGUN", "ONDO", "OSUN", "OYO", "PLATEAU", "RIVERS", "SOKOTO",
    "TARABA", "YOBE", "ZAMFARA"
].sort();

export const NIGERIAN_INSTITUTIONS: Institution[] = [
    // --- FEDERAL UNIVERSITIES ---
    { name: "AHMADU BELLO UNIVERSITY (ABU)", lat: 11.1517, lng: 7.6534, state: "KADUNA", city: "ZARIA", category: 'UNIVERSITY' },
    { name: "BAYERO UNIVERSITY KANO (BUK)", lat: 11.9754, lng: 8.4795, state: "KANO", city: "KANO", category: 'UNIVERSITY' },
    { name: "FEDERAL UNIVERSITY OF AGRICULTURE, ABEOKUTA (FUNAAB)", lat: 7.2245, lng: 3.4447, state: "OGUN", city: "ABEOKUTA", category: 'UNIVERSITY' },
    { name: "FEDERAL UNIVERSITY OF TECHNOLOGY, AKURE (FUTA)", lat: 7.3034, lng: 5.1388, state: "ONDO", city: "AKURE", category: 'UNIVERSITY' },
    { name: "FEDERAL UNIVERSITY OF TECHNOLOGY, MINNA (FUTMINNA)", lat: 9.5312, lng: 6.4566, state: "NIGER", city: "MINNA", category: 'UNIVERSITY' },
    { name: "FEDERAL UNIVERSITY OF TECHNOLOGY, OWERRI (FUTO)", lat: 5.3905, lng: 6.9926, state: "IMO", city: "OWERRI", category: 'UNIVERSITY' },
    { name: "NNAMDI AZIKIWE UNIVERSITY (UNIZIK)", lat: 6.2427, lng: 7.1207, state: "ANAMBRA", city: "AWKA", category: 'UNIVERSITY' },
    { name: "OBAFEMI AWOLOWO UNIVERSITY (OAU)", lat: 7.5189, lng: 4.5243, state: "OSUN", city: "ILE-IFE", category: 'UNIVERSITY' },
    { name: "UNIVERSITY OF ABUJA (UNIABUJA)", lat: 8.9796, lng: 7.1755, state: "FCT - ABUJA", city: "GWAGWALADA", category: 'UNIVERSITY' },
    { name: "UNIVERSITY OF BENIN (UNIBEN)", lat: 6.3984, lng: 5.6111, state: "EDO", city: "BENIN CITY", category: 'UNIVERSITY' },
    { name: "UNIVERSITY OF CALABAR (UNICAL)", lat: 4.9515, lng: 8.3417, state: "CROSS RIVER", city: "CALABAR", category: 'UNIVERSITY' },
    { name: "UNIVERSITY OF IBADAN (UI)", lat: 7.4443, lng: 3.8995, state: "OYO", city: "IBADAN", category: 'UNIVERSITY' },
    { name: "UNIVERSITY OF ILORIN (UNILORIN)", lat: 8.4799, lng: 4.6746, state: "KWARA", city: "ILORIN", category: 'UNIVERSITY' },
    { name: "UNIVERSITY OF JOS (UNIJOS)", lat: 9.9566, lng: 8.8925, state: "PLATEAU", city: "JOS", category: 'UNIVERSITY' },
    { name: "UNIVERSITY OF LAGOS (UNILAG)", lat: 6.5157, lng: 3.3897, state: "LAGOS", city: "AKOKA", category: 'UNIVERSITY' },
    { name: "UNIVERSITY OF MAIDUGURI (UNIMAID)", lat: 11.8087, lng: 13.2045, state: "BORNO", city: "MAIDUGURI", category: 'UNIVERSITY' },
    { name: "UNIVERSITY OF NIGERIA, NSUKKA (UNN)", lat: 6.8645, lng: 7.4083, state: "ENUGU", city: "NSUKKA", category: 'UNIVERSITY' },
    { name: "UNIVERSITY OF PORT HARCOURT (UNIPORT)", lat: 4.9069, lng: 6.9170, state: "RIVERS", city: "CHOBA", category: 'UNIVERSITY' },
    { name: "UNIVERSITY OF UYO (UNIUYO)", lat: 5.0377, lng: 7.9128, state: "AKWA IBOM", city: "UYO", category: 'UNIVERSITY' },
    { name: "USMANU DANFODIYO UNIVERSITY (UDUS)", lat: 13.1189, lng: 5.2158, state: "SOKOTO", city: "SOKOTO", category: 'UNIVERSITY' },
    { name: "NATIONAL OPEN UNIVERSITY OF NIGERIA (NOUN)", lat: 9.0305, lng: 7.4644, state: "FCT - ABUJA", city: "JABI", category: 'UNIVERSITY' },

    // --- STATE UNIVERSITIES ---
    { name: "ABIA STATE UNIVERSITY (ABSU)", lat: 5.8236, lng: 7.3916, state: "ABIA", city: "UTURU", category: 'UNIVERSITY' },
    { name: "ADEKUNLE AJASIN UNIVERSITY (AAUA)", lat: 7.4698, lng: 5.7530, state: "ONDO", city: "AKUNGBA", category: 'UNIVERSITY' },
    { name: "AMBROSE ALLI UNIVERSITY (AAU)", lat: 6.7456, lng: 6.0850, state: "EDO", city: "EKPOMA", category: 'UNIVERSITY' },
    { name: "CHUKWUEMEKA ODUMEGWU OJUKWU UNIVERSITY (COOU)", lat: 6.2520, lng: 6.9315, state: "ANAMBRA", city: "ULI", category: 'UNIVERSITY' },
    { name: "DELTA STATE UNIVERSITY (DELSU)", lat: 5.7725, lng: 6.1307, state: "DELTA", city: "ABRAKA", category: 'UNIVERSITY' },
    { name: "EBONYI STATE UNIVERSITY (EBSU)", lat: 6.3197, lng: 8.1106, state: "EBONYI", city: "ABAKALIKI", category: 'UNIVERSITY' },
    { name: "EKITI STATE UNIVERSITY (EKSU)", lat: 7.7129, lng: 5.2530, state: "EKITI", city: "ADO-EKITI", category: 'UNIVERSITY' },
    { name: "KADUNA STATE UNIVERSITY (KASU)", lat: 10.5367, lng: 7.4429, state: "KADUNA", city: "KADUNA", category: 'UNIVERSITY' },
    { name: "KWARA STATE UNIVERSITY (KWASU)", lat: 8.6853, lng: 4.4756, state: "KWARA", city: "MALETE", category: 'UNIVERSITY' },
    { name: "LADOKE AKINTOLA UNIVERSITY OF TECHNOLOGY (LAUTECH)", lat: 8.1610, lng: 4.2638, state: "OYO", city: "OGBOMOSO", category: 'UNIVERSITY' },
    { name: "LAGOS STATE UNIVERSITY (LASU)", lat: 6.4646, lng: 3.1852, state: "LAGOS", city: "OJO", category: 'UNIVERSITY' },
    { name: "NASARAWA STATE UNIVERSITY (NSUK)", lat: 8.8471, lng: 7.8776, state: "NASARAWA", city: "KEFFI", category: 'UNIVERSITY' },
    { name: "OLABISI ONABANJO UNIVERSITY (OOU)", lat: 6.9416, lng: 3.9004, state: "OGUN", city: "AGO-IWOYE", category: 'UNIVERSITY' },
    { name: "RIVERS STATE UNIVERSITY (RSU)", lat: 4.7972, lng: 6.9790, state: "RIVERS", city: "PORT HARCOURT", category: 'UNIVERSITY' },

    // --- PRIVATE UNIVERSITIES ---
    { name: "ACHIEVERS UNIVERSITY", lat: 7.1994, lng: 5.5681, state: "ONDO", city: "OWO", category: 'UNIVERSITY' },
    { name: "AFE BABALOLA UNIVERSITY (ABUAD)", lat: 7.6083, lng: 5.2975, state: "EKITI", city: "ADO-EKITI", category: 'UNIVERSITY' },
    { name: "AMERICAN UNIVERSITY OF NIGERIA (AUN)", lat: 9.2035, lng: 12.4954, state: "ADAMAWA", city: "YOLA", category: 'UNIVERSITY' },
    { name: "BABCOCK UNIVERSITY", lat: 6.8929, lng: 3.7214, state: "OGUN", city: "ILISHAN-REMO", category: 'UNIVERSITY' },
    { name: "BAZE UNIVERSITY", lat: 9.0203, lng: 7.4206, state: "FCT - ABUJA", city: "ABUJA", category: 'UNIVERSITY' },
    { name: "BELLS UNIVERSITY OF TECHNOLOGY", lat: 6.6698, lng: 3.1601, state: "OGUN", city: "OTA", category: 'UNIVERSITY' },
    { name: "BOWEN UNIVERSITY", lat: 7.6253, lng: 4.1952, state: "OSUN", city: "IWO", category: 'UNIVERSITY' },
    { name: "COVENANT UNIVERSITY", lat: 6.6726, lng: 3.1613, state: "OGUN", city: "OTA", category: 'UNIVERSITY' },
    { name: "IGBINEDION UNIVERSITY", lat: 6.6666, lng: 5.5898, state: "EDO", city: "OKADA", category: 'UNIVERSITY' },
    { name: "LANDMARK UNIVERSITY", lat: 8.0463, lng: 5.0864, state: "KWARA", city: "OMU-ARAN", category: 'UNIVERSITY' },
    { name: "LEAD CITY UNIVERSITY", lat: 7.3378, lng: 3.8617, state: "OYO", city: "IBADAN", category: 'UNIVERSITY' },
    { name: "NILE UNIVERSITY OF NIGERIA", lat: 9.0210, lng: 7.4103, state: "FCT - ABUJA", city: "ABUJA", category: 'UNIVERSITY' },
    { name: "PAN-ATLANTIC UNIVERSITY (PAU)", lat: 6.4789, lng: 3.7925, state: "LAGOS", city: "IBEJU-LEKKI", category: 'UNIVERSITY' },
    { name: "REDEEMER'S UNIVERSITY", lat: 7.6477, lng: 4.4172, state: "OSUN", city: "EDE", category: 'UNIVERSITY' },

    // --- POLYTECHNICS ---
    { name: "YABA COLLEGE OF TECHNOLOGY (YABATECH)", lat: 6.5179, lng: 3.3725, state: "LAGOS", city: "YABA", category: 'POLYTECHNIC' },
    { name: "FEDERAL POLYTECHNIC, ADO-EKITI", lat: 7.6074, lng: 5.2753, state: "EKITI", city: "ADO-EKITI", category: 'POLYTECHNIC' },
    { name: "FEDERAL POLYTECHNIC, AUCHI", lat: 7.0673, lng: 6.2626, state: "EDO", city: "AUCHI", category: 'POLYTECHNIC' },
    { name: "FEDERAL POLYTECHNIC, BAUCHI", lat: 10.2872, lng: 9.8080, state: "BAUCHI", city: "BAUCHI", category: 'POLYTECHNIC' },
    { name: "FEDERAL POLYTECHNIC, BIDA", lat: 9.0984, lng: 5.9961, state: "NIGER", city: "BIDA", category: 'POLYTECHNIC' },
    { name: "FEDERAL POLYTECHNIC, EDE", lat: 7.7371, lng: 4.4371, state: "OSUN", city: "EDE", category: 'POLYTECHNIC' },
    { name: "FEDERAL POLYTECHNIC, IDAH", lat: 7.1122, lng: 6.7410, state: "KOGI", city: "IDAH", category: 'POLYTECHNIC' },
    { name: "FEDERAL POLYTECHNIC, ILARO", lat: 6.8913, lng: 3.0135, state: "OGUN", city: "ILARO", category: 'POLYTECHNIC' },
    { name: "FEDERAL POLYTECHNIC, NASARAWA", lat: 8.5283, lng: 7.7069, state: "NASARAWA", city: "NASARAWA", category: 'POLYTECHNIC' },
    { name: "FEDERAL POLYTECHNIC, NEKEDE", lat: 5.4343, lng: 7.0345, state: "IMO", city: "OWERRI", category: 'POLYTECHNIC' },
    { name: "FEDERAL POLYTECHNIC, OFFA", lat: 8.1393, lng: 4.7173, state: "KWARA", city: "OFFA", category: 'POLYTECHNIC' },
    { name: "FEDERAL POLYTECHNIC, OKO", lat: 6.0483, lng: 7.0877, state: "ANAMBRA", city: "OKO", category: 'POLYTECHNIC' },
    { name: "KADUNA POLYTECHNIC", lat: 10.4939, lng: 7.4144, state: "KADUNA", city: "KADUNA", category: 'POLYTECHNIC' },
    { name: "KWARA STATE POLYTECHNIC", lat: 8.5445, lng: 4.6293, state: "KWARA", city: "ILORIN", category: 'POLYTECHNIC' },
    { name: "LAGOS STATE POLYTECHNIC (LASPOTECH/LASUSTECH)", lat: 6.6432, lng: 3.5113, state: "LAGOS", city: "IKORODU", category: 'POLYTECHNIC' },
    { name: "MOSHOOD ABIOLA POLYTECHNIC (MAPOLY)", lat: 7.1475, lng: 3.3619, state: "OGUN", city: "ABEOKUTA", category: 'POLYTECHNIC' },
    { name: "THE POLYTECHNIC, IBADAN", lat: 7.4278, lng: 3.8821, state: "OYO", city: "IBADAN", category: 'POLYTECHNIC' },
    { name: "RUFUS GIWA POLYTECHNIC", lat: 7.2066, lng: 5.5866, state: "ONDO", city: "OWO", category: 'POLYTECHNIC' },

    // --- COLLEGES OF EDUCATION (Select) ---
    { name: "ADENIRAN OGUNSANYA COLLEGE OF EDUCATION (AOCOED)", lat: 6.4883, lng: 3.0906, state: "LAGOS", city: "IJANIKIN", category: 'COLLEGE' },
    { name: "ALVAN IKOKU FEDERAL COLLEGE OF EDUCATION", lat: 5.4984, lng: 7.0143, state: "IMO", city: "OWERRI", category: 'COLLEGE' },
    { name: "FEDERAL COLLEGE OF EDUCATION, AKOKA", lat: 6.5262, lng: 3.3855, state: "LAGOS", city: "AKOKA", category: 'COLLEGE' },
    { name: "FEDERAL COLLEGE OF EDUCATION, ZARIA", lat: 11.0825, lng: 7.7144, state: "KADUNA", city: "ZARIA", category: 'COLLEGE' },
    { name: "TAI SOLARIN COLLEGE OF EDUCATION", lat: 6.8272, lng: 3.9189, state: "OGUN", city: "IJEBU-ODE", category: 'COLLEGE' },

    // --- FALLBACK ---
    { name: "OTHER (ENTER MANUALLY)", lat: 9.0765, lng: 7.3986, state: "", city: "", category: 'UNIVERSITY' }
].sort((a, b) => a.name.localeCompare(b.name));