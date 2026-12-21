/* ==========================================================================
   Learn with Idriss — page behaviour
   1. Bilingual switching (Arabic is the markup default, English lives here)
   2. Header, mobile nav, scroll reveals
   3. Join form: builds a message the student can send on Telegram
   No backend, no dependencies.
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. translations (English) ---------- */
  var EN = {
    'brand.alt': 'Idriss Abdallah',
    'brand.tag': 'Speak with confidence',

    'a11y.skip': 'Skip to content',
    'a11y.menu': 'Menu',

    'nav.why': 'Why',
    'nav.course': 'Lessons',
    'nav.pricing': 'Pricing',
    'nav.about': 'About',
    'nav.faq': 'Questions',
    'nav.join': 'Join',

    'hero.eyebrow': 'English for Afar speakers',
    'hero.title': 'Speak English <em>with confidence</em>.',
    'hero.sub': 'Clear weekly lessons, explained in Afar word by word. Every lesson comes with a written script, a vocabulary list and pronunciation practice.',
    'hero.cta1': 'Start learning',
    'hero.cta2': 'Watch a sample lesson',
    'hero.meta1': 'New lesson every week',
    'hero.meta2': 'British English',
    'hero.meta3': 'Explained in Afar',
    'hero.cardName': 'Idriss Abdallah',
    'hero.cardRole': 'English teacher · Djibouti',

    'creds.1.t': 'Degree from Tanta University',
    'creds.1.s': 'University study in Egypt',
    'creds.2.t': 'British English',
    'creds.2.s': 'Pronunciation and spelling',
    'creds.3.t': 'Explained in Afar',
    'creds.3.s': 'From the first lesson',

    'why.eyebrow': 'Why these lessons',
    'why.h2': 'Learn the way you actually understand.',
    'why.lede': 'Most courses explain English in English, and half the words get lost on the way. Here the explanation is in your language, from the first sentence.',
    'why.c1.t': 'Explained in Afar',
    'why.c1.p': 'Every English sentence is explained in Afar, so you understand the meaning instead of memorising it.',
    'why.c2.t': 'In his own voice',
    'why.c2.p': 'He writes every lesson and records it himself, at a pace that suits beginners. No machine voice.',
    'why.c3.t': 'British English',
    'why.c3.p': 'Pronunciation and spelling follow British English, the form taught in schools and universities.',

    'course.eyebrow': 'How lessons work',
    'course.h2': 'How your lessons run.',
    'course.lede': 'A new lesson every week, and four steps that repeat in each one so the words stay with you.',
    'course.s1.t': 'Watch the lesson',
    'course.s1.p': 'A short video where Idriss explains the sentence in Afar before asking you to use it.',
    'course.s2.t': 'Read the script',
    'course.s2.p': 'The full lesson written out, so you can go back to it any time and read what you heard.',
    'course.s3.t': 'Learn the words',
    'course.s3.p': 'The lesson vocabulary with its meaning in Afar, plus practice on the correct pronunciation.',
    'course.s4.t': 'Ask in the group',
    'course.s4.p': 'Your questions in the student group on Telegram, answered by Idriss.',
    'course.card.tag': 'In every lesson',
    'course.card.1': 'Video explained in Afar',
    'course.card.2': 'Written lesson script',
    'course.card.3': 'Vocabulary list',
    'course.card.4': 'Pronunciation practice',
    'course.card.5': 'Student group on Telegram',
    'course.card.link': 'See what a lesson looks like',

    'lesson.eyebrow': 'Sample lesson',
    'lesson.h2': 'This is what a lesson looks like.',
    'lesson.lede': 'One sentence, and everything around it: the sound, the explanation in Afar, the new words.',
    'lesson.video': 'Video slot - the first lesson goes here',
    'lesson.cap': 'A lesson from the Learn with Idriss channel',
    'lesson.card.tag': 'Lesson · beginner',
    'lesson.card.ar': 'A polite way to ask someone to repeat what they said.',
    'lesson.card.label1': 'In Afar',
    'lesson.card.afar': 'The Afar explanation goes here',
    'lesson.card.note': 'In the video: the sound, then the explanation in Afar, then one short sentence to use today.',

    'pricing.eyebrow': 'Pricing',
    'pricing.h2': 'Choose the plan that fits.',
    'pricing.lede': 'Every plan includes the same weekly lessons. The difference is how long you subscribe.',
    'plan.m.name': 'Monthly',
    'plan.m.amount': '2,000',
    'plan.m.period': 'per month',
    'plan.m.f1': 'All weekly lessons',
    'plan.m.f2': 'Scripts and vocabulary lists',
    'plan.m.f3': 'Student group',
    'plan.q.badge': 'Most popular',
    'plan.q.name': 'Three months',
    'plan.q.amount': '5,500',
    'plan.q.period': 'every three months',
    'plan.q.save': 'Save 500',
    'plan.q.f1': 'Everything in Monthly',
    'plan.q.f2': 'Follow-up in the group',
    'plan.q.f3': 'Live session every three months',
    'plan.y.name': 'Yearly',
    'plan.y.amount': '20,000',
    'plan.y.period': 'per year',
    'plan.y.save': 'Save 4,000',
    'plan.y.f1': 'Everything in Three months',
    'plan.y.f2': 'A live session every month',
    'plan.y.f3': 'Priority on questions',
    'plan.cur': 'Fdj',
    'plan.cta': 'Subscribe',
    'pay.tag': 'Payment',
    'pay.lead': 'Pay from your wallet, then send the transfer screenshot on Telegram.',
    'pay.copy': 'Copy number',
    'pay.step1': 'Transfer the plan amount to the number above on Waafi, CAC Pay or D-Money.',
    'pay.step2': 'Send the transfer screenshot to Idriss on Telegram (@Idachadj).',
    'pay.step3': 'He adds you to the student group and your first lesson starts.',
    'pay.contact': 'Any question or request about payment goes to Idriss on Telegram (@Idachadj). The number 77541350 is only for sending the transfer.',
    'pay.note': 'No payment is taken on this site, and no payment details are stored here.',
    'pricing.f1': 'Payment by mobile wallet',
    'pricing.f2': 'Prices in Djibouti francs',
    'pricing.f3': 'Change plan any time',

    'about.eyebrow': 'About',
    'about.h2': 'A teacher from Djibouti, in your language.',
    'about.p1': 'Idriss Abdallah is an English teacher from Djibouti, and Afar is his first language. He studied at Tanta University, and he explains English in a way that suits people who think in Afar first.',
    'about.p2': 'On his channel, Learn with Idriss, he teaches a new lesson every week and writes the script himself, so a beginner always has something to go back to after the video.',
    'about.f1': 'Afar is his first language',
    'about.f2': 'Tanta University',
    'about.f3': 'British English',
    'about.cap': 'Idriss Abdallah · founder of Learn with Idriss',

    "about.words.label": "In his words",
    "about.words.p1": "Hello, I'm Idriss! I'm passionate about education, languages, and communication. I believe learning English is more than memorizing grammar and vocabulary; it's about building confidence, expressing ideas, and creating new opportunities.",
    "about.words.p2": "Through Learn with Idriss, my goal is to make English learning simple, practical, and enjoyable for everyone. I want to help learners improve their English, develop their speaking skills, and communicate with confidence.",
    "about.words.p3": "Let's learn, grow, and speak with confidence together!",
    'faq.eyebrow': 'Questions',
    'faq.h2': 'Questions students ask.',
    'faq.lede': 'Not answered here? Write it in the form below.',
    'faq.q1': 'Do I need to know some English already?',
    'faq.a1': 'No. The lessons start from zero and the explanation is all in Afar, so you understand from the first time.',
    'faq.q2': 'What language is the lesson explained in?',
    'faq.a2': 'The sentences and scripts are in English, the explanation is in Afar. The script is written out so you can read it any time.',
    'faq.q3': 'Are the lessons live or recorded?',
    'faq.a3': 'The lessons are recorded, so you can watch whenever you like. Questions go to the student group, and the longer plans include live sessions.',
    'faq.q4': 'How do I join and pay?',
    'faq.a4': 'Send your name and number in the form and we will contact you on Telegram to set up the subscription. Payment is by Waafi mobile wallet.',

    'join.eyebrow': 'Join',
    'join.h2': 'Start with the first lesson this week.',
    'join.lede': 'Leave your name and phone number and we will send the subscription details and your first free lesson.',
    'join.tg': 'Telegram',
    'join.tgSub': 'Fastest way to get a reply',
    'join.wa': 'WhatsApp',
    'join.waSub': 'Message me directly',
    'join.yt': 'YouTube',
    'join.ytSub': 'Free lessons on the channel',
    'join.tt': 'TikTok',
    'join.ttSub': 'Short clips',

    'form.h3': 'Request to join',
    'form.sub': 'We only need your name and a contact. No account, and no payment on the site yet.',
    'form.name': 'Name',
    'form.namePh': 'First and last name',
    'form.contact': 'Phone number or Telegram',
    'form.contactPh': 'e.g. +253 77 00 00 00',
    'form.level': 'Your level',
    'form.lvl1': 'Complete beginner',
    'form.lvl2': 'I know a few words',
    'form.lvl3': 'I have studied English before',
    'form.plan': 'Plan',
    'form.pl1': 'Monthly',
    'form.pl2': 'Three months',
    'form.pl3': 'Yearly',
    'form.pl4': 'Not decided yet',
    'form.note': 'Note (optional)',
    'form.notePh': 'Anything you want to ask',
    'form.submit': 'Send request',
    'form.privacy': 'We will not share your number or message you about anything except the lessons.',
    'form.okTitle': 'Your message is ready',
    'form.okBody': 'Copy the message and send it to Idriss on Telegram.',
    'form.copy': 'Copy message',
    'form.openTg': 'Open Telegram',

    'footer.tag': 'Speak with confidence',
    'footer.site': 'Site',
    'footer.follow': 'Follow',
    'footer.copy': '© 2026 Learn with Idriss. All rights reserved.',
    'footer.credit': 'London photo: <a href="https://commons.wikimedia.org/wiki/File:Big_Ben_Sunset_(10144675286).jpg" target="_blank" rel="noopener">Miguel Mendez</a> · CC BY 2.0',
    "certs.eyebrow": "Certificate",
    "certs.h2": "A certificate to back it up.",
    "certs.lede": "Certificate of Completion from the English for Success programme run at American Spaces Djibouti, supported by the U.S. Embassy.",
    "certs.alt": "Certificate of Completion, English for Success, American Spaces Djibouti, 2026",
    "certs.cap1": "English for Success — American Spaces Djibouti / U.S. Embassy, 2026",
    "certs.cap2": "Programme from April to June 2026, signed by Daniel Degroff, Public Affairs Officer.",
    "certs.gradAlt": "Idriss Abdallah with three classmates on certificate day at American Spaces Djibouti, holding his certificate",
    "certs.gradCap": "Graduation day at American Spaces Djibouti, April–June 2026.",
    "certs.gradNote": "From the certificate day, with classmates from the same group.",
    "video.eyebrow": "The lesson",
    "video.h2": "Watch a full lesson before you join.",
    "video.lede": "A real lesson, exactly as it appears on his channel. Press play whenever you like.",
    "video.play": "Play the lesson",
    "video.cap1": "How to Speak with Confidence",
    "video.cap2": "2:13 · a full lesson, as students watch it",
    "gal.eyebrow": "Photos",
    "gal.h2": "From the first lesson to certificate day.",
    "gal.lede": "Every photo and video in one place, in order.",
    "gal.ch.him": "Him",
    "gal.ch.words": "His words",
    "gal.ch.cert": "The certificate",
    "gal.ch.grad": "Graduation day",
    "gal.c1": "Idriss Abdallah, studio portrait.",
    "gal.c2": "Outside American Spaces Djibouti.",
    "gal.c3": "By the flowers, after the programme.",
    "gal.c4": "English for Success certificate, American Spaces Djibouti, 2026.",
    "gal.c5": "Graduation day with three classmates.",
    "gal.c6": "With two friends from the group and their certificates.",
    "gal.c7": "In front of the American Corner Djibouti banner.",
    "gal.c8": "The graduation ceremony poster, English for Success 2026.",
    "gal.prev": "Previous photo",
    "gal.next": "Next photo",
    "gal.clipPlay": "Play the clip",
    "gal.clipCap1": "Moments from the ceremony",
    "gal.clipCap2": "13 seconds from the ceremony room.",
  };

  /* ---------- 1b. translations (French) ---------- */
  var FR = {
    "brand.alt": "Idriss Abdallah",
    "brand.tag": "Parlez avec confiance",
    "a11y.skip": "Aller au contenu",
    "a11y.menu": "Menu",
    "nav.why": "Pourquoi",
    "nav.course": "Leçons",
    "nav.pricing": "Tarifs",
    "nav.about": "À propos",
    "nav.faq": "Questions",
    "nav.join": "Rejoindre",
    "hero.eyebrow": "L’anglais pour les locuteurs de l’afar",
    "hero.title": "Parlez anglais <em>avec confiance</em>.",
    "hero.sub": "Des leçons hebdomadaires claires, expliquées en afar mot par mot. Chaque leçon a son texte écrit, une liste de vocabulaire et des exercices de prononciation.",
    "hero.cta1": "Commencer à apprendre",
    "hero.cta2": "Voir une leçon d’exemple",
    "hero.meta1": "Une nouvelle leçon chaque semaine",
    "hero.meta2": "Anglais britannique",
    "hero.meta3": "Expliqué en afar",
    "hero.cardName": "Idriss Abdallah",
    "hero.cardRole": "Professeur d’anglais · Djibouti",
    "creds.1.t": "Diplôme de l’université de Tanta",
    "creds.1.s": "Études universitaires en Égypte",
    "creds.2.t": "Anglais britannique",
    "creds.2.s": "Prononciation et orthographe",
    "creds.3.t": "Expliqué en afar",
    "creds.3.s": "Dès la première leçon",
    "why.eyebrow": "Pourquoi ces leçons",
    "why.h2": "Apprenez comme vous comprenez vraiment.",
    "why.lede": "La plupart des cours expliquent l’anglais en anglais, et la moitié des mots se perdent en route. Ici, l’explication est dans votre langue, dès la première phrase.",
    "why.c1.t": "Expliqué en afar",
    "why.c1.p": "Chaque phrase anglaise est expliquée en afar, pour que vous compreniez le sens au lieu de l’apprendre par cœur.",
    "why.c2.t": "De sa propre voix",
    "why.c2.p": "Il écrit chaque leçon et l’enregistre lui-même, à un rythme adapté aux débutants. Pas de voix artificielle.",
    "why.c3.t": "Anglais britannique",
    "why.c3.p": "La prononciation et l’orthographe suivent l’anglais britannique, la forme enseignée dans les écoles et les universités.",
    "course.eyebrow": "Comment se passent les leçons",
    "course.h2": "Comment se déroulent vos leçons.",
    "course.lede": "Une nouvelle leçon chaque semaine, avec quatre étapes qui reviennent à chaque fois pour que les mots restent.",
    "course.s1.t": "Regardez la leçon",
    "course.s1.p": "Une courte vidéo où Idriss explique la phrase en afar avant de vous demander de l’utiliser.",
    "course.s2.t": "Lisez le texte",
    "course.s2.p": "La leçon entière est écrite, pour que vous puissiez y revenir à tout moment et relire ce que vous avez entendu.",
    "course.s3.t": "Apprenez les mots",
    "course.s3.p": "Le vocabulaire de la leçon avec son sens en afar, et des exercices de prononciation.",
    "course.s4.t": "Posez vos questions dans le groupe",
    "course.s4.p": "Vos questions dans le groupe d’élèves sur Telegram, auxquelles Idriss répond.",
    "course.card.tag": "Dans chaque leçon",
    "course.card.1": "Vidéo expliquée en afar",
    "course.card.2": "Leçon écrite",
    "course.card.3": "Liste de vocabulaire",
    "course.card.4": "Exercices de prononciation",
    "course.card.5": "Groupe d’élèves sur Telegram",
    "course.card.link": "Voir à quoi ressemble une leçon",
    "lesson.eyebrow": "Leçon d’exemple",
    "lesson.h2": "Voici à quoi ressemble une leçon.",
    "lesson.lede": "Une phrase, et tout ce qui va autour : le son, l’explication en afar, les nouveaux mots.",
    "lesson.video": "Emplacement vidéo — la première leçon arrive ici",
    "lesson.cap": "Une leçon de la chaîne Learn with Idriss",
    "lesson.card.tag": "Leçon · débutant",
    "lesson.card.ar": "Une façon polie de demander à quelqu’un de répéter ce qu’il a dit.",
    "lesson.card.label1": "En afar",
    "lesson.card.afar": "L’explication en afar arrive ici",
    "lesson.card.note": "Dans la vidéo : le son, puis l’explication en afar, puis une courte phrase à utiliser aujourd’hui.",
    "pricing.eyebrow": "Tarifs",
    "pricing.h2": "Choisissez la formule qui vous convient.",
    "pricing.lede": "Chaque formule comprend les mêmes leçons hebdomadaires. La différence, c’est la durée de l’abonnement.",
    "plan.m.name": "Mensuel",
    "plan.m.amount": "2 000",
    "plan.m.period": "par mois",
    "plan.m.f1": "Toutes les leçons hebdomadaires",
    "plan.m.f2": "Textes et listes de vocabulaire",
    "plan.m.f3": "Groupe d’élèves",
    "plan.q.badge": "Le plus choisi",
    "plan.q.name": "Trois mois",
    "plan.q.amount": "5 500",
    "plan.q.period": "tous les trois mois",
    "plan.q.save": "Économisez 500",
    "plan.q.f1": "Tout ce que comprend la formule mensuelle",
    "plan.q.f2": "Suivi dans le groupe",
    "plan.q.f3": "Une session en direct tous les trois mois",
    "plan.y.name": "Annuel",
    "plan.y.amount": "20 000",
    "plan.y.period": "par an",
    "plan.y.save": "Économisez 4 000",
    "plan.y.f1": "Tout ce que comprend la formule trois mois",
    "plan.y.f2": "Une session en direct chaque mois",
    "plan.y.f3": "Priorité pour vos questions",
    "plan.cur": "Fdj",
    "plan.cta": "S’abonner",
    "pay.tag": "Paiement",
    "pay.lead": "Payez depuis votre portefeuille mobile, puis envoyez la capture du transfert sur Telegram.",
    "pay.copy": "Copier le numéro",
    "pay.step1": "Transférez le montant de la formule au numéro ci-dessus via Waafi, CAC Pay ou D-Money.",
    "pay.step2": "Envoyez la capture du transfert à Idriss sur Telegram (@Idachadj).",
    "pay.step3": "Il vous ajoute au groupe d’élèves et votre première leçon commence.",
    "pay.contact": "Toute question ou demande concernant le paiement va à Idriss sur Telegram (@Idachadj). Le numéro 77541350 sert uniquement à envoyer le transfert.",
    "pay.note": "Aucun paiement n’est effectué sur ce site, et aucune donnée de paiement n’y est conservée.",
    "pricing.f1": "Paiement par portefeuille mobile",
    "pricing.f2": "Prix en francs djiboutiens",
    "pricing.f3": "Changez de formule quand vous voulez",
    "about.eyebrow": "À propos",
    "about.h2": "Un professeur de Djibouti, dans votre langue.",
    "about.p1": "Idriss Abdallah est un professeur d’anglais de Djibouti, et l’afar est sa langue maternelle. Il a étudié à l’université de Tanta et explique l’anglais d’une façon adaptée à ceux qui pensent d’abord en afar.",
    "about.p2": "Sur sa chaîne, Learn with Idriss, il enseigne une nouvelle leçon chaque semaine et écrit lui-même le texte, pour qu’un débutant ait toujours de quoi revenir après la vidéo.",
    "about.f1": "L’afar est sa langue maternelle",
    "about.f2": "Université de Tanta",
    "about.f3": "Anglais britannique",
    "about.cap": "Idriss Abdallah · fondateur de Learn with Idriss",
    "about.words.label": "Dans ses mots",
    "about.words.p1": "Bonjour, je suis Idriss ! Je suis passionné par l’éducation, les langues et la communication. Je crois qu’apprendre l’anglais, ce n’est pas seulement mémoriser la grammaire et le vocabulaire ; c’est gagner en confiance, exprimer ses idées et créer de nouvelles opportunités.",
    "about.words.p2": "Avec Learn with Idriss, mon objectif est de rendre l’apprentissage de l’anglais simple, pratique et agréable pour tous. Je veux aider les apprenants à améliorer leur anglais, à développer leurs compétences à l’oral et à communiquer avec confiance.",
    "about.words.p3": "Apprenons, grandissons et parlons avec confiance ensemble !",
    "faq.eyebrow": "Questions",
    "faq.h2": "Les questions que posent les élèves.",
    "faq.lede": "Pas de réponse ici ? Écrivez votre question dans le formulaire ci-dessous.",
    "faq.q1": "Faut-il déjà connaître un peu l’anglais ?",
    "faq.a1": "Non. Les leçons partent de zéro et l’explication est entièrement en afar, pour que vous compreniez dès la première fois.",
    "faq.q2": "Dans quelle langue la leçon est-elle expliquée ?",
    "faq.a2": "Les phrases et les textes sont en anglais, l’explication est en afar. Le texte est aussi écrit pour que vous puissiez le lire à tout moment.",
    "faq.q3": "Les leçons sont-elles en direct ou enregistrées ?",
    "faq.a3": "Les leçons sont enregistrées, vous pouvez les regarder quand vous voulez. Les questions se posent dans le groupe d’élèves, et les formules plus longues comprennent des sessions en direct.",
    "faq.q4": "Comment rejoindre et payer ?",
    "faq.a4": "Envoyez votre nom et votre numéro dans le formulaire et nous vous contacterons sur Telegram pour mettre en place l’abonnement. Le paiement se fait par portefeuille mobile Waafi.",
    "join.eyebrow": "Rejoindre",
    "join.h2": "Commencez par la première leçon cette semaine.",
    "join.lede": "Laissez votre nom et votre numéro de téléphone, et nous vous enverrons les détails de l’abonnement et votre première leçon gratuite.",
    "join.tg": "Telegram",
    "join.tgSub": "Le moyen le plus rapide d’avoir une réponse",
    "join.wa": "WhatsApp",
    "join.waSub": "Écrivez-moi directement",
    "join.yt": "YouTube",
    "join.ytSub": "Leçons gratuites sur la chaîne",
    "join.tt": "TikTok",
    "join.ttSub": "Clips courts",
    "form.h3": "Demande d’inscription",
    "form.sub": "Nous avons seulement besoin de votre nom et d’un contact. Pas de compte, et aucun paiement sur le site pour l’instant.",
    "form.name": "Nom",
    "form.namePh": "Prénom et nom",
    "form.contact": "Téléphone ou Telegram",
    "form.contactPh": "ex. +253 77 00 00 00",
    "form.level": "Votre niveau",
    "form.lvl1": "Grand débutant",
    "form.lvl2": "Je connais quelques mots",
    "form.lvl3": "J’ai déjà étudié l’anglais",
    "form.plan": "Formule",
    "form.pl1": "Mensuel",
    "form.pl2": "Trois mois",
    "form.pl3": "Annuel",
    "form.pl4": "Pas encore décidé",
    "form.note": "Message (facultatif)",
    "form.notePh": "Ce que vous voulez demander",
    "form.submit": "Envoyer la demande",
    "form.privacy": "Nous ne partagerons pas votre numéro et ne vous écrirons à propos d’autre chose que des leçons.",
    "form.okTitle": "Votre message est prêt",
    "form.okBody": "Copiez le message et envoyez-le à Idriss sur Telegram.",
    "form.copy": "Copier le message",
    "form.openTg": "Ouvrir Telegram",
    "footer.tag": "Parlez avec confiance",
    "footer.site": "Site",
    "footer.follow": "Suivez-moi",
    "footer.copy": "© 2026 Learn with Idriss. Tous droits réservés.",
    "footer.credit": "Photo de Londres : <a href=\"https://commons.wikimedia.org/wiki/File:Big_Ben_Sunset_(10144675286).jpg\" target=\"_blank\" rel=\"noopener\">Miguel Mendez</a> · CC BY 2.0",
    "certs.eyebrow": "Certificat",
    "certs.h2": "Un certificat à l’appui.",
    "certs.lede": "Certificat de fin de programme English for Success, organisé à American Spaces Djibouti avec le soutien de l’ambassade des États-Unis.",
    "certs.alt": "Certificat de fin de programme English for Success, American Spaces Djibouti, 2026",
    "certs.cap1": "English for Success — American Spaces Djibouti / ambassade des États-Unis, 2026",
    "certs.cap2": "Programme d’avril à juin 2026, signé par Daniel Degroff, Public Affairs Officer.",
    "certs.gradAlt": "Idriss Abdallah avec trois camarades le jour des certificats à American Spaces Djibouti, tenant son certificat",
    "certs.gradCap": "Jour de la remise des certificats à American Spaces Djibouti, avril – juin 2026.",
    "certs.gradNote": "Photo du jour des certificats, avec des camarades du même groupe.",
    "video.eyebrow": "La leçon",
    "video.h2": "Regardez une leçon complète avant de vous inscrire.",
    "video.lede": "Une vraie leçon, telle qu’elle apparaît sur sa chaîne. Lancez la lecture quand vous voulez.",
    "video.play": "Lancer la leçon",
    "video.cap1": "Comment parler avec confiance",
    "video.cap2": "2:13 · une leçon complète, comme les élèves la voient",
    "gal.eyebrow": "Photos",
    "gal.h2": "Du premier cours au jour du certificat.",
    "gal.lede": "Toutes ses photos et vidéos au même endroit, dans l’ordre.",
    "gal.ch.him": "Lui",
    "gal.ch.words": "Ses mots",
    "gal.ch.cert": "Le certificat",
    "gal.ch.grad": "Jour des certificats",
    "gal.c1": "Idriss Abdallah, portrait studio.",
    "gal.c2": "Devant American Spaces Djibouti.",
    "gal.c3": "Parmi les fleurs, après le programme.",
    "gal.c4": "Certificat English for Success, American Spaces Djibouti, 2026.",
    "gal.c5": "Le jour des certificats avec trois camarades.",
    "gal.c6": "Avec deux amis du groupe et leurs certificats.",
    "gal.c7": "Devant la bannière American Corner Djibouti.",
    "gal.c8": "L’affiche de la cérémonie, English for Success 2026.",
    "gal.prev": "Photo précédente",
    "gal.next": "Photo suivante",
    "gal.clipPlay": "Lancer la vidéo",
    "gal.clipCap1": "Moments de la cérémonie",
    "gal.clipCap2": "13 secondes dans la salle de la cérémonie.",
  };

  /* ---------- 1c. translations (Somali, first draft) ---------- */
  var SO = {
    "brand.alt": "Idriss Abdallah",
    "brand.tag": "Ku hadal kalsooni",
    "a11y.skip": "Aad waxa ku jira",
    "a11y.menu": "Menu",
    "nav.why": "Sababta",
    "nav.course": "Casharrada",
    "nav.pricing": "Qiimaha",
    "nav.about": "Ku saabsan",
    "nav.faq": "Su'aalo",
    "nav.join": "Ku biir",
    "hero.eyebrow": "Ingiriisi loogu talagalay dadka Afarta ku hadla",
    "hero.title": "Ku hadal Ingiriisiga <em>kalsooni</em>.",
    "hero.sub": "Casharro toddobaadle oo cad, oo Afar lagu sharraxay eray eray. Cashar kastaa waxa uu la socdaa qoraal, liis erayada, iyo tababar dhawaaqa.",
    "hero.cta1": "Bilow barashada",
    "hero.cta2": "Daawo cashar tusaale",
    "hero.meta1": "Cashar cusub toddobaad kasta",
    "hero.meta2": "Ingiriisi Britain",
    "hero.meta3": "Afar lagu sharraxay",
    "hero.cardName": "Idriss Abdallah",
    "hero.cardRole": "Macallin Ingiriisi · Jabuuti",
    "creds.1.t": "Shahaado Jaamacadda Tanta",
    "creds.1.s": "Waxbarasho jaamacadeed Masar",
    "creds.2.t": "Ingiriisi Britain",
    "creds.2.s": "Dhawaaq iyo higgaad",
    "creds.3.t": "Afar lagu sharraxay",
    "creds.3.s": "Laga bilaabo casharka koowaad",
    "why.eyebrow": "Sababta casharradan",
    "why.h2": "U baro sida aad dhab ahaan u fahanto.",
    "why.lede": "Koorsooyinka badankood Ingiriisiga Ingiriisi lagu sharraxa, badhka erayaduna wuu lumaa. Halkan sharraxa waa afkaaga, laga bilaabo jumladii koowaad.",
    "why.c1.t": "Afar lagu sharraxay",
    "why.c1.p": "Jumlad kasta oo Ingiriisi ah Afar ayaa lagu sharraxa, si aad macnaha u fahanto halkii aad ka xafidi lahayd.",
    "why.c2.t": "Codkiisa",
    "why.c2.p": "Isaga ayaa cashar kasta qora oo duuba, xawaare ku habboon bilowga. Ma aha cod mashiin.",
    "why.c3.t": "Ingiriisi Britain",
    "why.c3.p": "Dhawaaqa iyo higgaaddu waxay raacaan Ingiriisiga Britain, ee lagu baro dugsiyada iyo jaamacadaha.",
    "course.eyebrow": "Sida casharrada u socdaan",
    "course.h2": "Sida casharradaadu u socdaan.",
    "course.lede": "Cashar cusub toddobaad kasta, iyo afar tallaabo oo soo noqnoqda si erayadu kuugu hadhaan.",
    "course.s1.t": "Daawo casharka",
    "course.s1.p": "Muuqaal gaaban oo Idriss Afar ku sharraxayo jumladda ka hor inta aanu kaa codsan inaad isticmaasho.",
    "course.s2.t": "Akhri qoraalka",
    "course.s2.p": "Casharka oo dhan waa qoran yahay, si aad mar kasta ugu noqoto oo u akhrido wixii aad maqashay.",
    "course.s3.t": "Baro erayada",
    "course.s3.p": "Erayada casharka iyo macnahooda Afar, iyo tababar dhawaaq sax ah.",
    "course.s4.t": "Weydii kooxda",
    "course.s4.p": "Su'aalahaaga kooxda ardayda Telegram, oo Idriss ka jawaabo.",
    "course.card.tag": "Cashar kasta",
    "course.card.1": "Muuqaal Afar lagu sharraxay",
    "course.card.2": "Qoraal cashar",
    "course.card.3": "Liis erayo",
    "course.card.4": "Tababar dhawaaq",
    "course.card.5": "Koox arday Telegram",
    "course.card.link": "Daawo sida casharku u eg yahay",
    "lesson.eyebrow": "Cashar tusaale",
    "lesson.h2": "Tani waa sida casharku u eg yahay.",
    "lesson.lede": "Hal jumlad, iyo wax kasta oo hareeraheeda ah: codka, sharraxa Afar, iyo erayada cusub.",
    "lesson.video": "Booska muuqaalka - casharka koowaad halkan ayuu imanayaa",
    "lesson.cap": "Cashar ka socda kanaalka Learn with Idriss",
    "lesson.card.tag": "Cashar · bilow",
    "lesson.card.ar": "Si edeb leh u weydii qof inuu ku celiyo wixii uu yidhi.",
    "lesson.card.label1": "Afar ahaan",
    "lesson.card.afar": "Sharraxa Afar halkan ayuu imanayaa",
    "lesson.card.note": "Muuqaalka: codka, ka dib sharraxa Afar, ka dib hal jumlad gaaban oo maanta isticmaal.",
    "pricing.eyebrow": "Qiimaha",
    "pricing.h2": "Dooro qorshaha kugu habboon.",
    "pricing.lede": "Qorshe kastaa wuxuu leeyahay isla casharrada toddobaadlaha. Farqigu waa muddada abuurka.",
    "plan.m.name": "Bille",
    "plan.m.amount": "2,000",
    "plan.m.period": "bishii",
    "plan.m.f1": "Dhammaan casharrada toddobaadlaha",
    "plan.m.f2": "Qoraallada iyo liisaska erayada",
    "plan.m.f3": "Kooxda ardayda",
    "plan.q.badge": "Kan ugu caansan",
    "plan.q.name": "Saddex bilood",
    "plan.q.amount": "5,500",
    "plan.q.period": "saddex bilood kasta",
    "plan.q.save": "Kaydso 500",
    "plan.q.f1": "Wax kasta oo qorshaha bille",
    "plan.q.f2": "La-socod kooxda",
    "plan.q.f3": "Fadhi toos ah saddex bilood kasta",
    "plan.y.name": "Sannadle",
    "plan.y.amount": "20,000",
    "plan.y.period": "sanadkii",
    "plan.y.save": "Kaydso 4,000",
    "plan.y.f1": "Wax kasta oo qorshaha saddexda bilood",
    "plan.y.f2": "Fadhi toos ah bil kasta",
    "plan.y.f3": "Mudnaan su'aalaha",
    "plan.cur": "Fdj",
    "plan.cta": "Is-qor",
    "pay.tag": "Lacag-bixin",
    "pay.lead": "Ka bixi jeebkaaga mobilka, kadib soo dir sawirka wareejinta Telegram.",
    "pay.copy": "Koobi lambarka",
    "pay.step1": "U wareeji lacagta qorshaha lambarka kore Waafi, CAC Pay ama D-Money.",
    "pay.step2": "U soo dir sawirka wareejinta Idriss Telegram (@Idachadj).",
    "pay.step3": "Wuxuu kuugu darayaa kooxda ardayda oo casharkaagii koowaad bilaabmaa.",
    "pay.contact": "Su'aal ama codsi kasta oo ku saabsan lacag-bixinta waxaa loo diraa Idriss Telegram (@Idachadj). Lambarka 77541350 waa kaliya wareejinta.",
    "pay.note": "Lacag lagama bixiyo website-kan, lamana kaydiyo xog lacag-bixin.",
    "pricing.f1": "Lacag-bixin jeeb mobil",
    "pricing.f2": "Qiimaha faranka Jabuuti",
    "pricing.f3": "Qorshaha mar kasta beddel",
    "about.eyebrow": "Ku saabsan",
    "about.h2": "Macallin Jabuuti ka socda, afkaaga.",
    "about.p1": "Idriss Abdallah waa macallin Ingiriisi oo Jabuuti ka socda, Afarna waa afkiisa hooyo. Wuxuu waxbarasho ka qaatay Jaamacadda Tanta, wuxuuna Ingiriisiga u sharraxa qaab ku habboon dadka marka hore Afar ku fikira.",
    "about.p2": "Kanaalkiisa, Learn with Idriss, wuxuu cashar cusub bixiyaa toddobaad kasta oo isagu qora qoraalka, si bilowgu mar walba wax uu ku noqdo u helo.",
    "about.f1": "Afar waa afkiisa hooyo",
    "about.f2": "Jaamacadda Tanta",
    "about.f3": "Ingiriisi Britain",
    "about.cap": "Idriss Abdallah · aasaasaha Learn with Idriss",
    "about.words.label": "Erayadiisa",
    "about.words.p1": "Salaan, waxaan ahay Idriss! Waxaan aad u xiiseeyaa waxbarashada, afafka iyo isgaarsiinta. Waxaan aaminsanahay in barashada Ingiriisiga ay ka badan tahay xafidista naxwaha iyo erayada; waa dhisidda kalsooni, muujinta fikradaha iyo abuurista fursado cusub.",
    "about.words.p2": "Aan la socdo Learn with Idriss, hadafkaygu waa in barashada Ingiriisiga ka dhigto mid fudud, wax ku ool ah oo qof walba ku farxo. Waxaan rabaa inaan ardayda ka caawiyo inay Ingiriisigooda horumariyaan, xirfadooda hadalka kobciyaan oo kalsooni ku hadlaan.",
    "about.words.p3": "Aan wada baranno, wada korno oo kalsooni ku wada hadalno!",
    "faq.eyebrow": "Su'aalo",
    "faq.h2": "Su'aalaha ardaydu weydiiyaan.",
    "faq.lede": "Jawaab halkan kama helin? Foomka hoose ku qor.",
    "faq.q1": "Ma u baahanahay inaan wax Ingiriisi ah hore u ogaado?",
    "faq.a1": "Maya. Casharradu eber bay ka bilaabmaan, sharraxaana dhammaanteed Afar waa, si aad markii koowaad u fahanto.",
    "faq.q2": "Casharka afkee lagu sharraxa?",
    "faq.a2": "Jumladaha iyo qoraalladu Ingiriisi waa, sharraxaana Afar. Qoraalka waa qoran yahay si aad mar kasta u akhrido.",
    "faq.q3": "Casharradu toos ma yihiin mise duuban?",
    "faq.a3": "Casharradu waa duuban, waad daawan kartaa markaad rabto. Su'aalahu kooxda ardayda ayay galaan, qorshayaasha dhaadheerna waxaa ku jira fadhiyo toos ah.",
    "faq.q4": "Sidee ku biiraa oo wax u bixiyaa?",
    "faq.a4": "Magacaaga iyo lambarkaaga foomka ku soo dir, waxaana kugula soo xiriiri doonaa Telegram si aan u dhigno isdiiwaangelinta. Lacag-bixinta waa jeebka mobil Waafi.",
    "join.eyebrow": "Ku biir",
    "join.h2": "Toddobaadkan casharka koowaad ku bilow.",
    "join.lede": "Magacaaga iyo lambarka telefoonkaaga dhaaf, waxaana kuu soo diri doonaa faahfaahinta isdiiwaangelinta iyo casharkaaga koowaad oo bilaash ah.",
    "join.tg": "Telegram",
    "join.tgSub": "Jidka ugu dhaqsiyaha badan ee jawaab",
    "join.wa": "WhatsApp",
    "join.waSub": "Toos iigu soo qor",
    "join.yt": "YouTube",
    "join.ytSub": "Casharro bilaash kanaalka",
    "join.tt": "TikTok",
    "join.ttSub": "Muuqaallo gaaban",
    "form.h3": "Codsi ku biir",
    "form.sub": "Waxaan u baahanahay magacaaga iyo xiriir. Ma jiro akoon, lacagna lagama bixiyo website-ka hadda.",
    "form.name": "Magac",
    "form.namePh": "Magac iyo aabbe",
    "form.contact": "Telefoon ama Telegram",
    "form.contactPh": "tus. +253 77 00 00 00",
    "form.level": "Heerkaaga",
    "form.lvl1": "Bilow dhamaystiran",
    "form.lvl2": "Wax yar ayaan yaqaan",
    "form.lvl3": "Ingiriisi hore ayaan u bartay",
    "form.plan": "Qorshe",
    "form.pl1": "Bille",
    "form.pl2": "Saddex bilood",
    "form.pl3": "Sannadle",
    "form.pl4": "Weli ma go'aansan",
    "form.note": "Fariin (ikhtiyaari)",
    "form.notePh": "Wax kasta oo aad weydiinayso",
    "form.submit": "Dir codsiga",
    "form.privacy": "Lambarkaaga ma wadaagno, waxna kuguma soo qorno casharrada mooyaane.",
    "form.okTitle": "Fariintaadu waa diyaar",
    "form.okBody": "Koobi fariinta oo u dir Idriss Telegram.",
    "form.copy": "Koobi fariinta",
    "form.openTg": "Fur Telegram",
    "footer.tag": "Ku hadal kalsooni",
    "footer.site": "Website",
    "footer.follow": "Raac",
    "footer.copy": "© 2026 Learn with Idriss. Xuquuqda oo dhan way dhowran tahay.",
    "footer.credit": "Sawirka London: <a href=\"https://commons.wikimedia.org/wiki/File:Big_Ben_Sunset_(10144675286).jpg\" target=\"_blank\" rel=\"noopener\">Miguel Mendez</a> · CC BY 2.0",
    "certs.eyebrow": "Shahaado",
    "certs.h2": "Shahaado taageerta.",
    "certs.lede": "Shahaadada dhammaystirka barnaamijka English for Success ee ka dhacay American Spaces Djibouti, oo ay taageerto Safaaradda Maraykanka.",
    "certs.alt": "Shahaadada dhammaystirka English for Success, American Spaces Djibouti, 2026",
    "certs.cap1": "English for Success — American Spaces Djibouti / Safaaradda Maraykanka, 2026",
    "certs.cap2": "Barnaamijka Abriil ilaa Juun 2026, waxaa saxeexay Daniel Degroff, Sarkaalka Arrimaha Dadweynaha.",
    "certs.gradAlt": "Idriss Abdallah iyo saddex saaxiib maalinta shahaadada ee American Spaces Jabuuti, isagoo shahaadadiisa qabta",
    "certs.gradCap": "Maalinta shahaadada ee American Spaces Jabuuti, Abriil–Juun 2026.",
    "certs.gradNote": "Sawir maalinta shahaadada, oo uu la joogo saaxiibbo isku fasal ah.",
    "video.eyebrow": "Casharka",
    "video.h2": "Cashar buuxa daawo ka hor inta aadan ku biirin.",
    "video.lede": "Cashar dhab ah, sida uu kanaalkiisa uga muuqdo.",
    "video.play": "Casharka daawo",
    "video.cap1": "Sida kalsooni ku hadasho",
    "video.cap2": "2:13 · cashar buuxa, sida ardaydu u arkaan",
    "gal.eyebrow": "Sawirada",
    "gal.h2": "Casharkii ugu horreeyay ilaa maalinta shahaadada.",
    "gal.lede": "Dhammaan sawirradiisa iyo fiidiyowyadiisa hal meel, si taxane ah.",
    "gal.ch.him": "Isaga",
    "gal.ch.words": "Hadalkiisa",
    "gal.ch.cert": "Shahaadada",
    "gal.ch.grad": "Maalinta shahaadada",
    "gal.c1": "Idriss Abdallah, sawir istuudiyo.",
    "gal.c2": "Bannaanka American Spaces Jabuuti.",
    "gal.c3": "Ubaxda agteeda, barnaamijka ka dib.",
    "gal.c4": "Shahaadada English for Success, American Spaces Jabuuti, 2026.",
    "gal.c5": "Maalinta shahaadada isagoo la joogo saddex saaxiib.",
    "gal.c6": "Isagoo la joogo laba saaxiib iyo shahaadahooda.",
    "gal.c7": "Hortiisa banner-ka American Corner Jabuuti.",
    "gal.c8": "Booska xafladda shahaadada, English for Success 2026.",
    "gal.prev": "Sawirka hore",
    "gal.next": "Sawirka xiga",
    "gal.clipPlay": "Fiidiyowga daawo",
    "gal.clipCap1": "Daquuqo xafladda",
    "gal.clipCap2": "13 il-biriqsi qolka xafladda.",
  };

  /* ---------- 1b. Afar (first pass, awaiting Idriss's review) ---------- */
  var AF = {
    "brand.alt": "Idriss Abdallah",
    "brand.tag": "Yaab kalsoonih",
    "a11y.skip": "Yawqen",
    "a11y.menu": "Menu",
    "nav.why": "Sabab",
    "nav.course": "Dars",
    "nav.pricing": "Mellebi",
    "nav.about": "Idriss",
    "nav.faq": "Essero",
    "nav.join": "Angaliyya",
    "hero.eyebrow": "Qafar afat Ingiliisi",
    "hero.title": "Ingiliisi af <em>kalsoonih</em> yaab.",
    "hero.sub": "Dars qusba kulli ayyaama, Qafar afat macnaha qangara qangaraah. Kulli dars: qorannaa, qangaritte, yaab qaad.",
    "hero.cta1": "Baritiyya bilaab",
    "hero.cta2": "Dars ublaas",
    "hero.meta1": "Dars qusba kulli ayyaama",
    "hero.meta2": "British Ingiliisi",
    "hero.meta3": "Qafar afat macnaha",
    "hero.cardName": "Idriss Abdallah",
    "hero.cardRole": "Ingiliisi barseena · Jabuuti",
    "creds.1.t": "Tanta Jaamiqata shahaada",
    "creds.1.s": "Misra jaamiqatat baritiyya",
    "creds.2.t": "British Ingiliisi",
    "creds.2.s": "Yaab kee wirs",
    "creds.3.t": "Qafar afat macnaha",
    "creds.3.s": "Qimbo darsak",
    "why.eyebrow": "Sabab darsat",
    "why.h2": "Atu ceddaah barit.",
    "why.lede": "Baadih darsitte Ingiliisi afat Ingiliisi macnaha. Tah Qafar afat macnaha, qimbo maxcok.",
    "why.c1.t": "Qafar afat macnaha",
    "why.c1.p": "Kulli Ingiliisi maxco Qafar afat macnaha, atu macnaha ceddaah, qellih kate waytam.",
    "why.c2.t": "Idriss isih codat",
    "why.c2.p": "Idriss kulli dars yaktube, isih codat, bilow marah. Makaan cod mannu.",
    "why.c3.t": "British Ingiliisi",
    "why.c3.p": "Yaab kee wirs British Ingiliisi, iskool kee jaamiqatat baritiyya.",
    "course.eyebrow": "Darsitte sidee",
    "course.h2": "Darsitte sidee.",
    "course.lede": "Dars qusba kulli ayyaama, kee ferey qaad kulli darsat, qangaritte ku qellih taamit.",
    "course.s1.t": "Dars ublaas",
    "course.s1.p": "Diiwaansan uxxih: Idriss maxco Qafar afat macnaha, kee atu istixdam.",
    "course.s2.t": "Qorannaa kaws",
    "course.s2.p": "Dars dhan qorantah, kulli wakti kawsit, ayti yaabteh kawsit.",
    "course.s3.t": "Qangaritte barit",
    "course.s3.p": "Dars qangaritte kee macnaha Qafar afat, kee yaab qaad.",
    "course.s4.t": "Buttat essero",
    "course.s4.p": "Ku esseritte barteena butta Telegram, Idriss gacsat.",
    "course.card.tag": "Kulli darsat",
    "course.card.1": "Diiwaansan Qafar afat macnaha",
    "course.card.2": "Dars qorannaa",
    "course.card.3": "Qangaritte",
    "course.card.4": "Yaab qaad",
    "course.card.5": "Barteena butta Telegram",
    "course.card.link": "Dars sidee ublaas",
    "lesson.eyebrow": "Dars nummah",
    "lesson.h2": "Dars taamah tan.",
    "lesson.lede": "Inki maxco, kee dhan: yaab, Qafar afat macnaha, qangaritte qusba.",
    "lesson.video": "Video bakki - qimbo dars tah",
    "lesson.cap": "Dars Learn with Idriss channelkak",
    "lesson.card.tag": "Dars · bilow",
    "lesson.card.ar": "Maxco sahlih essero: yaab mar wadir.",
    "lesson.card.label1": "Qafar afat",
    "lesson.card.afar": "Qafar afat macnaha tah",
    "lesson.card.note": "Diiwaansan: yaab, Qafar afat macnaha, inki maxco uxxih ta ayroh.",
    "pricing.eyebrow": "Mellebi",
    "pricing.h2": "Mellebi ku xaqah tan dooro.",
    "pricing.lede": "Kulli mellebi inki darsitte ayyaama. Badi: wakti.",
    "plan.m.name": "Alsa",
    "plan.m.amount": "2,000",
    "plan.m.period": "kulli alsa",
    "plan.m.f1": "Kulli darsitte ayyaama",
    "plan.m.f2": "Qorannaa kee qangaritte",
    "plan.m.f3": "Barteena butta",
    "plan.q.badge": "Dadaan doorimte",
    "plan.q.name": "Sidoc alsa",
    "plan.q.amount": "5,500",
    "plan.q.period": "kulli sidoc alsa",
    "plan.q.save": "500 dhimis",
    "plan.q.f1": "Kulli alsak mellebi",
    "plan.q.f2": "Buttat kataysa",
    "plan.q.f3": "Waariyya dars kulli sidoc alsa",
    "plan.y.name": "Sanata",
    "plan.y.amount": "20,000",
    "plan.y.period": "kulli sanata",
    "plan.y.save": "4,000 dhimis",
    "plan.y.f1": "Kulli sidoc alsak mellebi",
    "plan.y.f2": "Waariya dars kulli alsa",
    "plan.y.f3": "Esseroh qimbo",
    "plan.cur": "Fdj",
    "plan.cta": "Mekla",
    "pay.tag": "Mekla",
    "pay.lead": "Ku walletkak mekla, screenshot Telegram ruub.",
    "pay.copy": "Nambara koobi",
    "pay.step1": "Mellebi nambaraah Waafi, CAC Pay ya D-Money ruub.",
    "pay.step2": "Screenshot Idriss Telegram ruub (@Idachadj).",
    "pay.step3": "Usuk ku barteena buttat angaliyya, ku qimbo dars bilaab.",
    "pay.contact": "Mekla essero dhan Idriss Telegram (@Idachadj). Nambara 77541350 meklah ruubih bisoh.",
    "pay.note": "Websiteh addal mekla mannu, mekla xaagu mannu.",
    "pricing.f1": "Mekla mobile wallet",
    "pricing.f2": "Mellebi Fdj",
    "pricing.f3": "Mellebi kulli wakti badilis",
    "about.eyebrow": "Idriss",
    "about.h2": "Barseena Jabuutik, ku afat.",
    "about.p1": "Idriss Abdallah Ingiliisi barseena Jabuutik, Qafar af isih af qimbo. Tanta Jaamiqatat barsite, Ingiliisi Qafar afat cedda marah macnaha.",
    "about.p2": "Isih channel Learn with Idriss, kulli ayyaama dars qusba, qorannaa isih yaktube, barteena diiwaansan wadir kawsitah.",
    "about.f1": "Qafar af isih af qimbo",
    "about.f2": "Tanta Jaamiqata",
    "about.f3": "British Ingiliisi",
    "about.cap": "Idriss Abdallah · Learn with Idriss banayti",
    "about.words.label": "Isih qangarat",
    "about.words.p1": "Assalaamu qaleykum, anu Idriss! Anu baritiyya, afitte kee yaab kicih. Anu amaniyya: Ingiliisi baritiyya naxwaha kee qangaritte kate waytam mannu; kalsooni, mabla yaab, kee furso qusba.",
    "about.words.p2": "Learn with Idriss addal, yi goal: Ingiliisi baritiyya sahli, taamah, kee kulli marah farci. Anu barteena cato: Ingiliisi kee yaab.",
    "about.words.p3": "Nanu ittalih baritno, naba, yaab kalsoonih!",
    "faq.eyebrow": "Essero",
    "faq.h2": "Barteena esseritte.",
    "faq.lede": "Gacsa mannu? Foom xaquk kutub.",
    "faq.q1": "Ingiliisi hore baritiyya faxxam?",
    "faq.a1": "Mali. Darsitte eberak bilaab, macnaha dhan Qafar afat, atu qimbo wakti ceddaah.",
    "faq.q2": "Dars afkee macnaha?",
    "faq.a2": "Maxco kee qorannaa Ingiliisi afat, macnaha Qafar afat. Qorannaa qorantah, kulli wakti kawsit.",
    "faq.q3": "Darsitte waariyya ya diiwaansan?",
    "faq.a3": "Darsitte diiwaansan, kulli wakti ublaasit. Esseritte barteena buttat, mellebi nabah waariyya dars.",
    "faq.q4": "Sidee angaliyya kee mekla?",
    "faq.a4": "Magac kee nambara foomat ruub, nanu Telegram koo xiriir. Mekla Waafi wallet.",
    "join.eyebrow": "Angaliyya",
    "join.h2": "Ta ayroh qimbo darsak bilow.",
    "join.lede": "Magac kee telefon nambara xaag, nanu mellebi xaagu kee ku qimbo dars foyyah ruub.",
    "join.tg": "Telegram",
    "join.tgSub": "Gacsa sahlih",
    "join.wa": "WhatsApp",
    "join.waSub": "Toosih ruub",
    "join.yt": "YouTube",
    "join.ytSub": "Dars foyyah channel",
    "join.tt": "TikTok",
    "join.ttSub": "Diiwaansan uxxih",
    "form.h3": "Angaliyya essero",
    "form.sub": "Magac kee xiriir bisoh. Akoon mannu, mekla websiteh mannu.",
    "form.name": "Magac",
    "form.namePh": "Magac kee abba magac",
    "form.contact": "Telefon ya Telegram",
    "form.contactPh": "maxco +253 77 00 00 00",
    "form.level": "Ku caddo",
    "form.lvl1": "Bilow dhan",
    "form.lvl2": "Qangaritte uxxih aaxigeh",
    "form.lvl3": "Ingiliisi hore bariteh",
    "form.plan": "Mellebi",
    "form.pl1": "Alsa",
    "form.pl2": "Sidoc alsa",
    "form.pl3": "Sanata",
    "form.pl4": "Weli ma goostan",
    "form.note": "Xaagu (ikhtiyaari)",
    "form.notePh": "Dhan essero faxxa",
    "form.submit": "Essero ruub",
    "form.privacy": "Ku nambara ma ruubno, darsak sa waytam koo ma ruubno.",
    "form.okTitle": "Xaagu diyaar",
    "form.okBody": "Xaagu koobi, Idriss Telegram ruub.",
    "form.copy": "Xaagu koobi",
    "form.openTg": "Telegram ban",
    "footer.tag": "Yaab kalsoonih",
    "footer.site": "Website",
    "footer.follow": "Katay",
    "footer.copy": "© 2026 Learn with Idriss. Dhan xuquuq dhowran.",
    "footer.credit": "London sawir: <a href=\"https://commons.wikimedia.org/wiki/File:Big_Ben_Sunset_(10144675286).jpg\" target=\"_blank\" rel=\"noopener\">Miguel Mendez</a> · CC BY 2.0",
    "certs.eyebrow": "Shahaada",
    "certs.h2": "Shahaada nummah.",
    "certs.lede": "English for Success program shahaada, American Spaces Jabuuti, U.S. Embassy cato.",
    "certs.alt": "Shahaada, English for Success, American Spaces Jabuuti, 2026",
    "certs.cap1": "English for Success — American Spaces Jabuuti / U.S. Embassy, 2026",
    "certs.cap2": "April 2026 - June 2026, Daniel Degroff kutbe.",
    "certs.gradAlt": "Idriss Abdallah kee sidoc kataysa, shahaadá ayró, American Spaces Jabuuti, isih shahaadá qabah",
    "certs.gradCap": "Shahaadá ayró, American Spaces Jabuuti, Abriil–Juun 2026.",
    "certs.gradNote": "Shahaadá ayró tawqé, isih baritteh kataysa luk.",
    "video.eyebrow": "Korsa",
    "video.h2": "Korsa inkih wagita.",
    "video.lede": "Korsa nummah, isih kaanaalil elle taniih inna.",
    "video.play": "Korsa wagita",
    "video.cap1": "How to Speak with Confidence",
    "video.cap2": "2:13 · korsa inkih, barteytitte elle ableenih inna",
    "gal.eyebrow": "Tawqé",
    "gal.h2": "Korsa ableh ilaa shahaadá ayró.",
    "gal.lede": "Isih tawqé kee fiidiyow inkih, batteh.",
    "gal.ch.him": "Usuk",
    "gal.ch.words": "Isih yaabá",
    "gal.ch.cert": "Shahaadá",
    "gal.ch.grad": "Shahaadá ayró",
    "gal.c1": "Idriss Abdallah, istuudiyo tawqé.",
    "gal.c2": "American Spaces Jabuuti girá.",
    "gal.c3": "Ubaaxa fanal, barnaamijik lakal.",
    "gal.c4": "English for Success shahaadá, American Spaces Jabuuti, 2026.",
    "gal.c5": "Shahaadá ayró, sidoc kataysa luk.",
    "gal.c6": "Namma kataysa kee isih shahaadá luk.",
    "gal.c7": "American Corner Jabuuti bannerih foocal.",
    "gal.c8": "Shahaadá xaflad boos, English for Success 2026.",
    "gal.prev": "Tawqé duma",
    "gal.next": "Tawqé lakal",
    "gal.clipPlay": "Fiidiyow wagita",
    "gal.clipCap1": "Xaflad daqaar",
    "gal.clipCap2": "13 ilbiriqsi xaflad qolak.",
  };

  /* ---------- 2. language switching ---------- */
  var STORE = 'lwid-lang';
  var LANGS = ['ar', 'en', 'fr', 'af', 'so'];
  var DICTS = { ar: null, en: EN, fr: FR, af: AF, so: SO };
  var COPIED = { ar: 'تم النسخ', en: 'Copied', fr: 'Copié', af: 'Koobi', so: 'La koobiyay' };
  var nodes = [];
  var htmlNodes = [];

  function collect() {
    nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]')).map(function (el) {
      return { el: el, key: el.getAttribute('data-i18n'), ar: el.textContent };
    });
    htmlNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n-html]')).map(function (el) {
      return { el: el, key: el.getAttribute('data-i18n-html'), ar: el.innerHTML };
    });
    Array.prototype.slice.call(document.querySelectorAll('[data-i18n-attr]')).forEach(function (el) {
      var parts = el.getAttribute('data-i18n-attr').split(':');
      el.__i18nAttr = { attr: parts[0], key: parts[1], ar: el.getAttribute(parts[0]) };
    });
  }

  /* ---------- 2b. per-language page metadata (title, description, share tags) ---------- */
  var BASE_URL = 'https://idriso25.github.io/learn-with-idriss/';
  var SEO = {
    ar: {
      title: 'Learn with Idriss — تعلّم الإنجليزية بشرح بالعفرية',
      desc: 'دروس إنجليزية أسبوعية للناطقين بالعفرية: شرح بالعفرية، نص كل درس مكتوبًا، قائمة مفردات، وتدريب على النطق. مع إدريس عبدالله، خرّيج جامعة طنطا.',
      locale: 'ar_DJ'
    },
    en: {
      title: 'Learn with Idriss — English lessons explained in Afar',
      desc: 'Weekly English lessons for Afar speakers: every lesson explained in Afar, with the written script, a vocabulary list and pronunciation practice. With Idriss Abdallah, graduate of Tanta University.',
      locale: 'en_US'
    },
    fr: {
      title: 'Learn with Idriss — cours d’anglais expliqués en afar',
      desc: 'Des leçons d’anglais hebdomadaires pour les locuteurs de l’afar : chaque leçon expliquée en afar, avec le texte écrit, une liste de vocabulaire et des exercices de prononciation. Avec Idriss Abdallah, diplômé de l’université de Tanta.',
      locale: 'fr_FR'
    },
    af: {
      title: 'Learn with Idriss — Ingiliisi Qafar afat macnaha',
      desc: 'Kulli toddobaad dars qusba: Ingiliisi Qafar afat macnaha qangara qangaraah, qorannaa, qangaritte kee yaab qaad. Idriss Abdallah, Tanta Jaamiqatat barsite.',
      locale: 'aa_DJ'
    },
    so: {
      title: 'Learn with Idriss — Ingiriisi Afar lagu sharraxay',
      desc: 'Casharro Ingiriisi toddobaadle oo dadka Afarta ku hadla loogu talagalay: cashar kastaa Afar lagu sharraxay, oo la socda qoraal, liis erayada iyo tababar dhawaaqa. Idriss Abdallah, Jaamacadda Tanta.',
      locale: 'so_SO'
    }
  };

  function setMeta(selector, value) {
    var el = document.head.querySelector(selector);
    if (el) el.setAttribute('content', value);
  }

  function applySeo(lang) {
    var s = SEO[lang] || SEO.ar;
    var url = lang === 'ar' ? BASE_URL : BASE_URL + '?lang=' + lang;
    document.title = s.title;
    setMeta('meta[name="description"]', s.desc);
    setMeta('meta[property="og:title"]', s.title);
    setMeta('meta[property="og:description"]', s.desc);
    setMeta('meta[property="og:url"]', url);
    setMeta('meta[property="og:locale"]', s.locale);
    setMeta('meta[name="twitter:title"]', s.title);
    setMeta('meta[name="twitter:description"]', s.desc);
    var canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', url);
  }

  function applyLang(lang) {
    if (!DICTS[lang]) lang = 'ar';
    var dict = DICTS[lang];
    var key = function (k) { return (dict && dict[k] != null) ? dict[k] : null; };
    document.documentElement.lang = lang === 'af' ? 'aa' : lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    nodes.forEach(function (n) {
      var value = key(n.key);
      n.el.textContent = value != null ? value : n.ar;
    });
    htmlNodes.forEach(function (n) {
      var value = key(n.key);
      n.el.innerHTML = value != null ? value : n.ar;
    });
    Array.prototype.slice.call(document.querySelectorAll('[data-i18n-attr]')).forEach(function (el) {
      var m = el.__i18nAttr;
      if (!m) return;
      var value = key(m.key);
      if (m.ar == null && value == null) return;
      el.setAttribute(m.attr, value != null ? value : m.ar);
    });
    Array.prototype.slice.call(document.querySelectorAll('.lang-toggle button')).forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    var noteAf = document.getElementById('langNoteAf');
    var noteSo = document.getElementById('langNoteSo');
    if (noteAf) noteAf.hidden = lang !== 'af';
    if (noteSo) noteSo.hidden = lang !== 'so';
    document.body.classList.toggle('has-lang-note', lang === 'af' || lang === 'so');
    applySeo(lang);
    try { localStorage.setItem(STORE, lang); } catch (e) {}
  }

  /* ---------- 3. header, nav, reveals ---------- */
  function initChrome() {
    var header = document.getElementById('siteHeader');
    var toggle = document.querySelector('.nav-toggle');
    var mobile = document.getElementById('mobileNav');

    function onScroll() {
      if (window.scrollY > 12) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (toggle && mobile) {
      toggle.addEventListener('click', function () {
        var open = mobile.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
      });
      mobile.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') {
          mobile.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    }

    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
    }
  }

  /* ---------- 4. join form ---------- */
  var MSG = {
    ar: {
      title: 'طلب انضمام — Learn with Idriss',
      name: 'الاسم',
      contact: 'التواصل',
      level: 'المستوى',
      plan: 'الخطة',
      note: 'ملاحظة',
      levels: { beginner: 'مبتدئ تمامًا', some: 'أعرف كلمات قليلة', studied: 'أدرس الإنجليزية منذ فترة' },
      plans: { monthly: 'شهري', quarter: 'ثلاثة أشهر', yearly: 'سنوي', unsure: 'لم أقرّر بعد' }
    },
    en: {
      title: 'Join request - Learn with Idriss',
      name: 'Name',
      contact: 'Contact',
      level: 'Level',
      plan: 'Plan',
      note: 'Note',
      levels: { beginner: 'Complete beginner', some: 'I know a few words', studied: 'I have studied English before' },
      plans: { monthly: 'Monthly', quarter: 'Three months', yearly: 'Yearly', unsure: 'Not decided yet' }
    },
    fr: {
      title: 'Demande d’inscription - Learn with Idriss',
      name: 'Nom',
      contact: 'Contact',
      level: 'Niveau',
      plan: 'Formule',
      note: 'Message',
      levels: { beginner: 'Grand débutant', some: 'Je connais quelques mots', studied: 'J’ai déjà étudié l’anglais' },
      plans: { monthly: 'Mensuel', quarter: 'Trois mois', yearly: 'Annuel', unsure: 'Pas encore décidé' }
    },
    af: {
      title: 'Angaliyya essero - Learn with Idriss',
      name: 'Magac',
      contact: 'Xiriir',
      level: 'Caddo',
      plan: 'Mellebi',
      note: 'Xaagu',
      levels: { beginner: 'Bilow dhan', some: 'Qangaritte uxxih aaxigeh', studied: 'Ingiliisi hore bariteh' },
      plans: { monthly: 'Alsa', quarter: 'Sidoc alsa', yearly: 'Sanata', unsure: 'Weli ma goostan' }
    },
    so: {
      title: 'Codsi ku biir - Learn with Idriss',
      name: 'Magac',
      contact: 'Xiriir',
      level: 'Heer',
      plan: 'Qorshe',
      note: 'Fariin',
      levels: { beginner: 'Bilow dhamaystiran', some: 'Wax yar ayaan yaqaan', studied: 'Ingiriisi hore ayaan u bartay' },
      plans: { monthly: 'Bille', quarter: 'Saddex bilood', yearly: 'Sannadle', unsure: "Weli ma go'aansan" }
    }
  };

  function currentLang() {
    var lang = document.documentElement.lang;
    return DICTS[lang] || lang === 'ar' ? lang : 'ar';
  }

  function initForm() {
    var form = document.getElementById('joinForm');
    if (!form) return;
    var success = document.getElementById('formSuccess');
    var preview = document.getElementById('formPreview');
    var copyBtn = document.getElementById('copyBtn');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var name = f['name'].value.trim();
      var contact = f['contact'].value.trim();
      var ok = true;
      [['name', name], ['contact', contact]].forEach(function (pair) {
        var field = f[pair[0]].closest('.field');
        if (!pair[1]) { field.classList.add('is-invalid'); ok = false; }
        else field.classList.remove('is-invalid');
      });
      if (!ok) {
        var firstBad = form.querySelector('.is-invalid input, .is-invalid textarea');
        if (firstBad) firstBad.focus();
        return;
      }

      var lang = currentLang();
      var m = MSG[lang];
      var lines = [
        m.title,
        '',
        m.name + ': ' + name,
        m.contact + ': ' + contact,
        m.level + ': ' + (m.levels[f['level'].value] || f['level'].value),
        m.plan + ': ' + (m.plans[f['plan'].value] || f['plan'].value)
      ];
      if (f['note'].value.trim()) lines.push(m.note + ': ' + f['note'].value.trim());

      preview.textContent = lines.join('\n');
      var tgBtn = document.getElementById('tgBtn');
      if (tgBtn) tgBtn.href = 'https://t.me/Idachadj?text=' + encodeURIComponent(lines.join('\n'));
      success.classList.add('is-open');
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = preview.textContent || '';
        var done = function () {
          var old = copyBtn.textContent;
          copyBtn.textContent = COPIED[currentLang()] || COPIED.ar;
          setTimeout(function () { copyBtn.textContent = old; }, 2000);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () {});
        } else {
          var ta = document.createElement('textarea');
          ta.value = text; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); done(); } catch (err) {}
          document.body.removeChild(ta);
        }
      });
    }
  }

  function initPayCopy() {
    var btn = document.getElementById('copyPay');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var num = '77541350';
      var done = function () {
        var old = btn.textContent;
        btn.textContent = COPIED[currentLang()] || COPIED.ar;
        setTimeout(function () { btn.textContent = old; }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(num).then(done, function () {});
      } else {
        var ta = document.createElement('textarea');
        ta.value = num; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (err) {}
        document.body.removeChild(ta);
      }
    });
  }

  /* ---------- gallery ---------- */
  function initGallery() {
    var root = document.getElementById('galleryRoot');
    var stage = document.getElementById('gStage');
    var dotsWrap = document.getElementById('gDots');
    if (!root || !stage) return;
    var slides = Array.prototype.slice.call(stage.querySelectorAll('.g-slide'));
    if (!slides.length) return;
    var index = 0;
    var dots = [];

    function load(slide) {
      var img = slide.querySelector('img[data-src]');
      if (!img) return;
      img.src = img.getAttribute('data-src');
      img.removeAttribute('data-src');
    }

    function show(i, focusDot) {
      index = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-active', k === index); });
      dots.forEach(function (d, k) { d.classList.toggle('is-active', k === index); d.setAttribute('aria-selected', String(k === index)); });
      load(slides[index]);
      load(slides[(index + 1) % slides.length]);
    }

    if (dotsWrap) {
      slides.forEach(function (s, k) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'g-dot' + (k === 0 ? ' is-active' : '');
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-selected', String(k === 0));
        b.setAttribute('aria-label', String(k + 1));
        b.addEventListener('click', function () { show(k); });
        dotsWrap.appendChild(b);
        dots.push(b);
      });
    }

    var prev = stage.querySelector('.g-arrow--prev');
    var next = stage.querySelector('.g-arrow--next');
    if (prev) prev.addEventListener('click', function () { show(index - 1); });
    if (next) next.addEventListener('click', function () { show(index + 1); });

    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { show(index - 1); }
      else if (e.key === 'ArrowRight') { show(index + 1); }
    });

    var startX = null;
    stage.addEventListener('touchstart', function (e) {
      if (e.touches.length === 1) startX = e.touches[0].clientX;
    }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 45) show(dx > 0 ? index - 1 : index + 1);
    });

    load(slides[0]);
    load(slides[1]);
  }

  function initPlayOverlay(videoId, btnId) {
    var video = document.getElementById(videoId);
    var btn = document.getElementById(btnId);
    if (!video || !btn) return;
    btn.addEventListener('click', function () {
      btn.hidden = true;
      var p = video.play();
      if (p && p.catch) p.catch(function () { btn.hidden = false; });
    });
    video.addEventListener('play', function () { btn.hidden = true; });
    video.addEventListener('ended', function () { btn.hidden = false; });
  }

  /* ---------- lesson video ---------- */
  function initLessonVideo() {
    var video = document.getElementById('lessonVideo');
    var btn = document.getElementById('lessonPlay');
    if (!video || !btn) return;
    btn.addEventListener('click', function () {
      btn.hidden = true;
      var p = video.play();
      if (p && p.catch) p.catch(function () { btn.hidden = false; });
    });
    video.addEventListener('play', function () { btn.hidden = true; });
    video.addEventListener('ended', function () { btn.hidden = false; });
  }

  /* ---------- boot ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    collect();
    initChrome();
    initForm();
    initPayCopy();
    initLessonVideo();
    initGallery();
    initPlayOverlay('ceremonyVideo', 'ceremonyPlay');

    Array.prototype.slice.call(document.querySelectorAll('.lang-toggle button')).forEach(function (btn) {
      btn.addEventListener('click', function () { applyLang(btn.getAttribute('data-lang')); });
    });

    var saved = 'ar';
    try { saved = localStorage.getItem(STORE) || 'ar'; } catch (e) {}
    var query = new URLSearchParams(location.search).get('lang');
    applyLang(LANGS.indexOf(query) >= 0 ? query : (LANGS.indexOf(saved) >= 0 ? saved : 'ar'));
  });
})();
