import cegedimLogo from "@/assets/images/journey/cegedim-business-services.svg";
import efreiLogo from "@/assets/images/journey/efrei.svg";
import gustaveEiffelLogo from "@/assets/images/journey/gustave-eiffel.svg";
import cegedim640 from "@/assets/images/illustrations/journey-cegedim-640.webp";
import cegedim960 from "@/assets/images/illustrations/journey-cegedim-960.webp";
import efrei640 from "@/assets/images/illustrations/journey-efrei-640.webp";
import efrei960 from "@/assets/images/illustrations/journey-efrei-960.webp";
import presenceVerte640 from "@/assets/images/illustrations/journey-presence-verte-640.webp";
import presenceVerte960 from "@/assets/images/illustrations/journey-presence-verte-960.webp";
import butMmi640 from "@/assets/images/illustrations/journey-but-mmi-640.webp";
import butMmi960 from "@/assets/images/illustrations/journey-but-mmi-960.webp";
import palatine640 from "@/assets/images/illustrations/journey-banque-palatine-640.webp";
import palatine960 from "@/assets/images/illustrations/journey-banque-palatine-960.webp";

export const journey = [
  {
    id: "cegedim",
    kind: "work",
    logo: cegedimLogo,
    ongoing: true,
    home: true,
    illustration: { w640: cegedim640, w960: cegedim960 },
  },
  {
    id: "efrei",
    kind: "education",
    logo: efreiLogo,
    home: true,
    illustration: { w640: efrei640, w960: efrei960 },
  },
  {
    id: "presence-verte",
    kind: "work",
    home: true,
    illustration: { w640: presenceVerte640, w960: presenceVerte960 },
  },
  {
    id: "but-mmi",
    kind: "education",
    logo: gustaveEiffelLogo,
    home: true,
    illustration: { w640: butMmi640, w960: butMmi960 },
  },
  {
    id: "banque-palatine",
    kind: "work",
    home: true,
    illustration: { w640: palatine640, w960: palatine960 },
  },
  { id: "bac", kind: "education", home: false },
];
