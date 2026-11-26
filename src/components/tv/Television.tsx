import { useEffect, useState, useRef } from 'react';
import {
  FaPowerOff,
  FaEnvelope,
  FaPhone,
  FaInstagram,
  FaGithub,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import Knob from './Knob';
import './Television.css';

const channels = [
  {
    id: 'CH 01',
    type: 'home',
    title: 'UJWAL RAJEEV',
    image: '/background/channel-1-background.png',
    heading: 'SOFTWARE DEVELOPER · GAME DEVELOPER · ARTIST',
    description:
      'I create, build and experiment across technology and art. From software applications and interactive games to photography, films, graphic design and traditional artwork, I enjoy turning ideas into things people can experience.',
  },

  {
    id: 'CH 02',
    type: 'web',
    title: 'PORTFOLIO',
    subtitle: 'WEB DEVELOPMENT',
    description:
      'A selection of websites and web applications I have developed, contributed to and maintained. From production React applications to business websites, these projects reflect my experience in front-end development, full-stack technologies and creating practical digital experiences.',

    website: [
      {
        title: 'Personal Portfolio',
        url: 'https://ujwalrajeev.vercel.app',
        subtitle: 'Interactive Personal Portfolio',
        description:
          'An interactive portfolio designed around a vintage television interface. It brings together my work in software development, game development, photography and visual arts in an unconventional presentation. Built with a focus on responsive layouts, reusable components and interactive user experiences.',
        showcase: true,
        stack: [
          'React',
          'TypeScript',
          'Tailwind CSS',
          'Vite',
          'CSS Animations',
          'HTML',
          'CSS',
        ],
        image:
          'https://res.cloudinary.com/gnnnuuqz/image/upload/v1787755366/Screenshot_From_2026-08-26_15-41-02.png',
      },

      {
        title: 'The Artwork Labs',
        url: 'https://theartworklabs.com',
        subtitle: 'Creative Studio Website',
        description:
          'A website for The Artwork Labs, a creative venture bringing together technology, design and artistic work. Developed using React and TypeScript, with a combination of SCSS and Tailwind CSS for styling and Firebase for backend services.',
        showcase: true,
        stack: [
          'React',
          'TypeScript',
          'SCSS',
          'Tailwind CSS',
          'Vite',
          'Firebase',
          'HTML',
          'CSS',
        ],
        image: '/artworks/tal.png',
      },

      {
        title: 'ManagIn',
        url: '',
        subtitle: 'Enterprise Resource Management Application',
        description:
          'A professional project developed at QBurst for internal office resource management. Contributed to the front-end application, working with React, reusable UI components and application interfaces. The project is internal and cannot be publicly accessed.',
        showcase: false,
        stack: [
          'React',
          'TypeScript',
          'SCSS',
          'HTML',
          'CSS',
          'JavaScript',
          'REST APIs',
          'Redux',
          'Google Authentication',
        ],
        image: '/artworks/qburst.png',
      },

      {
        title: 'BookMySeat',
        url: '',
        subtitle: 'Office Seating Management Application',
        description:
          'An internal application developed at QBurst for managing office seating and related booking workflows. Contributed to the front-end development using React and TypeScript. Access is restricted because this was an internal company project.',
        showcase: false,
        stack: [
          'React',
          'TypeScript',
          'SCSS',
          'HTML',
          'CSS',
          'JavaScript',
          'REST APIs',
          'Redux',
          'Google Authentication',
        ],
        image: '/artworks/qburst2.png',
      },

      {
        title: 'India Cafe',
        url: 'https://indiacafe.co.uk',
        subtitle: 'Restaurant Website',
        description:
          'A website created for India Cafe to establish its online presence and showcase its restaurant offering. Worked on website development and customisation, including JavaScript-based enhancements and visual presentation.',
        showcase: true,
        stack: ['Wix', 'JavaScript', 'CMS', 'Photoshop'],
        image:
          'https://res.cloudinary.com/gnnnuuqz/image/upload/v1787755771/Screenshot_From_2026-08-26_15-48-18.png',
      },

      {
        title: 'Biriyaniwala',
        url: 'https://biriyaniwala.co.uk',
        subtitle: 'Restaurant Website',
        description:
          'A restaurant website developed to present the business online, communicate its offerings and provide visitors with an accessible browsing experience. Involved website customisation, visual design and JavaScript enhancements.',
        showcase: true,
        stack: ['Wix', 'JavaScript', 'CMS', 'Photoshop'],
        image:
          'https://res.cloudinary.com/gnnnuuqz/image/upload/v1787755770/Screenshot_From_2026-08-26_15-48-48.png',
      },

      {
        title: 'McBakes',
        url: 'https://mcbakes.co.uk',
        subtitle: 'Bakery Website',
        description:
          'A website for a bakery business, presenting its brand and products through a customised online experience. Worked on website development, visual presentation and JavaScript-based enhancements.',
        showcase: true,
        stack: ['Wix', 'JavaScript', 'CMS', 'Photoshop'],
        image:
          'https://res.cloudinary.com/gnnnuuqz/image/upload/v1787755771/Screenshot_From_2026-08-26_15-49-05.png',
      },
    ],
  },

  {
    id: 'CH 03',
    type: 'game',
    title: 'PORTFOLIO',
    subtitle: 'GAMES',
    image: '/background/games-background.png',
    description:
      'GAME DEVELOPMENT, GAMEPLAY PROGRAMMING & INTERACTIVE EXPERIENCES',

    game: [
      {
        title: 'WhisperLight',
        url: '',
        subtitle:
          'A first-person horror prototype combining Unreal Engine 5 and custom haptic hardware',
        description:
          "WhisperLight is a first-person horror game prototype developed using Unreal Engine 5, exploring how physical hardware and motion-based interaction can create a more immersive gaming experience.\n\nThe project features a custom-built physical flashlight controller powered by an ESP32 microcontroller and a GY-6500/GY-9250 motion sensor module. Instead of relying entirely on traditional keyboard and mouse controls, players can physically move and orient the controller to interact with the in-game flashlight. The hardware communicates wirelessly with Unreal Engine through UDP, transmitting motion and button input to control the virtual flashlight.\n\nThe controller also incorporates a physical button, LED indicator and vibration motor. These components provide additional interaction and feedback between the player and the game. Motion data is processed using sensor fusion with the Madgwick algorithm, alongside zero calibration to establish the controller's initial orientation. Haptic feedback was integrated to create a heartbeat-like vibration effect as the in-game ghost encounter timer approaches its end, helping build tension and anticipation.\n\nOn the game development side, I worked on Blueprint scripting, first-person character controls and movement, interaction systems, simple physics, environment construction, lighting, and the user interface and menu systems. I also worked on connecting the hardware input with the game logic through UDP communication and Unreal Engine's UDP receiver integration.\n\nThe project involved experimenting with hardware integration, wireless communication, motion sensing and immersive interaction, combining game development with embedded systems to explore alternative ways of experiencing a horror game.",
        stack: [
          'Unreal Engine 5',
          'Blueprint Visual Scripting',
          'ESP32',
          'C++',
          'UDP Networking',
          'Madgwick Sensor Fusion',
          'Motion Sensors',
          'Haptic Feedback',
          'Hardware-Software Integration',
          'Blender',
        ],
        image: '/artworks/game3.png',
      },

      {
        title: 'Scientist vs Virus',
        url: 'https://drive.google.com/file/d/1x3aZqPZHt2XBKUagxEsrO2q3HhJANjrs/view?usp=sharing',
        subtitle: 'A 2D mobile arcade game developed using Unity and C#',
        description:
          'Scientist vs Virus is a 2D mobile arcade game developed independently using Unity and C#. I was responsible for the complete game development process, from implementing the core gameplay mechanics and player controls to designing the level progression, collision systems, menus and user interface. The game features 12 levels and includes the gameplay systems and functionality required for a complete playable experience. I also created the visual assets using Adobe Photoshop. The game was published on the Google Play Store and is currently unlisted.',
        stack: ['Unity', 'C#', 'Adobe Photoshop'],
        image: '/artworks/game1.jpg',
      },

      {
        title: 'Piggy Dodge',
        url: 'https://drive.google.com/file/d/13Z-bEIoarvo7GvX2tC_RMwNvul8oT2tx/view?usp=sharing',
        subtitle:
          'A 2D arcade game focused on movement, obstacle avoidance and scoring',
        description:
          'Piggy Dodge is a 2D arcade game independently developed using Unity and C#. I handled the complete development of the game, including player movement, obstacle generation, collision detection, scoring, high-score tracking, game-over and restart systems, and the user interface. I also worked on creating and integrating the visual assets using Adobe Photoshop. The game was published on the Google Play Store and is currently unlisted.',
        stack: ['Unity', 'C#', 'Adobe Photoshop'],
        image: '/artworks/game2.png',
      },

      {
        title: 'Spy Glass',
        url: 'https://sebastian-rolin.itch.io/spy-glass',
        subtitle:
          'A narrative-driven visual novel developed using Ren’Py and Python',
        description:
          'Spy Glass is a team-developed visual novel set in an alternate-history version of 1960s America. Created as part of a university project, the game combines narrative storytelling, dialogue and interactive gameplay. I worked as the Lead Programmer and primary game programmer, developing gameplay functionality, implementing a coffee-making mechanic, customising the Ren’Py interface and integrating dialogue and branching narrative elements. The project gave me experience working within a collaborative game development team.',
        stack: ['Ren’Py', 'Python'],
        image:
          'https://img.itch.zone/aW1hZ2UvMzMwNDA4Mi8yMDk2NjI1NS5wbmc=/original/T%2FBaHz.png',
      },

      {
        title: 'Draw to Defeat',
        url: '',
        subtitle:
          'An experimental drawing-based game using a custom machine learning model',
        description:
          "Draw to Defeat is an experimental drawing-based game prototype developed using Python and Pygame. I developed the game and its drawing-based interaction system, integrating a custom-trained machine learning classification model based on Google's Quick, Draw! dataset. The game allows players to draw objects through an in-game interface, which are then processed by the model for recognition and used as part of the gameplay experience. I worked on preparing and integrating the model, connecting its predictions to the game logic and building the overall gameplay prototype. I also explored the possibility of extending the experience into multiplayer gameplay.",
        stack: [
          'Python',
          'Pygame',
          'Machine Learning',
          'Google Quick, Draw! Dataset',
        ],
      },

      {
        title: 'Networked Ping Pong',
        url: '',
        subtitle:
          'A networking prototype exploring real-time multiplayer communication using Python',
        description:
          'Networked Ping Pong is a multiplayer game prototype developed using Python, exploring real-time communication between connected game instances. I developed the prototype and implemented UDP-based network communication using Python socket programming to exchange game data between players. The project helped me experiment with network communication, synchronising game state and understanding the technical challenges involved in developing multiplayer experiences.',
        stack: ['Python', 'UDP Networking', 'Socket Programming'],
      },
    ],
  },

  {
    id: 'CH 04',
    type: 'art',
    title: 'PORTFOLIO',
    subtitle: 'TRADITIONAL ART',
    image: '/background/art-background.jpg',
    description:
      'A collection of my traditional artwork, featuring drawings, sketches and paintings. I enjoy experimenting with different subjects, techniques and mediums, using art as a way to explore ideas and express creativity.',
    images: [
      '/artworks/drawing1.png',
      '/artworks/drawing2.png',
      '/artworks/drawing3.png',
      '/artworks/drawing4.png',
      '/artworks/drawing5.png',
      '/artworks/drawing6.png',
      '/artworks/drawing7.png',
      '/artworks/drawing8.png',
      '/artworks/drawing9.png',
      '/artworks/drawing10.png',
      '/artworks/drawing11.png',
      '/artworks/drawing12.png',
      '/artworks/drawing13.png',
      '/artworks/drawing14.png',
      '/artworks/drawing15.png',
    ],
  },

  {
    id: 'CH 05',
    type: 'art',
    title: 'PORTFOLIO',
    subtitle: 'PHOTOGRAPHY',
    image: '/background/photography-background.jpg',
    description:
      'A collection of moments, places and perspectives captured through my lens. I enjoy exploring light, composition, colours and visual storytelling through photography. Each photograph represents a moment or detail that caught my attention. Explore more of my work on Instagram.',
    images: [
      '/artworks/photography1.png',
      '/artworks/photography2.png',
      '/artworks/photography3.png',
      '/artworks/photography4.png',
      '/artworks/photography5.png',
      '/artworks/photography6.png',
      '/artworks/photography7.png',
      '/artworks/photography8.png',
      '/artworks/photography9.png',
      '/artworks/photography10.png',
      '/artworks/photography11.png',
      '/artworks/photography12.png',
      '/artworks/photography13.png',
      '/artworks/photography14.png',
      '/artworks/photography15.png',
      '/artworks/photography16.png',
      '/artworks/photography17.png',
      '/artworks/photography18.png',
    ],
  },

  {
    id: 'CH 06',
    type: 'media',
    title: 'PORTFOLIO',
    subtitle: 'VISUAL DESIGN & CREATIVE MEDIA',
    image: '/background/media-background.svg',
    description:
      'A collection of creative work spanning graphic design, photo editing and video production. I have created visual content and design materials for businesses across the UK and India, exploring different styles and approaches to visual communication. I also enjoy photography, cinematography, video editing and experimenting with visual storytelling. Here are a few selected video projects.',
    links: [
      'https://www.youtube.com/watch?v=0BhDE2ikQ_Y',
      'https://www.youtube.com/watch?v=GSeE-w3Nta8',
      'https://www.youtube.com/watch?v=8QbxBSIiNnI',
    ],
  },

  {
    id: 'CH 07',
    type: 'about',
    title: 'ABOUT ME',
    description: 'A LITTLE ABOUT THE PERSON BEHIND THE WORK',
    image: '/background/about-background.jpg',
    sections: [
      {
        title: 'WHO I AM',
        content:
          "I'm Ujwal Rajeev, a Software Developer, Game Developer and Artist with a background in Computer Science and Game Development. I enjoy exploring the intersection of technology, creativity and storytelling. From building web applications and interactive games to photography, filmmaking and traditional art, I like experimenting with ideas and bringing them to life.",
      },
      {
        title: 'EDUCATION',
        timeline: [
          {
            year: '2024 - 2026',
            title: 'MSc Game Development',
            place: 'Abertay University, Dundee, Scotland',
          },
          {
            year: '2018 - 2022',
            title: 'B.Tech Computer Science & Engineering',
            place: 'Federal Institute of Science and Technology, Kerala, India',
          },
        ],
      },
      {
        title: 'EXPERIENCE',
        timeline: [
          {
            year: '2024 - 2025',
            title: 'Web Developer, Graphic Designer & IT Lead',
            place: 'BK Ventures',
          },
          {
            year: '2022 - 2024',
            title: 'Software Engineer',
            place: 'QBurst, Kozhikode, Kerala, India',
          },
        ],
      },
      {
        title: 'BEYOND DEVELOPMENT',
        content:
          "Outside software and game development, I enjoy photography, cinematography, video editing, graphic design and traditional art. I'm curious about how things work, enjoy learning new skills and often find inspiration in completely different creative fields.",
      },
      {
        title: 'LANGUAGES',
        list: ['English', 'Malayalam', 'Hindi', 'Tamil'],
      },
    ],
  },

  {
    id: 'CH 08',
    type: 'contact',
    title: 'CONTACT',
    description: "LET'S CREATE SOMETHING TOGETHER",
    image: '/background/contact-background.jpg',
    contact: {
      email: 'ujwalrajeev@gmail.com',
      phone: '+91 96338 59158',
      instagram: 'https://instagram.com/ujwalrajeev',
      github: 'https://github.com/ujwalrajeev',
      location: 'India · Open to Relocation',
      availability: 'Open to Full-time, Part-time and Freelance Opportunities',
    },
  },
];

function SettingRow({
  label,
  enabled,
  onToggle,
}: {
  label: string;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between border-b border-[#4d4425] pb-3">
      <span className="tracking-[0.25em]">{label}</span>

      <button
        onClick={onToggle}
        className={`w-20 rounded border px-3 py-1 transition ${
          enabled
            ? 'border-green-400 bg-green-700 text-white'
            : 'border-red-400 bg-red-800 text-white'
        }`}
      >
        {enabled ? 'ON' : 'OFF'}
      </button>
    </div>
  );
}

export default function Television() {
  const [tvOn, setTvOn] = useState(false);
  const [boot, setBoot] = useState(false);
  const [channel, setChannel] = useState(0);
  const [volume, setVolume] = useState(5);
  const [menu, setMenu] = useState(false);
  const [changing, setChanging] = useState(false);
  const [showVolume, setShowVolume] = useState(false);
  const [showChannel, setShowChannel] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [scanlinesEnabled, setScanlinesEnabled] = useState(true);

  const powerSound = useRef(new Audio('/sounds/turn-on.mp3'));
  const backgroundNoise = useRef(new Audio('/sounds/background-noise.mp3'));
  const backgroundMusic = useRef(
    new Audio('/sounds/background-playing-voice.mp3')
  );
  const channelChangeSound = useRef(new Audio('/sounds/channel-change.mp3'));

  useEffect(() => {
    backgroundNoise.current.loop = true;
    backgroundNoise.current.play();
  });

  useEffect(() => {
    backgroundMusic.current.loop = true;

    if (tvOn) {
      backgroundMusic.current.play();
    } else {
      backgroundMusic.current.pause();
      backgroundMusic.current.currentTime = 0;
    }
  }, [tvOn]);

  useEffect(() => {
    function keyboard(e: KeyboardEvent) {
      if (!tvOn) return;

      if (e.key === 'ArrowRight') {
        nextChannel();
      }

      if (e.key === 'ArrowLeft') {
        previousChannel();
      }

      if (e.key === 'ArrowUp') {
        setVolume((v) => Math.min(10, v + 1));
        showVolumeOverlay();
      }

      if (e.key === 'ArrowDown') {
        setVolume((v) => Math.max(0, v - 1));
        showVolumeOverlay();
      }

      if (e.key === 'Escape') {
        setMenu(false);
      }
    }

    window.addEventListener('keydown', keyboard);

    return () => {
      window.removeEventListener('keydown', keyboard);
    };
  });

  useEffect(() => {
    const allSounds = [
      powerSound,
      backgroundNoise,
      backgroundMusic,
      channelChangeSound,
    ];

    allSounds.forEach((sound) => {
      sound.current.volume = volume / 10;
    });
  }, [volume]);

  function powerOn() {
    setBoot(true);
    powerSound.current.play();

    setTimeout(() => {
      setTvOn(true);
      setBoot(false);
    }, 1800);
  }

  function powerOff() {
    setBoot(true);
    powerSound.current.play();

    setTimeout(() => {
      setTvOn(false);
      setMenu(false);
      setBoot(false);
    }, 1200);
  }

  function changeChannel(index: number) {
    if (index < 0) index = channels.length - 1;
    if (index >= channels.length) index = 0;
    channelChangeSound.current.play();

    setChanging(true);

    setTimeout(() => {
      setChannel(index);
      setChanging(false);
      showChannelOverlay();
      channelChangeSound.current.pause();
    }, 600);
  }

  function nextChannel() {
    changeChannel(channel + 1);
  }

  function previousChannel() {
    changeChannel(channel - 1);
  }

  function showChannelOverlay() {
    setShowChannel(true);

    setTimeout(() => {
      setShowChannel(false);
    }, 300);
  }

  function showVolumeOverlay() {
    setShowVolume(true);

    setTimeout(() => {
      setShowVolume(false);
    }, 1500);
  }

  function openWebsite(url: string, showcase?: boolean) {
    if (showcase) {
      window.open(url, '_blank');
    } else {
      alert(
        "Sorry as this project is company's internal project it is not available for public viewing."
      );
    }
  }

  const getYoutubeId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/);

    return match ? match[1] : null;
  };

  return (
    <div className="tv-stage flex h-screen w-screen items-center justify-center p-6">
      <img
        className="background-media"
        src="/background/vintage-room.avif"
        alt="Vintage room background"
      />

      <div className="tv-body flex h-[92vh] w-[94vw] max-w-[1500px] flex-col p-8">
        <div className="mb-5 flex items-center justify-between">
          <div>
            {/* <h1 className="brand">UJWAL RAJEEV</h1>
            <p className="model"></p> */}
          </div>
        </div>

        <div className="flex min-h-0 flex-1 gap-6">
          {/*-------------------------------------------- SCREEN ---------------------------------------------------*/}

          <div className="crt-frame relative min-h-0 flex-1 overflow-hidden">
            {!tvOn && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black text-center font-mono text-[#e8c56a]">
                <p className="text-2xl font-bold text-[#e8c56a]">NO SIGNAL</p>
                <p className="text-xm text-[#c5b57d]">PRESS POWER BUTTON</p>
                <p>Best viewed on desktop</p>
              </div>
            )}
            {tvOn && channels[channel].image && (
              <img
                src={channels[channel].image}
                className="screen-image absolute inset-0 h-full w-full object-cover"
              />
            )}
            <div className="screen-dark absolute inset-0" />
            {boot && (
              <div
                className={`crt-transition ${tvOn ? 'crt-off' : 'crt-on'} `}
              />
            )}
            {changing && (
              <div className="static-effect absolute inset-0 z-40" />
            )}

            {tvOn && (
              <div className="screen-content scrollbar-hide relative z-10 overflow-y-auto">
                {channels[channel].type === 'home' && (
                  <div className="home-channel flex h-full w-full flex-col items-center justify-center px-6 py-8 text-center">
                    <p className="mb-4 text-xs font-semibold tracking-[0.4em] text-[#e8c56a]">
                      WELCOME TO MY PORTFOLIO
                    </p>

                    <h1 className="text-3xl font-bold tracking-[0.18em] text-[#e8c56a] md:text-4xl">
                      {channels[channel].title}
                    </h1>

                    <h2 className="mt-5 max-w-2xl text-lg leading-relaxed font-semibold tracking-wide text-white md:text-2xl">
                      {channels[channel].heading}
                    </h2>

                    <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 md:text-base">
                      {channels[channel].description}
                    </p>

                    <div className="mt-8 flex flex-col items-center gap-2">
                      <span className="text-xs tracking-[0.25em] text-[#e8c56a]">
                        EXPLORE THE CHANNELS
                      </span>
                      <span className="text-xs tracking-wider text-white/50">
                        USE THE TV CONTROLS OR ARROW KEYS
                      </span>
                    </div>
                  </div>
                )}

                {channels[channel].type === 'web' && (
                  <div className="web-channel h-full w-full px-6 py-4">
                    <h1 className="text-4xl tracking-[0.25em]">
                      {channels[channel].title}
                    </h1>

                    <h2 className="mt-2 text-sm tracking-[0.3em] text-[#e8c56a]">
                      {channels[channel].subtitle}
                    </h2>

                    {channels[channel].description && (
                      <p className="mt-5 max-w-3xl text-sm leading-7 text-white/75">
                        {channels[channel].description}
                      </p>
                    )}

                    <div className="mt-10 flex flex-col gap-10">
                      {channels[channel].website?.map((website, index) => (
                        <article
                          key={website.title}
                          className="web-project-card border-b border-[#e8c56a]/30 pb-8 last:border-b-0"
                        >
                          <div className="flex flex-col gap-5 md:flex-row">
                            <div
                              className={`web-image-container relative aspect-video w-full shrink-0 overflow-hidden rounded-md border border-[#e8c56a]/40 md:w-[320px] lg:w-[380px] ${
                                website.showcase ? 'cursor-pointer' : ''
                              }`}
                              onClick={() => {
                                if (website.showcase) {
                                  openWebsite(website.url, true);
                                }
                              }}
                            >
                              {website.image && (
                                <img
                                  src={website.image}
                                  alt={`${website.title} website screenshot`}
                                  loading="lazy"
                                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                                />
                              )}

                              <div className="absolute top-2 right-2 rounded-sm bg-black/75 px-3 py-1 text-[10px] tracking-widest text-[#e8c56a]">
                                {website.showcase
                                  ? 'PUBLIC PROJECT'
                                  : 'PRIVATE PROJECT'}
                              </div>
                            </div>

                            <div className="flex min-w-0 flex-1 flex-col items-start">
                              <p className="mb-1 text-xs tracking-[0.2em] text-[#e8c56a]/70">
                                PROJECT {String(index + 1).padStart(2, '0')}
                              </p>

                              <h3 className="text-2xl font-bold tracking-wider text-[#e8c56a]">
                                {website.title}
                              </h3>

                              <p className="mt-2 text-sm leading-relaxed font-semibold text-white">
                                {website.subtitle}
                              </p>

                              {website.description && (
                                <p className="mt-3 text-sm leading-7 text-white/75">
                                  {website.description}
                                </p>
                              )}

                              {website.stack?.length > 0 && (
                                <div className="mt-4">
                                  <p className="mb-2 text-xs font-bold tracking-[0.2em] text-[#e8c56a]">
                                    TECHNOLOGIES & TOOLS
                                  </p>

                                  <div className="mt-2 flex flex-wrap gap-2">
                                    {website.stack.map((technology) => (
                                      <span
                                        key={technology}
                                        className="rounded-sm border border-[#e8c56a]/40 bg-[#e8c56a]/10 px-2 py-1 text-xs text-[#f5e6bd]"
                                      >
                                        {technology}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {website.showcase && website.url ? (
                                <button
                                  className="osd-download-btn mt-5"
                                  onClick={() => openWebsite(website.url, true)}
                                  aria-label={`Visit ${website.title} website`}
                                >
                                  VISIT WEBSITE
                                </button>
                              ) : (
                                <span className="mt-5 text-xs tracking-widest text-white/50">
                                  <span className="text-[#e8c56a]">●</span>{' '}
                                  ACCESS RESTRICTED
                                </span>
                              )}
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {channels[channel].type === 'game' && (
                  <div className="game-channel h-full w-full px-6 py-6">
                    <div className="mb-8">
                      <h1 className="text-4xl tracking-[0.25em]">
                        {channels[channel].title}
                      </h1>

                      <h2 className="text-xl font-bold tracking-[0.3em] text-[#e8c56a]">
                        {channels[channel].subtitle}
                      </h2>

                      <p className="mt-3 text-sm tracking-[0.15em] text-[#e8c56a]">
                        {channels[channel].description}
                      </p>

                      <div className="mt-5 h-px w-full bg-[#e8c56a]/40" />
                    </div>

                    <div className="flex flex-col gap-10">
                      {channels[channel].game?.map((game, index) => (
                        <article
                          key={game.title}
                          className="game-card flex flex-col gap-5 border-b border-[#e8c56a]/30 pb-8 last:border-b-0"
                        >
                          <div className="flex flex-col gap-5 md:flex-row">
                            {game.image && (
                              <div className="game-image-container w-full shrink-0 overflow-hidden rounded-md border border-[#e8c56a]/40 md:w-64 lg:h-64 lg:w-[30rem]">
                                <img
                                  src={game.image}
                                  alt={`${game.title} game screenshot`}
                                  loading="lazy"
                                  className="h-full min-h-40 w-full object-cover transition-transform duration-500 hover:scale-105"
                                />
                              </div>
                            )}

                            <div className="flex min-w-0 flex-1 flex-col items-start">
                              <p className="mb-1 text-xs tracking-[0.2em] text-[#e8c56a]/70">
                                PROJECT {String(index + 1).padStart(2, '0')}
                              </p>

                              <h3 className="text-2xl font-bold tracking-wider text-[#e8c56a]">
                                {game.title}
                              </h3>

                              <p className="mt-2 text-sm leading-relaxed font-semibold">
                                {game.subtitle}
                              </p>

                              {game.description && (
                                <p className="mt-3 text-sm leading-7 text-white/80">
                                  {game.description}
                                </p>
                              )}

                              {game.stack?.length > 0 && (
                                <div className="mt-4">
                                  <p className="mb-2 text-xs font-bold tracking-[0.2em] text-[#e8c56a]">
                                    TECHNOLOGIES & TOOLS
                                  </p>

                                  <div className="mt-2 flex flex-wrap gap-2">
                                    {game.stack.map((technology) => (
                                      <span
                                        key={technology}
                                        className="rounded-sm border border-[#e8c56a]/40 bg-[#e8c56a]/10 px-2 py-1 text-xs text-[#f5e6bd]"
                                      >
                                        {technology}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {game.url && (
                                <button
                                  className="osd-download-btn mt-5"
                                  onClick={() =>
                                    window.open(
                                      game.url,
                                      '_blank',
                                      'noopener,noreferrer'
                                    )
                                  }
                                  aria-label={`Open ${game.title} project`}
                                >
                                  {game.title === 'Spy Glass'
                                    ? 'PLAY GAME'
                                    : 'VIEW PROJECT'}
                                </button>
                              )}
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {channels[channel].type === 'art' && (
                  <div className="art-channel h-full w-full px-6 py-4">
                    <h1 className="text-4xl tracking-[0.25em]">
                      {channels[channel].title}
                    </h1>

                    <h2 className="mt-2 text-xl font-bold tracking-[0.3em] text-[#e8c56a]">
                      {channels[channel].subtitle}
                    </h2>

                    {channels[channel].description && (
                      <p className="mt-4 max-w-3xl text-sm leading-7 text-white/75">
                        {channels[channel].description}
                      </p>
                    )}

                    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {channels[channel].images?.map((image, index) => (
                        <figure
                          key={image}
                          className="artwork-card group relative overflow-hidden rounded-md border border-[#e8c56a]/30 bg-[#17170f]"
                        >
                          <div className="aspect-[4/3] overflow-hidden">
                            <img
                              src={image}
                              alt={`${channels[channel].subtitle} artwork ${index + 1}`}
                              loading="lazy"
                              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>

                          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-4 pt-8 pb-3">
                            <p className="text-xs tracking-[0.2em] text-[#e8c56a]">
                              ARTWORK {String(index + 1).padStart(2, '0')}
                            </p>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                )}

                {channels[channel].type === 'media' && (
                  <div className="media-channel h-full w-full px-6 py-4">
                    <h1 className="text-4xl tracking-[0.25em]">
                      {channels[channel].title}
                    </h1>

                    <h2 className="mt-2 text-xl font-bold tracking-[0.3em] text-[#e8c56a]">
                      {channels[channel].subtitle}
                    </h2>

                    {channels[channel].description && (
                      <p className="mt-4 max-w-3xl text-sm leading-7 text-white/75">
                        {channels[channel].description}
                      </p>
                    )}

                    <div className="mt-10 grid w-full grid-cols-1 gap-8 sm:grid-cols-2">
                      {channels[channel].links?.map((link, index) => {
                        const id = getYoutubeId(link);

                        return (
                          <a
                            key={link}
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="media-card group block min-w-0"
                            aria-label={`Watch video ${index + 1} on YouTube`}
                          >
                            <div className="relative aspect-video overflow-hidden rounded-md border border-[#e8c56a]/40 bg-[#17170f]">
                              {id && (
                                <img
                                  src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
                                  alt={`Video ${index + 1} thumbnail`}
                                  loading="lazy"
                                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                              )}

                              <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors duration-300 group-hover:bg-black/40">
                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e8c56a] text-xl text-black shadow-lg transition-transform duration-300 group-hover:scale-110">
                                  ▶
                                </div>
                              </div>

                              <div className="absolute top-2 left-2 rounded-sm bg-black/75 px-3 py-1 text-[10px] tracking-widest text-[#e8c56a]">
                                VIDEO {String(index + 1).padStart(2, '0')}
                              </div>

                              <div className="absolute right-2 bottom-2 rounded-sm bg-black/75 px-2 py-1 text-[10px] tracking-widest text-white">
                                YOUTUBE
                              </div>
                            </div>

                            <div className="mt-3 flex items-center justify-between gap-3">
                              <p className="text-sm font-bold tracking-wider text-white transition-colors group-hover:text-[#e8c56a]">
                                VIDEO {String(index + 1).padStart(2, '0')}
                              </p>

                              <span className="text-xs tracking-widest text-[#e8c56a]">
                                WATCH VIDEO ↗
                              </span>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}

                {channels[channel].type === 'about' && (
                  <div className="about-channel min-h-full w-full px-5 py-6 text-left md:px-8 md:py-8">
                    <h1 className="text-3xl tracking-[0.25em] md:text-4xl">
                      {channels[channel].title}
                    </h1>

                    <h2 className="mt-2 text-sm font-bold tracking-[0.2em] text-[#e8c56a] md:text-base md:tracking-[0.3em]">
                      {channels[channel].description}
                    </h2>

                    <div className="mt-8 flex flex-col gap-9">
                      {channels[channel].sections?.map((section) => (
                        <section key={section.title}>
                          <h3 className="mb-4 border-l-4 border-[#e8c56a] pl-3 text-base font-bold tracking-[0.15em] text-[#e8c56a] md:text-xl md:tracking-[0.2em]">
                            {section.title}
                          </h3>

                          {section.content && (
                            <p className="max-w-4xl text-sm leading-7 text-gray-200 md:text-base">
                              {section.content}
                            </p>
                          )}

                          {section.list && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {section.list.map((item) => (
                                <span
                                  key={item}
                                  className="rounded border border-[#e8c56a]/30 bg-black/30 px-3 py-1.5 text-xs leading-relaxed text-gray-200 transition-colors hover:border-[#e8c56a]/70 hover:text-[#e8c56a] md:text-sm"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          )}

                          {section.timeline && (
                            <div className="mt-3 flex flex-col gap-4">
                              {section.timeline.map((item) => (
                                <div
                                  key={`${item.year}-${item.title}`}
                                  className="flex flex-col gap-1 border-l-2 border-[#e8c56a]/40 pl-4 sm:flex-row sm:gap-5"
                                >
                                  <div className="shrink-0 font-mono text-sm text-[#e8c56a] sm:w-32">
                                    {item.year}
                                  </div>

                                  <div className="min-w-0">
                                    <p className="leading-relaxed font-semibold text-white">
                                      {item.title}
                                    </p>

                                    {item.place && (
                                      <p className="mt-1 text-sm leading-relaxed text-gray-400">
                                        {item.place}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </section>
                      ))}
                    </div>
                  </div>
                )}

                {channels[channel].type === 'contact' && (
                  <div className="flex h-full w-full flex-col px-6 py-6 md:px-8">
                    <h1 className="text-4xl tracking-[0.25em]">
                      {channels[channel].title}
                    </h1>

                    <h2 className="mt-2 text-sm font-bold tracking-[0.25em] text-[#e8c56a] md:text-lg">
                      {channels[channel].description}
                    </h2>

                    <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75">
                      Have a project in mind, an interesting opportunity, or
                      simply want to connect? I'd be happy to hear from you.
                    </p>

                    <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                      <a
                        href={`mailto:${channels[channel].contact?.email}`}
                        className="flex min-w-0 items-center gap-4 rounded-lg border border-[#e8c56a]/30 bg-black/20 px-4 py-4 transition duration-300 hover:border-[#e8c56a] hover:bg-[#e8c56a]/10"
                      >
                        <FaEnvelope className="shrink-0 text-2xl text-[#e8c56a]" />
                        <div className="min-w-0">
                          <p className="text-xs tracking-[0.2em] text-[#c5b57d]">
                            EMAIL
                          </p>
                          <p className="text-sm break-all text-white md:text-base">
                            {channels[channel].contact?.email}
                          </p>
                        </div>
                      </a>

                      {channels[channel].contact?.phone && (
                        <a
                          href={`tel:${channels[channel].contact.phone}`}
                          className="flex min-w-0 items-center gap-4 rounded-lg border border-[#e8c56a]/30 bg-black/20 px-4 py-4 transition duration-300 hover:border-[#e8c56a] hover:bg-[#e8c56a]/10"
                        >
                          <FaPhone className="shrink-0 text-2xl text-[#e8c56a]" />
                          <div className="min-w-0">
                            <p className="text-xs tracking-[0.2em] text-[#c5b57d]">
                              PHONE
                            </p>
                            <p className="text-sm text-white md:text-base">
                              {channels[channel].contact.phone}
                            </p>
                          </div>
                        </a>
                      )}

                      <a
                        href={channels[channel].contact?.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-w-0 items-center gap-4 rounded-lg border border-[#e8c56a]/30 bg-black/20 px-4 py-4 transition duration-300 hover:border-[#e8c56a] hover:bg-[#e8c56a]/10"
                      >
                        <FaInstagram className="shrink-0 text-2xl text-[#e8c56a]" />
                        <div className="min-w-0">
                          <p className="text-xs tracking-[0.2em] text-[#c5b57d]">
                            INSTAGRAM
                          </p>
                          <p className="text-sm text-white md:text-base">
                            @ujwalrajeev
                          </p>
                        </div>
                      </a>

                      <a
                        href={channels[channel].contact?.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-w-0 items-center gap-4 rounded-lg border border-[#e8c56a]/30 bg-black/20 px-4 py-4 transition duration-300 hover:border-[#e8c56a] hover:bg-[#e8c56a]/10"
                      >
                        <FaGithub className="shrink-0 text-2xl text-[#e8c56a]" />
                        <div className="min-w-0">
                          <p className="text-xs tracking-[0.2em] text-[#c5b57d]">
                            GITHUB
                          </p>
                          <p className="text-sm text-white md:text-base">
                            github.com/ujwalrajeev
                          </p>
                        </div>
                      </a>
                    </div>

                    <div className="mt-8 border-t border-[#e8c56a]/20 pt-6 text-center">
                      <FaMapMarkerAlt className="mx-auto mb-3 text-xl text-[#e8c56a]" />

                      <p className="text-sm tracking-wider text-white">
                        {channels[channel].contact?.location}
                      </p>

                      <p className="mt-4 text-xs leading-6 tracking-[0.12em] text-[#e8c56a]">
                        {channels[channel].contact?.availability}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {tvOn && (
              <div className="channel-number">{channels[channel].id}</div>
            )}

            {/*----------------------------------------------------------- MENU ---------------------------------------------------*/}

            {menu && tvOn && (
              <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/92 font-mono text-[#e8c56a]">
                <h2 className="mb-8 text-3xl tracking-[0.4em] underline">
                  MAIN MENU
                </h2>

                <div className="flex flex-col gap-4 text-center">
                  {channels.map((item, index) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        changeChannel(index);

                        setMenu(false);
                      }}
                      className={`tracking-[0.3em] transition hover:text-white ${channel === index ? 'text-white' : 'text-[#c5b57d]'} `}
                    >
                      {channel === index ? '▶ ' : ''}

                      {item.title +
                        (item.subtitle ? ` [${item.subtitle}]` : '')}
                    </button>
                  ))}
                </div>

                <div className="mt-10 flex flex-col items-center gap-1 text-center text-[#c5b57d]">
                  <p className="text-xs opacity-70">← → SELECT CHANNEL</p>
                  <p className="text-xs opacity-70">↑ ↓ ADJUST VOLUME</p>
                </div>
              </div>
            )}

            {settingsOpen && tvOn && (
              <div className="absolute inset-0 z-[120] flex items-center justify-center bg-black/85 font-mono">
                <div className="w-[520px] max-w-[90%] rounded-lg border-2 border-[#e8c56a] bg-[#111] p-8 text-[#e8c56a] shadow-[0_0_25px_rgba(232,197,106,.3)]">
                  <h2 className="mb-8 text-center text-3xl tracking-[0.35em]">
                    SETTINGS
                  </h2>

                  <div className="space-y-5">
                    <SettingRow
                      label="SCANLINES"
                      enabled={scanlinesEnabled}
                      onToggle={() => setScanlinesEnabled(!scanlinesEnabled)}
                    />
                  </div>

                  <div className="mt-8 text-center">
                    <button
                      onClick={() => setSettingsOpen(false)}
                      className="rounded border border-[#e8c56a] px-6 py-2 hover:bg-[#e8c56a] hover:text-black"
                    >
                      CLOSE
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/*----------------------------------------------------------- VOLUME DISPLAY ---------------------------------------------------*/}
            {showVolume && tvOn && (
              <div className="absolute bottom-10 left-1/2 z-50 -translate-x-1/2 bg-black/70 px-8 py-4 font-mono tracking-widest text-[#e8c56a]">
                VOLUME
                <div className="mt-3">
                  {'█'.repeat(volume)}

                  {'░'.repeat(10 - volume)}
                </div>
              </div>
            )}
            {/*----------------------------------------------------------- CHANNEL DISPLAY ---------------------------------------------------*/}
            {showChannel && tvOn && (
              <div className="absolute top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 bg-black/50 px-10 py-5 font-mono text-3xl tracking-[0.4em] text-[#e8c56a]">
                {channels[channel].id}
              </div>
            )}
            {/*----------------------------------------------------------- SCANLINES ---------------------------------------------------*/}
            {tvOn && scanlinesEnabled && (
              <div className="scanlines absolute inset-0" />
            )}
          </div>

          <div className="tv-speaker">
            <div className="speaker-grid h-full" />
          </div>
        </div>

        {/*--------------------------------------------------------------- Controls ---------------------------------------------------*/}

        <div className="controls mt-6 flex w-full items-center justify-between gap-5">
          <div className="flex items-center gap-5">
            <button
              onClick={tvOn ? powerOff : powerOn}
              className="power-button"
            >
              <FaPowerOff
                className={`text-3xl ${tvOn ? 'text-red-500' : 'text-gray-400'} `}
              />
            </button>

            <Knob
              label="CHANNEL"
              value={channel}
              min={0}
              max={channels.length - 1}
              onChange={changeChannel}
            />

            <Knob
              label="VOLUME"
              value={volume}
              min={0}
              max={10}
              onChange={(v) => {
                setVolume(v);
                showVolumeOverlay();
              }}
            />
            <button onClick={() => setMenu(!menu)} className="menu-button">
              MENU
            </button>

            <button
              onClick={() => setSettingsOpen(!settingsOpen)}
              className="menu-button"
            >
              SETTINGS
            </button>
          </div>

          {/* <div className="relative mt-3 w-fit rotate-[-2deg] rounded-sm border border-[#b5a477] bg-[#d8c89a] px-5 py-3 text-center text-[#4b4030] shadow-[2px_4px_8px_rgba(0,0,0,0.6)] before:pointer-events-none before:absolute before:inset-0 before:rounded-sm before:bg-gradient-to-br before:from-white/40 before:via-transparent before:to-black/10">
            <div className="relative z-10">
              <p className="mt-1 text-[9px] font-bold tracking-[0.2em]">
                UJWAL RAJEEV • 2026
              </p>

              <div className="my-2 border-t border-[#4b4030]/30" />

              <p className="text-[8px] leading-relaxed tracking-[0.15em]">
                CREATED IN REACT
                <br />
                (EXPLORE THE WEBSITE
                <br />
                TRY BUTTONS AND ARROW KEYS)
              </p>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
}
