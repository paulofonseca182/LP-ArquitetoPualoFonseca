import { ArrowUpRight, Globe, Instagram, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { INSTAGRAM_URL } from "@/data/site";
import styles from "./page.module.css";
import { InstagramAppLink } from "@/components/ui/InstagramAppLink";

export const metadata = {
  title: "Paulo Fonseca Arquitetura e Urbanismo",
  description: "Conheça o escritório e Paulo Fonseca. Projetos residenciais, comerciais e de interiores em Dores do Indaiá e região.",
  alternates: { canonical: "/bio" }
};

const links = [
  { title: "Fale com o arquiteto", label: "WhatsApp", href: createWhatsAppLink(), Icon: WhatsAppIcon, image: "/assets/images/bio-whatsapp-fachada-182.webp" },
  { title: "Conheça nosso trabalho", label: "Site e portfólio", href: "/", Icon: Globe, image: "/assets/images/hero-paulo-fonseca-02.webp" },
  { title: "Acompanhe o escritório", label: "Instagram", href: INSTAGRAM_URL, Icon: Instagram, image: "/assets/images/bio-instagram-piscina.webp" }
];
const address = "Rua Rio de Janeiro, 10, Centro, Dores do Indaiá - MG";
const mapsQuery = encodeURIComponent(address);

export default function BioPage() {
  return (
    <main id="conteudo" className={styles.page}>
      <div className={styles.content}>
        <header className={styles.intro}>
          <div className={styles.portrait}>
            <div className={styles.portraitCrop}>
              <img src="/assets/images/paulo-bio-perfil.webp" alt="Paulo Fonseca, responsável pelo escritório" width="320" height="320" fetchPriority="high" />
            </div>
          </div>
          <div className={styles.introText}>
          <div className={styles.brandHeading}>
          <img className={styles.brandLogo} src="/assets/images/marca-paulo-fonseca.png" alt="Símbolo do escritório Paulo Fonseca" width="100" height="60" />
          <h1>Paulo Fonseca<span>Arquitetura e Urbanismo</span></h1>
          </div>
          <p className={styles.lead}>Arquitetura com identidade</p>
          <p className={styles.specialties}>Residenciais · Comerciais · Interiores</p>
          </div>
        </header>

        <nav className={styles.links} aria-label="Links do escritório">
          {links.map(({ href, title, label, Icon, image }, index) => {
            const Link = label === "Instagram" ? InstagramAppLink : "a";
            return (
            <Link className={`${styles.link} ${index === 0 ? styles.primary : ""}`} href={href} key={label} target={href.startsWith("https") ? "_blank" : undefined} rel={href.startsWith("https") ? "noopener noreferrer" : undefined}>
              <img src={image} alt="" width="700" height="180" />
              <span className={styles.icon}><Icon aria-hidden="true" /></span>
              <span className={styles.linkText}><small>{label}</small><strong>{title}</strong></span>
              <ArrowUpRight className={styles.arrow} aria-hidden="true" />
            </Link>
            );
          })}
        </nav>

        <section id="escritorio" className={styles.section} aria-labelledby="escritorio-title">
          <p className={styles.eyebrow}>O escritório</p>
          <h2 id="escritorio-title">Arquitetura que cria experiências.</h2>
          <p>Desenvolvemos projetos residenciais, comerciais e de interiores em Dores do Indaiá e região. Cada trabalho nasce da compreensão das necessidades, da rotina e da identidade de quem irá viver ou trabalhar no espaço.</p>
          <p>Unimos estética, funcionalidade e planejamento para criar soluções personalizadas, bonitas e viáveis de executar. Da primeira conversa aos detalhes técnicos, conduzimos todo o processo com proximidade, organização e clareza, para que as decisões sejam tomadas com mais segurança antes do início da obra.</p>
        </section>

        <section id="paulo" className={styles.section} aria-labelledby="paulo-title">
          <p className={styles.eyebrow}>Quem está à frente</p>
          <h2 id="paulo-title">Prazer, sou Paulo Fonseca.</h2>
          <p>Sou arquiteto e urbanista, com mais de dez anos de experiência, e conduzo o escritório unindo sensibilidade, conhecimento técnico e planejamento. Acredito que a arquitetura começa muito antes do primeiro traço: nasce da escuta atenta e da compreensão da rotina, dos desejos e das prioridades de cada cliente.</p>
          <p>Meu trabalho é traduzir essa escuta em soluções que equilibrem identidade, beleza, conforto e funcionalidade. Em cada projeto, busco tornar o processo claro e bem conduzido, para que o cliente visualize as possibilidades, compreenda cada decisão e siga para a obra com confiança.</p>
        </section>

        <section id="localizacao" className={styles.section} aria-labelledby="localizacao-title">
          <p className={styles.eyebrow}>Onde estamos</p>
          <h2 id="localizacao-title">Dores do Indaiá e região.</h2>
          <address className={styles.address}><MapPin size={20} aria-hidden="true" /><span>Rua Rio de Janeiro, 10<br />Centro · Dores do Indaiá · MG</span></address>
          <iframe className={styles.map} title="Localização do escritório Paulo Fonseca" src={`https://maps.google.com/maps?q=${mapsQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          <a className={styles.directions} href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`} target="_blank" rel="noopener noreferrer">Abrir no Google Maps <ArrowUpRight size={16} aria-hidden="true" /></a>
        </section>
        <p className={styles.signature}>Paulo Fonseca <span>Arquitetura e Urbanismo</span></p>
      </div>
    </main>
  );
}
