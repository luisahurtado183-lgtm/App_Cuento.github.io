// Splash Screen
window.addEventListener('load', () => {
  const splash = document.getElementById('splash-screen');
  const fill = document.querySelector('.progress-fill');

  // Simular progreso de carga
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15; // carga aleatoria
    if(progress >= 100) progress = 100;
    fill.style.width = progress + '%';
    if(progress >= 100){
      clearInterval(interval);
      setTimeout(() => {
        splash.style.opacity = '0';
        setTimeout(() => splash.style.display = 'none', 600);
      }, 400);
    }
  }, 200);
});

const SPREADS = [
  [0],     // 1ª página (single)
  [1,2],
  [3,4],
  [5,6],
  [7,8],
  [9,10],
  [11]     // última (single)
];
const TOTAL_PAGES = 12;

// Contenido completo: Español, Inglés, Francés, Italiano, Alemán
const pagesContent = {
  // ESPAÑOL — texto completo con párrafos y saltos de línea tal como lo proporcionaste
  es: [
`

Me llamo Valentina Torres, tengo veinte años y estudio astronomía en la universidad. Desde pequeña me ha fascinado el cielo nocturno: esas luces que parpadean a millones de kilómetros me hacen sentir parte de algo mucho más grande. Cada noche, con mi cámara colgada al cuello, subo a la azotea de mi casa para fotografiar las estrellas.

Esa costumbre empezó cuando mi abuelo me regaló su viejo telescopio reflector de 80 mm. “El cielo guarda secretos, Valentina —me decía—, solo hay que saber mirar”. Y yo siempre he querido mirar más allá, entender los movimientos de los planetas, las fases de la Luna y los mensajes que el espacio nos envía a través de la luz.`,
`Un resplandor diferente

Una noche de marzo, el cielo lucía inusualmente brillante. Había una aurora boreal visible a latitudes donde normalmente no ocurre, un fenómeno raro causado por partículas solares que chocan con el escudo de la tierra.

Apunté mi cámara y noté que las luces danzaban de un modo extraño, formando una figura en espiral. Tomé varias fotos, pero una en especial me dejó sin aliento: entre las cortinas verdes y rosadas del cielo, se distinguía claramente una espiral dorada, como si el Sol hubiera firmado su obra con luz.`,
`

Al día siguiente, en clase, el profesor anunció una alerta de clima espacial. El Observatorio Solar y Heliosférico había detectado una eyección de masa coronal, una nube de plasma cargado de electrones y protones lanzada desde el Sol a más de un millón de kilómetros por hora.

—Esta tormenta geomagnética puede alterar los satélites y las comunicaciones, pero también producirá auroras espectaculares —dijo emocionado el profesor.

Yo recordaba la espiral dorada en mis fotos. Sentía que el Sol me había hablado directamente.`,
`

Esa tarde preparé mi equipo fotográfico y el telescopio. Revisé los filtros solares, el trípode y el espectrómetro portátil que uso para analizar la luz. El cielo se veía tranquilo, pero el índice que mide la actividad geomagnética, ya marcaba valores elevados.

Mi madre me pidió que no me desvelara tanto. Le prometí dormir temprano, aunque sabía que esa noche sería especial. Cuando el Sol comenzó a ocultarse, el aire vibró ligeramente. La tormenta solar había llegado.`,
`

Encendí la cámara. Las auroras comenzaron a brillar en el horizonte: tonos verdes, violetas y dorados. Aquellos colores provenían de la excitación de moléculas de oxígeno y nitrógeno a más de 100 kilómetros de altura.

Por unos segundos, un resplandor rojizo cubrió el cielo, y las estrellas desaparecieron tras una cortina luminosa. Mientras tomaba fotos, mis auriculares emitieron un zumbido por la interferencia electromagnética del viento solar.

En ese silencio extraño, pensé en mi abuelo: “El cielo guarda secretos…” Y comprendí que el universo acababa de contarme uno.`,
`

De pronto, mi cámara se apagó. Miré hacia arriba: la espiral dorada volvió a aparecer, más brillante que nunca. Giraba lentamente, como si obedeciera a una fuerza invisible.

Saqué mi cuaderno y anoté las coordenadas celestes. Al analizarlas, noté que coincidían con una región del Sol conocida como AR3075, una zona activa donde los campos magnéticos se enredan y liberan energía en forma de llamaradas solares.

No era una coincidencia. Aquella figura era el reflejo perfecto de una actividad solar real.`,
`

Días después, envié mis fotografías y cálculos al observatorio nacional. Me respondieron sorprendidos:
—Tus imágenes muestran una alineación entre el viento solar y el campo magnético terrestre nunca antes registrada con tanta claridad —dijo un astrónomo.

Me explicaron que las partículas cargadas del Sol habían seguido las líneas del campo magnético de la Tierra, creando un patrón en espiral visible desde ciertas latitudes. Mi observación podía ayudar a estudiar cómo el clima espacial afecta los sistemas eléctricos y las comunicaciones.

Mi pasión por la fotografía había contribuido a la ciencia.`,
`

La tormenta solar se disipó en unos días. Los campos magnéticos se estabilizaron y el cielo volvió a su calma habitual. Pero yo ya no era la misma. Entendí que el universo no es un paisaje inmóvil, sino un sistema dinámico de energía, luz y movimiento.

Cada partícula solar, cada destello, tiene algo que enseñarnos sobre cómo la Tierra y el Sol están conectados en un diálogo constante.`,
`

Meses después, presenté mi proyecto sobre la interacción entre el viento solar y la magnetosfera terrestre. Gané una beca para estudiar en un observatorio del norte, donde las auroras son parte del paisaje.

Cuando me preguntaron qué me inspiró, respondí:
—Una noche, el cielo me habló con luz.

En la pantalla se proyectó mi fotografía de la espiral dorada, un recordatorio de que la ciencia y la belleza pueden coexistir.`,
`

Ahora, cada vez que salgo con mi cámara, pienso en lo que aún desconocemos. El clima espacial no solo pinta el cielo con auroras: también nos recuerda que vivimos en un planeta que respira con el Sol.

Yo, Valentina Torres, sigo buscando respuestas entre las estrellas. Porque si hay algo que he aprendido como astrónoma y soñadora, es que el cielo siempre tiene algo que contarnos… si sabemos mirar.`,
`Continúa…

`,
`


Gracias por acompañarme en este viaje de luz y estrellas. Que cada noche te recuerde que el universo está vivo y que nosotros participamos en él.`
  ],

  // ENGLISH — full translations (kept complete / natural)
  en: [
`

My name is Valentina Torres, I am twenty years old and I study astronomy at university. Since I was little I have been fascinated by the night sky: those lights that twinkle millions of kilometers away make me feel part of something much bigger. Every night, with my camera hanging from my neck, I climb to the rooftop of my house to photograph the stars.

This habit began when my grandfather gave me his old 80 mm reflecting telescope. “The sky keeps secrets, Valentina,” he used to tell me, “you only need to know how to look.” I have always wanted to look further, to understand the movements of the planets, the phases of the Moon and the messages that space sends us through light.`,
`

One night in March the sky looked unusually bright. There was an aurora visible at latitudes where it normally does not occur, a rare phenomenon caused by solar particles colliding with the Earth's shield.

I pointed my camera and noticed the lights dancing oddly, forming a spiral shape. I took several photos, but one in particular took my breath away: among the green and pink curtains of the sky, a golden spiral stood out clearly, as if the Sun had signed its work with light.`,
`

The next day, in class, the professor announced a space weather alert. The Solar and Heliospheric Observatory (SOHO) had detected a coronal mass ejection, a cloud of plasma loaded with electrons and protons launched from the Sun at more than a million kilometers per hour.

“This geomagnetic storm may disrupt satellites and communications, but it will also produce spectacular auroras,” the professor said excitedly.

I remembered the golden spiral in my photos. I felt that the Sun had spoken to me directly.`,
`

That afternoon I prepared my photographic equipment and the telescope. I checked the solar filters, the tripod and the portable spectrometer I use to analyze light. The sky looked calm, but the Kp index, which measures geomagnetic activity, was already registering high values.

My mother asked me not to stay up too late. I promised to sleep early, although I knew that night would be special. When the Sun began to set, the air vibrated slightly. The solar storm had arrived.`,
`

I turned on the camera. The auroras began to shine on the horizon: greens, violets and golds. Those colors came from the excitation of oxygen and nitrogen molecules over 100 kilometers up.

For a few seconds, a reddish glow covered the sky, and the stars disappeared behind a luminous curtain. While taking photos, my headphones emitted a buzz from the electromagnetic interference of the solar wind.

In that strange silence, I thought of my grandfather: “The sky keeps secrets…” and I realized that the universe had just told me one.`,
`

Suddenly my camera turned off. I looked up: the golden spiral reappeared, brighter than ever. It rotated slowly, as if obeying an invisible force.

I took out my notebook and wrote down the celestial coordinates. When I analyzed them, I noticed they matched a region of the Sun known as AR3075, an active area where magnetic fields tangle and release energy in the form of solar flares.

It was not a coincidence. That figure was the perfect reflection of real solar activity.`,
`

Days later I sent my photographs and calculations to the national observatory. They replied surprised:
“Your images show an alignment between the solar wind and Earth's magnetic field never before recorded with such clarity,” an astronomer said.

They explained that the Sun's charged particles had followed Earth's magnetic field lines, creating a spiral pattern visible from certain latitudes. My observation could help study how space weather affects electrical systems and communications.

My passion for photography had contributed to science.`,
`

The solar storm dissipated in a few days. Magnetic fields stabilized and the sky returned to its usual calm. But I was no longer the same. I understood that the universe is not a motionless landscape but a dynamic system of energy, light and movement.

Every solar particle, every flash, has something to teach us about how Earth and the Sun are connected in a constant dialogue.`,
`

Months later I presented my project on the interaction between the solar wind and Earth's magnetosphere. I won a scholarship to study at a northern observatory where auroras are part of the landscape.

When asked what inspired me, I answered:
“One night, the sky spoke to me with light.”

On the screen my photograph of the golden spiral was projected, a reminder that science and beauty can coexist.`,
`

Now, whenever I go out with my camera, I think about what we still do not know. Space weather not only paints the sky with auroras: it also reminds us that we live on a planet that breathes with the Sun.

I, Valentina Torres, continue to seek answers among the stars. Because if there is one thing I have learned as an astronomer and a dreamer, it is that the sky always has something to tell us… if we know how to look.`,
`To be continued…

`,
`

Thank you for joining me on this journey of light and stars. May every night remind you that the universe is alive and that we are part of it.`
  ],

  // FRANÇAIS — traducción completa y fluida
  fr: [
`

Je m'appelle Valentina Torres, j'ai vingt ans et j'étudie l'astronomie à l'université. Depuis mon enfance, le ciel nocturne me fascine : ces lumières qui scintillent à des millions de kilomètres me font sentir partie de quelque chose de beaucoup plus grand. Chaque nuit, avec mon appareil photo autour du cou, je monte sur le toit de ma maison pour photographier les étoiles.

Cette habitude a commencé lorsque mon grand-père m'a offert son vieux télescope réflecteur de 80 mm. « Le ciel garde des secrets, Valentina, » me disait-il, « il suffit de savoir regarder. » J'ai toujours voulu regarder plus loin, comprendre les mouvements des planètes, les phases de la Lune et les messages que l'espace nous envoie par la lumière.`,
`

Une nuit de mars, le ciel brillait d'une manière inhabituelle. Une aurore boréale était visible à des latitudes où cela n'arrive normalement pas, un phénomène rare causé par des particules solaires heurtant le bouclier terrestre.

J'ai pointé ma caméra et j'ai remarqué que les lumières dansaient de façon étrange, formant une spirale. J'ai pris plusieurs photos, mais l'une d'elles m'a coupé le souffle : parmi les rideaux verts et roses du ciel se distinguait clairement une spirale dorée, comme si le Soleil avait signé son œuvre de lumière.`,
`

Le lendemain, en cours, le professeur a annoncé une alerte météo spatiale. L'Observatoire solaire et héliosphérique (SOHO) avait détecté une éjection de masse coronale, un nuage de plasma chargé d'électrons et de protons lancé depuis le Soleil à plus d'un million de kilomètres par heure.

« Cette tempête géomagnétique peut perturber les satellites et les communications, mais elle produira aussi des aurores spectaculaires, » a dit le professeur, enthousiaste.

Je me souvenais de la spirale dorée sur mes photos. J'avais l'impression que le Soleil m'avait parlé directement.`,
`

Cet après-midi-là, j'ai préparé mon équipement photographique et le télescope. J'ai vérifié les filtres solaires, le trépied et le spectromètre portable que j'utilise pour analyser la lumière. Le ciel semblait calme, mais l'indice Kp, qui mesure l'activité géomagnétique, affichait déjà des valeurs élevées.

Ma mère m'a demandé de ne pas veiller trop tard. J'ai promis de me coucher tôt, bien que je sache que cette nuit serait spéciale. Quand le Soleil a commencé à se coucher, l'air a vibré légèrement. La tempête solaire était arrivée.`,
`

J'ai allumé la caméra. Les aurores ont commencé à briller à l'horizon : des tons verts, violets et dorés. Ces couleurs provenaient de l'excitation des molécules d'oxygène et d'azote à plus de 100 kilomètres d'altitude.

Pendant quelques secondes, une lueur rougeâtre a couvert le ciel et les étoiles ont disparu derrière un rideau lumineux. En prenant des photos, mes écouteurs ont émis un bourdonnement dû aux interférences électromagnétiques du vent solaire.

Dans ce silence étrange, j'ai pensé à mon grand-père : « Le ciel garde des secrets... » Et j'ai compris que l'univers venait de m'en révéler un.`,
`

Soudain, mon appareil photo s'est éteint. J'ai levé les yeux : la spirale dorée est réapparue, plus brillante que jamais. Elle tournait lentement, comme si elle obéissait à une force invisible.

J'ai sorti mon carnet et noté les coordonnées célestes. En les analysant, j'ai constaté qu'elles coïncidaient avec une région du Soleil connue sous le nom d'AR3075, une zone active où les champs magnétiques s'emmêlent et libèrent de l'énergie sous forme d'éruptions solaires.

Ce n'était pas une coïncidence. Cette figure reflétait parfaitement une activité solaire réelle.`,
`

Quelques jours plus tard, j'ai envoyé mes photographies et mes calculs à l'observatoire national. Ils ont répondu, surpris :
« Vos images montrent un alignement entre le vent solaire et le champ magnétique terrestre jamais enregistré avec autant de clarté, » a déclaré un astronome.

Ils m'ont expliqué que les particules chargées du Soleil avaient suivi les lignes du champ magnétique terrestre, créant un motif en spirale visible depuis certaines latitudes. Mon observation pouvait aider à étudier comment le climat spatial affecte les systèmes électriques et les communications.

Ma passion pour la photographie avait contribué à la science.`,
`

La tempête solaire s'est dissipée en quelques jours. Les champs magnétiques se sont stabilisés et le ciel est redevenu calme. Mais je n'étais plus la même. J'ai compris que l'univers n'est pas un paysage immobile mais un système dynamique d'énergie, de lumière et de mouvement.

Chaque particule solaire, chaque éclat, a quelque chose à nous apprendre sur la façon dont la Terre et le Soleil sont connectés dans un dialogue constant.`,
`

Des mois plus tard, j'ai présenté mon projet sur l'interaction entre le vent solaire et la magnétosphère terrestre. J'ai obtenu une bourse pour étudier dans un observatoire du nord, où les aurores font partie du paysage.

Quand on m'a demandé ce qui m'avait inspirée, j'ai répondu :
« Une nuit, le ciel m'a parlé avec la lumière. »

Sur l'écran, ma photographie de la spirale dorée a été projetée, rappelant que la science et la beauté peuvent coexister.`,
`

Aujourd'hui, chaque fois que je sors avec ma caméra, je pense à ce que nous ignorons encore. Le climat spatial ne peint pas seulement le ciel d'aurores : il nous rappelle aussi que nous vivons sur une planète qui respire avec le Soleil.

Moi, Valentina Torres, je continue à chercher des réponses parmi les étoiles. Car s'il y a une chose que j'ai apprise en tant qu'astronome et rêveuse, c'est que le ciel a toujours quelque chose à nous dire… si nous savons regarder.`,
`À suivre…

`,
`

Merci de m'avoir accompagnée dans ce voyage de lumière et d'étoiles. Que chaque nuit vous rappelle que l'univers est vivant et que nous en faisons partie.`
  ],

  // ITALIANO — traducción completa
  it: [
`

Mi chiamo Valentina Torres, ho vent'anni e studio astronomia all'università. Fin da piccola il cielo notturno mi ha affascinato: quelle luci che scintillano a milioni di chilometri mi fanno sentire parte di qualcosa di molto più grande. Ogni notte, con la macchina fotografica al collo, salgo sul tetto di casa per fotografare le stelle.

Questa abitudine è iniziata quando mio nonno mi regalò il suo vecchio telescopio riflettore da 80 mm. «Il cielo custodisce segreti, Valentina», mi diceva, «basta saper guardare». Ho sempre desiderato guardare oltre, capire i movimenti dei pianeti, le fasi della Luna e i messaggi che lo spazio ci invia attraverso la luce.`,
`

Una notte di marzo il cielo appariva insolitamente luminoso. C'era un'aurora visibile a latitudini dove normalmente non si vede, un fenomeno raro causato dalle particelle solari che si scontrano con lo scudo terrestre.

Ho puntato la macchina fotografica e ho notato che le luci danzavano in modo strano, formando una figura a spirale. Ho scattato diverse foto, ma una in particolare mi ha lasciata senza fiato: tra le tende verdi e rosa del cielo si distingueva chiaramente una spirale dorata, come se il Sole avesse firmato la sua opera con la luce.`,
`

Il giorno dopo, in classe, il professore annunciò un'allerta meteo spaziale. L'Osservatorio Solare e Eliosferico (SOHO) aveva rilevato un'espulsione di massa coronale, una nuvola di plasma carica di elettroni e protoni lanciata dal Sole a più di un milione di chilometri all'ora.

\"Questa tempesta geomagnetica potrebbe alterare i satelliti e le comunicazioni, ma produrrà anche aurore spettacolari\", disse con entusiasmo il professore.

Io ricordavo la spirale dorata nelle mie foto. Sentivo che il Sole mi aveva parlato direttamente.`,
`

Quella sera preparai la mia attrezzatura fotografica e il telescopio. Controllai i filtri solari, il treppiede e lo spettrometro portatile che uso per analizzare la luce. Il cielo sembrava calmo, ma l'indice Kp, che misura l'attività geomagnetica, mostrava già valori elevati.

Mia madre mi chiese di non restare sveglia troppo a lungo. Promisi di andare a letto presto, anche se sapevo che quella notte sarebbe stata speciale. Quando il Sole iniziò a tramontare, l'aria vibrò leggermente. La tempesta solare era arrivata.`,
`

Accesi la macchina fotografica. Le aurore iniziarono a brillare all'orizzonte: tonalità verdi, violette e dorate. Quei colori provenivano dall'eccitazione delle molecole di ossigeno e azoto a più di 100 chilometri di altezza.

Per alcuni secondi, una luce rossastra coprì il cielo e le stelle scomparvero dietro una cortina luminosa. Mentre scattavo foto, le mie cuffie emettevano un ronzio dovuto alle interferenze elettromagnetiche del vento solare.

In quel silenzio strano, pensai a mio nonno: «Il cielo custodisce segreti...» E compresi che l'universo mi aveva appena raccontato uno.`,
`

All'improvviso la mia fotocamera si spense. Guardai in alto: la spirale dorata riapparve, più luminosa che mai. Girava lentamente, come se obbedisse a una forza invisibile.

Presi il mio taccuino e annotai le coordinate celesti. Analizzandole, notai che coincidevano con una regione del Sole nota come AR3075, un'area attiva dove i campi magnetici si intrecciano e rilasciano energia sotto forma di brillamenti solari.

Non era una coincidenza. Quella figura era il riflesso perfetto di un'attività solare reale.`,
`

Giorni dopo inviai le mie fotografie e i miei calcoli all'osservatorio nazionale. Mi risposero sorpresi:
«Le tue immagini mostrano un allineamento tra il vento solare e il campo magnetico terrestre mai registrato con tanta chiarezza», disse un astronomo.

Mi spiegarono che le particelle cariche del Sole avevano seguito le linee del campo magnetico terrestre, creando un motivo a spirale visibile da certe latitudini. La mia osservazione avrebbe potuto aiutare a studiare come il clima spaziale influisce sui sistemi elettrici e sulle comunicazioni.

La mia passione per la fotografia aveva contribuito alla scienza.`,
`

La tempesta solare si dissolse in pochi giorni. I campi magnetici si stabilizzarono e il cielo tornò alla sua calma abituale. Ma io non ero più la stessa. Compresi che l'universo non è un paesaggio immobile, ma un sistema dinamico di energia, luce e movimento.

Ogni particella solare, ogni bagliore, ha qualcosa da insegnarci su come la Terra e il Sole siano collegati in un dialogo costante.`,
`

Mesi dopo presentai il mio progetto sull'interazione tra il vento solare e la magnetosfera terrestre. Vinsi una borsa di studio per studiare in un osservatorio del nord, dove le aurore fanno parte del paesaggio.

Quando mi chiesero cosa mi avesse ispirata, risposi:
«Una notte, il cielo mi ha parlato con la luce.»

Sullo schermo fu proiettata la mia fotografia della spirale dorata, un promemoria che la scienza e la bellezza possono coesistere.`,
`
Ora, ogni volta che esco con la mia macchina fotografica, penso a ciò che non sappiamo ancora. Il clima spaziale non dipinge soltanto il cielo di aurore: ci ricorda anche che viviamo su un pianeta che respira con il Sole.

Io, Valentina Torres, continuo a cercare risposte tra le stelle. Perché se c'è una cosa che ho imparato come astronom a e sognatrice, è che il cielo ha sempre qualcosa da raccontarci… se sappiamo guardare.`,
`Continua…

`,
`

Grazie per avermi accompagnata in questo viaggio di luce e stelle. Che ogni notte ti ricordi che l'universo è vivo e che ne facciamo parte.`
  ],

  // DEUTSCH — traducción completa
  de: [
`

Mein Name ist Valentina Torres, ich bin zwanzig Jahre alt und studiere Astronomie an der Universität. Seit meiner Kindheit fasziniert mich der Nachthimmel: diese Lichter, die Millionen Kilometer entfernt funkeln, lassen mich Teil von etwas viel Größerem fühlen. Jede Nacht steige ich mit meiner Kamera um den Hals auf das Dach meines Hauses, um die Sterne zu fotografieren.

Diese Gewohnheit begann, als mein Großvater mir sein altes 80-mm-Reflektorteleskop schenkte. „Der Himmel birgt Geheimnisse, Valentina“, sagte er, „man muss nur wissen, wie man hinsieht.“ Ich wollte immer weiter schauen, die Bewegungen der Planeten, die Phasen des Mondes und die Botschaften verstehen, die uns der Weltraum durch das Licht sendet.`,
`

Eines Nachts im März schien der Himmel ungewöhnlich hell. An Breitengraden, an denen dies normalerweise nicht vorkommt, war ein Polarlicht sichtbar — ein seltenes Phänomen, verursacht durch Sonnenpartikel, die mit der Schutzhülle der Erde kollidieren.

Ich richtete meine Kamera und bemerkte, dass die Lichter sich merkwürdig bewegten und eine spiralförmige Figur bildeten. Ich machte mehrere Fotos, aber eines raubte mir den Atem: Zwischen den grünen und rosa Vorhängen des Himmels zeichnete sich deutlich eine goldene Spirale ab, als hätte die Sonne ihr Werk mit Licht signiert.`,
`

Am nächsten Tag kündigte der Professor im Unterricht eine Weltraumwetterwarnung an. Das Solar and Heliospheric Observatory (SOHO) hatte eine koronale Massenauswurf entdeckt, eine Wolke aus Plasma mit Elektronen und Protonen, die mit über einer Million Kilometern pro Stunde von der Sonne fortgeschleudert wurde.

„Dieser geomagnetische Sturm kann Satelliten und Kommunikation stören, aber er wird auch spektakuläre Polarlichter erzeugen“, sagte der Professor begeistert.

Ich erinnerte mich an die goldene Spirale auf meinen Fotos. Ich hatte das Gefühl, die Sonne hätte direkt zu mir gesprochen.`,
`

An diesem Nachmittag bereitete ich meine Fotoausrüstung und das Teleskop vor. Ich überprüfte die Sonnenfilter, das Stativ und das tragbare Spektrometer, das ich zur Lichtanalyse verwende. Der Himmel sah ruhig aus, aber der Kp-Index, der die geomagnetische Aktivität misst, zeigte bereits erhöhte Werte.

Meine Mutter bat mich, nicht zu lange wach zu bleiben. Ich versprach, früh zu schlafen, obwohl ich wusste, dass diese Nacht etwas Besonderes werden würde. Als die Sonne unterging, vibrierte die Luft leicht. Der Sonnensturm war da.`,
`

Ich schaltete die Kamera ein. Die Polarlichter begannen am Horizont zu leuchten: Grün-, Violett- und Goldtöne. Diese Farben entstanden durch die Anregung von Sauerstoff- und Stickstoffmolekülen in über 100 Kilometern Höhe.

Für einige Sekunden bedeckte ein rötlicher Schein den Himmel und die Sterne verschwanden hinter einem leuchtenden Vorhang. Während ich Fotos machte, summten meine Kopfhörer wegen elektromagnetischer Störungen durch den Sonnenwind.

In dieser seltsamen Stille dachte ich an meinen Großvater: „Der Himmel birgt Geheimnisse…“ und ich verstand, dass das Universum mir gerade eines erzählt hatte.`,
`

Plötzlich ging meine Kamera aus. Ich blickte nach oben: Die goldene Spirale erschien wieder, heller als je zuvor. Sie drehte sich langsam, als gehorchte sie einer unsichtbaren Kraft.

Ich holte mein Notizbuch heraus und notierte die himmlischen Koordinaten. Bei der Analyse stellte ich fest, dass sie mit einer Region der Sonne namens AR3075 übereinstimmten, einer aktiven Stelle, an der Magnetfelder sich verheddern und Energie in Form von Sonnenstürmen freisetzen.

Es war kein Zufall. Diese Figur war die perfekte Spiegelung einer echten Sonnenaktivität.`,
`

Tage später schickte ich meine Fotografien und Berechnungen an das nationale Observatorium. Sie antworteten überrascht:
„Ihre Aufnahmen zeigen eine Ausrichtung zwischen Sonnenwind und Erdmagnetfeld, die so noch nie mit solcher Klarheit aufgezeichnet wurde“, sagte ein Astronom.

Man erklärte mir, dass die geladenen Teilchen der Sonne den Feldlinien des Erdmagnetfelds gefolgt waren und ein spiralförmiges Muster bildeten, das von bestimmten Breitengraden aus sichtbar war. Meine Beobachtung könnte helfen zu untersuchen, wie Weltraumwetter elektrische Systeme und die Kommunikation beeinflusst.

Meine Leidenschaft für die Fotografie hatte zur Wissenschaft beigetragen.`,
`

Der Sonnensturm löste sich innerhalb weniger Tage auf. Die Magnetfelder stabilisierten sich und der Himmel kehrte zu seiner gewohnten Ruhe zurück. Doch ich war nicht mehr dieselbe. Ich begriff, dass das Universum keine unbewegliche Landschaft ist, sondern ein dynamisches System aus Energie, Licht und Bewegung.

Jedes Sonnenpartikel, jeder Schimmer, hat uns etwas zu lehren darüber, wie Erde und Sonne in einem ständigen Dialog verbunden sind.`,
`

Monate später präsentierte ich mein Projekt über die Wechselwirkung zwischen Sonnenwind und Magnetosphäre der Erde. Ich gewann ein Stipendium, um an einem nördlichen Observatorium zu studieren, wo Polarlichter zum Alltag gehören.

Als man mich fragte, was mich inspiriert habe, antwortete ich:
„Eines Nachts sprach der Himmel mit mir durch Licht.“

Auf der Leinwand wurde mein Foto der goldenen Spirale gezeigt — eine Erinnerung daran, dass Wissenschaft und Schönheit nebeneinander bestehen können.`,
`

Jetzt, jedes Mal, wenn ich mit meiner Kamera hinausgehe, denke ich an das, was wir noch nicht wissen. Weltraumwetter malt nicht nur Polarlichter an den Himmel: Es erinnert uns auch daran, dass wir auf einem Planeten leben, der mit der Sonne atmet.

Ich, Valentina Torres, suche weiterhin Antworten zwischen den Sternen. Denn wenn es eine Sache gibt, die ich als Astronomin und Träumerin gelernt habe, dann ist es, dass der Himmel uns immer etwas zu erzählen hat … wenn wir wissen, wie man hinsieht.`,
`Fortsetzung…

`,
`

Danke, dass du mich auf dieser Reise aus Licht und Sternen begleitet hast. Möge dich jede Nacht daran erinnern, dass das Universum lebendig ist und dass wir daran teilhaben.`
  ]
};

