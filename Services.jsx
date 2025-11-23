
import { motion } from "framer-motion";
import Card from './Card';

const items = [
  { title: "AI-Powered Solutions Built to Learn and Adapt" },
  { title: "Scalable, Secure, and Ultra-Reliable Backends" },
  { title: "Cloud-Native Products Built to Scale" },
  { title: "Business Process Automation That Works Smarter" },
];

export default function Services(){
  return (
    <section id="work" className="py-16">
      <div className="container mx-auto px-6">
        <div className="panel p-8 rounded-xl">
          <div className="grid md:grid-cols-2 gap-8">
            {items.map((it, idx)=>(
              <motion.div key={idx} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} transition={{delay: idx*0.08}} viewport={{once:true}}>
                <Card>
                  <div className="flex items-start gap-6">
                    <div className="w-28 h-28 bg-white/6 rounded" />
                    <div>
                      <div className="text-xs uppercase bg-black/40 inline-block px-3 py-1 rounded">Our Services</div>
                      <h3 className="text-xl font-semibold mt-3">{it.title}</h3>
                      <p className="text-muted mt-2">Short description about the service offering that matches the design structure.</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
