import Seo from '@/seo/Seo';
import {
  HOME_DESCRIPTION,
  HOME_IMAGE_ALT,
  HOME_JSON_LD,
  HOME_KEYWORDS,
  HOME_TITLE,
} from '@/seo/homeSeo';

import Hero from '@/components/home/Hero';
import CustomersBand from '@/components/home/CustomersBand';
import Configuration from '@/components/home/Configuration';
import ProductShowcase from '@/components/home/ProductShowcase';
import Quotes from '@/components/home/Quotes';
import Editions from '@/components/home/Editions';
import Quickstart from '@/components/home/Quickstart';
import Values from '@/components/home/Values';
import Faq from '@/components/home/Faq';
import BottomCta from '@/components/home/BottomCta';

export default function Home() {
  return (
    <>
      <Seo
        title={HOME_TITLE}
        description={HOME_DESCRIPTION}
        path="/"
        image="/images/hero-deer.png"
        imageAlt={HOME_IMAGE_ALT}
        keywords={HOME_KEYWORDS}
        jsonLd={HOME_JSON_LD}
      />

      <div className="rr-home">
        <Hero />
        <CustomersBand />
        <Configuration />
        <ProductShowcase />
        <Quotes />
        <Editions />
        <Quickstart />
        <Values />
        <Faq />
        <BottomCta />
      </div>
    </>
  );
}
