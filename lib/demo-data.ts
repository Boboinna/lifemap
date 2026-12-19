export type Board = {
  id: string; title: string; type: string; description: string; memories: number;
  cover: string; people: string[]; updated: string;
};
export const boards: Board[] = [
  { id: "our-story", title: "Our Story", type: "Relationship", description: "Little moments, big adventures, and everything in between.", memories: 24, cover: "https://images.unsplash.com/photo-1511984213825-5b1f7c8f3f9d?w=900&q=85", people: ["AM","JM"], updated: "Updated yesterday" },
  { id: "family-roots", title: "The Mwangi Family", type: "Family", description: "The people, places, and stories that made us.", memories: 68, cover: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=900&q=85", people: ["AM","SM","GM","PM"], updated: "Updated 2 days ago" },
  { id: "little-wonder", title: "Little Wonder", type: "Newborn", description: "A little life, a thousand firsts.", memories: 17, cover: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=900&q=85", people: ["AM","JM","SM"], updated: "Updated last week" }
];
export const memories = [
  { id:"m1", title:"The day we said yes", date:"14 February 2024", place:"Karura Forest, Nairobi", image:"https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=85", board:"Our Story", story:"A quiet afternoon, a long walk, and the beginning of our next chapter." },
  { id:"m2", title:"Sunday at grandma's", date:"02 June 2024", place:"Kiambu, Kenya", image:"https://images.unsplash.com/photo-1511895426328-dc8714191300?w=600&q=85", board:"The Mwangi Family", story:"The kitchen was full, the stories were even fuller." },
  { id:"m3", title:"Our first coast trip", date:"18 August 2024", place:"Diani Beach, Kenya", image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=85", board:"Our Story", story:"Salt in our hair, sand everywhere, and nowhere else to be." }
];
