export interface BrandLinks {
  contactEmail: string;
  contactMailto: string;
  mediaKit: string;
  whatsappGroup: string;
  instagram: string;
  youtube: string;
  tiktok: string;
  facebook: string;
  kwai: string;
  x: string;
  dicas: string;
  site: string;
  recipes: string;
  damie: string;
  damieReviews: string;
  dolceGusto: string;
  yesStyle: string;
  nestleNutre: string;
  iWannaSleep: string;
  letsEatIt: string;
  insider: string;
  cleaStore: string;
  shein: string;
  probiotica: string;
  maxTitanium: string;
  blackSkull: string;
  drPeanut: string;
  maisMu: string;
  belive: string;
  skelt: string;
  bagaggio: string;
  todaUp: string;
  simpleOrganic: string;
  holyFoods: string;
  hostinger: string;
  petz: string;
  laGanexa: string;
  prohall: string;
  baw: string;
  gearUp: string;
  principessa: string;
  jolse: string;
  webContinental: string;
  kokeshi: string;
  apice: string;
  lescent: string;
  gummy: string;
  walita: string;
  lamazonie: string;
  rituaria: string;
  adaptogen: string;
  barbours: string;
  bold: string;
  proton: string;
  zzMall: string;
  armFitness: string;
  blumi: string;
  cicatribem: string;
  pinkCheeks: string;
  gocase: string;
  colaEDecora: string;
  denavita: string;
  bioBio: string;
  oceane: string;
  starlink: string;
  protonMail: string;
  protonPass: string;
  protonDrive: string;
  protonLumo: string;
  lejour: string;
  magalu: string;
  airFryerEbook: string;
}

export interface Offer {
  id: string;
  title: string;
  originalPrice: number;
  discountPrice: number;
  discount: number;
  store: string;
  url: string;
  image?: string;
}

