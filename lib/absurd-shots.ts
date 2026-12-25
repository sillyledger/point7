import type { StaticImageData } from "next/image";
import sourtoast from "@/public/absurd/shot-sourtoast.png";
import randomfacts from "@/public/absurd/shot-randomfacts.png";
import stupidhit from "@/public/absurd/shot-stupidhit.png";

/**
 * Screenshots per /absurd project. Kept out of `lib/absurd.ts` so the index
 * page, which only needs names and descriptions, does not pull the images in.
 * A project without an entry simply skips the plate.
 */
export const shots: Record<string, { src: StaticImageData; alt: string }> = {
  sourtoast: {
    src: sourtoast,
    alt: "The SourToast homepage: a dark page headed 'a graveyard for my dead projects', with four gravestones for Harova, Liyo, Kiroka and Aegos Intel.",
  },
  randomfacts: {
    src: randomfacts,
    alt: "The Random Facts homepage: a single mint-green fact card about Everest, above a shuffle button.",
  },
  stupidhit: {
    src: stupidhit,
    alt: "The Stupid Hit homepage: a dark page headed 'terrible ideas that won anyway', with a ranked list of ideas.",
  },
};
