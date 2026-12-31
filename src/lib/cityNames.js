/** [English name, name in the local script, language tag], in the three rows shown on the home page */
export const CITY_ROWS = [
  [['Mumbai', 'मुंबई', 'mr'], ['Hyderabad', 'హైదరాబాద్', 'te'], ['Chennai', 'சென்னை', 'ta'], ['Lucknow', 'लखनऊ', 'hi'], ['Kolkata', 'কলকাতা', 'bn'], ['Mysuru', 'ಮೈಸೂರು', 'kn'], ['Rajkot', 'રાજકોટ', 'gu']],
  [['Bengaluru', 'ಬೆಂಗಳೂರು', 'kn'], ['Ahmedabad', 'અમદાવાદ', 'gu'], ['Vijayawada', 'విజయవాడ', 'te'], ['Kochi', 'കൊച്ചി', 'ml'], ['Amritsar', 'ਅੰਮ੍ਰਿਤਸਰ', 'pa'], ['Pune', 'पुणे', 'mr'], ['Madurai', 'மதுரை', 'ta']],
  [['Delhi', 'दिल्ली', 'hi'], ['Bhubaneswar', 'ଭୁବନେଶ୍ୱର', 'or'], ['Guwahati', 'গুৱাহাটী', 'as'], ['Jaipur', 'जयपुर', 'hi'], ['Visakhapatnam', 'విశాఖపట్నం', 'te'], ['Kozhikode', 'കോഴിക്കോട്', 'ml'], ['Patna', 'पटना', 'hi']],
];
export const NATIVE = Object.fromEntries(CITY_ROWS.flat().map(([en, name, lang]) => [en, { name, lang }]));
