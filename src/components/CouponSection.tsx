import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, ChevronRight, Copy } from 'lucide-react';
import { brandLinks } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { copyText, useCopiedFlag } from '../lib/clipboard';
import {
  MagaluSheet,
  ProtonSheet,
  SHEIN_CODE,
  SheinSheet,
  YESSTYLE_CODE,
  YesStyleSheet,
  type SheetName,
} from './CouponSheets';

interface Partner {
  name: string;
  description: string;
  couponCode: string;
  benefit: string;
  href: string;
  logo: string;
  // What screen readers call the code when it is not a regular coupon.
  codeNoun?: string;
  // Codes too long for one line in the stub wrap at this index.
  codeBreakAt?: number;
  // Opens an explanation sheet instead of going straight to the store.
  sheet?: SheetName;
  // Higher codes the store runs for a few days; they swap in and out in the browser, no deploy needed.
  limitedCodes?: LimitedCode[];
}

interface LimitedCode {
  couponCode: string;
  benefit: string;
  codeBreakAt?: number;
  // Same windows as the main site, with the -03:00 offset.
  startsAt: string;
  // Left out while the store hasn't said when it ends; remove the entry once it does.
  endsAt?: string;
}

const pageOpenedAt = Date.now();

function activeLimitedCode(partner: Partner) {
  return partner.limitedCodes?.find(
    (code) =>
      pageOpenedAt >= Date.parse(code.startsAt) &&
      (!code.endsAt || pageOpenedAt <= Date.parse(code.endsAt)),
  );
}

// '2026-11-08T23:59:59-03:00' -> '08/11'
const formatDayMonth = (isoDate: string) => `${isoDate.slice(8, 10)}/${isoDate.slice(5, 7)}`;

const limitedChipText = ({ endsAt }: LimitedCode) =>
  endsAt ? `Aumento até ${formatDayMonth(endsAt)}` : 'Tempo limitado';

const limitedLabelSuffix = ({ endsAt }: LimitedCode) =>
  endsAt ? ` até ${formatDayMonth(endsAt)}` : ', por tempo limitado';

