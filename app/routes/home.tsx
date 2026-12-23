


import Header from "~/components/header";
import Hero from "~/sections/hero";
import WhyWe from "~/sections/why-we";
import Process from "~/sections/process";
import ProjectResult from "~/sections/project-result";
import PortfolioEntry from "~/sections/portfolio-entry";
import Awards from "~/sections/awards";
import Contact from "~/sections/contact";
import Footer from "~/components/footer";

export default function Home() {
  return (
    <div className="bg-[#F1EDEA] min-h-full">
      <div className="relative">
  <Header />
  <Hero />
</div>
<WhyWe />
<Process />
<ProjectResult />    
<PortfolioEntry />
 <Awards />
 <Contact />
 <Footer />
        {/*
        
        
       
        
        
      </Container> */}
    </div>
  );
}