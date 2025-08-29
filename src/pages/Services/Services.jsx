import React, { useEffect, lazy, Suspense } from "react";
import { servicespage } from "../../../utils/content";

// ✅ Lazy imports for each section
const Section1 = lazy(() => import("./Components/Section1"));
const Section2 = lazy(() => import("./Components/Section2"));
const Section3 = lazy(() => import("./Components/Section3"));
const Section4 = lazy(() => import("./Components/Section4"));

export default function Service() {
  const { section1, section2, section3, section4 } = servicespage;

  useEffect(() => {
    document.title = "Digitalwinx.  |  Services";
  }, []);

    return (
  <>
    <Section1 content={section1} />
    <Section2 content={section2} />
    <Section3 content={section3} />
    <Section4 content={section4} />
</>
   );
} 