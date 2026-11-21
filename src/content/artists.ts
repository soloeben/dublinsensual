import type { Status } from "@/lib/status";

/**
 * NO ARTIST, DJ OR GUEST DANCER FOR THE 2028 EDITION IS ANNOUNCED.
 * Slots are reserved frames, never invented people. Names are published as they are signed.
 */
export interface ArtistSlot {
  id: string;
  label: string;
  role: string;
  status: Status;
}

export const headline: ArtistSlot = { id: "headline", label: "Headline artist", role: "Headline", status: "tbc" };

export const artistSlots: readonly ArtistSlot[] = [
  { id: "a01", label: "Artist 01", role: "Artist couple", status: "tbc" },
  { id: "a02", label: "Artist 02", role: "Artist couple", status: "tbc" },
  { id: "a03", label: "Artist 03", role: "Solo artist", status: "tbc" },
  { id: "a04", label: "Artist 04", role: "Solo artist", status: "tbc" },
  { id: "d01", label: "DJ 01", role: "DJ", status: "tbc" },
  { id: "d02", label: "DJ 02", role: "DJ", status: "tbc" },
  { id: "d03", label: "DJ 03", role: "DJ", status: "tbc" },
] as const;

export const guestSlotCount = 12;

export const artistsPage = {
  eyebrow: "Artists",
  title: "The line-up is being built",
  standfirst:
    "Nothing below is booked. Slots are published as they are signed, and not before. Reserved frames show the shape of the weekend, not its cast.",
} as const;

/** Real artists from previous Dublin Sensual editions, labelled as such. Not the 2028 line-up. */
export interface ArchiveArtist {
  name: string;
  discipline: "Bachata" | "Salsa" | "DJ";
  photo: string;
  instagram: string;
}

export const archive: readonly ArchiveArtist[] = [
  { name: "Nacho & Silvia", discipline: "Bachata", photo: "/images/editorial/nacho-silvia.jpg", instagram: "https://www.instagram.com/nachoysilviaoficial/" },
  { name: "Masa & Polina", discipline: "Bachata", photo: "/images/editorial/masa-polina.jpg", instagram: "https://www.instagram.com/masa_polina_bachazouk" },
  { name: "Pedro & Noe", discipline: "Bachata", photo: "/images/editorial/pedro-noe.jpg", instagram: "https://www.instagram.com/pedroynoeofficial" },
  { name: "Miguel & Seda", discipline: "Bachata", photo: "/images/editorial/miguel-seda.jpg", instagram: "https://www.instagram.com/miguel_miguez_aguilar" },
  { name: "Paolo Junior", discipline: "Salsa", photo: "/images/editorial/paolo.jpg", instagram: "https://www.instagram.com/paolojunior.official" },
  { name: "Luca & Martina", discipline: "Salsa", photo: "/images/editorial/luca-martina.jpg", instagram: "https://www.instagram.com/nochesalsera_com" },
  { name: "Johely Guilarte", discipline: "Salsa", photo: "/images/editorial/johely.jpg", instagram: "https://www.instagram.com/johelyguilarte" },
  { name: "DJ Julito", discipline: "DJ", photo: "/images/editorial/dj-julio.jpg", instagram: "https://www.instagram.com/julitodj" },
  { name: "DJ Papit.o", discipline: "DJ", photo: "/images/editorial/dj-papito.jpg", instagram: "https://www.instagram.com/djpapit.o" },
  { name: "DJ Cumbanchero", discipline: "DJ", photo: "/images/editorial/dj-cumbanchero.jpg", instagram: "https://www.instagram.com/dj_cumbanchero_/" },
] as const;
