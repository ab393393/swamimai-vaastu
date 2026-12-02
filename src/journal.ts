import type { Photo } from './profile';
type Section = [string, string];
export type Article = {
  slug: string;
  name: string;
  description: string;
  photo: Photo;
  category: string;
  sections: Section[];
  related: string;
};
export const articles: Article[] = [
  {
    slug: 'choosing-a-numerology-reading',
    name: 'Which numerology reading fits your question?',
    description:
      'Compare a full reading with a name, mobile or Vedic numerology consultation before you enquire.',
    photo: 'numbers',
    category: 'Numerology',
    related: 'numerology',
    sections: [
      [
        'Start with one sentence',
        'Write down what you hope to discuss. “I want to compare two spellings of the same name” is a smaller question than “I would like an introduction to my numerology profile.” Your first sentence is often enough to decide which service to enquire about. You can refine it once you hear what the practitioner covers.',
      ],
      [
        'Choose the scope',
        'A full reading brings several parts of a profile together. Name numerology gives the conversation a particular spelling or a shortlist to work with. Mobile numerology focuses on a sequence of phone digits. Vedic numerology describes a traditional approach, so it is worth asking which parts of that approach your session would cover.',
      ],
      [
        'Bring a manageable shortlist',
        'For a name comparison, write each option exactly as you would use it in daily life. Note how you would say it aloud. For a mobile reading, keep your candidate numbers to hand for the private discussion. A list of twenty options leaves less room to understand the reasoning behind each one.',
      ],
      [
        'Leave with the reasoning',
        'One useful closing question is “Which part of the interpretation led you there?” Take a note of the explanation in your own words. Later, you can weigh it alongside pronunciation, personal preference and practical matters, such as the cost or inconvenience of making a change.',
      ],
    ],
  },
  {
    slug: 'prepare-for-a-vastu-consultation',
    name: 'A simple floor plan for your first Vastu conversation',
    description:
      'Make a readable sketch of your room and identify the layout questions that matter in everyday use.',
    photo: 'space',
    category: 'Vastu',
    related: 'vastu',
    sections: [
      [
        'Draw the room as you use it',
        'Start with the footprint of one room. Mark the entrance, windows and the furniture that takes up the most space. A legible sketch can give a first conversation more context than a folder of close-up photos. Label anything that is fixed in place, such as a kitchen counter or a built-in cupboard.',
      ],
      [
        'Mark what you know',
        'If you know the north direction, show it with an arrow and note how you checked it. Leave uncertain directions open for discussion. On a copied plan, remove the street address, flat number and any notes that identify the occupants before sharing it.',
      ],
      [
        'Describe a real moment',
        'Think of when the room works well and when it feels awkward. Perhaps a desk faces glare in the afternoon or a door blocks a walking route. Write one observation about that moment. This gives the practitioner something specific to discuss alongside traditional ideas about layout.',
      ],
      [
        'Separate movable and fixed choices',
        'If you rent, mark what you can rearrange without building work. If you own the home, consider which changes fit the time and budget you actually have. Structural or building-safety decisions belong with an appropriately qualified professional. Ask which drawings the practitioner needs before sending files privately.',
      ],
    ],
  },
  {
    slug: 'questions-for-a-tarot-reading',
    name: 'How to bring an open question to a tarot reading',
    description:
      'Turn a broad concern into a clear, personal question that leaves room for thought and choice.',
    photo: 'cards',
    category: 'Tarot',
    related: 'tarot-reading',
    sections: [
      [
        'Choose a subject you can act on',
        'A reading can start with something small. You might be preparing for a conversation or choosing how to spend your time. Bringing one subject makes it easier to follow the discussion from the first card to the last. Take a moment to name what you already know about the situation.',
      ],
      [
        'Change the shape of the question',
        'Try rewriting “Will this work?” as “What would help me understand my choices here?” The second question gives you more to talk about. You can discuss what a symbol brings to mind, where it seems relevant and where your own experience points elsewhere.',
      ],
      [
        'Keep the focus personal',
        'Frame questions around your choices and observations. A name, photograph or private story about someone else usually adds little to an initial enquiry. You can write “a relationship question” or “a change in routine” and save the details for the session.',
      ],
      [
        'Make a short note afterwards',
        'Write down one image that stayed with you and one question it raised. Come back to the note after a day or two. A reading is one form of reflection. You can keep a helpful observation, challenge an interpretation or set it aside.',
      ],
    ],
  },
  {
    slug: 'asking-about-a-crystal',
    name: 'What to ask before choosing a crystal',
    description:
      'A practical way to compare a crystal’s size, finish, photographs and current availability.',
    photo: 'still-life',
    category: 'Crystals',
    related: 'crystals',
    sections: [
      [
        'Decide where it will sit',
        'A piece for a narrow shelf, a desk or a small pouch will have different practical requirements. Measure the space first. Include the depth of the shelf and the clearance above it. If you are choosing a gift, ask how the recipient would like to display or carry it.',
      ],
      [
        'Ask to see the actual piece',
        'Photographs of a category show a general appearance. For a specific purchase, ask for recent pictures of the exact piece from two angles, with a ruler or familiar object for scale. Colour can look different under a bright lamp and beside a window. A daylight photograph helps you judge the shade.',
      ],
      [
        'Read the description closely',
        'Ask which surfaces are naturally textured, polished or cut. If material identity or treatment is important to your decision, ask for the basis of the description and any available documentation. A category photograph does not establish the origin or treatment of another piece.',
      ],
      [
        'Confirm the arrangement',
        'Before paying, confirm which piece has been set aside, its total price and how collection or delivery would work. Ask about care for that material and the applicable return conditions. An enquiry lets you collect these details before deciding.',
      ],
    ],
  },
  {
    slug: 'choosing-rudraksha-beads',
    name: 'A closer look at a Rudraksha bead',
    description:
      'Compare bead size, markings and stringing, and ask for the details of a specific piece.',
    photo: 'beads',
    category: 'Rudraksha',
    related: 'rudraksha',
    sections: [
      [
        'Begin with its use',
        'A single bead for a personal practice asks different practical questions from a strung piece you intend to wear. Think about how often you will handle it and how much weight you find comfortable. Start your enquiry with that use, even if you do not know a particular variety.',
      ],
      [
        'Look at the details',
        'Ask for the bead’s diameter and a clear photograph from more than one side. Natural grooves can be difficult to see in a single image. If the description refers to a particular number of faces, ask the seller to identify the relevant markings on the specific bead.',
      ],
      [
        'Check the string and finish',
        'For a strung piece, confirm the length, closure and material of the thread or fittings. Ask whether it can be adjusted and what care the piece needs. For a single bead, check whether it is already drilled and what its listed price includes.',
      ],
      [
        'Keep the purchase identifiable',
        'Save the description and photo you agreed on with the final price. Ask how availability is confirmed and what happens if the piece is damaged in transit. These are ordinary questions about an object you plan to keep. Its personal or traditional significance is a separate conversation.',
      ],
    ],
  },
];
