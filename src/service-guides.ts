type ServiceGuide = {
  title: string;
  description: string;
  question: string;
  answer: string;
  checklist: string[];
  faq: [string, string];
  guide: string;
  search: string;
};

export const serviceGuides: Record<string, ServiceGuide> = {
  numerology: {
    title: 'Full numerology reading in Thane West',
    description:
      'Explore how a full numerology reading brings your name and birth date together. Compare it with focused readings and request a session in Thane West.',
    question: 'What does a full numerology reading cover?',
    answer:
      'A full numerology reading considers your name and birth date together through a traditional number system. It fits a broad question about your numerology profile, especially when you want to understand how more than one number is interpreted.',
    checklist: [
      'Write down your main question in one sentence.',
      'Ask which calculations and interpretations the reading covers.',
      'Keep your full birth date for the private discussion.',
    ],
    faq: [
      'Can I ask about a life path or birth number?',
      'Yes. Mention the term you want explained. The practitioner can clarify how it is calculated and whether it is covered in your session.',
    ],
    guide: 'choosing-a-numerology-reading',
    search: 'life path birth date birth number moolank bhagyank full reading',
  },
  'name-numerology': {
    title: 'Name numerology and spelling consultation in Thane',
    description:
      'Compare personal or business name spellings in a name numerology consultation in Thane West. Learn what to bring and what to consider before changing a name.',
    question: 'What can I compare in a name numerology session?',
    answer:
      'Name numerology compares exact spellings of a personal or business name using the practitioner’s number system. You can ask how each spelling changes the calculation, then consider the result alongside pronunciation, recognisability and where you use the name.',
    checklist: [
      'Write each candidate spelling exactly as it would appear in use.',
      'Note how it is pronounced and where you plan to use it.',
      'Ask how many personal or business names the session can cover.',
    ],
    faq: [
      'Can I use this for a shop or brand name?',
      'You can enquire about comparing candidate business names. Check availability, legal registration and trademark questions separately with the appropriate sources.',
    ],
    guide: 'name-or-mobile-number-numerology',
    search: 'name correction name spelling change brand shop company business name',
  },
  'mobile-numerology': {
    title: 'Mobile number numerology in Thane West',
    description:
      'Compare an existing phone number or a shortlist of new numbers with Swamimai Vaastu. Find out how to prepare for mobile number numerology in Thane West.',
    question: 'How does a mobile number numerology reading work?',
    answer:
      'A mobile number numerology reading looks at the digits of a phone number through a traditional number system. You can discuss a number you already use or compare a small shortlist before choosing one with your mobile provider.',
    checklist: [
      'Decide whether to review a current number or compare new options.',
      'Note practical questions such as the cost and effort of switching.',
      'Share candidate numbers privately during the session. Keep SIM, account and OTP details private.',
    ],
    faq: [
      'Do I need to get a new number before the consultation?',
      'You can request a reading with your current number or bring a shortlist for discussion. Check availability with your mobile provider before making a decision.',
    ],
    guide: 'name-or-mobile-number-numerology',
    search: 'mobile number analysis phone number numerology sim digit shortlist',
  },
  'vedic-numerology': {
    title: 'Vedic numerology consultation in Thane West',
    description:
      'Learn what Vedic numerology says about birth numbers, dates and names. Prepare a question and request a traditional numbers consultation in Thane West.',
    question: 'What is Vedic numerology?',
    answer:
      'Vedic numerology is a traditional Indian approach to interpreting numbers associated with a date or name. A consultation can explain the calculation behind terms such as Moolank or Bhagyank and how the practitioner uses them in a reading.',
    checklist: [
      'Choose one term or calculation you would like explained.',
      'Ask which details the practitioner needs before the session.',
      'Keep birth details for private discussion.',
    ],
    faq: [
      'What is the difference between Moolank and Bhagyank?',
      'In common usage, Moolank is calculated from the day of the month and Bhagyank from the full date of birth. Ask the practitioner how these terms are used in the method they follow.',
    ],
    guide: 'choosing-a-numerology-reading',
    search: 'vedic indian numerology moolank mulank bhagyank destiny birth number',
  },
  vastu: {
    title: 'Vaastu consultant in Thane West',
    description:
      'Discuss Vaastu Shastra for your flat, rental or office in Thane West. See what to mark on your floor plan and ask about options that fit your space.',
    question: 'What should I bring to a Vaastu consultation for a flat?',
    answer:
      'Bring a sketch or copy of your floor plan showing the entrance, rooms, windows and any directions you can verify. Tell your Vaastu consultant whether you are renting, comparing flats or planning an office layout. If you cannot renovate, mark fixed fittings and bring two options for arranging movable furniture.',
    checklist: [
      'Mark the entrance, kitchen and rooms relevant to your question.',
      'Add a north arrow if you know the orientation. Flag uncertain directions.',
      'Describe what can move and what must stay in place, especially in a rented flat.',
    ],
    faq: [
      'Can I ask about a floor plan before buying a flat in Thane?',
      'Yes. Mention that you are comparing or considering a property and ask what sketches the practitioner needs. Use an architect or other qualified professional for structural and building-safety decisions.',
    ],
    guide: 'prepare-for-a-vastu-consultation',
    search: 'vaastu vastu shastra vastu consultant flat apartment home office floor plan rented home',
  },
  'numero-vastu': {
    title: 'Numero Vaastu and house number numerology in Thane',
    description:
      'Compare Numero Vaastu with layout-focused Vaastu. Prepare a question about your house or flat number and your floor plan for a consultation in Thane West.',
    question: 'How is Numero Vaastu different from a Vaastu consultation?',
    answer:
      'Numero Vaastu brings a traditional house-number interpretation into a discussion about the layout of a space. A Vaastu consultation is the better fit when your question is mainly about room layout, orientation or how you use the space.',
    checklist: [
      'Write your layout question and your house-number question separately.',
      'Bring a sketch of the relevant rooms with a known north direction if available.',
      'Keep the full property address for private discussion if needed.',
    ],
    faq: [
      'Can I ask about my flat number without sharing my address?',
      'Yes. You can describe your question without a complete address. Ask what the practitioner needs once you agree on the scope of the session.',
    ],
    guide: 'vastu-or-house-number-numerology',
    search: 'numero vaastu numerovastu house number flat number address numerology',
  },
  reiki: {
    title: 'Reiki sessions in Thane West',
    description:
      'Ask how a Reiki spiritual session is arranged in Thane West, what participation involves and how to discuss comfort and personal boundaries before booking.',
    question: 'What can I ask before a Reiki session?',
    answer:
      'Ask the practitioner how the session is arranged, whether it involves touch and how to communicate your preferences. Swamimai Vaastu offers Reiki as a spiritual practice. Consult a qualified healthcare professional for treatment or medical advice.',
    checklist: [
      'Ask about length, setting and participation before agreeing to the session.',
      'Say which boundaries or preferences you would like respected.',
      'Confirm the format and fee directly with the practice.',
    ],
    faq: [
      'How do I bring up consent or comfort?',
      'Mention your preferences when you enquire and ask the practitioner to explain any proposed touch. You can clarify or change your boundaries during the session.',
    ],
    guide: '',
    search: 'reiki session spiritual practice consent session format',
  },
  'lal-kitab': {
    title: 'Lal Kitab remedies consultation in Thane West',
    description:
      'Discuss the meaning, materials and cost of traditional Lal Kitab remedies in Thane West. Learn what to ask before deciding whether a practice suits you.',
    question: 'What happens in a Lal Kitab remedies consultation?',
    answer:
      'A consultation offers a chance to ask about the context and practical steps of a traditional Lal Kitab remedy. Discuss what it involves, the materials and cost, and whether you would be comfortable with it.',
    checklist: [
      'Name or describe the traditional remedy you want to discuss.',
      'Ask what materials, time and spending would be involved.',
      'Check which parts are within the scope of the session.',
    ],
    faq: [
      'Can I ask for an explanation before deciding?',
      'Yes. Ask what a suggested practice means and what it involves. You decide whether to follow it after you understand any materials, costs and commitments.',
    ],
    guide: '',
    search: 'lal kitab remedies laal kitaab upay traditional remedies',
  },
  'tarot-reading': {
    title: 'Tarot card reading in Thane West',
    description:
      'Prepare one open question for a tarot card reading in Thane West. Learn how Swamimai Vaastu uses card imagery to reflect on a decision or situation.',
    question: 'What is a good question for a tarot card reading?',
    answer:
      'Start with an open-ended question about your own situation, such as what to consider before a decision. A tarot reading uses card imagery to structure the discussion and give you room to consider different perspectives.',
    checklist: [
      'Choose a situation you can personally act on.',
      'Try a question beginning with “What should I consider about…?”',
      'Keep other people’s contact information, photos and private details out of the form.',
    ],
    faq: [
      'Can I bring a work or relationship question?',
      'Yes. Frame it around your own choices or next conversation. You only need a short description of the topic to enquire.',
    ],
    guide: 'questions-for-a-tarot-reading',
    search: 'tarot cards tarot card reader reflective reading relationship career questions',
  },
  switchwords: {
    title: 'Switchwords consultation in Thane West',
    description:
      'Explore how Switchwords are used as prompts in a personal reflection practice. Bring a word, phrase or question to Swamimai Vaastu in Thane West.',
    question: 'What are Switchwords used for in a consultation?',
    answer:
      'A Switchwords consultation discusses short words or phrases used as symbolic prompts for personal reflection. You can bring a phrase you already use or ask how a phrase might fit a routine such as journaling.',
    checklist: [
      'Pick one theme you want to reflect on.',
      'Bring the exact phrase if you already have one in mind.',
      'Ask how the practitioner uses the phrase and how you might revisit it later.',
    ],
    faq: [
      'Can I ask how to use a phrase in a journal?',
      'Yes. Mention journaling when you enquire. You can discuss a simple way to try a phrase and decide whether it helps you reflect.',
    ],
    guide: '',
    search: 'switch words switchwords phrases personal journaling',
  },
  'healing-codes': {
    title: 'Healing Codes consultation in Thane West',
    description:
      'Ask what symbolic number sequences mean in a Healing Codes session in Thane West. Read how the practice differs from Switchwords and clinical care.',
    question: 'What are Healing Codes in this practice?',
    answer:
      'Healing Codes is the service name for a traditional spiritual practice that gives symbolic meaning to sequences. A session can explain how a sequence is used for reflection. For diagnoses or treatment, speak to a qualified healthcare professional.',
    checklist: [
      'Bring a question about the meaning or use of a sequence.',
      'Ask which traditional approach the session follows.',
      'Keep health records and prescriptions out of the enquiry.',
    ],
    faq: [
      'How do codes differ from a Switchwords phrase?',
      'This practice uses symbolic sequences. Switchwords centres on words or short phrases. The practitioner can explain how each is used during a session.',
    ],
    guide: '',
    search: 'healing codes numbers symbolic sequence spiritual practice',
  },
  'face-reading': {
    title: 'Traditional face reading in Thane West',
    description:
      'Learn what to ask about format, consent and image privacy before requesting a traditional face reading at Swamimai Vaastu in Thane West.',
    question: 'What happens in a traditional face reading?',
    answer:
      'A traditional face reading discusses subjective interpretations of facial features. Ask the practitioner how they work and whether a live session or other format is available. You can enquire about your own reading without sending a photo.',
    checklist: [
      'Ask what the session format involves and what you are comfortable sharing.',
      'Discuss the handling of any photo before sending one privately.',
      'Leave out images and personal details belonging to someone else.',
    ],
    faq: [
      'Do I need to send a selfie before I can enquire?',
      'No. Choose Face reading in the form and ask how sessions are arranged. Discuss any later photo request directly with the practitioner.',
    ],
    guide: '',
    search: 'traditional face reading photograph privacy facial features',
  },
  crystals: {
    title: 'Crystals in Thane West | Availability and enquiries',
    description:
      'Looking for crystals in Thane West? Ask Swamimai Vaastu for current photographs, dimensions, material details and prices for the actual pieces available.',
    question: 'How do I enquire about buying a crystal in Thane West?',
    answer:
      'Tell Swamimai Vaastu where you plan to keep the crystal, the size you want and whether you prefer a polished or rough finish. Ask which pieces are currently available in Thane West and request a photograph and price for the exact piece.',
    checklist: [
      'Measure the intended shelf, desk or display space.',
      'Ask for a daylight photo with a ruler or scale beside the piece.',
      'Confirm the material, finish, price and collection arrangements.',
    ],
    faq: [
      'Can I ask about a rough quartz piece or a polished stone?',
      'Yes. Include the material and preferred finish in your enquiry. The practice can check current availability and confirm the details of any specific piece.',
    ],
    guide: 'asking-about-a-crystal',
    search: 'buy crystals crystal shop quartz rough polished stone mineral',
  },
  rudraksha: {
    title: 'Rudraksha beads in Thane West | Availability and enquiries',
    description:
      'Enquire about Rudraksha beads or strung pieces in Thane West. Ask for photographs of the exact bead, its mukhi markings, dimensions and price.',
    question: 'What should I check before buying a Rudraksha bead?',
    answer:
      'Ask for clear photographs of the exact bead from more than one angle, its dimensions and how its mukhi or grooves are described. Confirm whether the piece is loose or strung, which supporting information is available and the total price.',
    checklist: [
      'Say whether you want a loose bead, a strung piece or a gift.',
      'Ask for close-up images of the grooves and, if strung, the fitting and thread.',
      'Ask how the piece is described and what care and collection options apply.',
    ],
    faq: [
      'Can I request a specific mukhi count or a strung piece?',
      'Yes. Share the bead description or format you are looking for, then confirm the actual photographed piece and its availability with the practice.',
    ],
    guide: 'choosing-rudraksha-beads',
    search: 'buy rudraksha beads mukhi mala real bead groove strung',
  },
};