const partners: Partner[] = [
  {
    name: 'Damie',
    description: 'Sofás e poltronas',
    couponCode: 'CECILIA12',
    benefit: '12% OFF',
    href: brandLinks.damie,
    logo: '/images/logo-damie.jpg',
  },
  {
    name: "Let's Eat It",
    description: 'Cozinha e mesa posta',
    couponCode: 'MAUAD',
    benefit: '5% OFF',
    href: brandLinks.letsEatIt,
    logo: '/images/logo-letseatit.png',
  },
  {
    name: 'Dolce Gusto',
    description: 'Cafeteiras e cápsulas',
    couponCode: 'CECI',
    benefit: '10% OFF',
    href: brandLinks.dolceGusto,
    logo: '/images/logo-dolcegusto.avif',
  },
  {
    name: 'YesStyle',
    description: 'Acumula com cupom',
    couponCode: YESSTYLE_CODE,
    codeNoun: 'Reward Code',
    benefit: 'até 5% OFF',
    href: brandLinks.yesStyle,
    logo: '/images/logo-yesstyle.jpg',
    sheet: 'yesstyle',
  },
  {
    name: 'Nestlé Nutre',
    description: 'Nutrição e vitaminas',
    couponCode: 'CECI',
    benefit: '10% OFF',
    href: brandLinks.nestleNutre,
    logo: '/images/logo-nestle-nutre.png',
  },
  {
    name: 'I Wanna Sleep',
    description: 'Sono e conforto',
    couponCode: 'CECIEMCASA',
    benefit: '10% OFF',
    href: brandLinks.iWannaSleep,
    logo: '/images/logo-i-wanna-sleep.avif',
  },
  {
    name: 'Insider',
    description: 'Camisetas e underwear',
    couponCode: 'EMCASACOMCECILIA',
    codeBreakAt: 9,
    benefit: '15% OFF',
    href: brandLinks.insider,
    logo: '/images/logo-insider.png',
  },
  {
    name: 'Cléa Store',
    description: 'Moda feminina',
    couponCode: 'CSEMCASACOMCECILIA',
    codeBreakAt: 8,
    benefit: '10% OFF',
    href: brandLinks.cleaStore,
    logo: '/images/logo-clea-store.png',
  },
  {
    // The discount reaches 10% but can be lower on some items: always "até".
    name: 'Probiótica',
    description: 'Colágeno e whey',
    couponCode: 'PRO10EMCASACOMCECILIA',
    codeBreakAt: 11,
    benefit: 'até 10% OFF',
    href: brandLinks.probiotica,
    logo: '/images/logo-probiotica.png',
  },
  {
    // Same rule as Probiótica: always "até 10%".
    name: 'Max Titanium',
    description: 'Whey e pré-treinos',
    couponCode: 'MAX10EMCASACOMCECILIA',
    codeBreakAt: 11,
    benefit: 'até 10% OFF',
    href: brandLinks.maxTitanium,
    logo: '/images/logo-max-titanium.png',
  },
  {
    name: 'Black Skull',
    description: 'Suplementos',
    couponCode: 'CECILIA10',
    benefit: '10% OFF',
    href: brandLinks.blackSkull,
    logo: '/images/logo-black-skull.png',
  },
  {
    name: 'Dr. Peanut',
    description: 'Pasta de amendoim',
    couponCode: 'DREMCASACOMCECILIA',
    codeBreakAt: 8,
    benefit: '10% OFF',
    href: brandLinks.drPeanut,
    logo: '/images/logo-dr-peanut.png',
  },
  {
    name: 'Mais Mu',
    description: 'Snacks proteicos',
    couponCode: 'MMEMCASACOMCECILIA',
    codeBreakAt: 8,
    benefit: '10% OFF',
    href: brandLinks.maisMu,
    logo: '/images/logo-mais-mu.png',
  },
  {
    name: 'Belive',
    description: 'Doces sem glúten',
    couponCode: 'MAUAD',
    benefit: '10% OFF',
    href: brandLinks.belive,
    logo: '/images/logo-belive.png',
  },
  {
    name: 'Skelt',
    description: 'Autobronzeador',
    couponCode: 'SKEMCASACOMCECILIA',
    codeBreakAt: 8,
    benefit: '10% OFF',
    href: brandLinks.skelt,
    logo: '/images/logo-skelt.png',
  },
  {
    name: 'Bagaggio',
    description: 'Malas e mochilas',
    couponCode: 'CECILIA10',
    benefit: '10% OFF',
    href: brandLinks.bagaggio,
    logo: '/images/logo-bagaggio.png',
  },
  {
    name: 'Toda Up',
    description: 'Moda íntima',
    couponCode: 'MAUAD',
    benefit: '10% OFF',
    href: brandLinks.todaUp,
    logo: '/images/logo-toda-up.png',
    limitedCodes: [
      {
        // Temporary increase, no end date given by the store: remove this entry when it ends.
        couponCode: 'MAUAD',
        benefit: '15% OFF',
        startsAt: '2026-12-15T18:00:00-03:00',
      },
    ],
  },
  {
    name: 'Petz',
    description: 'Pet shop',
    couponCode: 'EMCASA',
    benefit: '10% OFF',
    href: brandLinks.petz,
    logo: '/images/logo-petz.png',
  },
  {
    name: 'La Ganexa',
    description: 'Doces zero açúcar',
    couponCode: 'CECILIA',
    benefit: '10% OFF',
    href: brandLinks.laGanexa,
    logo: '/images/logo-la-ganexa.png',
  },
  {
    // The main site says "até 10%": its tests got 7%.
    name: 'Prohall',
    description: 'Cabelos',
    couponCode: 'CECILIAMC',
    benefit: 'até 10% OFF',
    href: brandLinks.prohall,
    logo: '/images/logo-prohall.png',
  },
  {
    name: 'Simple Organic',
    description: 'Skincare vegano',
    couponCode: 'S-EMCASACOMCECILIA',
    codeBreakAt: 8,
    benefit: '5% OFF',
    href: brandLinks.simpleOrganic,
    logo: '/images/logo-simple-organic.png',
    limitedCodes: [
      {
        // Temporary increase, no end date given by the store: remove this entry when it ends.
        couponCode: 'S-EMCASACOMCECILIA',
        codeBreakAt: 8,
        benefit: '15% OFF',
        startsAt: '2026-12-09T00:00:00-03:00',
      },
    ],
  },
  {
    name: 'HolyFoods',
    description: 'Sopas e risotos',
    couponCode: 'EMCASA',
    benefit: '15% OFF',
    href: brandLinks.holyFoods,
    logo: '/images/logo-holyfoods.png',
  },
  {
    name: 'BAW Clothing',
    description: 'Streetwear',
    couponCode: 'BAWEMCASACOMCECILIA',
    codeBreakAt: 9,
    benefit: '10% OFF',
    href: brandLinks.baw,
    logo: '/images/logo-baw.png',
  },
  {
    name: 'Ápice',
    description: 'Cabelos cacheados',
    couponCode: 'EMCASA',
    benefit: '15% OFF',
    href: brandLinks.apice,
    logo: '/images/logo-apice.png',
  },
  {
    name: 'Lescent',
    description: 'Perfumes brasileiros',
    couponCode: 'EMCASA',
    benefit: '15% OFF',
    href: brandLinks.lescent,
    logo: '/images/logo-lescent.png',
  },
  {
    name: 'GearUP',
    description: 'Menos ping nos jogos',
    couponCode: 'SONAR10',
    benefit: '10% OFF',
    href: brandLinks.gearUp,
    logo: '/images/logo-gearup.png',
  },
  {
    name: 'Principessa',
    description: 'Alfaiataria feminina',
    couponCode: 'CECIPSSA',
    benefit: '10% OFF',
    href: brandLinks.principessa,
    logo: '/images/logo-principessa.png',
  },
  {
    // Goes in the Reward code field at checkout and adds up with the store's own coupon: never called a coupon.
    name: 'JOLSE',
    description: 'Use no Reward code',
    couponCode: 'CECILIA',
    codeNoun: 'Reward Code',
    benefit: '5% OFF',
    href: brandLinks.jolse,
    logo: '/images/logo-jolse.png',
  },
  {
    // The code only works on the Gallant appliances the store picked.
    name: 'WebContinental',
    description: 'Eletros Gallant',
    couponCode: 'EMCASA',
    benefit: 'R$ 30 OFF',
    href: brandLinks.webContinental,
    logo: '/images/logo-webcontinental.png',
  },
  {
    name: 'Kokeshi',
    description: 'Skincare japonês',
    couponCode: 'CECILIAM',
    benefit: '10% OFF',
    href: brandLinks.kokeshi,
    logo: '/images/logo-kokeshi.png',
  },
  {
    name: 'Gummy',
    description: 'Suplementos em goma',
    couponCode: 'GUMMYEMCASACOMCECILIA',
    codeBreakAt: 10,
    benefit: '10% OFF',
    href: brandLinks.gummy,
    logo: '/images/logo-gummy.png',
  },
  {
    name: 'Blumi',
    description: 'Leggings e moda praia',
    couponCode: 'MAUAD',
    benefit: '20% OFF',
    href: brandLinks.blumi,
    logo: '/images/logo-blumi.png',
  },
  {
    name: 'Philips Walita',
    description: 'Airfryers e cafeteiras',
    couponCode: 'WLEMCASACOMCECILIA',
    codeBreakAt: 8,
    benefit: '12% OFF',
    href: brandLinks.walita,
    logo: '/images/logo-walita.png',
  },
  {
    name: "L'Amazonie",
    description: 'Skincare',
    couponCode: 'CECILIA',
    benefit: '12% OFF',
    href: brandLinks.lamazonie,
    logo: '/images/logo-lamazonie.png',
  },
  {
    name: 'Rituária',
    description: 'Suplementos',
    couponCode: 'EMCASA',
    benefit: '15% OFF',
    href: brandLinks.rituaria,
    logo: '/images/logo-rituaria.png',
  },
  {
    name: 'Adaptogen',
    description: 'Whey e creatina',
    couponCode: 'CECILIA',
    benefit: '10% OFF',
    href: brandLinks.adaptogen,
    logo: '/images/logo-adaptogen.png',
  },
  {
    name: "Barbour's Beauty",
    description: 'Body splash',
    couponCode: 'CECILIALINHARES',
    codeBreakAt: 7,
    benefit: '10% OFF',
    href: brandLinks.barbours,
    logo: '/images/logo-barbours.png',
  },
  {
    name: 'BOLD Snacks',
    description: 'Barras de proteína',
    couponCode: 'CECILIA15',
    benefit: '15% OFF',
    href: brandLinks.bold,
    logo: '/images/logo-bold.png',
  },
  {
    name: 'Pink Cheeks',
    description: 'Protetor solar',
    couponCode: 'PNK-EMCASACOMCECILIA',
    codeBreakAt: 10,
    benefit: '15% OFF',
    href: brandLinks.pinkCheeks,
    logo: '/images/logo-pinkcheeks.png',
  },
  {
    name: 'Gocase',
    description: 'Capinhas e garrafas',
    couponCode: 'CECILIAA',
    benefit: '10% OFF',
    href: brandLinks.gocase,
    logo: '/images/logo-gocase.png',
  },
  {
    name: 'Cola e Decora',
    description: 'Decoração infantil',
    couponCode: 'EMCASACOMCECILIA',
    codeBreakAt: 9,
    benefit: '10% OFF',
    href: brandLinks.colaEDecora,
    logo: '/images/logo-colaedecora.png',
  },
  {
    name: 'Denavita',
    description: 'Vitaminas',
    couponCode: 'EMCASA',
    benefit: '10% OFF',
    href: brandLinks.denavita,
    logo: '/images/logo-denavita.png',
  },
  {
    // 24% only on larger orders; smaller carts get less, so always "até".
    name: 'BioBio',
    description: 'Protetor solar',
    couponCode: 'EMCASABIOBIO',
    codeBreakAt: 6,
    benefit: 'até 24% OFF',
    href: brandLinks.bioBio,
    logo: '/images/logo-biobio.png',
  },
  {
    name: 'Océane',
    description: 'Maquiagem e skincare',
    couponCode: 'EMCASA',
    benefit: '10% OFF',
    href: brandLinks.oceane,
    logo: '/images/logo-oceane.png',
  },
  {
    // Not every brand on the site takes the voucher: always "até".
    name: 'ZZ Mall',
    description: 'Arezzo, Schutz e Vans',
    couponCode: 'ZZCUPOM43177',
    codeBreakAt: 7,
    benefit: 'até 15% OFF',
    href: brandLinks.zzMall,
    logo: '/images/logo-zz-mall.png',
  },
  {
    name: 'Arm Fitness',
    description: 'Moda fitness',
    couponCode: 'EMCASARM',
    benefit: '5% OFF',
    href: brandLinks.armFitness,
    logo: '/images/logo-arm-fitness.png',
  },
  {
    name: 'Cicatribem',
    description: 'Manchas e estrias',
    couponCode: 'EMCASACOMCECILIA',
    codeBreakAt: 9,
    benefit: '10% OFF',
    href: brandLinks.cicatribem,
    logo: '/images/logo-cicatribem.png',
  },
  {
    name: 'SHEIN',
    description: 'Moda, beleza e casa',
    couponCode: SHEIN_CODE,
    codeNoun: 'código de indicação',
    benefit: 'Promo exclusiva',
    href: brandLinks.shein,
    logo: '/images/logo-shein.png',
    sheet: 'shein',
  },
];

