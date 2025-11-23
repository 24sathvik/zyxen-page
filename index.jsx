
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import CTA from '../components/CTA';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';

export default function Home(){
  return (
    <>
      <Head>
        <title>ZYXEN — Intelligence Meets Elegance</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <section className="py-8">
            <div className="container mx-auto px-6">
              <h3 className="text-center text-2xl font-bold">Powerful Benefits That Drive Real Impact</h3>
              <div className="mt-8 grid md:grid-cols-3 gap-6">
                <motion.div className="panel card p-6" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>Increased Productivity</motion.div>
                <motion.div className="panel card p-6" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>Improved Customer Experience</motion.div>
                <motion.div className="panel card p-6" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>Cost Efficiency</motion.div>
              </div>
            </div>
          </section>

          <CTA />
        </main>

        <Footer />
      </div>
    </>
  )
}
