// 👻 Data Model for GhosTh
// This file uses mixed languages as per instruction.

export interface Bhut {
  id: string; // Id of the ghost
  naam: string; // Name in Hindi/Bengali
  specialty: string; // What they do
  mrituTarikh: string; // Date of death
  image_url: string; // Image
  price_per_night: number; // Price
  isAvailable: boolean;
  description: string;
}

export const bhuts: Bhut[] = [
  {
    id: "1",
    naam: "Slimer",
    specialty: "Eat your food and slime you",
    mrituTarikh: "1984-06-08",
    image_url: "https://upload.wikimedia.org/wikipedia/en/3/3e/Slimer.jpeg",
    price_per_night: 50,
    isAvailable: true,
    description: "Very hungry green blob. Will ruin your carpet.",
  },
  {
    id: "2",
    naam: "Casper",
    specialty: "Friendly haunting",
    mrituTarikh: "1995-05-26",
    image_url: "https://upload.wikimedia.org/wikipedia/en/0/07/Casper_the_Friendly_Ghost.png",
    price_per_night: 100,
    isAvailable: true,
    description: "Friendly but annoying. Won't leave you alone.",
  },
  {
    id: "3",
    naam: "Sadako",
    specialty: "Crawling out of TVs",
    mrituTarikh: "1998-01-31",
    image_url: "https://upload.wikimedia.org/wikipedia/en/e/e1/The_Ring_poster.jpg",
    price_per_night: 666,
    isAvailable: true,
    description: "Don't watch the tape. Just don't.",
  }
];
