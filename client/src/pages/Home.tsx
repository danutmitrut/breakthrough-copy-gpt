import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Target, TrendingUp, Edit3, Lightbulb, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Ce este Breakthrough Copy GPT */}
        <section className="py-16 bg-background">
          <div className="container">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
              Ce este Breakthrough Copy GPT?
            </h2>
            <p className="text-lg text-center max-w-4xl mx-auto text-muted-foreground mb-12">
              Breakthrough Copy GPT este un partener de brainstorming și scris publicitar creat special pentru oamenii care vor să vândă mai mult, mai convingător și mai natural. Această componentă a ecosistemului Hello Business transformă produsele obișnuite în oferte irezistibile prin copy profund și persuasiv.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-center">Titluri & hook-uri</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">
                    Creează titluri care prind instant și hook-uri memorabile care determină acțiune.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4 mx-auto">
                    <TrendingUp className="w-6 h-6 text-secondary" />
                  </div>
                  <CardTitle className="text-center">Copy adaptat</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">
                    Personalizează mesajele în funcție de nivelul exact de conștientizare al pieței.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4 mx-auto">
                    <Edit3 className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="text-center">Diferențiere</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">
                    Identifică și evidențiază elementul unic care te diferențiază de competiție.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Fundamentele din "Breakthrough Advertising" */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
              Fundamentele din "Breakthrough Advertising"
            </h2>
            <p className="text-lg text-center max-w-4xl mx-auto text-muted-foreground mb-12">
              Breakthrough Copy GPT se bazează pe principiile revoluționare stabilite de Eugene Schwartz în cartea sa "Breakthrough Advertising", considerată biblia copywriting-ului persuasiv.
            </p>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-primary">Principiul Mass Desire</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Nu vinzi un produs, ci satisfaci o dorință preexistentă masivă din piață.
                  </p>
                  <blockquote className="border-l-4 border-primary pl-4 italic text-sm">
                    "Scopul copy-ului nu este să creeze dorința pentru produsul tău, ci să canalizeze și să concentreze dorințele existente asupra unei soluții specifice: produsul tău."
                  </blockquote>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-secondary">Psihologia dorinței</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Oamenii nu cumpără produse, ci transformarea pe care o obțin prin acestea.
                  </p>
                  <blockquote className="border-l-4 border-secondary pl-4 italic text-sm">
                    "Nu convingi clientul să cumpere, ci îi dai un motiv profund să-și urmeze dorința - cu produsul tău ca soluție logică."
                  </blockquote>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Niveluri de Conștientizare a Pieței - ACCORDION */}
        <section className="py-16 bg-background">
          <div className="container max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
              Niveluri de conștientizare a pieței
            </h2>
            <p className="text-lg text-center max-w-4xl mx-auto text-muted-foreground mb-12">
              Unul dintre cele mai valoroase concepte din "Breakthrough Advertising" este înțelegerea nivelurilor de conștientizare a pieței și adaptarea copy-ului pentru fiecare.
            </p>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="nivel-1">
                <AccordionTrigger className="text-lg font-semibold">
                  Nivelul 1: Clientul foarte conștient
                </AccordionTrigger>
                <AccordionContent>
                  <div className="bg-success/10 p-6 rounded-lg">
                    <p className="mb-4">Cunoaște produsul tău, îl dorește și trebuie doar să știe "oferta".</p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-2">Strategie de copy:</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                          <li>Fii direct și clar cu oferta</li>
                          <li>Focusează-te pe preț, garanții și detalii</li>
                          <li>Folosește call-to-action puternic</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Exemplu de headline:</h4>
                        <p className="text-sm italic bg-white p-3 rounded border-l-4 border-success">
                          "Ultimele 7 locuri la programul 'Breakthrough Copy' - înscriere până vineri cu 30% reducere"
                        </p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="nivel-2">
                <AccordionTrigger className="text-lg font-semibold">
                  Nivelul 2: Conștient de problemă
                </AccordionTrigger>
                <AccordionContent>
                  <div className="bg-primary/10 p-6 rounded-lg">
                    <p className="mb-4">Știe că are o problemă, dar nu cunoaște produsul tău.</p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-2">Strategie de copy:</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                          <li>Descrie problema în detaliu</li>
                          <li>Arată consecințele ignorării ei</li>
                          <li>Prezintă produsul ca soluție logică</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Exemplu de headline:</h4>
                        <p className="text-sm italic bg-white p-3 rounded border-l-4 border-primary">
                          "De ce 87% dintre antreprenorii care scriu singuri copy-ul pierd vânzări (și cum să eviți această capcană)"
                        </p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="nivel-3">
                <AccordionTrigger className="text-lg font-semibold">
                  Nivelul 3: Conștient de soluție
                </AccordionTrigger>
                <AccordionContent>
                  <div className="bg-secondary/10 p-6 rounded-lg">
                    <p className="mb-4">Știe ce tip de soluție îi trebuie, dar nu știe despre produsul tău specific.</p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-2">Strategie de copy:</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                          <li>Evidențiază unicitatea produsului</li>
                          <li>Compară cu alte soluții</li>
                          <li>Demonstrează superioritatea</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Exemplu de headline:</h4>
                        <p className="text-sm italic bg-white p-3 rounded border-l-4 border-secondary">
                          "Spre deosebire de cursurile generice de copywriting, Breakthrough Copy GPT îți oferă formule testate pe piața românească"
                        </p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="nivel-4">
                <AccordionTrigger className="text-lg font-semibold">
                  Nivelul 4: Conștient de produs
                </AccordionTrigger>
                <AccordionContent>
                  <div className="bg-accent/10 p-6 rounded-lg">
                    <p className="mb-4">Cunoaște produsul tău, dar nu este convins să cumpere.</p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-2">Strategie de copy:</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                          <li>Adresează obiecțiile</li>
                          <li>Oferă dovezi sociale</li>
                          <li>Creează urgență și scarcitate</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Exemplu de headline:</h4>
                        <p className="text-sm italic bg-white p-3 rounded border-l-4 border-accent">
                          "Peste 150 de antreprenori au dublat rata de conversie în 30 de zile - iată cum"
                        </p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="nivel-5">
                <AccordionTrigger className="text-lg font-semibold">
                  Nivelul 5: Complet inconștient
                </AccordionTrigger>
                <AccordionContent>
                  <div className="bg-tertiary/10 p-6 rounded-lg">
                    <p className="mb-4">Nu știe că are o problemă sau o nevoie.</p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-2">Strategie de copy:</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                          <li>Educă despre problemă</li>
                          <li>Creează awareness</li>
                          <li>Folosește storytelling</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Exemplu de headline:</h4>
                        <p className="text-sm italic bg-white p-3 rounded border-l-4 border-tertiary">
                          "Știai că 90% din potențialii tăi clienți iau decizia de cumpărare în primele 3 secunde?"
                        </p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Crearea Titlurilor și Hook-urilor Captivante */}
        <section className="py-16 bg-muted/30">
          <div className="container max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
              Crearea titlurilor și hook-urilor captivante
            </h2>
            <p className="text-lg text-center max-w-4xl mx-auto text-muted-foreground mb-12">
              Breakthrough Copy GPT transformă idei obișnuite în titluri și hook-uri care opresc scrollul, captează atenția și provoacă acțiune imediată.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card>
                <CardHeader>
                  <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold mb-2">
                    1
                  </div>
                  <CardTitle>Identificarea dorinței principale</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Descoperă dorința profundă care motivează audiența ta (nu feature-ul produsului, ci beneficiul transformațional).
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center font-bold mb-2">
                    2
                  </div>
                  <CardTitle>Crearea tensiunii</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Evidențiază discrepanța dintre situația actuală și cea dorită pentru a crea tensiune cognitivă ce necesită rezolvare.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-bold mb-2">
                    3
                  </div>
                  <CardTitle>Formularea promisiunii</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Oferă o promisiune clară, specifică și credibilă care adresează direct dorința principală.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="w-10 h-10 rounded-full bg-success text-white flex items-center justify-center font-bold mb-2">
                    4
                  </div>
                  <CardTitle>Intensificarea prin specificitate</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Adaugă detalii specifice (cifre, termene, rezultate concrete) care întăresc credibilitatea și urgența.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-card p-8 rounded-lg border">
              <h3 className="text-2xl font-bold mb-6 text-center">Exemple de transformare a titlurilor</h3>
              
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="exemplu-1">
                  <AccordionTrigger className="text-left">
                    <div>
                      <span className="text-red-500 font-semibold">Înainte:</span>
                      <span className="ml-2">"Curs de copywriting pentru antreprenori"</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="bg-success/10 p-4 rounded-lg">
                      <span className="text-success font-semibold">După:</span>
                      <p className="mt-2 text-lg font-medium">
                        "Sistemul de 7 zile care transformă textele tale în mașini de vânzare - chiar dacă nu ai talent la scris"
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="exemplu-2">
                  <AccordionTrigger className="text-left">
                    <div>
                      <span className="text-red-500 font-semibold">Înainte:</span>
                      <span className="ml-2">"Webinar despre atragerea clienților"</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="bg-success/10 p-4 rounded-lg">
                      <span className="text-success font-semibold">După:</span>
                      <p className="mt-2 text-lg font-medium">
                        "Descoperă formula 'Clientul magnetic': cum să atragi 3 clienți noi în următoarele 7 zile fără să investești în ads"
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

        {/* Metodologii de Diferențiere - ACCORDION */}
        <section className="py-16 bg-background">
          <div className="container max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
              Metodologii de diferențiere
            </h2>
            <p className="text-lg text-center max-w-4xl mx-auto text-muted-foreground mb-12">
              Breakthrough Copy GPT identifică și evidențiază elementele unice care diferențiază oferta ta pe o piață aglomerată.
            </p>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="tehnica-1">
                <AccordionTrigger className="text-lg font-semibold">
                  Tehnica "Domeniul proprietar"
                </AccordionTrigger>
                <AccordionContent>
                  <div className="bg-primary/10 p-6 rounded-lg">
                    <p className="mb-4">
                      Crearea unei categorii noi în care ești singurul jucător, în loc să concurezi într-o nișă existentă.
                    </p>
                    <div className="bg-white p-4 rounded border-l-4 border-primary">
                      <p className="font-semibold mb-2">Exemplu:</p>
                      <p className="text-sm">
                        De la <span className="text-red-500">"Consultant de marketing"</span> la{" "}
                        <span className="text-success font-medium">"Specialist în conversia clienților sceptici"</span>
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="tehnica-2">
                <AccordionTrigger className="text-lg font-semibold">
                  Tehnica "Mecanismul unic"
                </AccordionTrigger>
                <AccordionContent>
                  <div className="bg-secondary/10 p-6 rounded-lg">
                    <p className="mb-4">
                      Evidențierea unui proces sau metodologie proprietară care produce rezultate.
                    </p>
                    <div className="bg-white p-4 rounded border-l-4 border-secondary">
                      <p className="font-semibold mb-2">Exemplu:</p>
                      <p className="text-sm">
                        De la <span className="text-red-500">"Program de slăbire"</span> la{" "}
                        <span className="text-success font-medium">"Sistemul Metabolic Reset™ în 3 faze"</span>
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="tehnica-3">
                <AccordionTrigger className="text-lg font-semibold">
                  Tehnica "Clientul specific"
                </AccordionTrigger>
                <AccordionContent>
                  <div className="bg-accent/10 p-6 rounded-lg">
                    <p className="mb-4">
                      Poziționare bazată pe segmentul specific de clienți deserviți, ignorat de competiție.
                    </p>
                    <div className="bg-white p-4 rounded border-l-4 border-accent">
                      <p className="font-semibold mb-2">Exemplu:</p>
                      <p className="text-sm">
                        De la <span className="text-red-500">"Coach de business"</span> la{" "}
                        <span className="text-success font-medium">"Coach de scaling pentru fondatori tehnici"</span>
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="tehnica-4">
                <AccordionTrigger className="text-lg font-semibold">
                  Tehnica "Redefinirea problemei"
                </AccordionTrigger>
                <AccordionContent>
                  <div className="bg-success/10 p-6 rounded-lg">
                    <p className="mb-4">
                      Schimbarea perspectivei asupra problemei pentru a evidenția o soluție superioară.
                    </p>
                    <div className="bg-white p-4 rounded border-l-4 border-success">
                      <p className="font-semibold mb-2">Exemplu:</p>
                      <p className="text-sm">
                        De la <span className="text-red-500">"Soluție pentru productivitate"</span> la{" "}
                        <span className="text-success font-medium">"Sistem de eliminare a epuizării cognitive"</span>
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Transformarea Produselor în Oferte Irezistibile */}
        <section className="py-16 bg-muted/30">
          <div className="container max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
              Transformarea produselor în oferte irezistibile
            </h2>
            <p className="text-lg text-center max-w-4xl mx-auto text-muted-foreground mb-12">
              Breakthrough Copy GPT transformă produse obișnuite în oferte pe care clienții simt că nu le pot refuza prin tehnici avansate de structurare a ofertei.
            </p>

            <h3 className="text-2xl font-bold text-center mb-8">Formula S.I.N. (superioară, irezistibilă, de nerefuzat)</h3>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="superioara">
                <AccordionTrigger className="text-lg font-semibold">
                  Superioară
                </AccordionTrigger>
                <AccordionContent>
                  <div className="bg-primary/10 p-6 rounded-lg">
                    <p className="mb-4 font-medium">
                      Demonstrează de ce oferta ta este net superioară alternativelor existente.
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Compară cu alternative</li>
                      <li>Evidențiază avantaje unice</li>
                      <li>Cuantifică diferența</li>
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="irezistibila">
                <AccordionTrigger className="text-lg font-semibold">
                  Irezistibilă
                </AccordionTrigger>
                <AccordionContent>
                  <div className="bg-secondary/10 p-6 rounded-lg">
                    <p className="mb-4 font-medium">
                      Adaugă elemente care fac oferta imposibil de ignorat.
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Bonusuri valoroase</li>
                      <li>Garanții puternice</li>
                      <li>Dovezi sociale</li>
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="nerefuzat">
                <AccordionTrigger className="text-lg font-semibold">
                  De nerefuzat
                </AccordionTrigger>
                <AccordionContent>
                  <div className="bg-accent/10 p-6 rounded-lg">
                    <p className="mb-4 font-medium">
                      Creează urgență și scarcitate care determină acțiune imediată.
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Termene limitate</li>
                      <li>Cantități limitate</li>
                      <li>Bonusuri cu expirare</li>
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Exemple de Transformare a Ofertei */}
        <section className="py-16 bg-background">
          <div className="container max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Exemple de transformare a ofertei
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-red-200 bg-red-50">
                <CardHeader>
                  <CardTitle className="text-red-600">Înainte:</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg">
                    "Curs online de copywriting - 297 RON"
                  </p>
                </CardContent>
              </Card>

              <Card className="border-success bg-success/5">
                <CardHeader>
                  <CardTitle className="text-success">După:</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-medium mb-4">
                    "Sistemul complet 'Breakthrough Copy' (valoare 1.497 RON) - acces imediat la 297 RON"
                  </p>
                  <ul className="text-sm space-y-2">
                    <li>✓ 12 module video (197 RON)</li>
                    <li>✓ 50 template-uri gata de folosit (297 RON)</li>
                    <li>✓ Acces comunitate privată (497 RON)</li>
                    <li>✓ 3 sesiuni Q&A live (297 RON)</li>
                    <li>✓ Bonus: swipe file cu 100 exemple (209 RON)</li>
                    <li className="font-bold text-accent">Garanție 60 zile sau îți returnăm banii</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Integrarea în ecosistemul Hello Business */}
        <section className="py-16 bg-muted/30">
          <div className="container max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
              Integrarea în ecosistemul Hello Business
            </h2>
            <p className="text-lg text-center max-w-4xl mx-auto text-muted-foreground mb-12">
              Breakthrough Copy GPT face parte dintr-un ecosistem integrat de instrumente AI concepute să transforme modul în care antreprenorii comunică și vând.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-primary">Impact AI (în curs)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Creează prezentări de impact pentru pitch-uri și propuneri de afaceri.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-secondary">Content AI (planificat)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Generează conținut de valoare pentru blog, social media și newsletter.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-accent">Prospect AI (viitor)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Identifică și califică prospecți ideali pentru businessul tău.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Cum să Începi */}
        <section className="py-16 bg-background">
          <div className="container max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Cum să începi cu Breakthrough Copy GPT?
            </h2>

            <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold mb-2">Pasul 1: Identifică scenariul tău</h3>
                    <p className="text-muted-foreground">
                      Ai nevoie de un titlu captivant? De un email de vânzare? De o pagină de landing persuasivă? Definește clar ce vrei să creezi.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-2">Pasul 2: Furnizează contextul</h3>
                    <p className="text-muted-foreground">
                      Descrie produsul/serviciul, audiența țintă și nivelul de conștientizare al pieței tale.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-2">Pasul 3: Colaborează iterativ</h3>
                    <p className="text-muted-foreground">
                      Breakthrough Copy GPT va genera variante, iar tu le vei rafina împreună până obții copy-ul perfect pentru situația ta.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-2">Pasul 4: Testează și optimizează</h3>
                    <p className="text-muted-foreground">
                      Folosește copy-ul generat în campanii reale, măsoară rezultatele și revino pentru optimizări bazate pe feedback.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* De la Mediocru la Memorabil */}
        <section className="py-16 bg-muted/30">
          <div className="container max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              De la mediocru la memorabil
            </h2>

            <div className="space-y-8">
              <Card className="border-red-200">
                <CardHeader className="bg-red-50">
                  <CardTitle className="text-red-600">Înainte: Copy generic</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-lg mb-4">
                    "Oferim servicii de consultanță în marketing digital pentru afaceri mici și mijlocii. Avem experiență vastă și rezultate dovedite. Contactează-ne astăzi pentru o ofertă personalizată."
                  </p>
                  <p className="text-sm text-muted-foreground italic">
                    Problema: vag, lipsit de specificitate, fără diferențiere, nicio urgență sau promisiune clară.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-success">
                <CardHeader className="bg-success/10">
                  <CardTitle className="text-success">După: Copy Breakthrough</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-lg font-medium mb-4">
                    "Sistemul 'Clientul pe Pilot Automat': cum proprietarii de afaceri locale atrag 15-25 clienți noi lunar fără să cheltuiască pe ads - chiar dacă nu înțeleg nimic din marketing digital"
                  </p>
                  <p className="text-sm text-success mb-4">
                    Rezultat specific: 15-25 clienți noi/lună. Beneficiu clar: fără costuri de publicitate. Audiență precisă: proprietari afaceri locale. Obiecție adresată: "nu înțeleg marketing digital". Mecanim unic: "Sistemul Clientul pe Pilot Automat".
                  </p>
                  <div className="bg-white p-4 rounded border-l-4 border-success">
                    <p className="font-semibold mb-2">Exemplu 1: Email de vânzare</p>
                    <p className="text-sm mb-3">
                      <span className="font-semibold">Înainte:</span> "Bună, vreau să-ți prezint serviciile noastre de copywriting. Suntem o echipă cu experiență..."
                    </p>
                    <p className="text-sm">
                      <span className="font-semibold">După:</span> "Dacă ai pierdut vreodată o vânzare pentru că emailul tău a fost ignorat, următoarele 3 minute pot schimba asta pentru totdeauna..."
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
