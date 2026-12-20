// Page copy for each side, looked up by division id.

import { about, contactPage, servicesPage } from "./site";
import { fmAbout, fmContact, fmServicesPage } from "./fm";
import type { DivisionId } from "./divisions";

export const aboutCopy = { marketing: about, fm: fmAbout } as const;
export const servicesCopy = { marketing: servicesPage, fm: fmServicesPage } as const;
export const contactCopy = { marketing: contactPage, fm: fmContact } as const;

export const getAbout = (id: DivisionId) => aboutCopy[id];
export const getServicesCopy = (id: DivisionId) => servicesCopy[id];
export const getContactCopy = (id: DivisionId) => contactCopy[id];
