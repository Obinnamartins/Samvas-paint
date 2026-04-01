import { motion } from "motion/react";
import { Sparkles, Shield, Droplets } from "lucide-react";

export default function SilkPaintInfo() {
  return (
    <section className="py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white/60 backdrop-blur-xl rounded-[3rem] p-12 md:p-20 overflow-hidden relative border border-white/50 shadow-2xl">
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-display font-bold text-slate-900 mb-6">
                The Silk Paint <span className="text-brand-green">Excellence</span>
              </h2>
              <div className="inline-block bg-brand-green/10 text-brand-green px-4 py-2 rounded-full font-bold text-xl mb-6">
                ₦75,000 per bucket
              </div>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Our Silk Paint is more than just a coating; it's a statement of luxury and endurance. 
                Designed for those who demand the finest finish, it offers a subtle satin glow that 
                elevates any room while providing a surface that is as practical as it is beautiful.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-green shadow-lg shadow-brand-green/10 group-hover:scale-110 transition-transform">
                    <Sparkles className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">Luxurious Satin Glow</h4>
                    <p className="text-sm text-slate-500">A sophisticated finish that reflects light beautifully.</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-blue shadow-lg shadow-brand-blue/10 group-hover:scale-110 transition-transform">
                    <Shield className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">Scrub-Resistant Technology</h4>
                    <p className="text-sm text-slate-500">Easily washable, making it perfect for high-traffic areas.</p>
                  </div>
                </div>
 
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-orange shadow-lg shadow-brand-orange/10 group-hover:scale-110 transition-transform">
                    <Droplets className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">Moisture Protection</h4>
                    <p className="text-sm text-slate-500">Formulated to resist dampness and maintain its integrity.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&q=80&w=1200"
                alt="Luxury Silk Paint Finish"
                className="rounded-3xl shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-6 -right-6 w-40 h-40 rounded-2xl overflow-hidden shadow-2xl z-20 border-4 border-white"
              >
                <img 
                  src="https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&q=80&w=400"
                  alt="Silk Texture"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-green/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-blue/20 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
