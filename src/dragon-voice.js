// ======================================================================
// Was der Drache sagt – nach Alter (Stufe), Persönlichkeit (Werte),
// Bedürfnissen (Hunger, Langeweile) und der Seite, auf der man gerade ist.
// {fav} = Lieblingsessen, {due} = fällige Varianten.
// Ein Spruch kann eine Aktion tragen: food, toy, dungeon oder eine Aktivität
// (gym, school, theater, temple, comedy) – ein Klick auf die Sprechblase führt dorthin.
// ======================================================================

// Altersgruppen: 0 = Kind (Babydrache), 1 = Teenager (Jungdrache), 2 = junger Erwachsener, 3 = Erwachsener/Legende
export const AGES = ['Kind', 'Teenager', 'Junger Erwachsener', 'Erwachsener'];
export const ageOf = (stageId) => Math.min(3, stageId);

const GENERAL = [
  [ // Kind
    'Pieps! 🐣', 'Ich hab dich lieb!', 'Darf ich heute länger aufbleiben?', 'Guck mal, ich kann schon fliegen! Fast. Ein bisschen.',
    'Ich hab einen Schmetterling gefangen! … Er ist weggeflogen.', 'Was ist das da? Und das? Und DAS?', 'Ich bin ein großer Drache! Fast.',
    'Kann man Wolken essen?', 'Heute hab ich meinen Schwanz gejagt. Ich hab ihn gekriegt!', 'Die Pferdchen auf dem Brett sind sooo süß!',
    'Warum ist Feuer heiß? Und warum ist Eis nicht heiß?', 'Ich hab einen Regenwurm gefunden. Er heißt jetzt Gustav.', 'Hüpf! Hüpf! Hüpf!',
    'Weißt du, was ich werde, wenn ich groß bin? Riesig!', 'Ich hab geniest und dabei ein Blatt angezündet. Ups.', 'Erzählst du mir nachher eine Geschichte?',
  ],
  [ // Teenager
    'Boah, chill mal.', 'Kannst du bitte nicht so laut klicken?', 'Das ist so cringe.', 'Ich bin nicht müde. Ich bin nur gelangweilt vom Leben.',
    'Alle anderen Drachen dürfen bis Mitternacht fliegen!', 'Ich hab keinen Bock. Auf nix. Außer vielleicht Pizza.', 'Mein Feuer ist schon viel heißer als letztes Jahr. Nur so.',
    'Kannst du anklopfen, bevor du die Seite öffnest?', 'Ich bin nicht bockig. Das ist eine Phase.', 'Digga, hast du meine Schuppenpflege gesehen?',
    'Meine Stimme ist heute so komisch … KRÄCHZ.', 'Mega peinlich, wenn du vor den anderen meinen Namen so süß sagst.', 'Ich hab einen Pickel. Auf einer Schuppe. Geht das überhaupt?',
    'Ich bin eigentlich voll erwachsen. Halt nur kleiner.', 'Lass mich, ich bin in meiner Höhle.', 'Ich hör gerade Musik. Drachen-Metal. Du kennst das eh nicht.',
  ],
  [ // Junger Erwachsener
    'Ich überlege, mir eine eigene Höhle zu suchen.', 'Heute ist ein guter Tag. Ich spür es in den Schuppen.', 'Hast du Pläne fürs Wochenende? Ich dachte an Dungeons.',
    'Erwachsensein ist anstrengend. Wer bezahlt eigentlich das ganze Gold?', 'Ich hab angefangen, Pflanzen zu züchten. Feuerfeste.', 'Manchmal vermisse ich meine Eierschale.',
    'Ich spare auf eine Höhle mit Meerblick.', 'Ich trinke jetzt Kaffee. Mit Lava.', 'Ich bin stolz auf uns, weißt du das?', 'Weißt du noch, als ich so klein war? Peinlich.',
    'Ich hab heute meine Steuererklärung gemacht. Drachen zahlen auch Steuern. In Schätzen.', 'Mein Kalender ist voll: Dungeon, Gym, Nickerchen.', 'Ich glaub, ich werd langsam vernünftig. Beängstigend.',
    'Ich hab ein neues Hobby: Sonnenuntergänge bewerten. Heute: 8/10.', 'Wir sind ein gutes Team, du und ich.',
  ],
  [ // Erwachsener / Legende
    'Ach, früher war alles … gleich. Nur mit mehr Rauch.', 'Ich habe heute den Sonnenaufgang beobachtet. Drei Stunden lang.', 'Mein Rücken zwickt. Das kommt vom vielen Auf-dem-Gold-Liegen.',
    'Du bist ein guter Gefährte, weißt du das?', 'Ich erinnere mich an meine erste Variante. Schöne Zeit.', 'Es gibt Tage, da möchte ich einfach nur auf meinem Schatz dösen.',
    'Junge Drachen heutzutage … aber gut, ich war auch mal so.', 'Ich habe beschlossen, gelassener zu werden. Ab morgen.', 'Die Welt ist groß, aber unser Zugbaum ist größer.',
    'Danke, dass du dich so gut um mich kümmerst.', 'Ich habe einem jungen Drachen heute den Weg erklärt. Er hat mich „Opa“ genannt. Frechheit.', 'Weißt du, was das Schönste am Älterwerden ist? Die Geschichten.',
    'Ich habe heute Morgen eine Wolke angezündet. Aus Nostalgie.', 'Manche sammeln Gold. Ich sammle Erinnerungen. Und Gold.',
  ],
];

