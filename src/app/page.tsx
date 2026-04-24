import Head from 'next/head';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CategoriesSection from '@/components/CategoriesSection';
import ProductsHighlight from '@/components/ProductsHighlight';
import WhyChooseUs from '@/components/WhyChooseUs';
import AboutUsPreview from '@/components/AboutUsPreview';
import Testimonials from '@/components/Testimonials';
import NewsletterSection from '@/components/NewsletterSection';
import Footer from '@/components/Footer';
import { mockData } from '@/data/mockData';

export default function Home() {
  return (
    <>
      <Head>
        <title>Madeireira Xavier</title>
        <meta name="description" content="Bem-vindo à Madeireira Xavier, a sua parceira confiável em madeiras de qualidade para construção, móveis e projetos especiais." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
      </Head>
      <HeroSection />
      <CategoriesSection />
      <ProductsHighlight />
      <WhyChooseUs />
      <AboutUsPreview />
       <Testimonials />
      <NewsletterSection />
      <Footer />
    </>
  );
}