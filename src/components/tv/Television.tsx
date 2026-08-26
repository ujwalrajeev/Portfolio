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
    heading: 'FRONT-END DEVELOPMENT WITH A CREATIVE EDGE',
    description:
      'I’m a front-end developer and software engineer who enjoys turning ideas and designs into responsive, interactive websites. I work with React, JavaScript, TypeScript, HTML and CSS/SCSS, with experience building and maintaining production websites and web applications. I combine technical problem-solving with an interest in visual design, usability and interaction to create websites that are both functional and engaging.',
  },

  {
    id: 'CH 02',
    type: 'web',
    title: 'PORTFOLIO',
    subtitle: 'WEBSITES & WEBAPPS',
    description:
      'A collection of my web development projects, showcasing my skills in creating responsive and interactive websites.',
    website: [
      {
        title: 'Portfolio Website (This)',
        url: 'https://ujwalrajeev.vercel.app',
        subtitle: 'Portfolio Website',
        showcase: true,
        stack: ['React', 'TypeScript', 'TailwindCSS', 'Vite'],
        image:
          'https://res.cloudinary.com/gnnnuuqz/image/upload/v1787755366/Screenshot_From_2026-08-26_15-41-02.png',
      },
      {
        title: 'The Artwork Labs',
        url: 'https://theartworklabs.com',
        subtitle: 'Art Studio website',
        showcase: true,
        stack: [
          'React',
          'SCSS',
          'TypeScript',
          'TailwindCSS',
          'Vite',
          'Firebase',
        ],
        image: '/artworks/tal.png',
      },
      {
        title: 'ManagIn',
        url: '',
        subtitle:
          'Internal Project for resource management in offices (Access restricted as it is an internal project)',
        showcase: false,
        stack: ['React', 'SCSS', 'TypeScript', 'Django'],
        image: '/artworks/qburst.png',
      },
      {
        title: 'BookMySeat',
        url: '',
        subtitle:
          'Internal Project for seating management in offices (Access restricted as it is an internal project)',
        showcase: false,
        stack: ['React', 'SCSS', 'TypeScript', 'Django'],
        image: '/artworks/qburst2.png',
      },
      {
        title: 'India Cafe',
        url: 'https://indiacafe.co.uk',
        subtitle: 'Restaurant Website',
        showcase: true,
        stack: ['Wix', 'JavaScript'],
        image:
          'https://res.cloudinary.com/gnnnuuqz/image/upload/v1787755771/Screenshot_From_2026-08-26_15-48-18.png',
      },
      {
        title: 'Biriyaniwala',
        url: 'https://biriyaniwala.co.uk',
        subtitle: 'Restaurant Website',
        showcase: true,
        stack: ['Wix', 'JavaScript'],
        image:
          'https://res.cloudinary.com/gnnnuuqz/image/upload/v1787755770/Screenshot_From_2026-08-26_15-48-48.png',
      },
      {
        title: 'McBakes',
        url: 'https://mcbakes.co.uk',
        subtitle: 'Bakery Website',
        showcase: true,
        stack: ['Wix', 'JavaScript'],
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
    description: 'Game design and developement',
    game: [
      {
        title: 'Scientist vs Virus',
        url: 'https://drive.google.com/file/d/1x3aZqPZHt2XBKUagxEsrO2q3HhJANjrs/view?usp=sharing',
        subtitle:
          'A 2D Game built in Unity and published on Google Play Store (currently unlisted)',
        description: '',
        stack: ['Unity', 'C#', 'Photoshop (for some assets)'],
        image: '/artworks/game1.jpg',
      },
      {
        title: 'Piggy Dodge',
        url: 'https://drive.google.com/file/d/13Z-bEIoarvo7GvX2tC_RMwNvul8oT2tx/view?usp=sharing',
        subtitle:
          'A 2D Game built in Unity and published on Google Play Store (currently unlisted)',
        description: '',
        stack: ['Unity', 'C#', 'Photoshop (for some assets)'],
        image: '/artworks/game2.png',
      },
      {
        title: 'WhisperLight',
        url: '',
        subtitle:
          'A 3D Game built in Unreal Engine 5 and custom haptic input hardware',
        description:
          'WhisperLight is a 3D Horror Game developed on Unreal Engine 5. Also built custom hardware using ESP32 which is used for input control of a torch in the game and also it has custom haptic feedback from the game.',
        stack: ['Unreal Engine 5', 'Blender (for some assets)'],
        image: '/artworks/game3.png',
      },
      {
        title: 'SpyGlass',
        url: 'https://sebastian-rolin.itch.io/spy-glass',
        subtitle: "A 2D game developed using Ren'Py",
        description:
          'Spy Glass is a visual novel style game set in an alt-history 1960s America. Worked as the main game programmer along with collegues. Done as a part of university project.',
        stack: ["Ren'Py", 'Python'],
        image:
          'https://img.itch.zone/aW1hZ2UvMzMwNDA4Mi8yMDk2NjI1NS5wbmc=/original/T%2FBaHz.png',
      },
    ],
  },

  {
    id: 'CH 04',
    type: 'art',
    title: 'PORTFOLIO',
    subtitle: 'TRADITIONAL ART',
    image: '/background/art-background.jpg',
    description: 'Some of the drawings and paintings created by me',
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
    description: 'From my photography collection. More on my Instagram',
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
    subtitle: 'GRAPHIC DESIGN, PHOTO AND VIDEO EDITING',
    image:
      '/background/media-background.svg',
    description:
      'Created graphic designs for many business in UK and India. Also interested in photo and video editing',
    links: [
      'https://www.youtube.com/watch?v=0BhDE2ikQ_Y',
      'https://www.youtube.com/watch?v=GSeE-w3Nta8',
      'https://www.youtube.com/watch?v=8QbxBSIiNnI',
    ],
  },

  {
    id: 'CH 07',
    type: 'about',
    title: 'ABOUT',
    description: 'THE DEVELOPER BEHIND THE INTERFACE',
    image: '/background/about-background.jpg',
    sections: [
      {
        title: 'WHO I AM',
        content:
          "I'm Ujwal Rajeev, a Front-End Developer and Software Engineer based in Dundee, Scotland. I enjoy taking ideas, designs and concepts and turning them into responsive, interactive websites that work across different screen sizes and devices. I have professional experience building and maintaining web applications, along with a background in creative design that gives me a strong interest in how websites look, feel and behave.",
      },

      {
        title: 'FRONT-END',
        list: [
          'HTML5',
          'CSS3',
          'SCSS / Sass',
          'JavaScript (ES6+)',
          'TypeScript',
          'React',
          'Responsive Design',
          'UI/UX',
          'Interactive Interfaces',
        ],
      },

      {
        title: 'BACK-END & WEB TECHNOLOGIES',
        list: [
          'Python',
          'Node.js',
          'Flask',
          'SQL',
          'Firebase',
          'AWS',
          'Git',
          'Linux',
        ],
      },

      {
        title: 'DESIGN & CREATIVE',
        list: [
          'UI / UX Design',
          'Graphic Design',
          'Brand Identity',
          'Visual Design',
          'Photography',
          'Photo Editing',
          'Video Editing',
          'Traditional Drawing',
          'Illustration',
        ],
      },

      {
        title: 'OTHER THINGS I BUILD',
        list: [
          'Unity Games',
          'Unreal Engine 5',
          'C++ Game Development',
          'Interactive Prototypes',
          'Creative Coding',
          'Hardware Prototypes',
        ],
      },

      {
        title: 'EDUCATION',
        timeline: [
          {
            year: '2026',
            title: 'MSc Computer Games Technology',
            place: 'Abertay University, Dundee',
          },
          {
            year: '2022',
            title: 'B.Tech Computer Science & Engineering',
            place: 'Federal Institute of Science and Technology, Kerala',
          },
        ],
      },

      {
        title: 'EXPERIENCE',
        timeline: [
          {
            year: '2025 – Present',
            title: 'Crew Member',
            place: "McDonald's",
          },
          {
            year: '2024 – 2025',
            title: 'Web Developer, Graphics designer and IT Lead',
            place: 'BK Ventures',
          },
          {
            year: '2022 – 2024',
            title: 'Software Engineer',
            place: 'QBurst',
          },
        ],
      },

      {
        title: 'LANGUAGES',
        list: ['English', 'Malayalam', 'Hindi', 'Tamil'],
      },

      {
        title: 'INTERESTS',
        list: [
          'Web Design',
          'Cinema',
          'Photography',
          'Storytelling',
          'Graphic Design',
          'Game Development',
          'Creative Coding',
          'Electronics',
          'Digital Art',
        ],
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
      phone: '+44 (0)7733 610684',
      instagram: 'https://instagram.com/ujwalrajeev',
      github: 'https://github.com/ujwalrajeev',
      location: 'Dundee, Scotland (Willing to relocate)',
      availability:
        'Available for Freelance, Part-time and Full-time Opportunities',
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
                  <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 py-4">
                    <h1 className="text-2xl font-bold">
                      {channels[channel].title}
                    </h1>
                    <h2 className="text-center text-lg font-semibold">
                      {channels[channel].heading}
                    </h2>
                    <h3 className="text-md text-center">
                      {channels[channel].description}
                    </h3>
                    {/* <p>
                      (Created in React. Try all the TV buttons and arrow keys)
                    </p> */}
                  </div>
                )}

                {channels[channel].type === 'web' && (
                  <div className="h-full w-full px-6 py-4">
                    <h1 className="text-4xl tracking-[0.25em]">
                      {channels[channel].title}
                    </h1>

                    <h2 className="text-sm tracking-[0.3em] text-[#e8c56a]">
                      {channels[channel].subtitle}
                    </h2>

                    <div className="mt-10 flex flex-col gap-6">
                      {channels[channel].website?.map((website, index) => (
                        <div
                          key={index}
                          className="cursor-pointer"
                          onClick={() =>
                            openWebsite(website.url, website.showcase)
                          }
                        >
                          <div className="relative overflow-hidden rounded-lg border border-[#e8c56a]/40">
                            <img
                              src={website.image}
                              alt={website.title}
                              className="aspect-video w-full object-cover transition duration-500 group-hover:scale-110"
                            />

                            {website.showcase && (
                              <div className="absolute top-2 right-2 bg-black/60 px-2 text-xs text-[#e8c56a]">
                                VIEW PROJECT
                              </div>
                            )}
                          </div>

                          <div className="mt-3 mb-10 flex flex-col items-center">
                            <p className="text-[1.3rem] font-bold text-white">
                              {website.title}
                            </p>

                            <p className="text-xs text-[#c5b57d]">
                              {website.subtitle}
                            </p>

                            <p className="text-xs text-[#c5b57d]">
                              [{website.stack.join(', ')}]
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {channels[channel].type === 'game' && (
                  <div className="h-full w-full px-6 py-4">
                    <h1 className="text-4xl tracking-[0.25em]">
                      {channels[channel].title}
                    </h1>

                    <h2 className="text-[1.2rem] font-bold tracking-[0.3em] text-[#e8c56a]">
                      {channels[channel].subtitle}
                    </h2>

                    <h3 className="text-[1rem] tracking-[0.3em] text-[#e8c56a]">
                      {channels[channel].description}
                    </h3>

                    <div className="mt-10 flex w-full flex-col gap-6">
                      {channels[channel].game?.map((game, index) => (
                        <div key={index} className="flex h-fit w-full gap-5">
                          <img src={game.image} className="w-80" />
                          <div className="flex flex-col items-start">
                            <p className="font-bold] text-[1.4rem]">
                              {game.title}
                            </p>
                            <p className="text-[0.85rem] font-bold">
                              {game.subtitle}
                            </p>
                            <p className="text-[0.7rem]">{game.description}</p>
                            <p className="text-[0.7rem]">
                              [{game.stack.join(', ')}]
                            </p>
                            {game.url !== '' && (
                              <button
                                className="osd-download-btn mt-5"
                                onClick={() => window.open(game.url, '_blank')}
                              >
                                Download
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {channels[channel].type === 'art' && (
                  <div className="h-full w-full px-6 py-4">
                    <h1 className="text-4xl tracking-[0.25em]">
                      {channels[channel].title}
                    </h1>

                    <h2 className="text-[1.2rem] font-bold tracking-[0.3em] text-[#e8c56a]">
                      {channels[channel].subtitle}
                    </h2>

                    <h3 className="text-[1rem] tracking-[0.3em] text-[#e8c56a]">
                      {channels[channel].description}
                    </h3>

                    <div className="mt-10 flex w-full flex-wrap gap-6">
                      {channels[channel].images?.map((image, index) => (
                        <img
                          src={image}
                          className="h-fit w-70 hover:w-80"
                          key={index}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {channels[channel].type === 'media' && (
                  <div className="h-full w-full px-6 py-4">
                    <h1 className="text-4xl tracking-[0.25em]">
                      {channels[channel].title}
                    </h1>

                    <h2 className="text-[1.2rem] font-bold tracking-[0.3em] text-[#e8c56a]">
                      {channels[channel].subtitle}
                    </h2>

                    <h3 className="text-[1rem] tracking-[0.3em] text-[#e8c56a]">
                      {channels[channel].description}
                    </h3>

                    <div className="mt-10 grid w-full grid-cols-2 gap-6">
                      {channels[channel].links?.map((link, index) => {
                        const id = getYoutubeId(link);

                        return (
                          <div
                            key={index}
                            className="group cursor-pointer"
                            onClick={() => window.open(link, '_blank')}
                          >
                            <div className="relative overflow-hidden rounded-lg border border-[#e8c56a]/40">
                              <img
                                src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
                                alt="YouTube thumbnail"
                                className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
                              />

                              <div className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 transition group-hover:opacity-100">
                                <div className="rounded-full bg-[#e8c56a] p-4 text-black">
                                  ▶
                                </div>
                              </div>

                              <div className="absolute bottom-2 left-2 bg-black/70 px-2 py-1 text-xs text-[#e8c56a]">
                                WATCH
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {channels[channel].type === 'about' && (
                  <div className="h-full w-full px-8 py-6 text-left">
                    <h1 className="text-4xl tracking-[0.25em]">
                      {channels[channel].title}
                    </h1>

                    <h2 className="text-[1.2rem] font-bold tracking-[0.3em] text-[#e8c56a]">
                      {channels[channel].description}
                    </h2>

                    <div className="mt-8 flex flex-col gap-8">
                      {channels[channel].sections?.map((section, index) => (
                        <section key={index}>
                          <h3 className="mb-3 border-l-4 border-[#e8c56a] pl-3 text-xl font-bold tracking-[0.2em] text-[#e8c56a]">
                            {section.title}
                          </h3>

                          {section.content && (
                            <p className="leading-7 text-gray-200">
                              {section.content}
                            </p>
                          )}

                          {/* Bullet List */}
                          {section.list && (
                            <div className="mt-2 flex flex-wrap gap-3">
                              {section.list.map((item, i) => (
                                <span
                                  key={i}
                                  className="rounded border border-[#e8c56a]/40 bg-black/30 px-3 py-1 text-sm text-[#ddd]"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Timeline */}
                          {section.timeline && (
                            <div className="mt-3 flex flex-col gap-3">
                              {section.timeline.map((item, i) => (
                                <div
                                  key={i}
                                  className="flex border-l-2 border-[#e8c56a]/40 pl-4"
                                >
                                  <div className="w-32 font-mono text-[#e8c56a]">
                                    {item.year}
                                  </div>

                                  <div>
                                    <p className="font-semibold text-white">
                                      {item.title}
                                    </p>

                                    {(item.place || item.place) && (
                                      <p className="text-sm text-gray-400">
                                        {item.place ?? item.place}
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
                  <div className="flex h-full w-full flex-col px-8 py-6">
                    <h1 className="text-4xl tracking-[0.25em]">
                      {channels[channel].title}
                    </h1>

                    <h2 className="text-[1.2rem] font-bold tracking-[0.3em] text-[#e8c56a]">
                      {channels[channel].description}
                    </h2>

                    <div className="mt-10 flex flex-col gap-5">
                      <a
                        href={`mailto:${channels[channel].contact?.email}`}
                        className="flex items-center gap-4 rounded-lg border border-[#e8c56a]/30 bg-black/20 px-5 py-4 transition hover:border-[#e8c56a]"
                      >
                        <FaEnvelope className="text-2xl text-[#e8c56a]" />
                        <div>
                          <p className="text-xs tracking-[0.2em] text-[#c5b57d]">
                            EMAIL
                          </p>
                          <p className="text-lg">
                            {channels[channel].contact?.email}
                          </p>
                        </div>
                      </a>

                      <a
                        href={`tel:${channels[channel].contact?.phone}`}
                        className="flex items-center gap-4 rounded-lg border border-[#e8c56a]/30 bg-black/20 px-5 py-4 transition hover:border-[#e8c56a]"
                      >
                        <FaPhone className="text-2xl text-[#e8c56a]" />
                        <div>
                          <p className="text-xs tracking-[0.2em] text-[#c5b57d]">
                            PHONE
                          </p>
                          <p className="text-lg">
                            {channels[channel].contact?.phone}
                          </p>
                        </div>
                      </a>

                      <a
                        href={channels[channel].contact?.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 rounded-lg border border-[#e8c56a]/30 bg-black/20 px-5 py-4 transition hover:border-[#e8c56a]"
                      >
                        <FaInstagram className="text-2xl text-[#e8c56a]" />
                        <div>
                          <p className="text-xs tracking-[0.2em] text-[#c5b57d]">
                            INSTAGRAM
                          </p>
                          <p className="text-lg">@theartworklabs</p>
                        </div>
                      </a>

                      <a
                        href={channels[channel].contact?.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 rounded-lg border border-[#e8c56a]/30 bg-black/20 px-5 py-4 transition hover:border-[#e8c56a]"
                      >
                        <FaGithub className="text-2xl text-[#e8c56a]" />
                        <div>
                          <p className="text-xs tracking-[0.2em] text-[#c5b57d]">
                            GITHUB
                          </p>
                          <p className="text-lg">github.com/ujwalrajeev</p>
                        </div>
                      </a>

                      <div className="mt-4 border-t border-[#e8c56a]/20 pt-5 text-center">
                        <FaMapMarkerAlt className="mx-auto mb-2 text-xl text-[#e8c56a]" />
                        <p className="text-[#ddd]">
                          {channels[channel].contact?.location}
                        </p>

                        <p className="mt-3 text-sm tracking-[0.15em] text-[#e8c56a]">
                          {channels[channel].contact?.availability}
                        </p>
                      </div>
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

          <div className="relative mt-3 w-fit rotate-[-2deg] rounded-sm border border-[#b5a477] bg-[#d8c89a] px-5 py-3 text-center text-[#4b4030] shadow-[2px_4px_8px_rgba(0,0,0,0.6)] before:pointer-events-none before:absolute before:inset-0 before:rounded-sm before:bg-gradient-to-br before:from-white/40 before:via-transparent before:to-black/10">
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
          </div>
        </div>
      </div>
    </div>
  );
}