// Persönlichkeit: je Wert vier Altersgruppen
const PERSONA = {
  str: [
    ['Guck mal, ich kann schon einen Bauern hochheben! 💪', 'Ich bin sooo stark! Fast so stark wie ein Turm!', 'Wenn ich groß bin, trag ich dich auf dem Rücken!', 'Ich hab heute einen Stein umgeschubst. Einen GROSSEN!', 'Ich mach jetzt Liegestütze! … Eins! … Pause.'],
    ['Bro, schau dir diesen Bizeps an. Nein, ernsthaft. Schau.', 'Leg Day ist heute. Und morgen. Und übermorgen.', 'Ich könnte locker zwei Ritter gleichzeitig tragen.', 'Protein-Shake mit Schwefelgeschmack. Unterschätzt.', 'Ich trainier so hart, mein Schatten hat Muskelkater.'],
    ['Muskeln sind wie Varianten: ohne Wiederholung sind sie weg.', 'Hab heute meinen Rekord gebrochen. Und eine Hantel.', 'Ich trainiere für den Drachen-Triathlon: Fliegen, Feuer, Gewichtheben.', 'Starker Körper, starkes Mittelspiel.', 'Ich hab einen Berg verschoben. Nur ein bisschen, aber trotzdem.'],
    ['Stärke ist nichts ohne Kontrolle. Das gilt für Feuer und für Figuren.', 'Früher habe ich Burgen gestemmt. Heute nur noch zum Aufwärmen.', 'Wahre Stärke? Ein Bauernopfer, das man nicht bereut.', 'Jeden Morgen 300 Kilo. Danach Frühstück.', 'Ein starker Drache muss niemandem etwas beweisen. Aber ich tue es trotzdem gern.'],
  ],
  iq: [
    ['Wusstest du, dass Drachen Feuer machen können? Ich weiß das, weil ich einer bin!', 'Ich kann schon bis zehn zählen! Eins, zwei, ganz viele!', 'Warum ist der Himmel blau? Und warum bin ich grün?', 'Ich hab ein Buch gelesen! Also … die Bilder angeguckt.', 'Zwei plus zwei ist … Fisch! Nein, vier! Hihi.'],
    ['Eigentlich bin ich schlauer als meine Lehrer. Nur so als Info.', 'Hab ausgerechnet, dass Hausaufgaben statistisch sinnlos sind.', 'Fun Fact: Ein Drachenherz schlägt 40-mal pro Minute. Meins schlägt für Mathe. Leider.', 'Ich les grad was über Quantenphysik. Ist ganz okay.', 'Ich hab das Internet durchgelesen. Hat zwei Tage gedauert.'],
    ['Es gibt mehr mögliche Schachpartien als Atome im Universum. Krass, oder?', 'Drei Sudokus gleichzeitig gelöst. Mit verbundenen Augen. Einem.', 'Spaced Repetition ist wissenschaftlich belegt. Wir machen alles richtig.', 'Ich überlege, ob ich Astrophysik studiere. Oder Kochen.', 'Ich hab eine Formel für perfekte Drachentorte entwickelt. Zuckeranteil: ja.'],
    ['Wissen ist der einzige Schatz, den man nicht verstecken muss.', 'Ich habe über die Unendlichkeit nachgedacht. Sie ist größer als erwartet.', 'Drachen und Schachspieler denken beide in Zügen voraus.', 'Ich korrigiere gerade ein Lexikon. Es hat drei Fehler über Drachen.', 'Nach meinen Berechnungen ist jetzt ein ausgezeichneter Moment für Tee.'],
  ],
  cls: [
    ['Ich hab mir heute ganz alleine die Krallen geputzt! ✨', 'Darf ich einen Hut tragen? Einen schönen?', 'Bitte und danke! Das hat mir jemand beigebracht.', 'Guck mal, ich kann mich verbeugen!', 'Ich bin eine Prinzessin. Ein Prinzessinnendrache.'],
    ['Ich bin nicht eitel. Ich weiß nur, dass ich gut aussehe.', 'Mein Style ist einfach zu krass für diese Welt.', 'Ich hab ein Outfit-Problem: zu wenige Outfits.', 'Ugh, wer trägt denn bitte noch Schuppen in DIESEM Grün?', 'Ein Selfie? Nur von meiner guten Seite. Also allen.'],
    ['Man rochiert nicht mit vollem Mund, Darling. 🎩', 'Ein Gentleman-Drache gewinnt mit Stil und verliert mit Würde.', 'Tee um fünf, Dungeon um sechs. So gehört sich das.', 'Wie elegant du heute klickst. Ganz entzückend.', 'Ich habe heute Abend eine Einladung. Zu mir selbst. Sehr exklusiv.'],
    ['Klasse ist, wenn man nach dem Sieg dem Gegner die Klaue reicht.', 'Ich besitze drei Monokel. Für jede Stimmung eins.', 'Ein wahrer Drache speit kein Feuer – er serviert es.', 'Manieren kosten nichts. Gold dagegen schon.', 'Ich habe heute einem Troll die Tür aufgehalten. Er war sehr gerührt.'],
  ],
  wis: [
    ['Oma-Drache sagt: Erst denken, dann pusten.', 'Ich hab nachgedacht. Ganz lange. Fast eine Minute!', 'Warum muss man schlafen? Ich will alles sehen!', 'Die Wolken sehen heute aus wie Springer.', 'Ich hab einen Stein gefunden, der so aussieht wie ich. Wir sind jetzt Freunde.'],
    ['Das Leben ist wie ein Labyrinth. Und ich hab die Karte verloren.', 'Manchmal sitze ich da und denke. Manchmal sitze ich einfach nur da.', 'Bin grad voll in meiner Philosophie-Phase.', 'Alles ist vergänglich. Außer Hausaufgaben.', 'Wer bin ich eigentlich? … Ah, Drache. Okay.'],
    ['Auch der längste Zugbaum beginnt mit einem Bauern.', 'Ein Fehler ist nur ein Lehrer in Verkleidung.', 'Wer nichts riskiert, gewinnt nie eine Partie.', 'Geduld ist bitter, aber ihre Frucht ist süß. Wie Drachentorte.', 'Das Glück liegt nicht im Gold, sondern im Weg dorthin. Gold ist aber auch nett.'],
    ['Wer die Eröffnung ehrt, ist des Mittelspiels wert. 🦉', 'Ich habe tausend Winter gesehen. Na gut, zwei. Aber intensiv.', 'Der Fluss fließt nicht schneller, wenn man an ihm zieht.', 'Die stärkste Variante ist die, die man versteht.', 'Ruhe ist keine Schwäche. Ruhe ist ein Zug, den viele übersehen.'],
  ],
  fun: [
    ['Hihi, du hast lustige Augenbrauen!', 'Kitzel mich! Nein, nicht! Doch!', 'Ich hab gepupst. Aber mit Feuer. 🔥', 'Was ist grün und hüpft? ICH! Hihi!', 'Guck mal, ich schiele! 🤪'],
    ['Warum spielt der Läufer nie Fußball? Er läuft immer nur schräg! 😂', 'Mein Humor ist wie mein Feuer: zu heiß für die meisten.', 'Ich hab einen Witz über Ritter, aber der ist zu edel für dich.', 'Lol, hast du gesehen, wie der Kobold gestolpert ist?', 'Ich hab der Spinne einen Witz erzählt. Sie hat sich weggerollt.'],
    ['Was macht ein Bauer im Fitnessstudio? Er will Dame werden!', 'Ich wollte Stand-up machen, aber mir sind die Beine eingeschlafen.', 'Treffen sich zwei Drachen. Sagt der eine: „Feuer?“ Sagt der andere: „Danke, hab schon.“', 'Der Springer ist mein Lieblingskollege – der schlägt so schöne Haken!', 'Warum können Geister so schlecht lügen? Man sieht durch sie hindurch. 👻'],
    ['Warum ist der König so langsam? Er hat immer nur einen Schritt Zeit. Ba-dum-tss! 🥁', 'Lachen ist die beste Medizin. Gleich nach Drachentorte.', 'Ich erzähle seit 300 Jahren denselben Witz. Er wird immer besser.', 'Humor ist, wenn man trotzdem rochiert.', 'Was sagt ein alter Drache beim Aufstehen? „Uff.“ Das ist kein Witz. Das ist mein Rücken.'],
  ],
};

