import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="relative bg-gradient-to-br from-primary via-secondary to-tertiary overflow-hidden">
      {/* Textură de fundal elegantă */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Gradient overlay pentru profunzime */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
      
      <div className="container relative z-10 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
            Breakthrough Copy GPT
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 drop-shadow">
            Copywriting persuasiv bazat pe psihologia dorinței și conștientizării
          </p>
          
          {/* CTA Button */}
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
      </div>

    </header>
  );
}
