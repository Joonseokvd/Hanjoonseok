(() => {
  const about = {
    ko: `저는 타이포그래피를 뿌리삼아 웹, 인쇄물, 그 너머를 오갑니다. 디자인에서 디지털 매체와 인쇄 매체의 상호 작용에 관심이 많습니다. 여러 재료를 가지고 물성을 탐구해 인쇄에 적용해보기도 하고, 전통적인 책과 인쇄물의 관습에 도전하기도 합니다. 제 작업은 간단한 형태에서 복잡한 시스템에 이르기까지 폭넓게 걸쳐 있지만, 모두 시각화 근거의 진정성에 기반합니다.`,
    en: `I am a multidisciplinary designer rooted in typography and working across web, print, and beyond. I approach design as an act of reframing: examining a subject from multiple perspectives to reveal alternative ways of seeing the world. My practice ranges from simple forms to complex systems, always grounded in logic, structure, and clarity. Each project pursues coherence, with research and reasoning shaping outcomes that are both rigorous and expressive.`
  };

  const cvEnglish = new Map(Object.entries({
    "영원한 광경 디자인 디렉팅": "Eternal View — Design Direction",
    "Drei Stack 기획": "Drei Stack — Planning and Direction",
    "빛의 양피지 위에서(두성종이 전시)": "On the Parchment of Light (Doosung Paper Exhibition)",
    "구 레터링(페기 구)": "‘Gou’ Lettering for Peggy Gou",
    "FluoBoy(2024) 샘플북": "FluoBoy (2024) Specimen Book",
    "여백의 부피": "The Volume of White Space",
    "고가네초 FLIP": "Koganecho FLIP",
    "웹사이트 인공지능 과제수행 프로젝트": "Design with AI Project Website",
    "웹사이트 작가 유아연": "Artist Yoo Ayeon Website",
    "ENCORE 포스터": "ENCORE! Poster",
    "Unboxing New Printer 포스터": "Unboxing New Printer Poster",
    "디자인콜로키움 강연 포스터": "Design Colloquium Lecture Poster",
    "Noël Leu, 디자인 콜로키움 강연 포스터": "Noël Leu — Design Colloquium Lecture Poster",
    "Raw Archive, 2023 홍익시디 졸업주간": "Raw Archive, 2023 Hongik Visual Communication Design Graduation Week",
    "이 전시의 모든 것은 거짓이다": "Everything in This Exhibition Is a Lie",
    "이낙규": "Lee Nakkyu",
    "노기훈": "Noh Gihun",
    "건국대학교 의상디자인학과": "Department of Apparel Design, Konkuk University",
    "전시 ENCORE!, 홍익대학교 미술대학 R777": "ENCORE! Exhibition, R777, Hongik University College of Fine Arts",
    "전시 Unboxing New Printer, 홍익대학교 미술대학 R777": "Unboxing New Printer Exhibition, R777, Hongik University College of Fine Arts",
    "발표: 인공지능 과제수행 프로젝트, 한국디자인사학회": "Conference Presentation: Design with AI Project, Korean Society of Design History",
    "게재: 인공지능 과제수행 프로젝트, 엑스트라 아카이브 7, 디자인사연구, 한국디자인사학회": "Publication: Design with AI Project, Extra Archive 7, Design History Research, Korean Society of Design History"
  }));

  const details = {
    "/work-detail/leechang/37.html": {"title": "leechang.net", "body": "I designed a website for painter Lee Chang. Born in Busan, he works between Germany and Korea. He lays out more than a dozen canvases, moving them around and gradually working on them all at once. On my first visit to his studio, where there was barely room to stand, the paintings seemed to grow like a colony of plants. Wherever my gaze landed, the surrounding canvases became the background to the painting before me. This website brings the vitality of that scene to the screen."},
    "/work-detail/lightning/36.html": {"title": "Lightning in Letters", "body": "Observing lightning as a natural phenomenon, this project brings its principles into typography. As a discharge channel branches irregularly, environmental conditions shape unpredictable paths of light. Inspired by this process, the project reverses the conventional sequence of typesetting—setting a book’s format before arranging its margins and text—and instead derives the format from the chance-driven emergence of letters and lines of text.\n\nI created an interactive website where branching lines of text strike like lightning, then made a book according to the conditions determined by chance during the web experience."},
    "/work-detail/ilik/35.html": {"title": "ILIK", "body": "This book emerged through a back-and-forth exchange between Abe Taeko and Han Joonseok. One day, Joonseok invites Taeko to his studio. Taeko shares a crochet chart made of Roman letters, saying there is a book she wants to make. Fascinated, Joonseok suggests making it together. Taeko gives him a sentence. Imagining her crocheting, Joonseok writes the Roman letters as though writing hiragana. He turns the lettering into a typeface, designs a chart, and sends it to Taeko. Taeko crochets it by hand, stitch by stitch. Joonseok receives the finished piece, scans it, and designs the book. Taeko writes a poem. Together, they print and bind the book by hand.\n\nWritten by Abe Taeko\nDesigned by Han Joonseok"},
    "/work-detail/hausvaters/34.html": {"title": "Die Sorge des Hausvaters", "body": "This book was designed by Han Joonseok using a typeface drawn by Na Junheum. Franz Kafka’s short story Die Sorge des Hausvaters features Odradek, an enigmatic being resembling a spool of thread. Odradek looks like an object that once served a purpose, yet no one can tell what it was made for.\n\nNa Junheum drew the Odradek typeface from components such as bolts and nuts. He removed these functional parts from their original uses and rearranged them according to an unlikely logic to create an alphabet.\n\nHan Joonseok used this typeface to design the original German text of Die Sorge des Hausvaters. Its sentences are filled with unfamiliar letterforms—decipher them if you can."},
    "/work-detail/100/16.html": {
      title: "All Kinds of White Paper",
      body: `This project surveys 419 sheets of white paper distributed in Korea by arranging them according to a deliberately unlikely system. I repeatedly classified samples collected from six domestic paper companies: Doosung, Samwon, Seokyung, Hansol, Moorim, and Hankuk. I first separated the papers officially designated as white from everything else, only to find that some papers in the “other” category were whiter than those labelled “white.” Classification by name had become meaningless.\n\nAfter removing the labels, I sorted the sheets by name, thickness, texture, and colour, arranging them along a spectrum from closest to farthest from white. Yet this method left certain papers ambiguous or excluded, even though they too were white paper. I eventually arrived at a simple conclusion: perfect white does not exist, so every one of these sheets can be called white.\n\nTo expose the arbitrariness of classification, I arranged the collected papers alphabetically by their Korean names and mounted them on black paper. None is superior to another; each exists differently, carrying its own material qualities without rank or hierarchy.`
    },
    "/work-detail/Grab it, Take it, and Feel it/4.html": { title: "Rreum", body: `A working notebook that brings together Rreum’s practice. Wanting it to reach as many readers as possible, I borrowed the familiar format and grid of a magazine.` },
    "/work-detail/Thunersee/31.html": { title: "Thunersee", body: `I edited a collection of drawings by artist Lee Changheon, reinterpreting their graphic language as a book. At Lake Thun in Switzerland, he recalled a local story that abandoned metal weapons from the World Wars had given the lake its turquoise colour. Imagining weapons concealed beneath the water, he made a series of watercolours. I considered how that sense of concealment could be carried into print and into the structure of a book. The essay was therefore set on lines tilted at 45 degrees, then folded inward so that the text itself remains hidden.` },
    "/work-detail/atlas/29.html": { title: "Atlas der Metaphysischen Pflanzen", body: `An atlas of immaterial plants: talking nonsense through graphics. I designed a fictional academic journal devoted to metaphysical botanical phenomena. Through writing and illustration, it introduces plants nourished by immaterial forces such as memory, decay, time, energy, and faith.\n\nThe book was also produced to minimise its environmental impact. It uses leftover paper—so every copy contains a different selection—and avoids chemical adhesives throughout binding and packaging. Each copy is sewn and knotted using a traditional East Asian binding method.` },
    "/work-detail/chris/10.html": { title: "Design Colloquium Guest Lecture Poster", body: `I designed the second promotional poster for the October edition of Design Colloquium, a guest lecture series organised by Hongik University’s Visual Communication Design programme. The lecture featured Chris Hamamoto Partridge, a Bay Area–born designer and assistant professor at Seoul National University.` },
    "/work-detail/cor/28.html": { title: "Cor!", body: `Cor!, a process book documenting the development of a 2023 graduation project, was published through Drei Stack, the independent press I run.\n\nIntroduction\nHello, I’m Ryu Haechan. Although last year’s Tumblbug campaign did not reach its goal, I wanted all the more to preserve this project as a book. Together with designer Joonseok (@han_joonseok), I brought the project into one volume: the intense deliberations and trials, conversations with my advisor, and records made with my teammate Jung Haechan (@j_hchn). Cor! is available from Drei Stack (@dreistack) in a limited edition of fifty copies.\n\nI am now in my second year as an industrial designer, but the questions and investigations of my student years remain an essential point of departure and source of momentum. Rather than leave this record as merely a result from the past, I wanted it to remain a reference point to which I can return as I continue designing.` },
    "/work-detail/designwithai/17.html": { title: "Design with AI Project", body: `This project investigates how artificial intelligence might exercise agency and initiative as an active practitioner within the design process. I archived it as a website so that the inquiry could remain open and continue to evolve rather than end with a fixed conclusion. The project was presented at the Korean Society of Design History conference on 10 June 2022.\n\n> Visit the website` },
    "/work-detail/dreistack/27.html": { title: "Drei Stack", body: `I launched Drei Stack, an online bookshop exploring an alternative space in contemporary publishing through small editions and fluorescent printing.\n\nIntroduction\nThe conventional publishing market imposes an unusually high barrier to entry for artists. Publishing a book demands an understanding of every stage—from concept development and design to editing, printing, and distribution—and sometimes also the recognition needed to secure a publisher. For an individual, the process consumes considerable time and money without guaranteeing a return.\n\nDrei Stack proposes an alternative publishing model centred on collaboration with artists and removed from the mass-production and distribution systems of the conventional market. Once the artist determines the direction of a book, Drei Stack streamlines the unnecessary stages and handles everything from design to distribution. Every title is produced only in the quantity required.` },
    "/work-detail/ein/25.html": { title: "Ein Bericht einer kurzen Reise — A Record of a Short Journey", body: `Drawings made on an island circulate, turning together with thought. The design follows that circular movement, and every material in the book circulates as well. Each copy is made spontaneously from whatever leftover paper happens to be at hand.\n\nI told you clearly. I drew on the island. Footprints walk onward. The sound of the waves recedes. Would you like a tomato?\n\nIch habe es deutlich gesagt. Auf der Insel habe ich gezeichnet. Fußspuren gehen weiter. Das Rauschen der Wellen entfernt sich. Willst du Tomaten essen?` },
    "/work-detail/encore/12.html": { title: "ENCORE!", body: `I co-directed the exhibition ENCORE! with designer Najunheum. Reflecting its themes of reproduction and recycling, the poster tree was produced exclusively with environmentally responsible recycled papers from Doosung Paper.` },
    "/work-detail/eternal/30.html": { title: "Eternal View", body: `In 2025, I planned and designed the exhibition Eternal View. Presented in July and August 2025, it can now be visited at the Library of Photography by advance reservation.\n\nEternal View (2025–)\nThe Library of Photography must be migrated into data. Eternal View is the first attempt to relocate this physical place into the realm of data through VR and AR visualisation. Continuing the library’s spirit of being designed for disassembly and reconstruction, the project does not settle into a finished state; it remains open to repeated assembly and dismantling. By imagining a view without end, it searches for a way in which the Library of Photography might endure indefinitely.\n\nDirection and design: Han Joonseok\nVisualisation development and design: Yoo Minseo\nOrganised by: Noh Gihun, LBDF\nSystem development: Jung Yoora` },
    "/work-detail/fluoboy/21.html": { title: "FluoBoy", body: `FluoBoy is Vine Extra Color’s first fluorescent-print specimen book. Samples were printed with different printers on a selection of papers from Doosung Paper and bound with a spiral.` },
    "/work-detail/gokanecho/18.html": { title: "Koganecho FLIP こがねちょうFLIP", body: `I designed Koganecho FLIP, a photobook by Noh Gihun.\n\n🚇 About the book\nKoganecho FLIP comprises photographs of Keikyu Line trains passing between Hinodecho and Koganecho stations in Yokohama. Beginning with the first exposure at 5:23:57 a.m. on 17 August 2018 and continuing until the final train at 12:37:07 a.m., 683 photographs were taken in sequence from exactly the same position: 35°26'28.3\"N, 139°37'31.2\"E, at an altitude of 36 metres. The vibration of the Keikyu Line beside an ageing two-storey Japanese house designed for earthquake resistance produces minute movements in both the photographer’s body and tripod. While the human retina dissolves passengers into the streaking light of the fast-moving train, a high-speed camera shutter releases them from abstraction and renders them as still, granular photographic images. Numbered from 1 to 683, the identically framed images distinguish the changing faces inside and outside the train only through the passage of time. Since opening in 1898, the Keikyu Line has travelled along the same track. Its trajectory—extending time through the movement of a massive machine and artificial light—provides the source data that Koganecho FLIP compresses into individual photographs.` },
    "/work-detail/gou/23.html": { title: "‘Gou’ Lettering", body: `I created the Korean lettering “구” for Peggy Gou’s stage visuals.` },
    "/work-detail/incheon/2.html": { title: "INCHEON", body: `I designed this typographic poster as an experiment in city branding for Incheon. Its vivid blue draws on the clear sea and sky associated with the city. The poster was presented and exhibited in the Grand Ballroom at Songdo Convensia, Incheon.` },
    "/work-detail/itchy/5.html": { title: "Itchy Feet", body: `People may be unable to change themselves, yet they are always changing. This is worth remembering when meeting a friend after many years apart. Drawing a social observation from an intensely personal experience, I translated the idea into a printed visual work.` },
    "/work-detail/iwear/6.html": { title: "I'm__ and I Wear↓", body: `This project responds to the question of how we relate to one another today. We interpret and understand much of what surrounds us through the images we consume every day. Such image-based experiences can produce unconscious bias, stereotypes, and misunderstanding. In this context, the work asks visitors to reconsider assumptions formed around fashion. Participants enter the booth, document their personal style and identity in photographs, and revisit the results online as a way of reflecting on “fashion framing.”` },
    "/work-detail/joonseokthinks/7.html": { title: "Joonseok Thinks That, Joonseok Says That", body: `A process book collecting sociocultural design projects. It begins with the act of thinking and concludes with the act of speaking.` },
    "/work-detail/kki/33.html": { title: "Didn’t You Bring Your {kki}? Go, Get It, Quick!", body: `I designed a book around a light-hearted conversation with U.go, a metalsmith and voguing dancer. Between metalwork and voguing, I found a shared practice of repetition and disciplined training. From this connection, I devised a sculptural book that gives form to the bent wrist and the trajectory of the arm—gestures common to both practices.` },
    "/work-detail/neol/9.html": { title: "Design Colloquium Guest Lecture Poster", body: `I designed a promotional poster for Design Colloquium, a guest lecture series organised by Hongik University’s Visual Communication Design programme. That October, the programme invited Noël Leu, founder of Grilli Type and a Hongik University alumnus. The poster draws on Grilli Type’s bold fields of colour and uses GT Walsheim, designed by Leu himself—a remarkably handsome typeface.` },
    "/work-detail/novice/8.html": { title: "A Novice Sign Painter’s Practice", body: `As an exercise in drawing Roman capitals, I lettered the social-media handles of people around me and bound the results as a book.\n\nThe title, A Novice Sign Painter’s Practice, came from three ideas. First, an Instagram handle functions as the owner’s signboard in the social world. Second, the work was inspired by Roman letters painted with brushes by sign painters in the Roman Empire. Third, although a novice, I practised diligently with the intention of making each person a fine sign. Finished signs made after this exercise may eventually disperse to clients in different places, but the practice sheets remain and accumulate. Bound together, they cease to be a set of inconsequential loose exercises and become a book recording the maker’s development.` },
    "/work-detail/pasta/11.html": { title: "Pastypography", body: `How far can mass production guarantee reproducibility? Are mass-produced objects ever perfectly consistent? Paradoxically, alphabet-shaped pasta stamped out in a factory varied from piece to piece, making it an ideal material through which to exercise craftsmanship. Sorting, selecting, and printing with the pasta like a compositor in the era of metal type, I began to see each piece as two things at once: a seemingly flawless plastic artefact made by a perfect machine, and a living form that swells in water, bristles at the edges, and eventually grows mould.` },
    "/work-detail/queer/32.html": { title: "Queer Within Queer Within Queer", body: `This autobiographical essay by Ok Jahyeon reflects on the private and outward queer experiences that shaped the author’s identity. I considered how the layered experience of queerness—never reducible to a simple queer/non-queer divide—might be designed through the medium of a book.\n\nThree layers of queer identity are expressed as a book within a book within a book. To embody the irreversible nature of coming out, the inner books can be reached only by unbinding or tearing open the volume.` },
    "/work-detail/refresh/1.html": { title: "Gaewoon", body: `I explored how the Korean sensation gaewoon—a clean, bracing feeling—might be expressed through typography. An unexpected modern blackletter evokes the subtle freshness of mint. Does the poster leave you feeling refreshed?` },
    "/work-detail/reum/3.html": { title: "Rreum(?)", body: `As a designer, I usually construct letterforms according to a rationale: deciding in advance which letters to write or draw before visualising them. Here I reversed that process and tried, without overthinking it, to discover letterforms in something that already existed. Whatever the result, I simply wanted to make something for the pleasure of it.` },
    "/work-detail/ripspace/14.html": { title: "Rip Space", body: `Continuing the concerns of Park Chanyoon’s work Rip Space, I designed a book that foregrounds the materiality of its components. Waste materials left over from garment production were scanned and reframed as new forms, placing them within the exhibition’s context of haute couture.` },
    "/work-detail/roots/20.html": { title: "Roots Before a Thought", body: `This work captures the moving instant when an idea—however small or inconsequential at first—passes through many stages and finally begins to shine.` },
    "/work-detail/shadow/22.html": { title: "Reserved Seat Without a Shadow", body: `Reserved Seat Without a Shadow documents research into three makers seeking to make the fictional image of the Akira motorcycle tangible in the physical world, while examining the grounds for their practice. The publication combines a research book with the catalogue for the exhibition Reserved Seat Without a Shadow, bound together in a PVC jacket.\n\nText: Cho Moohyun\nEditing: Cho Moohyun, Han Joonseok\nDesign: Han Joonseok\nInstallation and production assistance: Han Seunghan\nSpace and exhibition archive: WWNN\nPublished 13 December 2024\n© 2024 Cho Moohyun` },
    "/work-detail/shipskin/26.html": { title: "On the Parchment of Light", body: `On the Parchment of Light is both a poem and a poster, interpreting from a designer’s perspective the possibilities of Sheep Skin paper, which inherits qualities associated with parchment.\n\nMost translucent papers available commercially feel cold, rigid, and industrial. Sheep Skin, by contrast, combines translucency with a natural texture and soft touch, opening a broad range of possibilities. Its irregular, parchment-like pattern is also particularly suited to handcrafted print.` },
    "/work-detail/soma/24.html": { title: "SOMA 2025", body: `I designed the catalogue and brochure for the Konkuk University Department of Apparel Design graduation fashion show.\n\nSOMA 2025\nPublished: 30 May 2025\nPublisher: Graduation Preparation Committee, Department of Apparel Design, Konkuk University\nBook design: Han Joonseok\nPhotography: Park Jieun\nModels: Kwon Eunji, Kim Yunseo, Kim Taeyoon, Park Soyeon, Son Jimin, Oh Hyeseong, Jung Hwanhee\nHair and make-up: Ko Sookyung, Kim Seoyeon, Kim Seonghyeon, Bae Eonsu, Son Jinyeong, Lee Jiye, Cho Sua, Han Areum` },
    "/work-detail/unboxing/13.html": { title: "Unboxing New Printer", body: `Contemporary print culture no longer demands purely rational value; it is unfolding in more varied forms than ever. Printed matter today may be unsuited to mass production, intensely personal, or produced without any obvious use.\n\n🖨 I directed an exhibition of twenty books centred on “printing and printers.” Greenbee, a graphic-design collective at Hongik University, received a fluorescent printer from Vine Extra Color. Using the machine, we considered what printed media could mean in 2022 and explored it with curiosity. We wanted to move beyond an older understanding of fluorescent colour merely as a spot ink formulated for mass production. What kinds of printed matter will we produce next, and what will we pass on to the next generation?\n\n🖨 Following the motif of high-mix, low-volume production, all twenty exhibition modules were made to different dimensions. Each footprint was derived from an open spread of the participant’s book with an appropriate margin, then assigned an individual height. At 85, 95, 105, 115, or 125 centimetres, the modules created a suitable viewing distance when looking down at the books. Step stools were provided for visitors who found the varied heights uncomfortable, and all books could be picked up and handled.` },
    "/work-detail/volume/19.html": { title: "The Volume of White Space", body: `White space is essential to typography. It is not an empty area simply left behind, but a space controlled by the absence that shapes letters and pages. The Volume of White Space addresses the white space that exists on the page. By giving it a convex, physical “volume,” the work draws attention to the presence created through emptiness.\n\nThe piece was hand-embossed on 80 × 80 cm printmaking paper and bound by hand. It was presented at the Hongik University Visual Communication Design graduation exhibition.` },
    "/work-detail/waffle/15.html": { title: "Waffles Are Spies.", body: `By looking at an everyday object as though it were unfamiliar and assigning it an entirely different function, I produced an unexpected visual result. With their suspiciously low price, enigmatic square grid, and mixture of assorted ingredients, waffles carry all the signs of espionage.` }
  };

  const taxonomy = {
    format: {
      label: { en: "Format", ko: "모습" },
      options: {
        publication: { en: "Publication", ko: "출판물" },
        typography: { en: "Typography", ko: "타이포그래피" },
        poster: { en: "Poster", ko: "포스터" },
        identity: { en: "Identity & Systems", ko: "아이덴티티와 시스템" },
        exhibition: { en: "Exhibition & Spatial", ko: "전시와 공간" },
        digital: { en: "Web & Digital", ko: "웹과 디지털" }
      }
    },
    approach: {
      label: { en: "Approach", ko: "관점" },
      options: {
        logic: { en: "Logic-based", ko: "논리 기반" },
        image: { en: "Image experiment", ko: "시각 실험" },
        fun: { en: "Just for fun", ko: "그냥 재미" }
      }
    },
    year: {
      label: { en: "Year", ko: "년도" },
      options: {
        2026: { en: "2026", ko: "2026" },
        2025: { en: "2025", ko: "2025" },
        2024: { en: "2024", ko: "2024" },
        2023: { en: "2023", ko: "2023" },
        2022: { en: "2022", ko: "2022" }
      }
    }
  };

  const workMetadata = {
    "/work-detail/leechang/37.html": { format: ["digital"], approach: ["logic"], year: ["2026"] },
    "/work-detail/lightning/36.html": { format: ["publication", "typography", "digital"], approach: ["logic"], year: ["2026"] },
    "/work-detail/ilik/35.html": { format: ["publication", "typography"], approach: ["logic"], year: ["2026"] },
    "/work-detail/hausvaters/34.html": { format: ["publication", "typography"], approach: ["logic"], year: ["2026"] },
    "/work-detail/kki/33.html": { format: ["publication", "typography"], approach: ["logic"], year: ["2026"] },
    "/work-detail/queer/32.html": { format: ["publication"], approach: ["logic"], year: ["2026"] },
    "/work-detail/Thunersee/31.html": { format: ["publication"], approach: ["logic"], year: ["2026"] },
    "/work-detail/eternal/30.html": { format: ["exhibition", "identity", "digital"], approach: ["logic"], year: ["2025"] },
    "/work-detail/atlas/29.html": { format: ["publication", "typography"], approach: ["fun"], year: ["2025"] },
    "/work-detail/cor/28.html": { format: ["publication"], approach: ["logic"], year: ["2025"] },
    "/work-detail/dreistack/27.html": { format: ["identity", "digital"], approach: ["logic"], year: ["2025"] },
    "/work-detail/shipskin/26.html": { format: ["poster", "typography"], approach: ["image"], year: ["2025"] },
    "/work-detail/ein/25.html": { format: ["publication"], approach: ["image"], year: ["2025"] },
    "/work-detail/soma/24.html": { format: ["publication", "identity"], approach: ["image"], year: ["2025"] },
    "/work-detail/gou/23.html": { format: ["typography"], approach: ["image"], year: ["2024"] },
    "/work-detail/shadow/22.html": { format: ["publication", "exhibition"], approach: ["logic"], year: ["2024"] },
    "/work-detail/fluoboy/21.html": { format: ["publication", "typography"], approach: ["image"], year: ["2024"] },
    "/work-detail/roots/20.html": { format: ["publication"], approach: ["image"], year: ["2024"] },
    "/work-detail/volume/19.html": { format: ["typography", "exhibition"], approach: ["logic"], year: ["2023"] },
    "/work-detail/gokanecho/18.html": { format: ["publication"], approach: ["logic"], year: ["2023"] },
    "/work-detail/designwithai/17.html": { format: ["digital"], approach: ["logic"], year: ["2023"] },
    "/work-detail/100/16.html": { format: ["typography", "exhibition"], approach: ["logic"], year: ["2023"] },
    "/work-detail/waffle/15.html": { format: ["typography"], approach: ["fun"], year: ["2023"] },
    "/work-detail/ripspace/14.html": { format: ["publication"], approach: ["image"], year: ["2022"] },
    "/work-detail/unboxing/13.html": { format: ["exhibition", "poster"], approach: ["logic"], year: ["2022"] },
    "/work-detail/encore/12.html": { format: ["exhibition", "poster"], approach: ["logic"], year: ["2022"] },
    "/work-detail/pasta/11.html": { format: ["typography"], approach: ["logic"], year: ["2022"] },
    "/work-detail/chris/10.html": { format: ["poster", "typography"], approach: ["image"], year: ["2022"] },
    "/work-detail/neol/9.html": { format: ["poster", "typography"], approach: ["image"], year: ["2022"] },
    "/work-detail/novice/8.html": { format: ["publication", "typography"], approach: ["logic"], year: ["2022"] },
    "/work-detail/joonseokthinks/7.html": { format: ["publication"], approach: ["logic"], year: ["2022"] },
    "/work-detail/iwear/6.html": { format: ["exhibition", "digital"], approach: ["logic"], year: ["2022"] },
    "/work-detail/itchy/5.html": { format: ["poster"], approach: ["logic"], year: ["2022"] },
    "/work-detail/Grab it, Take it, and Feel it/4.html": { format: ["publication"], approach: ["image"], year: ["2022"] },
    "/work-detail/reum/3.html": { format: ["typography"], approach: ["fun"], year: ["2022"] },
    "/work-detail/incheon/2.html": { format: ["poster", "identity"], approach: ["image"], year: ["2022"] },
    "/work-detail/refresh/1.html": { format: ["poster", "typography"], approach: ["fun"], year: ["2022"] }
  };

  const path = decodeURIComponent(location.pathname);
  const detailKey = Object.keys(details).find(key => path.endsWith(key));
  const original = new WeakMap();

  function remember(element) {
    if (element && !original.has(element)) original.set(element, element.textContent);
  }

  function setText(element, value, lang) {
    if (!element) return;
    remember(element);
    element.textContent = lang === "en" ? value : original.get(element);
  }

  function taxonomyText(value, lang) {
    return typeof value === "string" ? value : value[lang];
  }

  function applyNavigationLanguage(lang) {
    const labels = {
      work: { en: "Han Joonseok", ko: "한준석" },
      about: { en: "About", ko: "소개" },
      cv: { en: "CV", ko: "이력" },
      sns: { en: "SNS", ko: "인스타그램" },
      contact: { en: "Contact", ko: "연락하기" }
    };

    document.querySelectorAll("nav a").forEach(link => {
      const href = link.getAttribute("href") || "";
      const key = href.startsWith("mailto:")
        ? "contact"
        : href.includes("instagram.com")
          ? "sns"
          : href.endsWith("about.html")
            ? "about"
            : href.endsWith("cv.html")
              ? "cv"
              : href.endsWith("work.html")
                ? "work"
                : null;
      if (key) link.textContent = labels[key][lang];
    });
  }

  function applyMultilingualTypography(root = document.body) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!/[A-Za-z0-9ㄱ-ㅎㅏ-ㅣ가-힣]/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        if (node.parentElement?.closest("script, style, svg, textarea, .ml-en, .ml-ko, .ml-num")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(node => {
      const fragment = document.createDocumentFragment();
      const pattern = /([A-Za-z]+(?:[’'][A-Za-z]+)*|[0-9]+|[ㄱ-ㅎㅏ-ㅣ가-힣]+)/g;
      let cursor = 0;
      let match;
      while ((match = pattern.exec(node.nodeValue))) {
        if (match.index > cursor) fragment.append(node.nodeValue.slice(cursor, match.index));
        const span = document.createElement("span");
        span.className = /^[0-9]+$/.test(match[0]) ? "ml-num" : /^[A-Za-z]/.test(match[0]) ? "ml-en" : "ml-ko";
        span.textContent = match[0];
        fragment.append(span);
        cursor = pattern.lastIndex;
      }
      if (cursor < node.nodeValue.length) fragment.append(node.nodeValue.slice(cursor));
      node.replaceWith(fragment);
    });
  }

  function applyLanguage(lang) {
    document.documentElement.lang = lang;
    document.body.dataset.language = lang;
    applyNavigationLanguage(lang);

    if (path.endsWith("/about.html")) {
      const intro = document.querySelector(".intro p");
      if (intro) {
        remember(intro);
        intro.textContent = lang === "en" ? about.en : about.ko;
      }
    }

    if (path.endsWith("/cv.html")) {
      document.querySelectorAll(".cv h2[data-en][data-ko]").forEach(heading => {
        heading.textContent = heading.dataset[lang];
      });
      document.querySelectorAll(".cv .details").forEach(item => {
        remember(item);
        const ko = original.get(item).trim();
        item.textContent = lang === "en" ? (cvEnglish.get(ko) || ko) : ko;
      });
    }

    if (detailKey) {
      const translation = details[detailKey];
      setText(document.querySelector(".work-title"), translation.title, lang);
      setText(document.querySelector(".work-description p"), translation.body, lang);
    }

    document.querySelectorAll(".work-caption").forEach(caption => {
      caption.textContent = lang === "en" ? caption.dataset.en : caption.dataset.ko;
    });

    const filterToggle = document.querySelector(".work-filter-toggle");
    if (filterToggle) filterToggle.textContent = lang === "en" ? "Filter" : "꼭지";
    document.querySelectorAll(".work-filter-label[data-filter-group]").forEach(label => {
      label.textContent = taxonomyText(taxonomy[label.dataset.filterGroup].label, lang);
    });
    document.querySelectorAll(".work-filter-button[data-filter-group][data-filter-value]").forEach(button => {
      button.textContent = taxonomyText(taxonomy[button.dataset.filterGroup].options[button.dataset.filterValue], lang);
    });
    const clear = document.querySelector(".work-filter-clear");
    if (clear) clear.textContent = lang === "en" ? "Clear" : "지우기";
    document.querySelectorAll(".work-tags a[data-filter-group][data-filter-value]").forEach(link => {
      link.textContent = taxonomyText(taxonomy[link.dataset.filterGroup].options[link.dataset.filterValue], lang);
    });

    document.querySelectorAll(".language-switch button").forEach(button => {
      const active = button.dataset.lang === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    localStorage.setItem("hanjoonseok-language", lang);
    applyMultilingualTypography();
  }

  function setWorkCaptionContrast() {
    document.querySelectorAll(".work-card").forEach(card => {
      const image = card.querySelector("img");
      if (!image || card.dataset.captionContrastReady === "true") return;

      const analyse = () => {
        try {
          const canvas = document.createElement("canvas");
          const context = canvas.getContext("2d", { willReadFrequently: true });
          if (!context || !image.naturalWidth || !image.naturalHeight) return;

          const sampleWidth = 32;
          const sampleHeight = 12;
          const sourceY = Math.floor(image.naturalHeight * 0.7);
          const sourceHeight = image.naturalHeight - sourceY;
          canvas.width = sampleWidth;
          canvas.height = sampleHeight;
          context.fillStyle = "#fff";
          context.fillRect(0, 0, sampleWidth, sampleHeight);
          context.drawImage(image, 0, sourceY, image.naturalWidth, sourceHeight, 0, 0, sampleWidth, sampleHeight);

          const pixels = context.getImageData(0, 0, sampleWidth, sampleHeight).data;
          let luminance = 0;
          for (let index = 0; index < pixels.length; index += 4) {
            luminance += (0.2126 * pixels[index] + 0.7152 * pixels[index + 1] + 0.0722 * pixels[index + 2]) / 255;
          }
          const isLight = luminance / (pixels.length / 4) > 0.55;
          card.classList.toggle("is-light-image", isLight);
          card.classList.toggle("is-dark-image", !isLight);
          card.dataset.captionContrastReady = "true";
        } catch (error) {
          card.classList.add("is-dark-image");
        }
      };

      if (image.complete) analyse();
      else image.addEventListener("load", analyse, { once: true });
    });
  }

  function mountSwitch() {
    if (document.querySelector(".language-switch")) return;
    const switcher = document.createElement("div");
    switcher.className = "language-switch";
    switcher.setAttribute("aria-label", "Language");
    switcher.innerHTML = `<button type="button" data-lang="en">EN</button><button type="button" data-lang="ko">한</button>`;
    switcher.addEventListener("click", event => {
      const button = event.target.closest("button[data-lang]");
      if (button) applyLanguage(button.dataset.lang);
    });
    document.body.appendChild(switcher);
  }

  function metadataForHref(href) {
    const pathname = decodeURIComponent(new URL(href, location.href).pathname);
    const key = Object.keys(workMetadata).find(item => pathname.endsWith(item));
    return key ? workMetadata[key] : null;
  }

  function selectedFiltersFromUrl() {
    const params = new URLSearchParams(location.search);
    return Object.fromEntries(Object.keys(taxonomy).map(group => {
      const values = params.getAll(group).flatMap(value => value.split(","));
      const valid = values.filter(value => taxonomy[group].options[value]);
      return [group, new Set(valid)];
    }));
  }

  function mountWorkFilter() {
    const grid = document.querySelector(".work-grid");
    const work = document.querySelector(".work");
    if (!grid || !work || work.querySelector(".work-filter")) return;

    const selected = selectedFiltersFromUrl();
    const filter = document.createElement("div");
    filter.className = "work-filter";
    filter.innerHTML = `
      <button class="work-filter-toggle" type="button" aria-expanded="false" aria-controls="work-filter-panel">Filter</button>
      <span class="work-filter-count" aria-live="polite"></span>
      <div class="work-filter-panel" id="work-filter-panel" hidden>
        ${Object.entries(taxonomy).map(([group, definition]) => `
          <div class="work-filter-group">
            <span class="work-filter-label" data-filter-group="${group}">${taxonomyText(definition.label, "en")}</span>
            <div class="work-filter-options">
              ${Object.entries(definition.options).map(([value, label]) => `<button class="work-filter-button" type="button" data-filter-group="${group}" data-filter-value="${value}" aria-pressed="false">${taxonomyText(label, "en")}</button>`).join("")}
            </div>
          </div>`).join("")}
        <button class="work-filter-clear" type="button">Clear</button>
      </div>`;
    work.insertBefore(filter, grid);

    const toggle = filter.querySelector(".work-filter-toggle");
    const panel = filter.querySelector(".work-filter-panel");
    const count = filter.querySelector(".work-filter-count");
    const cards = Array.from(grid.querySelectorAll(".work-card"));

    function syncUrl() {
      const params = new URLSearchParams();
      Object.entries(selected).forEach(([group, values]) => {
        values.forEach(value => params.append(group, value));
      });
      const query = params.toString();
      history.replaceState(null, "", `${location.pathname}${query ? `?${query}` : ""}${location.hash}`);
    }

    function applyFilters() {
      let visibleCount = 0;
      cards.forEach(card => {
        const metadata = metadataForHref(card.getAttribute("href"));
        const visible = metadata && Object.entries(selected).every(([group, values]) => {
          return values.size === 0 || Array.from(values).some(value => metadata[group].includes(value));
        });
        card.hidden = !visible;
        if (visible) visibleCount += 1;
      });

      filter.querySelectorAll(".work-filter-button").forEach(button => {
        const active = selected[button.dataset.filterGroup].has(button.dataset.filterValue);
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      count.textContent = String(visibleCount);
      grid.dataset.columnCount = "";
      mountWorkMasonry();
    }

    filter.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button === toggle) {
        const open = panel.hidden;
        panel.hidden = !open;
        toggle.setAttribute("aria-expanded", String(open));
        return;
      }
      if (button.classList.contains("work-filter-clear")) {
        Object.values(selected).forEach(values => values.clear());
      } else if (button.classList.contains("work-filter-button")) {
        const values = selected[button.dataset.filterGroup];
        const value = button.dataset.filterValue;
        values.has(value) ? values.delete(value) : values.add(value);
      } else {
        return;
      }
      syncUrl();
      applyFilters();
    });

    const hasInitialSelection = Object.values(selected).some(values => values.size);
    if (hasInitialSelection) {
      panel.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
    }
    applyFilters();
  }

  function mountDetailTags() {
    const title = document.querySelector(".work-title");
    if (!title || document.querySelector(".work-tags")) return;
    const metadata = metadataForHref(location.href);
    if (!metadata) return;

    const tags = document.createElement("div");
    tags.className = "work-tags";
    tags.setAttribute("aria-label", "Project categories");
    Object.entries(metadata).forEach(([group, values]) => {
      values.forEach(value => {
        const link = document.createElement("a");
        link.href = `../../work.html?${group}=${encodeURIComponent(value)}`;
        link.dataset.filterGroup = group;
        link.dataset.filterValue = value;
        link.textContent = taxonomyText(taxonomy[group].options[value], "en");
        tags.appendChild(link);
      });
    });
    title.after(tags);
  }

  function mountWorkMasonry() {
    const grid = document.querySelector(".work-grid");
    if (!grid) return;

    if (!grid._workCards) grid._workCards = Array.from(grid.querySelectorAll(".work-card"));
    const cards = grid._workCards;
    cards.forEach((card, index) => {
      if (!card.dataset.workOrder) card.dataset.workOrder = String(index);
    });
    cards.sort((a, b) => Number(a.dataset.workOrder) - Number(b.dataset.workOrder));

    const visibleCards = cards.filter(card => !card.hidden);

    const columnCount = window.innerWidth > 1200 ? 4 : window.innerWidth > 900 ? 3 : window.innerWidth > 600 ? 2 : 1;
    const layoutKey = `${columnCount}:${visibleCards.map(card => card.dataset.workOrder).join(",")}`;
    if (grid.dataset.layoutKey === layoutKey) return;

    const columns = Array.from({ length: columnCount }, () => {
      const column = document.createElement("div");
      column.className = "work-column";
      return column;
    });

    visibleCards.forEach((card, index) => columns[index % columnCount].appendChild(card));
    grid.replaceChildren(...columns);
    grid.dataset.columnCount = String(columnCount);
    grid.dataset.layoutKey = layoutKey;
  }

  document.addEventListener("DOMContentLoaded", () => {
    mountWorkFilter();
    mountWorkMasonry();
    setWorkCaptionContrast();
    mountDetailTags();
    mountSwitch();
    applyLanguage(localStorage.getItem("hanjoonseok-language") === "en" ? "en" : "ko");
    window.addEventListener("resize", mountWorkMasonry);
  });
})();

