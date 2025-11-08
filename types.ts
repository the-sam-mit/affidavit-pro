
export enum AffidavitType {
  NAME_CHANGE = 'Name Change',
  ADDRESS_PROOF = 'Address Proof',
  RENTAL_DECLARATION = 'Rental Declaration',
  GENERAL = 'General Declaration',
}

export interface FormData {
  fullName: string;
  email: string;
  mobileNumber: string;
  address: string;
  affidavitType: AffidavitType;
  declaration: string;
}

export type FormErrors = {
  [K in keyof FormData]?: string;
};
