export interface SearchData {
    query: string;
    expectedKeywords: string[];
    minResults: number;
}

export interface TransmissionFilter {
    category: string;
    value: string;
}

export interface FiltersData {
    transmission: TransmissionFilter;
}

export interface EbayTestData {
    search: SearchData;
    filters: FiltersData;
}