import { IBM_Plex_Sans } from "next/font/google";

/** The editorial face for docs leads and body copy, as on /media/content.
 *  600 is for strong. The variable lets CSS modules reach it. */
export const plex = IBM_Plex_Sans({
  weight: ["400", "600"],
  subsets: ["latin"],
  variable: "--font-plex",
});