// Damie and Insider stay on top; the rest is A-Z, so a new partner needs no placement decision.
const TOP_PARTNERS = ['Damie', 'Insider'];

const topRank = (partner: Partner) => {
  const index = TOP_PARTNERS.indexOf(partner.name);
  return index === -1 ? TOP_PARTNERS.length : index;
};

const orderedPartners = [...partners].sort(
  (a, b) => topRank(a) - topRank(b) || a.name.localeCompare(b.name, 'pt-BR'),
);

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function tugStub(stub: HTMLElement | null) {
  if (!stub || prefersReducedMotion()) return;
  stub.animate(
    [
      { transform: 'translateY(0) rotate(0)' },
      { transform: 'translateY(4px) rotate(0.8deg)' },
      { transform: 'translateY(0) rotate(0)' },
    ],
    { duration: 280, easing: 'cubic-bezier(0.3, 0.7, 0.4, 1.4)' },
  );
}

function CouponTicket({
  partner,
  onOpenSheet,
}: {
  partner: Partner;
  onOpenSheet: (sheet: SheetName) => void;
}) {
  const stubRef = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useCopiedFlag();
  const limited = activeLimitedCode(partner);
  const { couponCode, benefit, codeBreakAt } = limited ?? partner;
  const { codeNoun = 'cupom' } = partner;

  const handleCopy = async () => {
    await copyText(couponCode);
    setCopied(true);
    tugStub(stubRef.current);
    trackEvent('copy_coupon', { coupon_code: couponCode, partner: partner.name });
  };

  const handleStoreClick = (event: React.MouseEvent) => {
    if (partner.sheet) {
      event.preventDefault();
      onOpenSheet(partner.sheet);
      return;
    }
    trackEvent('click_coupon_store', { partner: partner.name, link_url: partner.href });
  };

  return (
    <article className="ticket coupon-card">
      <a
        href={partner.href}
        target="_blank"
        rel="noopener noreferrer"
        className="ticket-store"
        onClick={handleStoreClick}
      >
        <span className="ticket-logo">
          <img src={partner.logo} alt="" />
        </span>
        <span className="ticket-info">
          <span className="ticket-name">
            {partner.name}
            <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
          </span>
          {limited ? (
            <span className="ticket-chip">{limitedChipText(limited)}</span>
          ) : (
            <span className="ticket-description">{partner.description}</span>
          )}
        </span>
      </a>

      <button
        ref={stubRef}
        type="button"
        className={`ticket-stub ${copied ? 'is-copied' : ''}`}
        onClick={handleCopy}
        aria-label={`Copiar ${codeNoun} ${couponCode} da ${partner.name}, ${benefit}${
          limited ? limitedLabelSuffix(limited) : ''
        }`}
      >
        <span className="ticket-benefit">{benefit}</span>
        <span className={`ticket-code ${codeBreakAt ? 'ticket-code--long' : ''}`}>
          {codeBreakAt ? (
            <span>
              {couponCode.slice(0, codeBreakAt)}
              <wbr />
              {couponCode.slice(codeBreakAt)}
            </span>
          ) : (
            couponCode
          )}
          <Copy size={13} strokeWidth={2.2} aria-hidden="true" />
        </span>
        {copied && (
          <span className="ticket-stamp" aria-hidden="true">
            Copiado
          </span>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? `${couponCode} copiado` : ''}
      </span>
    </article>
  );
}

function MagaluTicket({ onOpen }: { onOpen: () => void }) {
  return (
    <article className="ticket coupon-card">
      <a
        href={brandLinks.magalu}
        target="_blank"
        rel="noopener noreferrer"
        className="ticket-store"
        onClick={() => trackEvent('click_magalu_store', { link_url: brandLinks.magalu })}
      >
        <span className="ticket-logo ticket-logo--magalu">
          <img src="/images/logo-magalu.webp" alt="" />
        </span>
        <span className="ticket-info">
          <span className="ticket-name">
            MAGALU
            <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span className="ticket-description">Meus cupons exclusivos</span>
        </span>
      </a>

      <button
        type="button"
        className="ticket-stub"
        onClick={onOpen}
        aria-label="Ver os 10 cupons da Magalu, de R$ 10 a R$ 100 de desconto"
      >
        <span className="ticket-benefit">10 cupons</span>
        <span className="ticket-code">
          até R$ 100
          <ChevronRight size={15} strokeWidth={2.4} aria-hidden="true" />
        </span>
      </button>
    </article>
  );
}

interface Referral {
  name: string;
  description: string;
  benefit: string;
  action: string;
  href: string;
  logo: string;
  label: string;
}

// Proton has one affiliate link per product and no code: the whole ticket opens the sheet that lists them.
function ProtonTicket({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      className="ticket coupon-card"
      onClick={onOpen}
      aria-label="Proton: ver os links de VPN, Mail, Pass, Drive e Lumo, com até 80% OFF"
    >
      <span className="ticket-store">
        <span className="ticket-logo">
          <img src="/images/logo-proton.png" alt="" />
        </span>
        <span className="ticket-info">
          <span className="ticket-name">Proton</span>
          <span className="ticket-description">VPN, e-mail e senhas</span>
        </span>
      </span>
      <span className="ticket-stub">
        <span className="ticket-benefit">até 80% OFF</span>
        <span className="ticket-code">
          Ver links
          <ChevronRight size={15} strokeWidth={2.4} aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}

// Affiliate links with no code of ours: the whole ticket is one link and never says "cupom".
const referrals: Referral[] = [
  {
    // Referral program: R$ 100 for a first-time subscriber who orders through the link.
    name: 'Starlink',
    description: 'Internet via satélite',
    benefit: 'Cliente novo',
    action: 'R$ 100',
    href: brandLinks.starlink,
    logo: '/images/logo-starlink.png',
    label: 'Starlink: link de indicação, quem assina pela primeira vez ganha R$ 100',
  },
  {
    // The store dropped SONAR20 as a typed code; the link still applies the 20% to new plans of 12 months or more.
    name: 'Hostinger',
    description: 'Sites e hospedagem',
    benefit: '20% OFF',
    action: 'Ver planos',
    href: brandLinks.hostinger,
    logo: '/images/logo-hostinger.png',
    label: 'Hostinger: link de indicação, 20% OFF em plano novo de 12 meses ou mais',
  },
  {
    name: 'Lejour',
    description: 'Lista de casamento',
    benefit: 'Lista grátis',
    action: 'Criar',
    href: brandLinks.lejour,
    logo: '/images/logo-lejour.png',
    label: 'Lejour: criar o site do casamento e a lista de presentes, com plano grátis',
  },
];

function ReferralTicket({ referral }: { referral: Referral }) {
  return (
    <a
      href={referral.href}
      target="_blank"
      rel="noopener noreferrer"
      className="ticket coupon-card"
      aria-label={referral.label}
      onClick={() =>
        trackEvent('click_referral_link', { partner: referral.name, link_url: referral.href })
      }
    >
      <span className="ticket-store">
        <span className="ticket-logo">
          <img src={referral.logo} alt="" />
        </span>
        <span className="ticket-info">
          <span className="ticket-name">{referral.name}</span>
          <span className="ticket-description">{referral.description}</span>
        </span>
      </span>
      <span className="ticket-stub">
        <span className="ticket-benefit">{referral.benefit}</span>
        <span className="ticket-code">
          {referral.action}
          <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden="true" />
        </span>
      </span>
    </a>
  );
}

export default function CouponSection() {
  const listRef = useRef<HTMLDivElement>(null);
  const [openSheet, setOpenSheet] = useState<SheetName | null>(null);
  const closeSheet = () => setOpenSheet(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ delay: 0.2 })
        .from('.ticket', {
          clipPath: 'inset(0% 0% 100% 0%)',
          y: -10,
          duration: 0.45,
          ease: 'power2.out',
          stagger: 0.07,
          clearProps: 'clipPath',
        })
        .from(
          '.ticket-stub',
          {
            clipPath: 'inset(0% 0% 0% 100%)',
            duration: 0.3,
            ease: 'power2.out',
            stagger: 0.07,
            clearProps: 'clipPath',
          },
          0.3,
        );
    }, listRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="coupons" aria-labelledby="cupons-title">
      <div className="coupons-heading">
        <h2 id="cupons-title">Meus cupons</h2>
        <p className="hand-note">toque pra copiar</p>
      </div>

      <div ref={listRef} className="ticket-list">
        {orderedPartners.map((partner) => (
          <CouponTicket key={partner.name} partner={partner} onOpenSheet={setOpenSheet} />
        ))}
        <ProtonTicket onOpen={() => setOpenSheet('proton')} />
        {referrals.map((referral) => (
          <ReferralTicket key={referral.name} referral={referral} />
        ))}
        <MagaluTicket onOpen={() => setOpenSheet('magalu')} />
      </div>

      <MagaluSheet isOpen={openSheet === 'magalu'} onClose={closeSheet} />
      <ProtonSheet isOpen={openSheet === 'proton'} onClose={closeSheet} />
      <YesStyleSheet isOpen={openSheet === 'yesstyle'} onClose={closeSheet} />
      <SheinSheet isOpen={openSheet === 'shein'} onClose={closeSheet} />
    </section>
  );
}
