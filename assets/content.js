/* Everything shown as a tile on the site lives here.
   To add something: copy one { ... } block, paste it after the last one in the right list
   (put a comma between blocks), and change the details.
   Newest first is automatic: tiles are sorted by "date" (year-month-day).
   If two have the same date, the one listed last comes first.
   "url" is the page's path inside the repository.
   "image" is optional: a small picture for the tile (16:9, about 640 x 360), saved in assets/thumbs/. */
window.LUMINIFEROUS = {

  'popular-science': [
    {
      title: 'കേരളതീരത്തെ കള്ളക്കടൽ പ്രതിഭാസം',
      lang: 'ml',
      url: 'articles/kallakkadal.html',
      image: 'assets/thumbs/kallakkadal.webp',
      date: '2025-11-22',
      tag: 'Ocean waves and coastal hazards',
      text: "Why does the sea sometimes rush onto Kerala's coast with no local storm to blame? What scientists have found about kallakkadal, and what they still do not know. In Malayalam."
    },
    {
      title: 'മൺറോതുരുത്തിന്റെ ഇതിഹാസം',
      lang: 'ml',
      url: 'articles/munroe-island.html',
      image: 'assets/thumbs/munroe-island.webp',
      date: '2026-03-24',
      tag: 'Coastal and environmental change',
      text: 'How Munroe Island in Kollam, Kerala, was formed, how it prospered, and why it is now sinking and losing its farmland. What studies say, and where hope remains. In Malayalam.'
    },
    {
      title: 'ഓസോൺപാളി: വിള്ളലിൽ നിന്ന് വീണ്ടെടുപ്പിലേക്ക്',
      lang: 'ml',
      url: 'articles/ozone-depletion.html',
      image: 'assets/thumbs/ozone-depletion.webp',
      date: '2026-04-24',
      tag: 'Atmosphere and climate',
      text: 'How man-made gases tore a hole in the ozone layer over Antarctica, how the world came together to stop it with the Montreal Protocol, and what recovery looks like. In Malayalam.'
    },
    {
      title: 'യൂറോപ്പിലെ ഉഷ്ണതരംഗം: എന്തുകൊണ്ടാണ് ലോകം ഇത്രയധികം ശ്രദ്ധിച്ചത്?',
      lang: 'ml',
      url: 'articles/europe-heatwave.html',
      image: 'assets/thumbs/europe-heatwave.webp',
      date: '2026-07-16',
      tag: 'Weather and climate',
      text: 'Why a heatwave in Europe made headlines around the world: how heat domes and the omega block form, why the same temperature is deadlier in Europe than in India, and what global warming has to do with it. In Malayalam.'
    },
    {
      title: 'എൽനിനോ: ചരിത്രം മാറ്റിയെഴുതിയ സമുദ്ര പ്രതിഭാസം',
      lang: 'ml',
      url: 'articles/el-nino.html',
      image: 'assets/thumbs/el-nino.webp',
      date: '2026-10-24',
      tag: 'Ocean and climate',
      text: 'How El Nino, a warming of the tropical Pacific, has shaped history through famines, empires and public health, and how scientists came to understand it. In Malayalam.'
    }
  ],

  'education': [
    {
      title: 'Chapter 1: The Falling Apple and the Flowing Water',
      url: 'explainers/continuum-hypothesis.html',
      image: 'assets/thumbs/continuum-hypothesis.webp',
      date: '2026-11-16',
      tag: 'Physics, fluid dynamics',
      text: 'Why water can be treated as a smooth fluid even though it is made of molecules: fluid parcels, the representative volume and the Knudsen number.'
    },
    {
      title: 'Chapter 2: Chasing the Water or Watching the River?',
      url: 'explainers/eulerian-lagrangian.html',
      image: 'assets/thumbs/eulerian-lagrangian.webp',
      date: '2026-11-21',
      tag: 'Physics, fluid dynamics',
      text: 'Two ways to watch a flowing fluid: follow a moving parcel (Lagrangian) or watch from fixed stations (Eulerian), and why our laws and our measurements do not match. Part 2.'
    },
    {
      title: 'Chapter 3: Bridging the Lagrangian and Eulerian Views',
      url: 'explainers/bridging-lagrangian-eulerian.html',
      image: 'assets/thumbs/bridging-lagrangian-eulerian.webp',
      date: '2026-11-29',
      tag: 'Physics, fluid dynamics',
      text: 'How do we apply laws written for moving fluid parcels to sensors fixed in space? A Himalayan cave thought experiment and a short video lead to the material derivative. Part 3.'
    }
  ]

};