// Wünsche nach Persönlichkeit → Aktivität
const WISH = {
  gym: ['Ich will ins Gym! Zu den großen Drachen! 💪', 'Gym? Ich muss pumpen, sonst sterbe ich.', 'Lass uns ins Gym, ich hab noch so viel Energie!', 'Ein bisschen Krafttraining würde mir guttun.'],
  school: ['Darf ich in die Schule? Da gibt es Buntstifte! 🖍️', 'Okay … ich geb zu, ich will in die Schule. Sag es niemandem.', 'Ich hätte Lust auf einen Kurs. Vielleicht Algebra?', 'Ich würde gern wieder etwas lernen. Schule?'],
  theater: ['Ich will Theater spielen! Ich bin der Drache! 🎭', 'Theater-AG wär eigentlich ganz cool.', 'Heute Abend Theater? Ich hab schon das Monokel geputzt.', 'Ein Abend im Theater – das wäre kultiviert.'],
  temple: ['Was ist meditieren? Darf ich das auch? 🧘', 'Ich brauch mal Ruhe. Kloster oder so.', 'Ich bräuchte mal einen Tag im Kloster.', 'Ich sehne mich nach der Stille des Klosters.'],
  comedy: ['Ich will Witze erzählen! Vor gaaanz vielen Leuten! 🎤', 'Ich hab neues Material. Comedy-Club?', 'Open-Mic-Abend im Comedy-Club! Bitte bitte!', 'Ich hätte Lust, ein paar Leute zum Lachen zu bringen.'],
};
const STAT_ACT = { str: 'gym', iq: 'school', cls: 'theater', wis: 'temple', fun: 'comedy' };
const WISH_DUNGEON = [
  ['Gehen wir Monster hauen? Bitte! ⚔️', 'Ich will in einen Dungeon! Mit Schatz!'],
  ['Dungeon? Ich hab Bock auf Action.', 'Lass mal ein paar Monster verkloppen.'],
  ['Wie wär’s mit einem Dungeon? Ich spüre Abenteuer.', 'Da draußen wartet ein Schatz auf uns.'],
  ['Ein Dungeon wäre eine angemessene Herausforderung.', 'Lass uns den nächsten Wächter in seine Schranken weisen.'],
];
const WISH_TOY = [
  ['Spielst du mit mir? Bitteee! 🧸', 'Ich will spielen! Jetzt! Bitte!'],
  ['Hast du mal was Neues zum Spielen? Mir ist fad.', 'Zock mal ’ne Runde mit mir.'],
  ['Lust auf eine Runde Spielen?', 'Ein bisschen Spaß würde uns beiden guttun.'],
  ['Ein kleines Spiel zwischendurch? Das hält jung.', 'Selbst ein alter Drache spielt gern.'],
];
const WISH_FOOD = [
  ['Ich hätte sooo Lust auf {fav}! 🤤', 'Gibt es bald {fav}?'],
  ['{fav} wär jetzt echt nice.', 'Ich könnt grad {fav} vertragen.'],
  ['Ich denke schon den ganzen Tag an {fav}.', 'Gönnen wir uns heute {fav}?'],
  ['Ein Stück {fav} wäre jetzt ein Genuss.', '{fav} … das wäre ein würdiger Abschluss des Tages.'],
];

