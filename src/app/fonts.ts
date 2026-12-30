import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

export const fontVariables = `${bricolage.variable} ${instrument.variable}`;
