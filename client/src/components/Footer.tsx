import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-primary/90 via-secondary/90 to-tertiary/90 text-white py-16">
      <div className="container">
        {/* CTA Section */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Gata să transformi produsele obișnuite în oferte irezistibile?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Programează o întâlnire gratuită și descoperă cum Breakthrough Copy GPT poate revoluționa comunicarea ta de vânzare.
          </p>
          <Button 
            asChild
            size="lg"
            className="bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-6 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
            <a 
              href="https://calendly.com/danutmitrut/45min" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Programează o întâlnire gratuită
            </a>
          </Button>
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 my-8" />

        {/* Copyright */}
        <div className="text-center text-white/80">
          <p>© 2024 parte a ecosistemului Hello Business, dezvoltat de Mitruț Dănuț</p>
        </div>
      </div>
    </footer>
  );
}