const HUNGRY = [
  ['Hunger! Hunger! Huuunger! 🥺', 'Mein Bauch macht komische Geräusche …', 'Krieg ich {fav}? Bitte bitte?', 'Ich hab sooo Hunger, ich könnte einen Turm essen!'],
  ['Gibt’s hier eigentlich irgendwann mal was zu essen?', 'Ich verhungere. Wortwörtlich. Fast.', 'Wär nice, wenn’s mal {fav} gäbe.', 'Mein Magen knurrt lauter als meine Musik.'],
  ['Ich könnte jetzt echt was essen.', 'Mein Magen knurrt lauter als ein Troll.', 'Wie wär’s mit {fav}? Nur so ein Gedanke.', 'Hunger macht mich unkonzentriert.'],
  ['Ein kleiner Imbiss wäre jetzt angemessen.', 'Ich habe Hunger. Das ist keine Bitte, das ist eine Feststellung.', '{fav} … ich träume davon.', 'Mein Magen erinnert mich an meine Sterblichkeit.'],
];
const STARVING = [
  ['Ich bin böse! Weil Hunger! 😠', 'Ich red nicht mehr mit dir! … Hast du Essen?', 'Buhuu, keiner gibt mir was zu essen! 😭'],
  ['Wow. Echt jetzt. Kein Essen. Typisch.', 'Ich zieh aus. Zu Drachen, die Essen haben.', 'Hmpf. 😤 Rede mich nicht an.'],
  ['Ich streike. Kein Essen, kein Feuer.', 'Ich bin enttäuscht. Und hungrig. Vor allem hungrig.', 'Glaub ja nicht, ich vergesse das. 💢'],
  ['Ich bin zu alt, um zu betteln. Aber ich bin hungrig.', 'Mein Groll ist so groß wie mein Hunger. Und der ist enorm. 💢', 'Das wird ein Nachspiel haben.'],
];
const BORED = [
  ['Mir ist laaaangweilig!', 'Spielst du mit mir? Bitteee!', 'Ich hab nix zum Spielen …', 'Mir ist sooo langweilig, ich zähl schon Wolken.'],
  ['Mir ist so langweilig, ich zähl schon meine Schuppen.', 'Lame. Alles hier ist lame.', 'Hast du mal was Neues zum Spielen?', 'Ich starre seit einer Stunde an die Decke.'],
  ['Ich bräuchte mal Abwechslung.', 'Langeweile ist der Feind jedes Drachen.', 'Wie wär’s mit einer Runde Spielen?', 'Ich hab das Gefühl, mein Feuer wird langweilig.'],
  ['Ich langweile mich. Ein Spielchen wäre schön.', 'Selbst ein alter Drache braucht mal Zerstreuung.', 'Die Zeit vergeht so langsam heute.', 'Ich habe alle Steine in meiner Höhle gezählt. Zweimal.'],
];
const SULKY = [
  ['Ich spiel nie wieder mit dir! … Außer du hast ein Spielzeug.', 'Buhuu, keiner spielt mit mir! 😢'],
  ['Mir egal. Alles egal.', 'Ich sitz einfach hier und starre die Wand an. Danke auch.'],
  ['Ich hab das Gefühl, ich verkümmere hier.', 'So langsam werde ich echt grummelig vor Langeweile.'],
  ['Die Langeweile frisst mich auf. Langsam, aber gründlich.', 'Ich habe beschlossen, beleidigt zu sein. Wegen Langeweile.'],
];

