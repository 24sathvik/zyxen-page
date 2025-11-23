
import { motion } from "framer-motion";
import Card from './Card';

export default function CTA(){
  return (
    <motion.section className="py-16">
      <div className="container mx-auto px-6">
        <Card className="mx-auto max-w-3xl">
          <div className="text-center">
            <h2 className="text-2xl font-bold">Let Intelligent Software Do the Work So Your Business Grows Faster</h2>
            <p className="text-muted mt-3">Start your transformation today with smart, automated systems built for scale.</p>
            <div className="mt-6">
              <a className="btn-primary">Get in touch</a>
            </div>
          </div>
        </Card>
      </div>
    </motion.section>
  )
}
