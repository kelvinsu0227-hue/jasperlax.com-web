import {centralLaCityCopy} from './la-central-city-copy.js';
import {coastalLaCityCopy} from './la-coastal-city-copy.js';

export const laStartingFare = 99;
export const losAngelesRoutePath = '/routes/los-angeles-lax/';
export const pasadenaRoutePath = '/routes/pasadena-lax/';
export const laTransferCopy = {...centralLaCityCopy, ...coastalLaCityCopy};
export const laCityPaths = Object.keys(laTransferCopy);