const CONTEXT = {
  home: (x) => (x.due ? [`${x.due} Variante${x.due === 1 ? '' : 'n'} warten. Ab in den Dungeon? ⚔️`, 'Ich rieche Gold in den Dungeons … 💰', 'Die Wächter werden schon ungeduldig!'] : ['Alles erledigt für heute! Stolz auf dich. ✨', 'Nichts fällig – Zeit für ein Nickerchen.', 'Heute haben wir alles geschafft. High five! 🖐️']),
  edit: () => ['Ooh, neue Züge? Ich bin gespannt!', 'Baust du mir neue Gegner? 😈', 'Hmm, interessante Variante …', 'Je mehr Varianten, desto mehr Monster!'],
  spar: () => ['Zeig es der Engine!', 'Ich drück dir alle Krallen! 🤞', 'Die Engine ist auch nur ein Haufen Zahlen. Du schaffst das.'],
  lines: () => ['So viele Varianten … und alle bewacht von Monstern!', 'Welche sitzt am wackeligsten? Die nehmen wir uns vor!'],
  dragon: () => ['Schön hier, oder? Mein Zuhause.', 'Guck dich ruhig um.', 'Willkommen in meiner Höhle!'],
};

export const REACT = {
  eat: [['Mampf! 😋', 'Lecker lecker!', 'Nom nom nom!'], ['Okay, das war gut.', 'Nice.', '*schmatz*'], ['Köstlich!', 'Genau das hab ich gebraucht.', 'Danke!'], ['Vortrefflich.', 'Ein Genuss.', 'Sehr aufmerksam, danke.']],
  fav: [['MEIN LIEBLINGSESSEN!!! 😍', 'Jaaaa! Du bist der Beste!'], ['Okay, ich hab dich doch lieb. ❤️', 'Bro. BRO. {fav}!'], ['{fav}! Du kennst mich einfach. ❤️', 'Bester Tag ever.'], ['{fav} … du ehrst mich. ❤️', 'Dafür lohnt es sich zu leben.']],
  play: [['Nochmal! Nochmal!', 'Hihi, das macht Spaß!', 'Ich hab gewonnen! Oder? Egal!'], ['Okay, das war eigentlich ganz cool.', 'Nicht schlecht.', 'Gg.'], ['Das hat richtig Spaß gemacht!', 'Genau das hab ich gebraucht.', 'Revanche später?'], ['Herrlich. Wie in alten Zeiten.', 'Spielen hält jung.', 'Vielen Dank für die Zerstreuung.']],
};

