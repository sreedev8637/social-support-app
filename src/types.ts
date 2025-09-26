export type PersonalInfo = { 
    name: string; 
    nationalId: string; 
    dob: string; 
    gender: string; 
    address: string; 
    city: string; 
    state: string; 
    country: string; 
    phone: string; 
    email: string 
}
export type FamilyFinancial = { 
    maritalStatus: string; 
    dependents: number; 
    employmentStatus: string; 
    monthlyIncome: number; 
    housingStatus: string 
}
export type SituationDescriptions = { 
    currentFinancial: string; 
    employmentCircumstances: string; 
    reasonForApplying: string 
}
export type FormData = { 
    step: number; 
    personal: PersonalInfo; 
    family: FamilyFinancial; 
    situation: SituationDescriptions 
}
