import { PreviewPages } from "@/components/PreviewPages";
import About from "../about/page";
import BibleStudy from "../bible-study/page";
import Contact from "../contact/page";
import Events from "../events/page";
import GivePage from "../give/page";
import Ministries from "../ministries/page";
import Home from "../page";
import Privacy from "../privacy/page";
import SundaySchool from "../sunday-school/page";
import SundayService from "../sunday-service/page";
import Watch from "../watch/page";

export default function Preview() {
  return (
    <PreviewPages
      pages={{
        home: <Home />,
        about: <About />,
        ministries: <Ministries />,
        watch: <Watch />,
        events: <Events />,
        give: <GivePage />,
        contact: <Contact />,
        "sunday-service": <SundayService />,
        "sunday-school": <SundaySchool />,
        "bible-study": <BibleStudy />,
        privacy: <Privacy />,
      }}
    />
  );
}
