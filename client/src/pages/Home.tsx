import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, TrendingUp, Edit3, Lightbulb, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Ce este Breakthrough Copy GPT */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Ce este Breakthrough Copy GPT?
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Breakthrough Copy GPT este un partener de brainstorming și scris publicitar creat special pentru oamenii care vor să vândă mai mult, mai convingător și mai natural. Această componentă a ecosistemului Hello Business transformă produsele obișnuite în oferte irezistibile prin copy profund și persuasiv.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card className="border-2 hover:border-primary transition-colors">
                <CardHeader>
                  <Target className="w-12 h-12 text-primary mb-4" />
                  <CardTitle>Titluri & hook-uri</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Creează titluri care prind instant și hook-uri memorabile care determină acțiune.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-secondary transition-colors">
                <CardHeader>
                  <TrendingUp className="w-12 h-12 text-secondary mb-4" />
                  <CardTitle>Copy adaptat</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Personalizează mesajele în funcție de nivelul exact de conștientizare al pieței.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-accent transition-colors">
                <CardHeader>
                  <Edit3 className="w-12 h-12 text-accent mb-4" />
                  <CardTitle>Diferențiere</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Identifică și evidențiază elementul unic care te diferențiază de competiție.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Fundamentele din Breakthrough Advertising */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
                Fundamentele din "Breakthrough Advertising"
              </h2>
              <p className="text-lg text-muted-foreground text-center mb-12">
                Breakthrough Copy GPT se bazează pe principiile revoluționare stabilite de Eugene Schwartz în cartea sa "Breakthrough Advertising", considerată biblia copywriting-ului persuasiv.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <Card className="bg-card">
                  <CardHeader>
                    <Lightbulb className="w-10 h-10 text-primary mb-3" />
                    <CardTitle className="text-2xl">Principiul mass desire</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                      Nu vinzi un produs, ci satisfaci o dorință preexistentă masivă din piață.
                    </p>
                    <blockquote className="border-l-4 border-primary pl-4 italic text-foreground/80">
                      "Scopul copy-ului nu este să creeze dorința pentru produsul tău, ci să canalizeze și să concentreze dorințele existente asupra unei soluții specifice: produsul tău."
                    </blockquote>
                  </CardContent>
                </Card>

                <Card className="bg-card">
                  <CardHeader>
                    <Users className="w-10 h-10 text-secondary mb-3" />
                    <CardTitle className="text-2xl">Psihologia dorinței</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                      Oamenii nu cumpără produse, ci transformarea pe care o obțin prin acestea.
                    </p>
                    <blockquote className="border-l-4 border-secondary pl-4 italic text-foreground/80">
                      "Nu convingi clientul să cumpere, ci îi dai un motiv profund să-și urmeze dorința - cu produsul tău ca soluție logică."
                    </blockquote>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Niveluri de Conștientizare */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
                Niveluri de conștientizare a pieței
              </h2>
              <p className="text-lg text-muted-foreground text-center mb-12">
                Unul dintre cele mai valoroase concepte din "Breakthrough Advertising" este înțelegerea nivelurilor de conștientizare a pieței și adaptarea copy-ului pentru fiecare.
              </p>

              <div className="space-y-6">
                <Card className="bg-primary/5 border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-xl">Nivelul 1: clientul foarte conștient</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                      Cunoaște produsul tău, dorește-l și trebuie doar să știe "oferta".
                    </p>
                    <div>
                      <h4 className="font-semibold mb-2">Strategie de copy:</h4>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        <li>Fii direct și clar cu oferta</li>
                        <li>Focusează-te pe preț, garanții și detalii</li>
                        <li>Folosește call-to-action puternic</li>
                      </ul>
                    </div>
                    <div className="bg-background p-4 rounded-lg border">
                      <p className="font-semibold mb-1">Exemplu de headline:</p>
                      <p className="italic">"Ultimele 7 locuri la Programul 'Breakthrough Copy' - Înscriere până vineri cu 30% reducere"</p>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="bg-card">
                    <CardHeader>
                      <CardTitle className="text-lg">Nivelul 2: conștient de problemă</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Știe că are o problemă, dar nu cunoaște soluția ta.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-card">
                    <CardHeader>
                      <CardTitle className="text-lg">Nivelul 3: conștient de soluție</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Știe ce tip de soluție există, dar nu te cunoaște pe tine.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-card">
                    <CardHeader>
                      <CardTitle className="text-lg">Nivelul 4: conștient de produs</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Știe de produsul tău, dar nu este convins să cumpere.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-card">
                    <CardHeader>
                      <CardTitle className="text-lg">Nivelul 5: complet inconștient</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Nu știe că are o problemă sau o nevoie.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Crearea Titlurilor și Hook-urilor */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
                Crearea titlurilor și hook-urilor captivante
              </h2>
              <p className="text-lg text-muted-foreground text-center mb-12">
                Breakthrough Copy GPT transformă idei obișnuite în titluri și hook-uri care opresc scrollul, captează atenția și provoacă acțiune imediată.
              </p>

              <div className="mb-12">
                <h3 className="text-2xl font-bold mb-6 text-center">Procesul în 4 pași:</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold mb-2">1</div>
                      <CardTitle>Identificarea dorinței principale</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        Descoperă dorința profundă care motivează audiența ta (nu feature-ul produsului, ci beneficiul transformațional).
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center font-bold mb-2">2</div>
                      <CardTitle>Crearea tensiunii</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        Evidențiază discrepanța dintre situația actuală și cea dorită pentru a crea tensiune cognitivă ce necesită rezolvare.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-bold mb-2">3</div>
                      <CardTitle>Formularea promisiunii</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        Oferă o promisiune clară, specifică și credibilă care adresează direct dorința principală.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="w-10 h-10 rounded-full bg-success text-white flex items-center justify-center font-bold mb-2">4</div>
                      <CardTitle>Intensificarea prin specificitate</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        Adaugă detalii specifice (cifre, termene, rezultate concrete) care întăresc credibilitatea și urgența.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="bg-card p-8 rounded-xl border-2">
                <h3 className="text-2xl font-bold mb-6 text-center">Exemple de transformare a titlurilor</h3>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-destructive/10 p-4 rounded-lg border border-destructive/30">
                      <p className="font-semibold text-destructive mb-2">Înainte:</p>
                      <p className="text-muted-foreground">"Curs de copywriting pentru antreprenori"</p>
                    </div>
                    <div className="bg-success/10 p-4 rounded-lg border border-success/30">
                      <p className="font-semibold text-success mb-2">După:</p>
                      <p className="text-foreground">"Sistemul de 7 zile care transformă textele tale în mașini de vânzare - chiar dacă nu ai talent la scris"</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-destructive/10 p-4 rounded-lg border border-destructive/30">
                      <p className="font-semibold text-destructive mb-2">Înainte:</p>
                      <p className="text-muted-foreground">"Webinar despre atragerea clienților"</p>
                    </div>
                    <div className="bg-success/10 p-4 rounded-lg border border-success/30">
                      <p className="font-semibold text-success mb-2">După:</p>
                      <p className="text-foreground">"Descoperă formula 'Clientul magnetic': cum să atragi 3 clienți noi în următoarele 7 zile fără să investești în ads"</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Metodologii de Diferențiere */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
                Metodologii de diferențiere
              </h2>
              <p className="text-lg text-muted-foreground text-center mb-12">
                Breakthrough Copy GPT identifică și evidențiază elementele unice care diferențiază oferta ta pe o piață aglomerată.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Tehnica "Domeniul proprietar"</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-muted-foreground">
                      Crearea unei categorii noi în care ești singurul jucător, în loc să concurezi într-o nișă existentă.
                    </p>
                    <div className="bg-muted/50 p-3 rounded">
                      <p className="text-sm font-semibold mb-1">Exemplu:</p>
                      <p className="text-sm">De la "Consultant de marketing" la "Specialist în conversia clienților sceptici"</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Tehnica "Mecanismul unic"</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-muted-foreground">
                      Evidențierea unui proces sau metodologie proprietară care produce rezultate.
                    </p>
                    <div className="bg-muted/50 p-3 rounded">
                      <p className="text-sm font-semibold mb-1">Exemplu:</p>
                      <p className="text-sm">De la "Program de slăbire" la "Sistemul Metabolic Reset™ în 3 faze"</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Tehnica "Clientul specific"</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-muted-foreground">
                      Poziționare bazată pe segmentul specific de clienți deserviți, ignorat de competiție.
                    </p>
                    <div className="bg-muted/50 p-3 rounded">
                      <p className="text-sm font-semibold mb-1">Exemplu:</p>
                      <p className="text-sm">De la "Coach de business" la "Coach de scaling pentru fondatori tehnici"</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Tehnica "Redefinirea problemei"</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-muted-foreground">
                      Schimbarea perspectivei asupra problemei pentru a evidenția o soluție superioară.
                    </p>
                    <div className="bg-muted/50 p-3 rounded">
                      <p className="text-sm font-semibold mb-1">Exemplu:</p>
                      <p className="text-sm">De la "Soluție pentru productivitate" la "Sistem de eliminare a epuizării cognitive"</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Transformarea Produselor în Oferte */}
        <section className="py-16 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
          <div className="container">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
                Transformarea produselor în oferte irezistibile
              </h2>
              <p className="text-lg text-muted-foreground text-center mb-12">
                Breakthrough Copy GPT transformă produse obișnuite în oferte pe care clienții simt că nu le pot refuza prin tehnici avansate de structurare a ofertei.
              </p>

              <div className="mb-12">
                <h3 className="text-2xl font-bold mb-6 text-center">Formula S.I.N. (superioară, irezistibilă, de nerefuzat)</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="bg-card">
                    <CardHeader>
                      <Zap className="w-10 h-10 text-primary mb-3" />
                      <CardTitle>Superioară</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-3">
                        Demonstrează de ce oferta ta este net superioară alternativelor existente.
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                        <li>Compară cu alternative</li>
                        <li>Evidențiază avantaje unice</li>
                        <li>Cuantifică diferența</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-card">
                    <CardHeader>
                      <Zap className="w-10 h-10 text-secondary mb-3" />
                      <CardTitle>Irezistibilă</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-3">
                        Adaugă elemente care creează dorință intensă și rezonanță emoțională.
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                        <li>Bonusuri strategice</li>
                        <li>Garanții puternice</li>
                        <li>Social proof credibil</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-card">
                    <CardHeader>
                      <Zap className="w-10 h-10 text-accent mb-3" />
                      <CardTitle>De nerefuzat</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-3">
                        Elimină complet riscul și adaugă urgență legitimă pentru acțiune imediată.
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                        <li>Inversiune de risc</li>
                        <li>Scarcitate autentică</li>
                        <li>Consecințe ale amânării</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="bg-card p-8 rounded-xl border-2">
                <h3 className="text-2xl font-bold mb-6 text-center">Exemplu de transformare a ofertei</h3>
                <div className="space-y-6">
                  <div className="bg-destructive/10 p-6 rounded-lg border border-destructive/30">
                    <p className="font-semibold text-destructive mb-3">Înainte:</p>
                    <p className="text-muted-foreground">
                      "Program online de 8 săptămâni care te învață copywriting. Include 8 module video, workbook-uri și acces la un grup privat. Preț: 997€."
                    </p>
                  </div>

                  <div className="bg-success/10 p-6 rounded-lg border border-success/30">
                    <p className="font-semibold text-success mb-3">După:</p>
                    <div className="space-y-3">
                      <h4 className="text-xl font-bold text-foreground">Copy Breakthrough System — transformă-ți textele în vânzări în 8 săptămâni sau mai puțin</h4>
                      <ul className="space-y-2 text-foreground">
                        <li>• 8 module video cu tehnici dovedite (valoare 1,200€)</li>
                        <li>• 12 șabloane "Copy & Paste" pentru orice situație (valoare 497€)</li>
                        <li>• Evaluare personalizată a copy-ului tău (valoare 300€)</li>
                        <li>• Acces pe viață la comunitatea "Copy Insiders" (valoare 600€/an)</li>
                        <li>• <strong>BONUS LIMITAT:</strong> 2 sesiuni de Copy Critique Live (valoare 400€)</li>
                      </ul>
                      <p className="font-bold text-lg">Valoare totală: 2,997€</p>
                      <p className="font-bold text-xl text-primary">Preț special: 997€ sau 3 rate de 367€</p>
                      <div className="bg-background p-4 rounded">
                        <p className="font-semibold mb-2">Garanție "Rezultate-sau-banii-înapoi":</p>
                        <p className="text-sm">Dacă în 30 de zile nu îți îmbunătățești vizibil copy-ul, primești 100% din investiție înapoi, plus păstrezi toate materialele.</p>
                      </div>
                      <p className="text-sm italic">NOTĂ: doar 15 locuri disponibile în această promoție. Înscrierile se închid pe 15 martie sau când se completează locurile.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Integrarea cu Ecosistemul Hello Business */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
                Integrarea cu ecosistemul Hello Business
              </h2>
              <p className="text-lg text-muted-foreground text-center mb-12">
                Breakthrough Copy GPT se integrează perfect cu celelalte componente ale ecosistemului Hello Business pentru a crea strategii de comunicare și vânzare complet personalizate.
              </p>

              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <Card className="bg-primary/5 border-primary/30">
                  <CardHeader>
                    <CardTitle className="text-lg">Integrare cu My Hero 2.3</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Folosește profilurile de personalitate generate de My Hero 2.3 pentru a adapta copy-ul exact la trăsăturile și motivațiile clientului ideal.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-secondary/5 border-secondary/30">
                  <CardHeader>
                    <CardTitle className="text-lg">Integrare cu Market&Funnels</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Crează copy perfect adaptat pentru fiecare etapă a funnel-ului, bazat pe nivelul de conștientizare al pieței identificat de Market&Funnels.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-accent/5 border-accent/30">
                  <CardHeader>
                    <CardTitle className="text-lg">Integrare cu FT Behavior</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Incorporează principiile economiei comportamentale și bias-urile cognitive identificate de FT Behavior pentru copy persuasiv la nivel inconștient.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-card p-8 rounded-xl border-2">
                <h3 className="text-xl font-bold mb-6">Exemplu de copy personalizat pe profil HEXACO</h3>
                <div className="space-y-4">
                  <div className="bg-muted/30 p-4 rounded-lg">
                    <p className="font-semibold mb-2">Pentru profil cu conștiinciozitate ridicată:</p>
                    <p className="text-muted-foreground italic">
                      "Implementează metodologia dovedită în 7 pași pentru copy bazat pe date - învață sistemul complet, testat și documentat, care a generat o creștere medie de 43% în rata de conversie pentru 27 de business-uri."
                    </p>
                  </div>
                  <div className="bg-muted/30 p-4 rounded-lg">
                    <p className="font-semibold mb-2">Pentru profil cu deschidere la experiență ridicată:</p>
                    <p className="text-muted-foreground italic">
                      "Descoperă abordarea revoluționară care reinventează regulile copy-ului - explorează tehnici inovatoare care combină psihologia profundă cu neuroștiința pentru a crea mesaje care rezonează la nivel subcognicient."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* De la Mediocru la Memorabil */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
                De la mediocru la memorabil
              </h2>
              <p className="text-lg text-muted-foreground text-center mb-12">
                Vezi cum Breakthrough Copy GPT transformă copy-ul obișnuit în mesaje persuasive care captează atenția și declanșează acțiunea.
              </p>

              <div className="space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Exemplu 1: reclamă Facebook</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-destructive/10 p-4 rounded-lg border border-destructive/30">
                      <p className="font-semibold text-destructive mb-2">Înainte:</p>
                      <p className="text-muted-foreground">
                        "Am lansat un nou program de coaching pentru antreprenori. Include consultanță pentru business și strategie de marketing. Contactează-mă pentru detalii."
                      </p>
                    </div>
                    <div className="bg-success/10 p-4 rounded-lg border border-success/30">
                      <p className="font-semibold text-success mb-2">După:</p>
                      <p className="text-foreground">
                        "DOAR PENTRU ANTREPRENORI BLOCAȚI LA 10K€/LUNĂ: descoperă 'Sistemul 30-60-90' care a ajutat 17 business-uri să treacă pragul de 25K€/lună în mai puțin de un trimestru - FĂRĂ să lucreze mai mult sau să angajeze o echipă nouă.
                      </p>
                      <p className="text-foreground mt-2">
                        Ghidul meu GRATUIT 'Scaling Blueprint' îți arată exact ce trebuie să faci în primele 72 de ore pentru a debloca creșterea. Disponibil ACUM pentru doar 7 zile sau primii 50 de antreprenori. [LINK]"
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Exemplu 2: email de vânzare</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-destructive/10 p-4 rounded-lg border border-destructive/30">
                      <p className="font-semibold text-destructive mb-2">Înainte:</p>
                      <p className="text-muted-foreground">
                        "Salut! Îți scriu pentru a-ți spune despre cursul nostru de nutriție. Are 10 module și te învață cum să mănânci sănătos. Costă 500 de lei și începe luna viitoare. Sper să te înscrii!"
                      </p>
                    </div>
                    <div className="bg-success/10 p-4 rounded-lg border border-success/30">
                      <p className="font-semibold text-success mb-2">După:</p>
                      <div className="text-foreground space-y-3">
                        <p className="font-bold">Subiect: [Nume], ai observat și tu asta când încerci să slăbești?</p>
                        <p>Dragă [Nume],</p>
                        <p>Ieri am primit un mesaj care m-a lăsat fără cuvinte:</p>
                        <p className="italic">"Am încercat 7 diete în ultimii 3 ani. Am pierdut 42 kg în total... și am pus la loc 49 kg. Mă simt ca într-un carusel din care nu pot coborî."</p>
                        <p>Recunoști acest sentiment? Acel ciclu frustrant de speranță → efort → rezultate → dezamăgire → abandon → vinovăție → iar speranță...</p>
                        <p>Nu este vina ta. Și iată de ce:</p>
                        <p>Aproape toate abordările nutriționale se concentrează pe CE mănânci, ignorând complet DE CE mănânci.</p>
                        <p>De aceea am creat Nutriția Intuitivă 2.0 — singurul sistem care abordează relația ta cu mâncarea la nivel neurologic, nu doar prin liste de alimente permise și interzise.</p>
                        <p>Rezultatul? Participanții noștri nu doar că pierd greutate (în medie 0.5-1kg pe săptămână), dar pentru prima dată în viața lor, nu se mai gândesc obsesiv la mâncare.</p>
                        <p>Dacă vrei să vezi exact cum funcționează, am pregătit o analiză personalizată gratuită a tiparelor tale alimentare.</p>
                        <p className="font-semibold">→ Rezervă acum analiza ta gratuită (doar 7 locuri disponibile săptămâna aceasta)</p>
                        <p>Cu încredere în tine,<br />[Semnătură]</p>
                        <p className="text-sm italic">P.S. După ce primești analiza, vei avea opțiunea să te înscrii în programul complet cu 50% reducere doar în următoarele 48 de ore. Dar analiza este complet gratuită și fără obligații.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Final Section */}
        <section className="py-16 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Breakthrough Copy GPT
              </h2>
              <p className="text-xl text-muted-foreground mb-4">
                Transformă produsele obișnuite în oferte irezistibile prin copy persuasiv și psihologie avansată.
              </p>
              <p className="text-lg text-muted-foreground">
                O componentă esențială a ecosistemului Hello Business.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