const fill = (t, ctx) => t.replace(/\{fav\}/g, ctx.fav || 'Drachentorte').replace(/\{due\}/g, ctx.due || 0);
const pick = (arr, rnd) => arr[Math.floor(rnd() * arr.length)];

/**
 * Wählt einen Spruch. ctx: { age, stats, need: 'starving'|'hungry'|'sulky'|'bored'|null, fav, due, view, mood: 'ok' }
 * Gibt { text, expr, action } zurück.
 */
const START = [
  ['Ich brauche Gegner zum Großwerden! Such dir eine Eröffnung aus! 👇', 'Guck mal, da unten sind Eröffnungen! Nimm eine, bitte bitte!', 'Ohne Varianten keine Monster. Ohne Monster kein Gold. Ohne Gold keine Torte! 🍰'],
  ['Ey, wir brauchen erstmal ein Repertoire. Such dir eins aus.', 'Ohne Eröffnung gibt’s keine Gegner. Logisch, oder?'],
  ['Lass uns mit einer Eröffnung starten – dann kommen die Gegner von allein.', 'Eine Vorlage reicht für den Anfang.'],
  ['Jede große Reise beginnt mit einer Eröffnung. Wähle weise.', 'Ein Repertoire, und die Abenteuer können beginnen.'],
];
const WISH_LEARN = [
  ['Lernen wir eine neue Variante? Da wohnt bestimmt ein Monster! ⚔️', 'Noch ein paar Varianten, dann darf ich in die Dungeons!'],
  ['Komm, ein paar Varianten noch, dann gibt’s Dungeons.', 'Lass mal Gegner hauen. Einzeln, bis die Dungeons aufgehen.'],
  ['Ein paar Varianten mehr, und die Dungeons öffnen sich.', 'Wie wär’s mit einer Runde Training?'],
  ['Übung macht den Meister – und öffnet die Dungeons.', 'Lass uns weiter Varianten studieren.'],
];