// Estado y referencias DOM
let currentSpread = -1; // -1 = portada cerrada; 0..SPREADS.length-1 = dentro; SPREADS.length = cierre final
let currentLang = 'es';

const bookEl = document.getElementById('book');
const pagesEl = document.getElementById('pages');
const frontCover = document.getElementById('frontCover');
const backCover = document.getElementById('backCover');
const openBtn = document.getElementById('openBook');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const langButtons = document.querySelectorAll('.lang-buttons .lang');

// Crea shell de páginas (left + right) con ranura de imagen y contenedor de texto
function createPageShell(){
  pagesEl.innerHTML = `
    <div class="page left" id="pageLeft">
      <div class="img-slot"></div>
      <div class="page-inner"></div>
      <div class="page-number"></div>
    </div>
    <div class="page right" id="pageRight">
      <div class="img-slot"></div>
      <div class="page-inner"></div>
      <div class="page-number"></div>
    </div>
  `;
}

// Mostrar un spread (sin animación)
function showSpread(spreadIndex){
  const pageLeft = document.getElementById('pageLeft');
  const pageRight = document.getElementById('pageRight');

  // Portada cerrada (front)
  if(spreadIndex === -1){
    pagesEl.style.visibility = 'hidden';
    frontCover.style.visibility = 'visible';
    backCover.style.visibility = 'hidden';
    return;
  }
  // Contraportada (cerrado final)
  if(spreadIndex === SPREADS.length){
    pagesEl.style.visibility = 'hidden';
    frontCover.style.visibility = 'hidden';
    backCover.style.visibility = 'visible';
    return;
  }

  // Dentro del libro
  pagesEl.style.visibility = 'visible';
  frontCover.style.visibility = 'hidden';
  backCover.style.visibility = 'hidden';

  const indices = SPREADS[spreadIndex];
  const contentArray = pagesContent[currentLang] && pagesContent[currentLang].length === TOTAL_PAGES ? pagesContent[currentLang] : pagesContent['es'];

  if(indices.length === 1){
    // single page: ocultar left, mostrar right como .single
    pageLeft.style.display = 'none';
    pageRight.style.display = 'block';
    pageRight.classList.add('single');
    pageRight.querySelector('.page-inner').textContent = contentArray[indices[0]] || '';
    pageRight.querySelector('.page-number').textContent = (indices[0] + 1).toString();
  } else {
    pageLeft.style.display = 'block';
    pageRight.style.display = 'block';
    pageRight.classList.remove('single');
    pageLeft.querySelector('.page-inner').textContent = contentArray[indices[0]] || '';
    pageRight.querySelector('.page-inner').textContent = contentArray[indices[1]] || '';
    pageLeft.querySelector('.page-number').textContent = (indices[0] + 1).toString();
    pageRight.querySelector('.page-number').textContent = (indices[1] + 1).toString();
  }
}

