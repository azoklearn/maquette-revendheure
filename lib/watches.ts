export type Watch = {
  slug: string;
  image: string;
  model: string;
  year: string;
  note: string;
  archive: string;
  reference: string;
  movement: string;
  case: string;
};

export const watches: Watch[] = [
  {
    slug: "calibre-noir",
    image: "/images/watch-01.png",
    model: "CALIBRE NOIR",
    year: "1948",
    note: "Boitier acier, cadran patiné, réserve mécanique révisée à Paris.",
    archive: "Pièce trouvée dans un atelier fermé du IXe, conservée avec son bracelet noir d'origine.",
    reference: "LRH-48-011",
    movement: "Manuel, petite seconde",
    case: "Acier poli, 34 mm"
  },
  {
    slug: "tank-ombre",
    image: "/images/watch-02.png",
    model: "TANK OMBRE",
    year: "1956",
    note: "Profil rectangulaire, bracelet cuir noir, présence discrète.",
    archive: "Une montre de manchette, portée bas, avec une patine légère sur les angles.",
    reference: "LRH-56-019",
    movement: "Manuel, deux aiguilles",
    case: "Rectangle acier, 23 x 31 mm"
  },
  {
    slug: "minuit-23",
    image: "/images/watch-03.png",
    model: "MINUIT 23",
    year: "1964",
    note: "Chronographe nocturne, aiguilles fines, boîte signée.",
    archive: "Chronographe de collection issu d'un registre privé, cadran argent passé et poussoirs nets.",
    reference: "LRH-64-023",
    movement: "Chronographe mécanique",
    case: "Acier brossé, 37 mm"
  }
];

export function getWatchBySlug(slug: string) {
  return watches.find((watch) => watch.slug === slug);
}
