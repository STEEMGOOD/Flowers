import confetti from "canvas-confetti";
import { gsap } from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Crown,
  Dice5,
  Gift,
  Heart,
  Images,
  LockKeyholeOpen,
  Mail,
  Minus,
  MoonStar,
  Palette,
  PartyPopper,
  Plus,
  RotateCcw,
  Save,
  Shuffle,
  Sparkle,
  Sparkles,
  Star,
  Settings2,
  Sun,
  UserRound,
  Video,
  Volume2,
  WandSparkles,
  X,
  createIcons,
} from "lucide";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";

const milagrosPhotos = [
  {
    src: new URL("./assets/personas/milagros/fotos/1.jpeg", import.meta.url).href,
    title: "Foto iconica 01",
    text: "nuestro primer quinceañero como pareja",
  },
  {
    src: new URL("./assets/personas/milagros/fotos/2.jpeg", import.meta.url).href,
    title: "Foto iconica 02",
    text: "Cuando tuvimos que bailar juntas en los súper carnavales",
  },
  {
    src: new URL("./assets/personas/milagros/fotos/3.jpeg", import.meta.url).href,
    title: "Foto iconica 03",
    text: "Nuestra primera foto decente (tomada por tu tia)",
  },
  {
    src: new URL("./assets/personas/milagros/fotos/4.jpeg", import.meta.url).href,
    title: "Foto iconica 04",
    text: "Nuestro primer súper stand (también la primera vez que hablaste frente a un público grande)",
  },
  {
    src: new URL("./assets/personas/milagros/fotos/5.jpeg", import.meta.url).href,
    title: "Foto iconica 05",
    text: "Nuestra primera cita (el mejor día, estabas súper preciosa)",
  },
  {
    src: new URL("./assets/personas/milagros/fotos/6.jpeg", import.meta.url).href,
    title: "Foto iconica 06",
    text: "Nuestro primer halloween juntas (casi nos roban)",
  },
  {
    src: new URL("./assets/personas/milagros/fotos/7.jpeg", import.meta.url).href,
    title: "Foto iconica 07",
    text: "Nuestra foto favorita (sigue en la funda de mi teléfono)",
  },
  {
    src: new URL("./assets/personas/milagros/fotos/8.jpeg", import.meta.url).href,
    title: "Foto iconica 08",
    text: "Nuestros poco de nietos (ahora solo tenemos dos)",
  },
  {
    src: new URL("./assets/personas/milagros/fotos/9.jpeg", import.meta.url).href,
    title: "Foto iconica 09",
    text: "Nuestro súper día de juegos (casi morimos en el dragón)",
  },
  {
    src: new URL("./assets/personas/milagros/fotos/10.jpeg", import.meta.url).href,
    title: "Foto iconica 10",
    text: "Tu primer súper cumpleaños sorpresa (estabas súper feliz y te veías preciosa)",
  },
  {
    src: new URL("./assets/personas/milagros/fotos/11.jpeg", import.meta.url).href,
    title: "Foto iconica 11",
    text: "Nuestra primera cabalgata (también la primera vez que iba a tu casa como en un año)",
  },
  {
    src: new URL("./assets/personas/milagros/fotos/12.jpeg", import.meta.url).href,
    title: "Foto iconica 12",
    text: "Con nuestra hija adoptada (y falta otra que es poli)",
  },
  {
    src: new URL("./assets/personas/milagros/fotos/13.jpeg", import.meta.url).href,
    title: "Foto iconica 13",
    text: "Cuando te dormías en clase (te veías súper adorable)",
  },
  {
    src: new URL("./assets/personas/milagros/fotos/14.jpeg", import.meta.url).href,
    title: "Foto iconica 14",
    text: "Está foto me encanta",
  },
  {
    src: new URL("./assets/personas/milagros/fotos/15.jpeg", import.meta.url).href,
    title: "Foto iconica 15",
    text: "Cuando intercambiamos números en los grupos intercursos",
  },
  {
    src: new URL("./assets/personas/milagros/fotos/16.jpeg", import.meta.url).href,
    title: "Foto iconica 16",
    text: "Nuestra última foto decente",
  },
];
const milagrosLandscapePhotos = new Set([2, 4, 5, 6, 7, 8, 10, 11, 12, 14, 15]);
const polyPhotos = [
  {
    src: new URL("./assets/personas/poly/fotos/1.jpeg", import.meta.url).href,
    title: "Foto Poly 01",
    text: "Gracias por cada momento.",
  },
  {
    src: new URL("./assets/personas/poly/fotos/2.jpeg", import.meta.url).href,
    title: "Foto Poly 02",
    text: "Gracias por cada momento.",
  },
  {
    src: new URL("./assets/personas/poly/fotos/3.jpeg", import.meta.url).href,
    title: "Foto Poly 03",
    text: "Gracias por cada momento.",
  },
  {
    src: new URL("./assets/personas/poly/fotos/4.jpeg", import.meta.url).href,
    title: "Foto Poly 04",
    text: "Gracias por cada momento.",
  },
  {
    src: new URL("./assets/personas/poly/fotos/5.jpeg", import.meta.url).href,
    title: "Foto Poly 05",
    text: "Gracias por cada momento.",
  },
  {
    src: new URL("./assets/personas/poly/fotos/6.jpeg", import.meta.url).href,
    title: "Foto Poly 06",
    text: "Gracias por cada momento.",
  },
  {
    src: new URL("./assets/personas/poly/fotos/7.jpeg", import.meta.url).href,
    title: "Foto Poly 07",
    text: "Gracias por cada momento.",
  },
  {
    src: new URL("./assets/personas/poly/fotos/8.jpeg", import.meta.url).href,
    title: "Foto Poly 08",
    text: "Gracias por cada momento.",
  },
  {
    src: new URL("./assets/personas/poly/fotos/9.jpeg", import.meta.url).href,
    title: "Foto Poly 09",
    text: "Gracias por cada momento.",
  },
  {
    src: new URL("./assets/personas/poly/fotos/10.jpeg", import.meta.url).href,
    title: "Foto Poly 10",
    text: "Gracias por cada momento.",
  },
  {
    src: new URL("./assets/personas/poly/fotos/11.jpeg", import.meta.url).href,
    title: "Foto Poly 11",
    text: "Gracias por cada momento.",
  },
  {
    src: new URL("./assets/personas/poly/fotos/12.jpeg", import.meta.url).href,
    title: "Foto Poly 12",
    text: "Gracias por cada momento.",
  },
  {
    src: new URL("./assets/personas/poly/fotos/13.jpeg", import.meta.url).href,
    title: "Foto Poly 13",
    text: "Gracias por cada momento.",
  },
  {
    src: new URL("./assets/personas/poly/fotos/14.jpeg", import.meta.url).href,
    title: "Foto Poly 14",
    text: "Gracias por cada momento.",
  },
];
const polyLandscapePhotos = new Set([2, 3, 4, 5, 6, 7, 8, 10, 11, 14]);
const polyAudio = new URL("./assets/personas/poly/videos/WhatsApp Audio 2026-07-10 at 8.40.11 PM.ogg", import.meta.url).href;
const polyAudioCover = new URL("./assets/personas/poly/videos/ゆにば.jpg", import.meta.url).href;
const samuelPhotos = [
  {
    src: new URL("./assets/personas/persona-3/fotos/1.jpeg", import.meta.url).href,
    title: "Foto Samuel 01",
    text: "La foto que nos tomamos el día de tu cambio de look",
  },
  {
    src: new URL("./assets/personas/persona-3/fotos/2.jpeg", import.meta.url).href,
    title: "Foto Samuel 02",
    text: "Cuando fuimos a grabar el vídeo con la pulga y encontraste un hongo, aunque claro, de ese día el único recuerdo fue lo que pasó con la iguana JAJAJAJA",
  },
  {
    src: new URL("./assets/personas/persona-3/fotos/3.jpeg", import.meta.url).href,
    title: "Foto Samuel 03",
    text: "Cuando estábamos todos en el piso y Yai quería que no subiera la foto porque ella casi no se veía jajaja",
  },
  {
    src: new URL("./assets/personas/persona-3/fotos/4.jpeg", import.meta.url).href,
    title: "Foto Samuel 04",
    text: "Cuando te salió la titulación",
  },
  {
    src: new URL("./assets/personas/persona-3/fotos/5.jpeg", import.meta.url).href,
    title: "Foto Samuel 05",
    text: "Cuando te salió la titulación",
  },
];
const samuelLandscapePhotos = new Set([1, 3]);
const alejandroPhotos = [
  {
    src: new URL("./assets/personas/persona-4/fotos/1.jpeg", import.meta.url).href,
    title: "Foto Alejandro 01",
    text: "Siento que esta representa esa compañía que siempre me brindo y esa amistad cool que tenemos",
  },
  {
    src: new URL("./assets/personas/persona-4/fotos/2.jpeg", import.meta.url).href,
    title: "Foto Alejandro 02",
    text: "Esta foto para mi representa los comienzos de nuestra amistad, aun casi no nos conociamos.",
  },
  {
    src: new URL("./assets/personas/persona-4/fotos/3.jpeg", import.meta.url).href,
    title: "Foto Alejandro 03",
    text: "Esta foto para mi representa los comienzos de nuestra amistad, aun casi no nos conociamos.",
  },
];
const alejandroLandscapePhotos = new Set([2, 3]);
const jesusPhotos = [
  {
    src: new URL("./assets/personas/persona-5/fotos/1.jpeg", import.meta.url).href,
    title: "Foto Jesus 01",
    text: `En esta foto ignora mi super barba Jaajauajaja

Recuerdo que siempre eres un si a todo y eso me agrada muchísimo de ti (cabe resaltar que todas las fotos se me perdieron 🥲)

Ese día ique íbamos para cine y no se que hicimos que terminamos tirados en el piso

Y pues que te puedo decir, espero que no cambies nunca la hermosa persona que eres y que te quiero mucho`,
  },
  {
    src: new URL("./assets/personas/persona-5/fotos/2.jpeg", import.meta.url).href,
    title: "Foto Jesus 02",
    text: `Supongamos que esta foto no las tomamos en la marcha de cepeda jajajajajaja

Que terminamos haciendo una super fila grande para que nos dieran un suéter transparente de Colombia zJajajajaj y perdimos el hogar ese día JAJAJAJAJA PERO LO IMPORTANTE FUE QUE LO RECUPERASTEEEEE Jajajajaja`,
  },
  {
    src: new URL("./assets/personas/persona-5/fotos/3.jpeg", import.meta.url).href,
    title: "Foto Jesus 03",
    text: `Como todas las fotos se me perdieron haz que esta fue la que nos tomamos el día que le estaba manoseando las pompis al pobre dumar por que las tenia suavesitas HAJAJA

Que duramos un buen rato riéndonos de eso

Y de la nada terminamos arrastrándonos y echandonos cadillo HAJAHAJAJAJAJA`,
  },
];
const memoryPhotos = {
  inicio: new URL("./assets/recuerdos/Incio.jpeg", import.meta.url).href,
  inolvidable: new URL("./assets/recuerdos/Inolvidable.jpeg", import.meta.url).href,
  hermandad: new URL("./assets/recuerdos/Hermandad.jpeg", import.meta.url).href,
};