// Animación entre spreads (out -> swap -> in)
function goToSpread(targetSpread, direction){
  if(targetSpread < -1 || targetSpread > SPREADS.length) return;
  const DURATION = 520;
  pagesEl.classList.remove('animating','anim-in','anim-back');
  pagesEl.classList.add('animating');
  if(direction === 'back') pagesEl.classList.add('anim-back');

  setTimeout(()=>{
    showSpread(targetSpread);
    pagesEl.classList.remove('anim-back');
    pagesEl.classList.add('anim-in');
    setTimeout(()=>{ pagesEl.classList.remove('animating','anim-in'); }, DURATION);
  }, DURATION);

  currentSpread = targetSpread;
}

// Abrir libro
function openBook(){
  if(currentSpread === -1){
    bookEl.classList.remove('closed');
    bookEl.classList.add('open');
    goToSpread(0,'forward');
  }
}

// Cerrar libro al final
function closeBookAtEnd(){
  goToSpread(SPREADS.length,'forward');
  setTimeout(()=>{ bookEl.classList.remove('open'); bookEl.classList.add('closed'); }, 600);
}

// Navegación prev/next
function prev(){
  if(currentSpread <= 0){
    goToSpread(-1,'back');
    bookEl.classList.remove('open'); bookEl.classList.add('closed');
    currentSpread = -1;
    return;
  }
  goToSpread(currentSpread - 1,'back');
}
function next(){
  if(currentSpread === -1){ openBook(); return; }
  if(currentSpread >= SPREADS.length - 1){
    closeBookAtEnd();
    return;
  }
  goToSpread(currentSpread + 1,'forward');
}

// Cambiar idioma — renderiza todo desde pagesContent completo
function setLanguage(lang){
  langButtons.forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  currentLang = lang;
  // Volver a mostrar el spread actual en el nuevo idioma
  showSpread(currentSpread);
}

// Eventos
openBtn.addEventListener('click', openBook);
prevBtn.addEventListener('click', prev);
nextBtn.addEventListener('click', next);
langButtons.forEach(btn => btn.addEventListener('click', ()=> setLanguage(btn.dataset.lang)));

// Inicialización
createPageShell();
showSpread(-1);

// Atajos de teclado
document.addEventListener('keydown',(e)=>{
  if(e.key === 'ArrowRight') next();
  if(e.key === 'ArrowLeft') prev();
  if(e.key === 'Escape'){
    currentSpread = -1;
    showSpread(-1);
    bookEl.classList.remove('open'); bookEl.classList.add('closed');
  }
});