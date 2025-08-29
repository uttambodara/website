import React, { useEffect, lazy, Suspense } from "react";
import { portfoliopage } from "../../../utils/content";

// ✅ Lazy imports for sections
const Section1 = lazy(() => import("./Components/Section1"));
const Section2 = lazy(() => import("./Components/Section2"));
const Section3 = lazy(() => import("./Components/Section3"));
const Section4 = lazy(() => import("./Components/Section4"));

export default function Portfolio() {
  const { section1, section2, section3, section4 } = portfoliopage;

  useEffect(() => {
    document.title = "Digitalwinx.  |  Portfolio";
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
