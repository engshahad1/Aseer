import { Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-aseer-purple/30 to-aseer-purple/30 py-16 px-4 sm:px-8 lg:px-16">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 mb-16">
          <div>
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/7f3e562a2c31a7773b005c44fadf30a0f2009df6?width=298"
              alt="Aseer Logo"
              className="h-7 mb-8"
            />
            <div className="flex flex-wrap gap-3">
              {[
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Linkedin, label: 'LinkedIn' },
                { Icon: Youtube, label: 'YouTube' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-inter text-sm font-medium mb-4">Company</h3>
            <ul className="space-y-3">
              {['About Us', 'Contact Us', 'Career'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/70 font-inter text-sm hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-inter text-sm font-medium mb-4">AI Agents</h3>
            <ul className="space-y-3">
              {[
                'AI Customer Service',
                'AI Shopping Assistant',
                'AI Lead Generation',
                'AI Customer Support',
                'AI Sales Agent',
                'AI BDR',
                'AI Counsellor',
                'AI Real Estate Agent',
                'AI Financial Advisor',
                'AI Investment Advisor',
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/70 font-inter text-sm hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-inter text-sm font-medium mb-4">Industries</h3>
            <ul className="space-y-3">
              {[
                'IT Software and Products',
                'Education',
                'Travel and Hospitality',
                'Healthcare',
                'Entertainment',
                'E-commerce',
                'Real Estate',
                'Public Services',
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/70 font-inter text-sm hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-inter text-sm font-medium mb-4">Comparison</h3>
            <ul className="space-y-3">
              {[
                'Chatbase vs Talk To Agent',
                'Tidio Vs Talk To Agent',
                'Yellow AI Vs Talk To Agent',
                'Quickchat AI Vs Talk To Agent',
                'Yuma AI Vs Talk To Agent',
                'Botpress Vs Talk To Agent',
                'Botsonic Vs Talk To Agent',
                'SiteGPT Vs Talk To Agent',
                'Chat Fuel Vs Talk To Agent',
                'Chat Simple Vs Talk To Agent',
                'ElevenLabs Vs Talk To Agent',
                'Zoho Vs Talk To Agent',
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/70 font-inter text-sm hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-inter text-sm font-medium mb-4">Tools</h3>
            <ul className="space-y-3">
              {[
                'Free AI Tools',
                'Chatbot ROI Calculator',
                'AI FAQ Generator',
                'AI Chatbot Name Generator',
                'AI Email Response Generator',
                'AI Answer Generator',
                'AI Letter Generator',
                'AI Blog Title Generator',
                'AI SaaS Brand Name Generator',
                'Email Signature Generator',
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/70 font-inter text-sm hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 font-inter text-xs">
            Talk To Agent © 2025. All Rights Reserved
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-white/60 font-inter text-xs hover:text-white transition-colors">
              Terms & Conditions
            </a>
            <a href="#" className="text-white/60 font-inter text-xs hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/60 font-inter text-xs hover:text-white transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
