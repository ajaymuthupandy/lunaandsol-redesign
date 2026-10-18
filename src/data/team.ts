/** placeholder: the studio's sun-and-moon artwork, used where no portrait exists */
export type Instructor = { name: string; role: string; image: string; placeholder?: boolean };

const PLACEHOLDERS = new Set(["olivia-mc-mahon.webp", "emilie-rudolf.webp", "rina-nurdjaya.webp"]);

const t = (name: string, role: string, file: string): Instructor => ({
  placeholder: PLACEHOLDERS.has(file),
  name,
  role,
  image: `/images/team/${file}`,
});

export const team: Instructor[] = [
  t("Max Munro", "Instructor", "max-munro.webp"),
  t("Kerri McGrattan", "Instructor", "kerri-mcgrattan.webp"),
  t("June Louie", "Instructor", "june-louie.webp"),
  t("Tanisha Flynn", "Instructor", "tanisha-flynn.webp"),
  t("Olivia Mc Mahon", "Instructor", "olivia-mc-mahon.webp"),
  t("Olivia Laakkonen", "Instructor", "olivia-laakkonen.webp"),
  t("Chrissy Hart", "Trainer", "chrissy-hart.webp"),
  t("Ellie Peters", "Trainer", "ellie-peters.webp"),
  t("Natashia Bertha", "Trainer", "natashia-bertha.webp"),
  t("Celine Neji", "Reformer Instructor", "celine-neji.webp"),
  t("Daria Plotnikova", "Trainer", "daria-plotnikova.webp"),
  t("Lisa Coghlan", "Instructor", "lisa-coghlan.webp"),
  t("Loreto Rojas", "Trainer", "loreto-rojas.webp"),
  t("Sharna Tate", "Trainer", "sharna-tate.webp"),
  t("Florence Goh", "Trainer", "florence-goh.webp"),
  t("Lystia Amelia", "Trainer", "lystia-amelia.webp"),
  t("Fiona Palumbo", "Trainer", "fiona-palumbo.webp"),
  t("Marion Hannah", "Trainer", "marion-hannah.webp"),
  t("Michelle Wang", "Instructor", "michelle-wang.webp"),
  t("Renata Marcella", "Instructor", "renata-marcella.webp"),
  t("Dea Dewinta", "Instructor", "dea-dewinta.webp"),
  t("Maria Podrezenko", "Instructor", "maria-podrezenko.webp"),
  t("Hannah Fearon", "Instructor", "hannah-fearon.webp"),
  t("Viosephira Arwenda", "Instructor", "viosephira-arwenda.webp"),
  t("Rizka Utari", "Barre · Mat · Reformer", "rizka-utari.webp"),
  t("Emilie Rudolf", "Instructor", "emilie-rudolf.webp"),
  t("Rina Nurdjaya", "Instructor", "rina-nurdjaya.webp"),
];