export const brandLinks: BrandLinks = {
  contactEmail: 'contato@emcasacomcecilia.com',
  contactMailto: 'mailto:contato@emcasacomcecilia.com',
  mediaKit: 'https://mk.emcasacomcecilia.com',
  whatsappGroup: 'https://chat.whatsapp.com/GwouQfaZMrj32j7pKOIZbQ',
  instagram: 'https://instagram.com/emcasacomcecilia',
  youtube: 'https://youtube.com/@emcasacomcecilia',
  tiktok: 'https://tiktok.com/@emcasacomcecilia',
  facebook: 'https://facebook.com/emcasacomcecilia',
  kwai: 'https://kwai.com/@emcasacomcecilia',
  x: 'https://x.com/emcasacecilia',
  dicas: 'https://dicas.emcasacomcecilia.com',
  site: 'https://emcasacomcecilia.com',
  recipes: 'https://emcasacomcecilia.com/receitas',
  damie:
    'https://www.damie.com.br/?utm_source=home&utm_medium=blog&utm_campaign=cecilia12',
  damieReviews: 'https://damie.emcasacomcecilia.com',
  dolceGusto: 'https://www.nescafe-dolcegusto.com.br/',
  yesStyle: 'https://ystyle.co/rQYQv',
  nestleNutre: 'https://www.nestlenutre.com.br/',
  iWannaSleep: 'https://www.iwannasleep.com.br/',
  letsEatIt:
    'https://letseatit.com.br/?utm_source=embaixador&utm_medium=emcasacomcecilia&utm_campaign=inbazz&utm_content=organico',
  insider:
    'https://www.insiderstore.com.br/discount/EMCASACOMCECILIA?redirect=/collections/outlet/?utm_source=influmkt&utm_medium=3c994aaa&utm_campaign=EMCASACOMCECILIA&cupom=EMCASACOMCECILIA',
  cleaStore: 'https://www.cleastore.com.br/',
  shein:
    'https://br.shein.com/ark/5231?test=5051&url_from=affiliate_koc_6177013015&scene=1&ad_type=KOC&language=pt-br&siteuid=br&version_bid=101804616,101804641&version_eid=100693341&landing_page_id=5231&ad_test_id=49940&campaign=picklist&koc_id=6177013015&requestId=903986f526dd9d1c&search_redir=1&src_module=search&ici=s1%60EditSearch%604CW5Y%60_fb%60d1%60PageOthers&src_identifier=st%3D2%60sc%3D4CW5Y%60sr%3D0%60ps%3D1&tv_b=2&src_tab_page_id=page_home1786396601153&search_words=4CW5Y&campaign_id=20',
  probiotica:
    'https://www.probiotica.com.br?utm_source=creators&utm_medium=PRO10EMCASACOMCECILIA&utm_campaign=probi',
  maxTitanium: 'https://www.maxtitanium.com.br/',
  blackSkull: 'https://www.blackskullusa.com.br/',
  drPeanut: 'https://www.drpeanut.com.br/',
  maisMu: 'https://www.lojamaismu.com.br/',
  belive: 'https://belivebefree.com.br/',
  skelt:
    'https://www.skelt.com.br/?utm_source=creators&utm_medium=SKEMCASACOMCECILIA&utm_campaign=inbazz',
  bagaggio:
    'https://www.bagaggio.com.br/?utm_source=creators&utm_medium=emcasacomcecilia&utm_campaign=inbazz',
  todaUp:
    'https://todaup.com/discount/MAUAD?redirect=/collections/squad-toda-up&utm_campaign=fluxoinfluenciadoras&utm_content=mensagem1&utm_medium=influs&utm_source=influs&utm_term=comissao',
  // Double slash as the partner sent it; the main site keeps it too.
  simpleOrganic: 'https://simpleorganic.com.br//discount/S-EMCASACOMCECILIA',
  holyFoods:
    'https://www.holyfoods.com.br/?utm_source=afiliados&utm_medium=emcasacomcecilia&utm_campaign=inbazz',
  hostinger: 'https://www.hostinger.com/br?REFERRALCODE=SONAR20',
  // Marks the sale for the partnership but doesn't apply the code.
  petz: 'https://petz.com.br/parceiro/emcasa',
  laGanexa: 'https://lojalaganexa.com.br/',
  prohall: 'https://lojaprohall.com.br/',
  baw: 'https://www.bawclothing.com.br/',
  gearUp: 'https://www.dpbolvw.net/click-101916546-17235979',
  principessa: 'https://www.lojaprincipessa.com.br/',
  jolse: 'https://jolse.com/',
  webContinental: 'https://www.webcontinental.com.br/?utm_medium=emcasacomcecilia&utm_campaign=inbazz',
  kokeshi: 'https://kokeshi.gogroup.com.br/emcasacomcecilia',
  apice: 'https://apice.gogroup.com.br/emcasacomcecilia',
  lescent: 'https://lescent.gogroup.com.br/emcasacomcecilia',
  gummy: 'https://www.gummy.com.br/',
  walita: 'https://www.walita.com.br/?utm_content=WLEMCASACOMCECILIA&utm_source=eless&utm_medium=afiliados',
  lamazonie: 'https://www.lamazonie.com.br/',
  rituaria: 'https://www.rituaria.com.br/',
  adaptogen: 'https://www.adaptogen.com.br/?parceiro=CECILIA',
  barbours: 'https://barbours.gogroup.com.br/emcasacomcecilia',
  bold: 'https://www.boldsnacks.com.br/discount/CECILIA15',
  // One affiliate link per Proton product; this one is the VPN and also leads to Proton Unlimited.
  proton: 'https://go.getproton.me/SH39K',
  protonMail: 'https://go.getproton.me/SH39L',
  protonPass: 'https://go.getproton.me/SH39M',
  protonDrive: 'https://go.getproton.me/SH39N',
  protonLumo: 'https://go.getproton.me/SH39O',
  pinkCheeks: 'https://pinkcheeks.com.br/',
  gocase: 'https://gocase.gogroup.com.br/emcasacomcecilia',
  colaEDecora: 'https://www.lojacolaedecora.com.br/',
  denavita: 'https://denavita.gogroup.com.br/emcasacomcecilia',
  bioBio: 'https://biobio.com.br/',
  oceane: 'https://www.oceane.com.br/?utmi_pc=emcasa',
  starlink: 'https://starlink.com/?referral=RC-DF-17132118-63432-88',
  zzMall: 'https://zzmall.com.br/?influ=zzcecilia&utm_source=flipnet&utm_content=zzcecilia',
  armFitness: 'https://go.usepeach.app/emcasacomcecilia/armfitness',
  blumi: 'https://useblumi.com/discount/MAUAD?redirect=/embaixadorasblumi',
  cicatribem: 'https://cicatribem.com.br/?utm_source=inbazz&utm_medium=EMCASACOMCECILIA&utm_campaign=CAMPANHA',
  lejour:
    'https://painel.lejour.com.br/onboarding/inicio?affiliate=emcasacomcecilia&source=the-coachers',
  magalu: 'https://www.magazinevoce.com.br/magazineemcasacomcecilia/',
  airFryerEbook:
    'mailto:contato@emcasacomcecilia.com?subject=Quero%20saber%20sobre%20o%20E-book%20Air%20Fryer',
};

export function formatPrice(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
