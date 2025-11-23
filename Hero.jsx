
import { motion } from "framer-motion";

export default function Hero(){
  return (
    <section className="bg-gradient-zyxen py-36 pt-28">
      <div className="container mx-auto px-6 text-center">
        <motion.h1 initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:0.6}} className="text-4xl md:text-5xl font-extrabold max-w-3xl mx-auto">
          Engineering intelligence into effortless experiences.
        </motion.h1>
        <motion.p initial={{y:10,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.12}} className="mt-4 text-muted">
          ZYXEN - Where Intelligent Software Meets Elegant Engineering
        </motion.p>
        <motion.div initial={{scale:0.98,opacity:0}} animate={{scale:1,opacity:1}} transition={{delay:0.2}} className="mt-8 flex items-center justify-center gap-4">
          <a className="btn-primary" href="#contact">Get in touch</a>
          <a className="px-4 py-2 rounded border border-white/6">View services</a>
        </motion.div>
      </div>
    </section>
  )
}
