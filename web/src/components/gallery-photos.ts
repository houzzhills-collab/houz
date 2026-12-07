/** Curated photos from public/images/galleries, used across the homepage. */

export type GalleryCategory = "Living" | "Bedrooms" | "Dining & kitchen" | "Details" | "Exterior";

export type GalleryPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  category: GalleryCategory;
};

const photo = (id: number, width: number, height: number, category: GalleryCategory, alt: string): GalleryPhoto => ({
  src: `/images/galleries/IMG_${id}.jpg`,
  alt,
  width,
  height,
  category,
});

export const galleryCategories: GalleryCategory[] = ["Living", "Bedrooms", "Dining & kitchen", "Details", "Exterior"];

/** Ordered for the mixed "All" view: varied rooms, duplicates and weaker angles left out (32 max). */
export const galleryPhotos: GalleryPhoto[] = [
  photo(8885, 2048, 1365, "Living", "Living room with cream bouclé sofas, walnut coffee table and feature TV wall"),
  photo(8933, 2048, 1365, "Bedrooms", "Bedroom with a tall upholstered headboard and chocolate drapes"),
  photo(9021, 1349, 1686, "Details", "Backlit round mirror on a walnut slatted panel, framed by plants"),
  photo(9154, 2048, 1365, "Exterior", "Houzzhills apartment buildings and paved courtyard parking"),
  photo(9101, 1856, 1365, "Dining & kitchen", "Dining nook with walnut table, cream chairs and a round mirror"),
  photo(9133, 2048, 1365, "Living", "Bright lounge with marble TV wall and soft neutral seating"),
  photo(9126, 2048, 1365, "Bedrooms", "Bedroom with golden curtains, blush headboard and framed botanical prints"),
  photo(9035, 2048, 1365, "Dining & kitchen", "Fitted kitchen with granite counters, gas hob and fridge"),
  photo(9079, 1365, 2048, "Exterior", "Front entrance steps lined with palms"),
  photo(9098, 2048, 1365, "Living", "Living room with walnut panelling, white sofas and a patterned rug"),
  photo(9013, 1365, 1707, "Details", "Pair of sculpted bouclé armchairs"),
  photo(8970, 2048, 1365, "Bedrooms", "Bedroom with navy headboard and indigo drapes"),
  photo(9112, 2048, 1365, "Living", "Sitting room with grey sofas, accent chairs and a white coffee table"),
  photo(9082, 2048, 1365, "Exterior", "Two-storey apartment block with balcony and landscaped frontage"),
  photo(9040, 2048, 1365, "Bedrooms", "Blush bedroom with soft linen and matching bedside tables"),
  photo(9104, 1594, 1275, "Details", "Trio of sculptural fabric wall art in blush and saffron"),
  photo(9055, 2048, 1365, "Living", "Double-height lounge with staircase and cosy sofas"),
  photo(9076, 1365, 2048, "Dining & kitchen", "Six-seat dining table in a sunlit corner"),
  photo(9062, 2048, 1365, "Bedrooms", "Bedroom with mustard velvet headboard and golden drapes"),
  photo(9031, 2048, 1365, "Living", "Lounge with curved sofas, side tables and a statement TV wall"),
  photo(9106, 2048, 1365, "Dining & kitchen", "Modern kitchen with marble splashback and built-in oven"),
  photo(9047, 2048, 1365, "Bedrooms", "Bedroom with tufted headboard, bench and wall lights"),
  photo(9060, 1707, 1365, "Details", "Framed coral-texture artwork"),
  photo(9067, 2048, 1365, "Bedrooms", "Spacious bedroom with a low platform bed and swirl rug"),
  photo(9023, 1706, 1365, "Dining & kitchen", "Cream dining set beneath a light sculpture"),
  photo(9145, 2048, 1365, "Details", "Granite-clad bathroom with vessel basin and wall-mounted tap"),
  photo(9051, 2048, 1365, "Exterior", "Apartment entrance with planters and wide steps"),
  photo(9063, 2048, 1365, "Details", "Crisp pillows against a mustard velvet headboard"),
  photo(9142, 2048, 1365, "Bedrooms", "Bedroom with grey headboard and blush curtains"),
  photo(9005, 2048, 1365, "Details", "Bouclé sectional with patterned cushions"),
  photo(9122, 2048, 1365, "Exterior", "Garden path to a ground-floor entrance"),
  photo(9138, 2048, 1365, "Dining & kitchen", "Kitchen with granite walls and charcoal cabinets"),
];

const byId = (id: number) => {
  const found = galleryPhotos.find((p) => p.src.endsWith(`IMG_${id}.jpg`));
  if (!found) throw new Error(`Gallery photo ${id} is not in galleryPhotos`);
  return found;
};

/** Photos placed in specific homepage sections. */
export const featuredPhotos = {
  hero: byId(8885),
  heroCard: byId(9133),
  experience: byId(9154),
  experienceInset: byId(9021),
  closing: byId(9082),
};