const surprise = {
  name: "Mi hermana de otra madre",
  author: "Todas las personas que te queremos",
  personalization: {
    nickname: "Mi hermanita o sister",
    eventDate: "13 de julio de 2026",
    signature: "De parte de todas las personas que te queremos",
  },
  openingLine: "Hay personas que no son familia por sangre, pero sí por destino.",
  intro:
    "No todos los regalos caben en una caja. Algunos se hacen con recuerdos, canciones, frases internas y todo lo que aún falta por vivir.",
  memories: [
    {
      title: "La escena donde todo empezó",
      text: "Fue una de las primeras fotos donde inició nuestra amistad.",
      secret: "Todavía no sabíamos todos los recuerdos que vendrían después, pero nuestra amistad ya estaba comenzando.",
      image: memoryPhotos.inicio,
    },
    {
      title: "Momento que no se supera",
      text: "Fue una de nuestras primeras salidas como grupo y fue donde ya estábamos formando una amistad.",
      secret: "Ese día el grupo dejó de sentirse casual y empezó a sentirse como una amistad de verdad.",
      image: memoryPhotos.inolvidable,
    },
    {
      title: "Prueba oficial de hermandad",
      text: "Para esa foto que grita: no tenemos la misma sangre, pero sí el mismo caos.",
      secret: "No compartimos sangre, pero sí confianza, cariño y todos esos momentos que nos hicieron hermanos.",
      image: memoryPhotos.hermandad,
    },
  ],
  reasons: [
    "Porque contigo cualquier día normal se vuelve historia.",
    "Porque sabes estar incluso cuando no dices mucho.",
    "Porque eres hogar en forma de persona.",
    "Porque tus risas arreglan momentos imposibles.",
    "Porque mereces cosas enormes, bonitas y llenas de amor.",
    "Porque eres mi hermana de otra madre y eso no se negocia.",
  ],
  awards: [
    {
      badge: "01",
      title: "Premio a la risa más contagiosa",
      text: "Por convertir cualquier conversación seria en una escena inolvidable.",
    },
    {
      badge: "02",
      title: "Premio a la hermana elegida",
      text: "Por demostrar que la familia también se encuentra, se cuida y se queda.",
    },
    {
      badge: "03",
      title: "Premio a la protagonista",
      text: "Porque hoy todo esto existe para celebrarte como se debe.",
    },
  ],
  contributors: [
    {
      name: "Milagros",
      role: "Su novia",
      theme: "wine",
      assetFolder: "milagros",
      photos: milagrosPhotos,
      photoIntro:
        "Estas son 16 fotos icónicas elegidas para ella: recuerdos, detalles y momentos que Milagros puede convertir en una parte muy especial del regalo.",
      video: new URL(
        "./assets/personas/milagros/videos/WhatsApp Video 2026-07-12 at 9.12.27 PM.mp4",
        import.meta.url,
      ).href,
      letter: `Holaaaa novia:

Te estoy haciendo una súper carta, súper kawai como túuu. Pero la verdad tengo muchas cosas que decirte porque hoy estás de cumpleaños. Ya son 19 añitos. Eres toda una niña grande y muuuy consentida. La verdad son muchos temas y voy a tratar los que más pueda.

Primero, quiero decirte que la verdad estoy muy agradecida de tenerte como noviecita. La verdad nunca pensé que iba a conocer una persona tan bella, tanto por dentro como por fuera, como tú. Porque la verdad es que eres súper magnífica. Eres amable, cariñosa y considerada. La verdad, para mí tienes todo lo que siempre quise.

Segundo, decirte que espero que estés pasando un cumpleaños así súper wow como tú, porque la verdad mereces todo lo bonito que el mundo te puede ofrecer. Ya que una personita con esos hermosos sentimientos tuyos solo merece felicidad y amor.

Y tercero, decirte que espero que pases un año súper bonito, que todos tus sueños se cumplan y que consigas todo lo que quieras. También que sigas luchando por tus sueños. Y decirte que siempre me tendrás a mí y a un montón de personas a tu lado, porque ya no estás solita, amor. Tienes mucha gente que te ama y siempre querrá verte feliz y triunfante. Y que nos encantará verte sumando logros, porque sabemos que lo vas a hacer.

Ya, sin mucho más que decir, solo perdón por lo corto de la carta. Espero que la pases súper feliz en tu día especial y que recibas todo el amor y el cariño que te mereces. También que descubras todo tu potencial y veas cómo otros te ven: la persona tan maravillosa que eres.

Te amo mucho, mi princesa. Feliz cumpleaños. Felices 19 añitos.`,
    },
    {
      name: "Poly",
      role: "Segunda dedicatoria",
      theme: "aqua",
      assetFolder: "poly",
      photos: polyPhotos,
      photoIntro:
        "Gracias por todos los buenos momentos.",
      mediaType: "audio",
      audio: polyAudio,
      audioCover: polyAudioCover,
      video: "",
      letter: `Tatiiiiis, feliz cumpleaños, eres mi lesbiana favorita y la más lesbiana que conozco JAJAJA. Que la pases super bien en tu día y que te den mucha plata y alcohol, pero sobre todo mucho amor y cariño. Eres muy importante para todos los que te rodean y nunca se te vaya a olvidar eso, porque de verdad eres una persona muy especial.

Espero que este nuevo año de vida venga lleno de momentos bonitos, muchas risas, experiencias nuevas y un montón de razones para sentirte feliz. Que cumplas todas las metas que tengas, que todo te salga como esperas y que siempre estés rodeada de personas que te quieran tanto como tú las quieres a ellas.

Gracias por ser como eres, nunca cambies esa forma tan tuya de alegrarle el día a la gente. Disfruta muchísimo, come riko,  baila, ríete, celebra bastante y aprovecha cada segundo de tu día porque te lo mereces. Feliz cumpleaños mushasha 🩵`,
    },
    {
      name: "Samuel",
      role: "Tercera dedicatoria",
      theme: "sky",
      assetFolder: "persona-3",
      photos: samuelPhotos,
      photoIntro:
        "Momentos guardados por Samuel para recordar historias, risas y escenas que se quedaron.",
      video: new URL(
        "./assets/personas/persona-3/videos/WhatsApp Video 2026-07-12 at 10.22.54 AM.mp4",
        import.meta.url,
      ).href,
      letter: `TATIS!!!!!

Tatis, feliz cumpleaños, espero que pases un bonito día con tus seres queridos, te mando un abrazo 🫂, nos vemos en la uni ❤️`,
    },
    {
      name: "Alejandro",
      role: "Cuarta dedicatoria",
      theme: "mint",
      assetFolder: "persona-4",
      photos: alejandroPhotos,
      photoIntro:
        "Tres recuerdos elegidos por Alejandro para celebrar la compañía, los comienzos y esa amistad cool que se guarda bonito.",
      video: new URL(
        "./assets/personas/persona-4/videos/WhatsApp Video 2026-07-11 at 6.29.10 PM.mp4",
        import.meta.url,
      ).href,
      letter: `Hola, amiga. Espero que te encuentres súper bien y que te la estés pasando muy bien. Solo quería desearte un feliz cumpleaños y también decirte que espero que seas muy feliz el día de hoy y, en general, siempre.

Eres una gran persona y no me arrepiento de haberte conocido, ya que me has brindado una gran amistad que siempre atesoraré en mi corazón. Gracias por estar ahí para mí en los peores momentos.

Siempre tendrás un espacio en mi corazón. Sé muy feliz, come mucho pastel. Te quiero mucho. ¡Feliz cumpleaños! ❤️`,
    },
    {
      name: "Jesus",
      role: "Quinta dedicatoria",
      theme: "peach",
      assetFolder: "persona-5",
      photos: jesusPhotos,
      photoIntro:
        "Tres recuerdos de Jesus para volver a esas risas, planes inesperados y momentos que hicieron especial su amistad.",
      video: new URL(
        "./assets/personas/persona-5/videos/WhatsApp Video 2026-07-12 at 4.12.49 PM.mp4",
        import.meta.url,
      ).href,
      letter: `Feliz cumpleañossss tatis

Quién diría que al principio me caías medio mal, no mentira, si me caias mal jajaja. Tú sabes, porque yo pensaba que Esteban estaba enamorado de ti (y aja tenia una traga por el jajaja). Al final resultó que no era así, te fui conociendo y terminaste convirtiéndote en una de las mejores amigas que alguien puede tener, me caíste super bien y ajammm. Mi amiga la lesbiana favorita Jajaja (de cariño jeje, antes que nos metan a la super carcel JAJAJAAJ), gracias por todas las risas, las locuras y los buenos momentos. Espero que este nuevo semestre sigamos siendo tan buenos amigos, apoyándonos y molestándonos como siempre mi lesbi. Y por favor, sigue llevando tu "clítoris" JAJAJA Digo, el cargador, porque ahora que también tengo Samsung y ya sé a quién le voy a pedir batería cuando el mío esté muriendo JAJAJAJA

Te deseo un cumpleaños increíble, que cumplas todos tus sueños, que nunca te falten motivos para sonreír y que este nuevo año de vida venga cargado de muchas cosas buenas Que mi Dios te bendiga grandemente y la pases super increíble 🫶

Feliz cumple Tatis Te quiero mucho ❤️‍🩹`,
    },
    {
      name: "Juanse",
      role: "Sexta dedicatoria",
      theme: "sun",
      assetFolder: "persona-6",
      photos: [],
      photoMessage: "TATIS ME DEBES UNAS FOTOS PORQUE NO TENGO NINGUNA CONTIGO",
      video: new URL(
        "./assets/personas/persona-6/videos/WhatsApp Video 2026-07-12 at 8.50.15 PM.mp4",
        import.meta.url,
      ).href,
      letter: `Tatis, feliz pumpleaños mi corazón precioso.

A pesar de que no hablemos mucho, tengo demasiadas cosas lindas que decirte y he aprendido de ti. Gracias por ser esa persona tan linda conmigo y con todas las personas que te rodean, tienes una calidez y transmites tanta confianza con esa serenidad que te caracteriza. Eres buena amiga, buena compañera y buena novia, eres perfecta mi Tatis.

Tienes mucho amor para dar, demasiado, te dejas amar muy fácil a pesar de que se te haga difícil acercarte demuestras que te importan las personas que amas y eso para mí es la cosa más linda que tiene el ser humano.

No te conozco del todo, pero reconozco que eres alguien al que todos en esta vida deben de conocer, eres especial, eres un apoyo y el mejor que he visto en mi vida, cualquiera envidiaría a quien le des ese apoyo mi Tatis.

Espero que la pases bien hoy, es tu día y vas a tener y recibir mucho amor de todos los que te queremos mi Tatis, feliz cumpleaños ❤️✨`,
    },
  ],
  letterTitle: "Para ti, mi hermana de otra madre",
  letter: [
    "Aunque no tengamos la misma sangre, para mí eres mi hermana. La familia también se encuentra, se elige y se construye con cada momento compartido.",
    "Te quiero muchísimo y quiero que siempre recuerdes lo importante que eres para mí. Gracias por estar, por las risas y por todos los recuerdos que hemos creado juntas.",
    "Pase lo que pase y sin importar cuánto tiempo pase, siempre vas a ser mi hermana. Siempre tendrás un lugar muy especial en mi vida y en mi corazón.",
    "Feliz cumpleaños, mi hermanita. Te quiero mucho y espero que nunca olvides que siempre puedes contar conmigo.",
  ],
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const STORAGE_KEY = "cumple-personalizacion";
const PERSONALIZATION_VERSION = 2;
const paletteClasses = ["palette-rose", "palette-jade", "palette-royal"];

let activeScene = 0;
let reasonIndex = 0;
let isTransitioning = false;
let paletteIndex = 0;
let scenes = [];
const savedReasons = new Set();
const enhancedMediaNodes = new WeakMap();
let mediaAudioContext;

function refreshIcons() {
  createIcons({
    icons: {
      ArrowLeft,
      ArrowRight,
      BookOpen,
      ChevronLeft,
      ChevronRight,
      Crown,
      Dice5,
      Gift,
      Heart,
      Images,
      LockKeyholeOpen,
      Mail,
      Minus,
      MoonStar,
      Palette,
      PartyPopper,
      Plus,
      RotateCcw,
      Save,
      Shuffle,
      Sparkle,
      Sparkles,
      Star,
      Settings2,
      Sun,
      UserRound,
      Video,
      Volume2,
      WandSparkles,
      X,
    },
  });
}

function setText(selector, value) {
  const element = $(selector);
  if (element) element.textContent = value;
}

function hydrateText() {
  setText("#heroName", surprise.name);
  setText("#heroLine", surprise.openingLine);
  setText("#introCopy", surprise.intro);
  setText("#personalNickname", surprise.personalization.nickname);
  setText("#personalDate", surprise.personalization.eventDate);
  setText("#personalSignature", surprise.personalization.signature);
  setText("#dedicationAuthor", surprise.author);
  setText("#letterTitle", surprise.letterTitle);
  setText("#creditsName", surprise.name);
  setText("#creditsAuthor", surprise.author);
}

function loadPersonalization() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") return;

    surprise.name = saved.name || surprise.name;
    surprise.author = saved.author || surprise.author;
    surprise.openingLine = saved.openingLine || surprise.openingLine;
    surprise.letterTitle = `Para ti, ${surprise.name.toLowerCase()}`;
    if (saved.version !== PERSONALIZATION_VERSION) return;

    surprise.personalization = {
      ...surprise.personalization,
      nickname: saved.nickname || surprise.personalization.nickname,
      eventDate: saved.eventDate || surprise.personalization.eventDate,
      signature: saved.signature || surprise.personalization.signature,
    };
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function hydrateCustomizer() {
  const values = {
    customName: surprise.name,
    customNickname: surprise.personalization.nickname,
    customAuthor: surprise.author,
    customEventDate: surprise.personalization.eventDate,
    customOpeningLine: surprise.openingLine,
    customSignature: surprise.personalization.signature,
  };

  Object.entries(values).forEach(([id, value]) => {
    const input = $(`#${id}`);
    if (input) input.value = value;
  });
}

function openCustomizer() {
  const customizer = $("#customizer");
  customizer.classList.add("is-open");
  customizer.setAttribute("aria-hidden", "false");
  hydrateCustomizer();
  gsap.fromTo(
    ".customizer__panel",
    { autoAlpha: 0, y: 22, scale: 0.985 },
    { autoAlpha: 1, y: 0, scale: 1, duration: 0.34, ease: "power3.out" },
  );
}

function closeCustomizer() {
  const customizer = $("#customizer");
  gsap.to(".customizer__panel", {
    autoAlpha: 0,
    y: 16,
    duration: 0.22,
    ease: "power2.in",
    onComplete: () => {
      customizer.classList.remove("is-open");
      customizer.setAttribute("aria-hidden", "true");
    },
  });
}

function resetPersonalization() {
  localStorage.removeItem(STORAGE_KEY);
  window.location.reload();
}

function savePersonalization(form) {
  const data = Object.fromEntries(new FormData(form).entries());
  surprise.name = data.name.trim() || surprise.name;
  surprise.author = data.author.trim() || surprise.author;
  surprise.openingLine = data.openingLine.trim() || surprise.openingLine;
  surprise.personalization.nickname = data.nickname.trim() || surprise.personalization.nickname;
  surprise.personalization.eventDate = data.eventDate.trim() || surprise.personalization.eventDate;
  surprise.personalization.signature = data.signature.trim() || surprise.personalization.signature;
  surprise.letterTitle = `Para ti, ${surprise.name.toLowerCase()}`;

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      version: PERSONALIZATION_VERSION,
      name: surprise.name,
      nickname: surprise.personalization.nickname,
      author: surprise.author,
      eventDate: surprise.personalization.eventDate,
      openingLine: surprise.openingLine,
      signature: surprise.personalization.signature,
    }),
  );

  hydrateText();
  closeCustomizer();
  launchConfetti(65);
}