export function pickLine(ctx, rnd = Math.random) {
  const a = ctx.age;
  const T = (t) => fill(t, ctx);
  if (ctx.reps === 0 && !ctx.need && rnd() < 0.6) return { text: T(pick(START[a], rnd)), expr: 'wow', action: 'start' };
  if (ctx.need === 'starving') return { text: T(pick(STARVING[a], rnd)), expr: 'angry', action: 'food' };
  if (ctx.need === 'sulky') return { text: T(pick(SULKY[a], rnd)), expr: 'angry', action: 'toy' };
  if (ctx.need === 'hungry' && rnd() < 0.75) return { text: T(pick(HUNGRY[a], rnd)), expr: 'sad', action: 'food' };
  if (ctx.need === 'bored' && rnd() < 0.7) return { text: T(pick(BORED[a], rnd)), expr: 'sad', action: 'toy' };
  const st = ctx.stats || {};
  const ids = Object.keys(PERSONA);
  const weights = ids.map((id) => 1 + (st[id] || 0));
  const total = weights.reduce((x, y) => x + y, 0);
  const weightedStat = () => { let k = rnd() * total; for (let i = 0; i < ids.length; i++) { k -= weights[i]; if (k <= 0) return ids[i]; } return ids[0]; };
  const r = rnd();
  const ctxFn = CONTEXT[ctx.view];
  if (ctxFn && r < 0.15 && ctx.reps !== 0) {
    if (ctx.view === 'home' && ctx.dungeons === false) return { text: T(ctx.due ? pick(WISH_LEARN[a], rnd) : pick(ctxFn(ctx), rnd)), expr: 'happy', action: ctx.due ? 'learn' : null };
    return { text: T(pick(ctxFn(ctx), rnd)), expr: 'happy', action: ctx.view === 'home' && ctx.due ? 'dungeon' : null };
  }
  if (r < 0.42) {
    // Wunsch
    const w = rnd();
    if (w < 0.55) { const act = STAT_ACT[weightedStat()]; return { text: T(WISH[act][a]), expr: 'wow', action: act }; }
    if (w < 0.75) {
      if (ctx.reps === 0) return { text: T(pick(START[a], rnd)), expr: 'wow', action: 'start' };
      if (ctx.dungeons === false) return { text: T(pick(WISH_LEARN[a], rnd)), expr: 'happy', action: 'learn' };
      return { text: T(pick(WISH_DUNGEON[a], rnd)), expr: 'happy', action: 'dungeon' };
    }
    if (w < 0.88) return { text: T(pick(WISH_TOY[a], rnd)), expr: 'happy', action: 'toy' };
    return { text: T(pick(WISH_FOOD[a], rnd)), expr: 'happy', action: 'food' };
  }
  const hasStats = ids.some((id) => (st[id] || 0) > 0);
  if (r < 0.75 && (hasStats || rnd() < 0.5)) {
    const id = weightedStat();
    return { text: T(pick(PERSONA[id][a], rnd)), expr: id === 'fun' ? 'happy' : id === 'wis' || id === 'iq' ? 'neutral' : 'happy', action: null };
  }
  return { text: T(pick(GENERAL[a], rnd)), expr: rnd() < 0.5 ? 'happy' : 'neutral', action: null };
}

export const react = (kind, age, ctx = {}, rnd = Math.random) => fill(pick(REACT[kind][Math.min(3, age)], rnd), ctx);