function renderMemories() {
  $("#memoryStrip").innerHTML = surprise.memories
    .map((memory, index) => {
      const photo = memory.image
        ? `<img src="${memory.image}" alt="${memory.title}" loading="lazy" />`
        : `<div class="photo-placeholder">Foto ${index + 1}<br>assets/recuerdos/foto${index + 1}.jpg</div>`;

      return `
        <article class="memory-card" data-memory-card>
          <div class="memory-card__photo">${photo}</div>
          <div class="memory-card__body">
            <h3>${memory.title}</h3>
            <p>${memory.text}</p>
            <p class="card-secret">${memory.secret}</p>
            <button class="tiny-button card-action" type="button" data-memory-action>
              <i data-lucide="plus"></i>
              Abrir detalle
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderAwards() {
  $("#awardGrid").innerHTML = surprise.awards
    .map(
      (award) => `
        <article class="award-card">
          <div class="award-card__badge">${award.badge}</div>
          <h3>${award.title}</h3>
          <p>${award.text}</p>
        </article>
      `,
    )
    .join("");
}

function renderContributors() {
  $("#personGrid").innerHTML = surprise.contributors
    .map((person, index) => {
      const themeClass = person.theme ? ` person-card--${person.theme}` : "";

      return `
        <button class="person-card${themeClass}" type="button" data-open-contributor="${index}">
          <span><i data-lucide="user-round"></i></span>
          <strong>${person.name}</strong>
          <small>${person.role}</small>
          <em>Ver pagina</em>
        </button>
      `;
    })
    .join("");
}

function renderContributorPages() {
  $("#contributorPages").innerHTML = surprise.contributors
    .map((person, index) => contributorScenesMarkup(person, index))
    .join("");
}

function contributorScenesMarkup(person, index) {
  const count = `${String(index + 1).padStart(2, "0")} / ${String(surprise.contributors.length).padStart(2, "0")}`;
  const themeClass = person.theme ? ` theme-${person.theme}` : "";
  const decorations = contributorDecorMarkup(person);
  const mediaLabel = person.mediaType === "audio" ? "Audio" : "Video";
  const mediaTitle = person.mediaType === "audio" ? "Su mensaje en audio." : "Su mensaje en pantalla.";
  const photoEyebrow = person.photoMessage ? `Mensaje de ${person.name}` : `Fotos de ${person.name}`;
  const photoTitle = person.photoMessage ? "Un reclamo muy pendiente." : "Momentos para guardar.";

  return `
    <section class="scene scene--contributor-intro${themeClass}" data-contributor-start="${index}">
      ${decorations}
      <div class="scene__content scene__content--center contributor-intro">
        <p class="eyebrow">${person.role}</p>
        <div class="contributor-count">${count}</div>
        <h2>${person.name}</h2>
        <p class="lead">
          Esta parte del regalo viene de ${person.name}. Avanza sin adelantarte y descubre
          cada detalle a su tiempo.
        </p>
      </div>
      <div class="scene__actions">
        <button class="secondary-button" type="button" data-prev>
          <i data-lucide="arrow-left"></i>
          Volver
        </button>
        <button class="primary-button" type="button" data-next>
          <i data-lucide="arrow-right"></i>
          Descubrir
        </button>
      </div>
    </section>

    <section class="scene scene--contributor-photos${themeClass}">
      ${decorations}
      <div class="scene__content contributor-page contributor-page--photos">
        <div class="contributor-page__header">
          <div>
            <p class="eyebrow">${photoEyebrow}</p>
            <h2>${photoTitle}</h2>
          </div>
          <div class="contributor-count">${count}</div>
        </div>
        <div class="photo-feature">
          ${photoMarkup(person)}
        </div>
      </div>
      <div class="scene__actions">
        <button class="secondary-button" type="button" data-prev>
          <i data-lucide="arrow-left"></i>
          Volver
        </button>
        <button class="primary-button" type="button" data-next>
          <i data-lucide="arrow-right"></i>
          Continuar
        </button>
      </div>
    </section>

    <section class="scene scene--contributor-letter${themeClass}">
      ${decorations}
      <div class="scene__content contributor-page contributor-page--letter">
        <div class="contributor-page__header">
          <div>
            <p class="eyebrow">Carta de ${person.name}</p>
            <h2>Una dedicatoria para ti.</h2>
          </div>
          <div class="contributor-count">${count}</div>
        </div>
        ${letterRevealMarkup(person)}
      </div>
      <div class="scene__actions">
        <button class="secondary-button" type="button" data-prev>
          <i data-lucide="arrow-left"></i>
          Volver
        </button>
        <button class="primary-button" type="button" data-next>
          <i data-lucide="arrow-right"></i>
          Continuar
        </button>
      </div>
    </section>

    <section class="scene scene--contributor-video${themeClass}">
      ${decorations}
      <div class="scene__content contributor-page contributor-page--video">
        <div class="contributor-page__header">
          <div>
            <p class="eyebrow">${mediaLabel} de ${person.name}</p>
            <h2>${mediaTitle}</h2>
          </div>
          <div class="contributor-count">${count}</div>
        </div>
        <div class="video-feature">
          ${mediaMarkup(person)}
        </div>
      </div>
      <div class="scene__actions">
        <button class="secondary-button" type="button" data-prev>
          <i data-lucide="arrow-left"></i>
          Volver
        </button>
        <button class="primary-button" type="button" data-next>
          <i data-lucide="arrow-right"></i>
          Continuar
        </button>
      </div>
    </section>
  `;
}

function contributorDecorMarkup(person) {
  if (person.theme !== "sun") {
    return `
      <div class="pastel-stickers pastel-stickers--${person.theme || "rose"}" aria-hidden="true">
        <i class="pastel-sticker pastel-sticker--one" data-lucide="sparkles"></i>
        <i class="pastel-sticker pastel-sticker--two" data-lucide="star"></i>
        <i class="pastel-sticker pastel-sticker--three" data-lucide="sparkle"></i>
      </div>
    `;
  }

  return `
    <div class="sun-stickers" aria-hidden="true">
      <i class="sun-sticker sun-sticker--main" data-lucide="sun"></i>
      <i class="sun-sticker sun-sticker--sparkle" data-lucide="sparkles"></i>
      <i class="sun-sticker sun-sticker--small" data-lucide="sun"></i>
      <i class="sun-sticker sun-sticker--star-one" data-lucide="star"></i>
      <i class="sun-sticker sun-sticker--star-two" data-lucide="star"></i>
      <i class="sun-sticker sun-sticker--star-three" data-lucide="sparkle"></i>
    </div>
  `;
}

function letterRevealMarkup(person) {
  const parts = person.letter.split(/\n\s*\n/);

  return `
    <div class="letter-message letter-message--large letter-reveal" data-letter-reveal>
      <div class="letter-reveal__empty" data-letter-empty>
        <i data-lucide="book-open"></i>
        <strong>Carta lista para abrir</strong>
        <span>Presiona el boton para revelar el mensaje de ${person.name} por partes.</span>
      </div>
      <div class="letter-reveal__text">
        ${parts.map((part) => `<p data-letter-part>${part.replaceAll("\n", "<br>")}</p>`).join("")}
      </div>
      <div class="letter-reveal__footer">
        <span data-letter-progress>0 / ${parts.length}</span>
        <button class="mini-button" type="button" data-letter-next>
          <i data-lucide="book-open"></i>
          Revelar parte
        </button>
      </div>
    </div>
  `;
}

function renderLetter() {
  $("#letterBody").innerHTML = surprise.letter
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join("");
}

function renderReasons() {
  updateReason();
}

function photoMarkup(person) {
  if (person.photoMessage) {
    return `
      <div class="no-photo-message">
        <i class="no-photo-message__sun" data-lucide="sun" aria-hidden="true"></i>
        <i class="no-photo-message__sparkle no-photo-message__sparkle--left" data-lucide="sparkles" aria-hidden="true"></i>
        <i class="no-photo-message__sparkle no-photo-message__sparkle--right" data-lucide="sparkle" aria-hidden="true"></i>
        <span>Reclamo oficial de ${person.name}</span>
        <strong>${person.photoMessage}</strong>
      </div>
    `;
  }

  const photos = person.photos.map((photo, index) => normalizePhotoData(person, photo, index));
  const firstPhoto = photos[0];
  const prevPhoto = photos.at(-1);
  const nextPhoto = photos[1] || photos[0];
  const intro =
    person.photoIntro ||
    `Aqui puedes escribir una frase corta sobre estas fotos: que recuerdan, por que importan o que momento representan para ${person.name}.`;

  return `
    <div class="photo-viewer${firstPhoto?.isLandscape ? " is-landscape" : ""}" data-photo-viewer data-photo-index="0">
      <div class="photo-viewer__intro">
        <i data-lucide="images"></i>
        <p>${intro}</p>
      </div>
      <div class="photo-viewer__stage">
        ${photoPreviewMarkup("prev", prevPhoto)}
        ${photos.map((photo, index) => photoSlideMarkup(person, photo, index)).join("")}
        ${photoPreviewMarkup("next", nextPhoto)}
      </div>
      <div class="photo-viewer__caption" data-photo-caption>
        <span>${photos.length ? `01 / ${String(photos.length).padStart(2, "0")}` : "00 / 00"}</span>
        <strong>${firstPhoto?.title || "Foto pendiente"}</strong>
        <p>${firstPhoto?.text || "Aqui puedes escribir por que esta foto es importante."}</p>
      </div>
      <div class="photo-viewer__controls">
        <button class="mini-button" type="button" data-photo-action="prev">
          <i data-lucide="chevron-left"></i>
          Anterior
        </button>
        <button class="primary-button" type="button" data-photo-action="next">
          Siguiente
          <i data-lucide="chevron-right"></i>
        </button>
      </div>
    </div>
  `;
}

function photoPreviewMarkup(position, photo) {
  if (!photo?.src) return `<div class="photo-preview photo-preview--${position}" data-photo-preview="${position}"></div>`;

  return `
    <button class="photo-preview photo-preview--${position}" type="button" data-photo-preview="${position}" data-photo-action="${position}">
      <img src="${photo.src}" alt="${photo.title || "Vista previa"}" loading="lazy" />
    </button>
  `;
}

function normalizePhotoData(person, photo, index) {
  return typeof photo === "string"
    ? {
        src: photo,
        title: `Foto ${index + 1}`,
        text: "Aqui puedes escribir por que esta foto es importante.",
        isLandscape: isPhotoLandscape(person, photo, index),
      }
    : {
        ...photo,
        isLandscape: isPhotoLandscape(person, photo, index),
      };
}

function isPhotoLandscape(person, photo, index) {
  return (
    photo?.orientation === "landscape" ||
    (person.name === "Milagros" && milagrosLandscapePhotos.has(index + 1)) ||
    (person.name === "Poly" && polyLandscapePhotos.has(index + 1)) ||
    (person.name === "Samuel" && samuelLandscapePhotos.has(index + 1)) ||
    (person.name === "Alejandro" && alejandroLandscapePhotos.has(index + 1))
  );
}

function photoSlideMarkup(person, photo, index) {
  if (!photo?.src) {
    return `
      <div class="photo-slide${index === 0 ? " is-active" : ""}" data-photo-slide data-rotation="0">
        <div class="photo-slide__empty">
          Foto ${index + 1}<br>assets/personas/${personAssetFolder(person)}/fotos/${index + 1}.jpg
        </div>
      </div>
    `;
  }

  return `
    <div class="photo-slide${index === 0 ? " is-active" : ""}${photo.isLandscape ? " photo-slide--landscape" : ""}" data-photo-slide data-rotation="0">
      <img src="${photo.src}" alt="${photo.title} de ${person.name}" loading="lazy" />
    </div>
  `;
}

function personAssetFolder(person) {
  return (
    person.assetFolder ||
    person.name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  );
}

function photoTileMarkup(person, photo, index) {
  const photoData = normalizePhotoData(person, photo, index);

  if (!photoData?.src) {
    return `
      <article class="photo-tile photo-tile--empty">
        <div class="photo-tile__placeholder">
          Foto ${index + 1}<br>assets/personas/${personAssetFolder(person)}/fotos/${index + 1}.jpg
        </div>
      </article>
    `;
  }

  return `
    <article class="photo-tile photo-tile--framed${photoData.isLandscape ? " photo-tile--landscape" : ""}">
      <img src="${photoData.src}" alt="${photoData.title} de ${person.name}" loading="lazy" />
      <div class="photo-tile__caption">
        <strong>${photoData.title}</strong>
        <p>${photoData.text}</p>
      </div>
    </article>
  `;
}

function mediaMarkup(person) {
  if (person.mediaType === "audio") {
    return person.audio
      ? `<figure class="audio-card">
          <img src="${person.audioCover || ""}" alt="Imagen para el audio de ${person.name}" loading="lazy" />
          <figcaption>
            <i data-lucide="volume-2"></i>
            <strong>Audio de ${person.name}</strong>
            <span>Un mensaje para escuchar con calma.</span>
          </figcaption>
          <audio class="contributor-audio" controls preload="metadata" src="${person.audio}" data-autoplay-media data-enhance-audio></audio>
        </figure>`
      : `<div class="video-placeholder">
          <i data-lucide="volume-2"></i>
          <strong>Audio pendiente</strong>
          <span>Cuando lo tengas, ponlo en assets/personas/${personAssetFolder(person)}/videos/ y cambia la ruta en script.js.</span>
        </div>`;
  }

  return person.video
    ? `<video class="contributor-video" controls playsinline preload="metadata" src="${person.video}" data-autoplay-media data-enhance-audio></video>`
    : `<div class="video-placeholder">
        <i data-lucide="video"></i>
        <strong>Video pendiente</strong>
        <span>Cuando lo tengas, ponlo en assets/personas/${personAssetFolder(person)}/videos/ y cambia la ruta en script.js.</span>
      </div>`;
}

function renderDots() {
  if (scenes.length > 16) {
    $("#sceneDots").innerHTML = "";
    return;
  }

  $("#sceneDots").innerHTML = scenes
    .map(
      (_, index) => `
        <button
          class="scene-dot${index === activeScene ? " is-active" : ""}"
          type="button"
          data-go-to="${index}"
          aria-label="Ir a escena ${index + 1}"
        ></button>
      `,
    )
    .join("");
}

function updateProgress() {
  const percent = ((activeScene + 1) / scenes.length) * 100;
  setText("#progressLabel", `Escena ${String(activeScene + 1).padStart(2, "0")}`);
  gsap.to("#progressFill", { width: `${percent}%`, duration: 0.45, ease: "power2.out" });
  $$(".scene-dot").forEach((dot, index) => dot.classList.toggle("is-active", index === activeScene));
}

function updateReason() {
  const reason = $("#reasonText");
  reason.textContent = surprise.reasons[reasonIndex];
  setText(
    "#reasonCounter",
    `${String(reasonIndex + 1).padStart(2, "0")} / ${String(surprise.reasons.length).padStart(2, "0")}`,
  );
}

function animateReasonChange(nextIndex) {
  reasonIndex = (nextIndex + surprise.reasons.length) % surprise.reasons.length;
  const reason = $("#reasonText");

  gsap.to(reason, {
    autoAlpha: 0,
    y: 18,
    scale: 0.98,
    duration: 0.18,
    ease: "power2.in",
    onComplete: () => {
      updateReason();
      gsap.fromTo(
        reason,
        { autoAlpha: 0, y: -10, scale: 0.98 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.38, ease: "power3.out" },
      );
    },
  });
}

function saveReason() {
  savedReasons.add(surprise.reasons[reasonIndex]);
  const saved = $("#savedReasons");
  saved.textContent = `Guardadas: ${savedReasons.size}. ${surprise.reasons[reasonIndex]}`;
  gsap.fromTo(saved, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.28 });
  launchConfetti(45);
}

function sceneItems(scene) {
  return scene.querySelectorAll(
    ".eyebrow, h1, h2, h3, .lead, .glass-note, .memory-card, .reason-card, .award-card, .person-card, .contributor-count, .photo-feature, .photo-note, .video-feature, .contributor-block, .message-card, .letter-paper, .letter-message, .credits-roll dl, .primary-button, .secondary-button, .mini-button",
  );
}

function animateSceneIn(scene) {
  const items = sceneItems(scene);
  gsap.fromTo(
    items,
    { autoAlpha: 0, y: 28, scale: 0.985 },
    {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 0.72,
      stagger: 0.055,
      ease: "power3.out",
    },
  );
}

function sceneMedia(scene) {
  return Array.from(scene.querySelectorAll("[data-autoplay-media]"));
}

function stopSceneMedia(scene) {
  sceneMedia(scene).forEach((media) => {
    media.pause();
    media.currentTime = 0;
  });
}

function stopAllMedia() {
  $$("[data-autoplay-media]").forEach((media) => {
    media.pause();
    media.currentTime = 0;
  });
}

function playSceneMedia(scene) {
  const mediaElements = sceneMedia(scene);
  if (!mediaElements.length) return;

  mediaElements.forEach((media) => {
    media.currentTime = 0;
    prepareEnhancedAudio(media);
    const playRequest = media.play();

    if (playRequest?.catch) {
      playRequest.catch(() => {
        media.setAttribute("data-autoplay-blocked", "true");
      });
    }
  });
}

function prepareEnhancedAudio(media) {
  if (!media.matches("[data-enhance-audio]")) return;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  mediaAudioContext ||= new AudioContextClass();
  if (mediaAudioContext.state === "suspended") {
    mediaAudioContext
      .resume()
      .then(() => prepareEnhancedAudio(media))
      .catch(() => {});
    return;
  }
  if (enhancedMediaNodes.has(media)) return;

  const source = mediaAudioContext.createMediaElementSource(media);
  const highPass = mediaAudioContext.createBiquadFilter();
  const voiceClarity = mediaAudioContext.createBiquadFilter();
  const compressor = mediaAudioContext.createDynamicsCompressor();
  const outputGain = mediaAudioContext.createGain();

  highPass.type = "highpass";
  highPass.frequency.value = 85;
  highPass.Q.value = 0.7;

  voiceClarity.type = "peaking";
  voiceClarity.frequency.value = 2800;
  voiceClarity.Q.value = 0.9;
  voiceClarity.gain.value = 2.4;

  compressor.threshold.value = -22;
  compressor.knee.value = 16;
  compressor.ratio.value = 3;
  compressor.attack.value = 0.01;
  compressor.release.value = 0.24;
  outputGain.gain.value = 1.1;

  source
    .connect(highPass)
    .connect(voiceClarity)
    .connect(compressor)
    .connect(outputGain)
    .connect(mediaAudioContext.destination);

  enhancedMediaNodes.set(media, { source, highPass, voiceClarity, compressor, outputGain });
}

function setupMediaLifecycle() {
  document.addEventListener(
    "ended",
    (event) => {
      if (!event.target.matches("[data-autoplay-media]")) return;
      event.target.pause();
    },
    true,
  );
}

function goToScene(nextScene) {
  if (isTransitioning || nextScene === activeScene || nextScene < 0 || nextScene >= scenes.length) {
    return;
  }

  isTransitioning = true;
  const current = scenes[activeScene];
  const next = scenes[nextScene];
  const direction = nextScene > activeScene ? 1 : -1;
  const finaleFrame = next.querySelector("[data-finale-frame]");

  if (finaleFrame && !finaleFrame.getAttribute("src")) {
    finaleFrame.setAttribute("src", finaleFrame.dataset.src);
  }

  stopSceneMedia(current);

  gsap
    .timeline({
      defaults: { ease: "power3.inOut" },
      onComplete: () => {
        activeScene = nextScene;
        updateProgress();
        next.scrollTop = 0;
        animateSceneIn(next);
        playSceneMedia(next);
        isTransitioning = false;
        if (activeScene === scenes.length - 1) launchConfetti(150);
      },
    })
    .to(sceneItems(current), {
      autoAlpha: 0,
      y: -24 * direction,
      scale: 0.985,
      duration: 0.3,
      stagger: 0.018,
    })
    .to(current, { autoAlpha: 0, xPercent: -5 * direction, duration: 0.42 }, "<")
    .set(current, { visibility: "hidden", pointerEvents: "none" })
    .set(next, {
      visibility: "visible",
      pointerEvents: "auto",
      autoAlpha: 0,
      xPercent: 5 * direction,
    })
    .add(() => {
      current.classList.remove("is-active");
      next.classList.add("is-active");
      document.body.classList.toggle("is-flower-finale", next.classList.contains("scene--flowers"));
    })
    .to(next, { autoAlpha: 1, xPercent: 0, duration: 0.46 }, "-=0.04");
}

function setupNavigation() {
  document.addEventListener("click", (event) => {
    const next = event.target.closest("[data-next]");
    const prev = event.target.closest("[data-prev]");
    const restart = event.target.closest("[data-restart]");
    const dot = event.target.closest("[data-go-to]");

    if (next) goToScene(activeScene + 1);
    if (prev) goToScene(activeScene - 1);
    if (restart) goToScene(0);
    if (dot) goToScene(Number(dot.dataset.goTo));
  });

  document.addEventListener("keydown", (event) => {
    if (event.target.closest("button, a, input, textarea, select")) return;

    if (event.key === "ArrowRight" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      goToScene(activeScene + 1);
    }
    if (event.key === "ArrowLeft" || event.key === "Backspace") {
      event.preventDefault();
      goToScene(activeScene - 1);
    }
  });
}

function setupControls() {
  document.addEventListener("click", (event) => {
    const control = event.target.closest("[data-control]");
    if (!control) return;

    const action = control.dataset.control;
    if (action === "party") launchConfetti(120);
    if (action === "theme") {
      document.body.classList.toggle("is-night");
      control.classList.toggle("is-active", document.body.classList.contains("is-night"));
    }
    if (action === "spotlight") {
      document.body.classList.toggle("is-spotlight");
      control.classList.toggle("is-active", document.body.classList.contains("is-spotlight"));
      gsap.fromTo(".ambient", { autoAlpha: 0.45 }, { autoAlpha: 1, duration: 0.35 });
    }
    if (action === "palette") {
      document.body.classList.remove(...paletteClasses);
      paletteIndex = (paletteIndex + 1) % paletteClasses.length;
      document.body.classList.add(paletteClasses[paletteIndex]);
      gsap.fromTo(".ambient, .scene.is-active", { autoAlpha: 0.72 }, { autoAlpha: 1, duration: 0.28 });
    }
    if (action === "customizer") openCustomizer();
  });
}

function setupCustomizer() {
  $("#customizerForm").addEventListener("submit", (event) => {
    event.preventDefault();
    savePersonalization(event.currentTarget);
  });

  $("[data-close-customizer]").addEventListener("click", closeCustomizer);
  $("[data-reset-customizer]").addEventListener("click", resetPersonalization);
  $("#customizer").addEventListener("click", (event) => {
    if (event.target.id === "customizer") closeCustomizer();
  });
}

function setupReasonActions() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-reason-action]");
    if (!button) return;
    event.stopPropagation();

    const action = button.dataset.reasonAction;
    if (action === "next") animateReasonChange(reasonIndex + 1);
    if (action === "prev") animateReasonChange(reasonIndex - 1);
    if (action === "random") {
      let nextIndex = reasonIndex;
      while (nextIndex === reasonIndex && surprise.reasons.length > 1) {
        nextIndex = Math.floor(Math.random() * surprise.reasons.length);
      }
      animateReasonChange(nextIndex);
      launchConfetti(55);
    }
    if (action === "save") saveReason();
  });
}

function setupSceneInteractions() {
  document.addEventListener("click", (event) => {
    const memoryButton = event.target.closest("[data-memory-action]");
    if (memoryButton) {
      const card = memoryButton.closest(".memory-card");
      card.classList.toggle("is-open");
      const isOpen = card.classList.contains("is-open");
      memoryButton.innerHTML = `<i data-lucide="${isOpen ? "minus" : "plus"}"></i>${isOpen ? "Cerrar detalle" : "Abrir detalle"}`;
      refreshIcons();
      gsap.fromTo(card.querySelector(".card-secret"), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.25 });
    }
  });

  $("#shuffleMemories").addEventListener("click", () => {
    const strip = $("#memoryStrip");
    const cards = $$(".memory-card").sort(() => Math.random() - 0.5);
    cards.forEach((card) => strip.appendChild(card));
    gsap.fromTo(cards, { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.05, duration: 0.36 });
  });

  $("[data-reveal-note]").addEventListener("click", () => {
    const promise = $("#promiseBox");
    promise.classList.toggle("is-visible");
    gsap.fromTo(promise, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.3 });
  });

  $("#crownAwards").addEventListener("click", () => {
    const cards = $$(".award-card");
    cards.forEach((card) => card.classList.add("is-crowned"));
    gsap.fromTo(cards, { y: 12, rotate: -1 }, { y: 0, rotate: 0, stagger: 0.06, duration: 0.34 });
    launchConfetti(70);
  });

  $("#openLetter").addEventListener("click", () => {
    const letter = $("#letterBody");
    letter.classList.remove("is-sealed");
    gsap.fromTo(letter.querySelectorAll("p"), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.42 });
  });
}

function setupContributorInteractions() {
  document.addEventListener("click", (event) => {
    const personButton = event.target.closest("[data-open-contributor]");
    const letterButton = event.target.closest("[data-letter-next]");
    const photoButton = event.target.closest("[data-photo-action]");

    if (personButton) {
      const contributorScene = $(`[data-contributor-start="${personButton.dataset.openContributor}"]`);
      goToScene(scenes.indexOf(contributorScene));
    }

    if (letterButton) revealNextLetterPart(letterButton);
    if (photoButton) updatePhotoViewer(photoButton);
  });
}

function updatePhotoViewer(button) {
  const viewer = button.closest("[data-photo-viewer]");
  const slides = Array.from(viewer.querySelectorAll("[data-photo-slide]"));
  if (!slides.length) return;

  const action = button.dataset.photoAction;
  const currentIndex = Number(viewer.dataset.photoIndex || 0);
  let nextIndex = currentIndex;

  if (action === "next") nextIndex = (currentIndex + 1) % slides.length;
  if (action === "prev") nextIndex = (currentIndex - 1 + slides.length) % slides.length;
  if (nextIndex === currentIndex) return;

  const current = slides[currentIndex];
  const next = slides[nextIndex];
  const direction = nextIndex > currentIndex ? 1 : -1;
  viewer.dataset.photoIndex = String(nextIndex);

  current.classList.remove("is-active");
  next.classList.add("is-active");
  updatePhotoViewerMeta(viewer, nextIndex);

  gsap.fromTo(
    next,
    { autoAlpha: 0, x: 34 * direction, scale: 0.985 },
    { autoAlpha: 1, x: 0, scale: 1, duration: 0.36, ease: "power3.out" },
  );
}

function updatePhotoViewerMeta(viewer, index) {
  updatePhotoCaption(viewer, index);
  updatePhotoPreviews(viewer, index);
  updatePhotoViewerOrientation(viewer, index);
}

function getViewerPerson(viewer) {
  const personScene = viewer.closest(".scene");
  const personName = personScene?.querySelector(".contributor-page__header .eyebrow")?.textContent?.replace("Fotos de ", "");
  return surprise.contributors.find((candidate) => candidate.name === personName);
}

function updatePhotoCaption(viewer, index) {
  const slides = Array.from(viewer.querySelectorAll("[data-photo-slide]"));
  const caption = viewer.querySelector("[data-photo-caption]");
  const slide = slides[index];
  const image = slide.querySelector("img");
  const title = image?.getAttribute("alt")?.replace(/ de .+$/, "") || `Foto ${index + 1}`;
  const person = getViewerPerson(viewer);
  const photo = person ? normalizePhotoData(person, person.photos[index], index) : null;

  caption.innerHTML = `
    <span>${String(index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}</span>
    <strong>${photo?.title || title}</strong>
    <p>${photo?.text || "Aqui puedes escribir por que esta foto es importante."}</p>
  `;
  gsap.fromTo(caption, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.24 });
}

function updatePhotoViewerOrientation(viewer, index) {
  const person = getViewerPerson(viewer);
  const photo = person ? normalizePhotoData(person, person.photos[index], index) : null;
  viewer.classList.toggle("is-landscape", Boolean(photo?.isLandscape));
}

function updatePhotoPreviews(viewer, index) {
  const person = getViewerPerson(viewer);
  if (!person) return;

  const total = person.photos.length;
  const prevIndex = (index - 1 + total) % total;
  const nextIndex = (index + 1) % total;

  setPhotoPreview(viewer, "prev", normalizePhotoData(person, person.photos[prevIndex], prevIndex));
  setPhotoPreview(viewer, "next", normalizePhotoData(person, person.photos[nextIndex], nextIndex));
}

function setPhotoPreview(viewer, position, photo) {
  const preview = viewer.querySelector(`[data-photo-preview="${position}"]`);
  if (!preview) return;

  preview.classList.toggle("photo-preview--landscape", Boolean(photo?.isLandscape));
  preview.innerHTML = photo?.src ? `<img src="${photo.src}" alt="${photo.title || "Vista previa"}" loading="lazy" />` : "";
}

function revealNextLetterPart(button) {
  const card = button.closest("[data-letter-reveal]");
  const parts = Array.from(card.querySelectorAll("[data-letter-part]"));
  const visibleCount = parts.filter((part) => part.classList.contains("is-visible")).length;
  const nextPart = parts[visibleCount];

  if (!nextPart) return;

  card.querySelector("[data-letter-empty]")?.classList.add("is-hidden");
  nextPart.classList.add("is-visible");
  setTextIn(card, "[data-letter-progress]", `${visibleCount + 1} / ${parts.length}`);

  gsap.fromTo(
    nextPart,
    { autoAlpha: 0, y: 16, scale: 0.985 },
    { autoAlpha: 1, y: 0, scale: 1, duration: 0.42, ease: "power3.out" },
  );

  if (visibleCount + 1 === parts.length) {
    button.disabled = true;
    button.innerHTML = `<i data-lucide="book-open"></i>Carta completa`;
    launchConfetti(35);
    refreshIcons();
  }
}

function setTextIn(parent, selector, value) {
  const element = parent.querySelector(selector);
  if (element) element.textContent = value;
}

function setupCardHover() {
  $$(".memory-card, .award-card, .message-card, .person-card, .photo-tile").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      gsap.to(card, { y: -7, scale: 1.01, duration: 0.24, ease: "power2.out" });
    });
    card.addEventListener("mouseleave", () => {
      gsap.to(card, { y: 0, scale: 1, duration: 0.28, ease: "power2.out" });
    });
  });
}

function launchConfetti(amount = 120) {
  const colors = ["#c94572", "#ee765e", "#dca84b", "#197f78", "#fff8ed"];

  confetti({
    particleCount: Math.round(amount * 0.55),
    spread: 76,
    startVelocity: 44,
    scalar: 0.92,
    origin: { x: 0.5, y: 0.68 },
    colors,
  });

  confetti({
    particleCount: Math.round(amount * 0.25),
    angle: 60,
    spread: 58,
    startVelocity: 40,
    scalar: 0.82,
    origin: { x: 0, y: 0.72 },
    colors,
  });

  confetti({
    particleCount: Math.round(amount * 0.25),
    angle: 120,
    spread: 58,
    startVelocity: 40,
    scalar: 0.82,
    origin: { x: 1, y: 0.72 },
    colors,
  });
}

function init() {
  loadPersonalization();
  hydrateText();
  hydrateCustomizer();
  renderMemories();
  renderReasons();
  renderAwards();
  renderContributors();
  renderContributorPages();
  renderLetter();

  scenes = $$(".scene");
  gsap.set(scenes.slice(1), { autoAlpha: 0, visibility: "hidden", pointerEvents: "none" });
  gsap.set(scenes[0], { autoAlpha: 1, visibility: "visible", pointerEvents: "auto" });

  renderDots();
  refreshIcons();
  updateProgress();
  setupNavigation();
  setupControls();
  setupCustomizer();
  setupReasonActions();
  setupSceneInteractions();
  setupContributorInteractions();
  setupMediaLifecycle();
  setupCardHover();
  animateSceneIn(scenes[0]);

  $("#finalButton").addEventListener("click", () => launchConfetti(220));
}

window.addEventListener("DOMContentLoaded", init);
