/* forms.DrDevir.com — questionnaire app. Questionnaire wording copied verbatim from the sources; texts approved by Dr. Devir. */
(function(){
const T={
 phqIntro:['ד״ר אורי דביר ביקש שתמלא/י שאלון קצר על ההרגשה שלך בשבועיים האחרונים. המילוי לוקח כ-2 דקות.','אין תשובות נכונות או לא נכונות.'],
 gadIntro:['ד״ר אורי דביר ביקש שתמלא/י שאלון קצר על ההרגשה שלך בשבועיים האחרונים. המילוי לוקח כ-2 דקות.','אין תשובות נכונות או לא נכונות.'],
 male:'השאלון מנוסח בלשון זכר מטעמי נוחות בלבד, ומיועד לנשים ולגברים כאחד.',
 lock:'בסוף המילוי התשובות יישלחו לד״ר דביר בוואטסאפ או במייל. שום דבר לא נשמר באתר.',
 consent:'קראתי את ',
 cerr:'יש לאשר כדי להתחיל',
 sosT:'חשוב לנו לומר לך',sosP:'ייתכן שיעברו כמה ימים עד שד״ר דביר יקרא את התשובות. אם יש לך מחשבות לפגוע בעצמך, אפשר לדבר עם מישהו עכשיו:',
 eran:'ער״ן — עזרה ראשונה נפשית, כל שעות היממה',mda:'בסכנה מיידית — מד״א',
 sendT:'סיימת. נשאר רק לשלוח',sendP:'הלחיצה תפתח את הוואטסאפ שלך עם הודעה מוכנה למרפאה. צריך ללחוץ שם "שלח".',
 doneT:'תודה!',doneP1:'התשובות נשלחו לד״ר דביר. ייתכן שיעברו כמה ימים עד שיקרא אותן.',doneP2:'לא לחצת "שלח" בוואטסאפ? אפשר לחזור ולשלוח שוב.'
};
const Q={
 epds:{title:'שאלון לנשים הרות ולאחר לידה',short:'שאלון אדינבורו',max:30,sos:9,
  intro:['במסגרת הטיפול וההדרכה במרפאה מומלץ לנשים למלא שאלון המתייחס לתופעות הרגשיות הקשורות לשינויים החלים בהיריון ולאחר הלידה.','תוצאות השאלון יסייעו לנו, צוות הבריאות, לסייע ולתמוך בך במהלך תקופה זו.','על המידע חלה סודיות רפואית, כמו על כל הרישומים הרפואיים האחרים.','לשאלון אין תשובות נכונות או לא נכונות, חשוב שתסמני את התשובה המתארת בצורה הטובה ביותר את רגשותייך בשבוע האחרון!','חשוב שתעני על כל השאלות!'],
  stem:'',
  items:[
   ['במשך השבוע האחרון, הייתי מסוגלת לצחוק ולראות את הצד המצחיק של דברים',[['כפי שיכולתי תמיד',0],['פחות מתמיד',1],['הרבה פחות מתמיד',2],['בכלל לא',3]]],
   ['במשך השבוע האחרון, ציפיתי בהנאה לדברים שיקרו',[['כפי שיכולתי תמיד',0],['פחות משהייתי רגילה',1],['הרבה פחות משהייתי רגילה',2],['כמעט בכלל לא',3]]],
   ['במשך השבוע האחרון, האשמתי את עצמי שלא לצורך, כאשר הדברים לא הסתדרו',[['כן, רוב הזמן',3],['כן, חלק מהזמן',2],['לעיתים רחוקות',1],['אף פעם',0]]],
   ['במשך השבוע האחרון, הרגשתי חרדה או דאגה ללא כל סיבה',[['בכלל לא',0],['לעתים רחוקות',1],['כן, לפעמים',2],['כן, לעתים קרובות מאוד',3]]],
   ['במשך השבוע האחרון, הרגשתי מפוחדת או מבוהלת ללא כל סיבה מוצדקת',[['כן, לעתים קרובות',3],['כן, לפעמים',2],['לעתים רחוקות',1],['בכלל לא',0]]],
   ['במשך השבוע האחרון, הרגשתי שהדברים קשים לי מדי',[['כן, לרוב לא יכולתי להתמודד בכלל',3],['כן, לפעמים לא יכולתי להתמודד כפי שאני רגילה',2],['לא, בדרך כלל התמודדתי (הסתדרתי) די טוב',1],['לא, אני מתמודדת כמו תמיד',0]]],
   ['במשך השבוע האחרון, הרגשתי כה אומללה, שהיה לי קשה לישון',[['כן, בדרך כלל',3],['כן, לפעמים',2],['לעתים רחוקות',1],['בכלל לא',0]]],
   ['במשך השבוע האחרון, הרגשתי עצובה או אומללה (מצוברחת)',[['כן, רוב הזמן',3],['כן, לעיתים קרובות',2],['לעיתים רחוקות',1],['בכלל לא',0]]],
   ['במשך השבוע האחרון, הרגשתי כה אומללה, שבכיתי',[['רוב הזמן',3],['לעתים קרובות',2],['רק מדי פעם',1],['בכלל לא',0]]],
   ['במשך השבוע האחרון, המחשבה לפגוע בעצמי עלתה בראשי',[['כן, לעתים קרובות',3],['לפעמים',2],['כמעט לא',1],['בכלל לא',0]]]
  ],comments:'מקום להערות על-ידי האישה:'},
 phq9:{title:'שאלון בריאות המטופל 9 - (PHQ-9)',short:'שאלון PHQ-9',max:27,sos:8,intro:T.phqIntro,male:1,
  stem:'במהלך השבועיים האחרונים, באיזו תדירות היית מוטרד מכל אחת מן הבעיות הבאות? בחר את תשובתך',
  opts:[['כלל לא',0],['מספר ימים',1],['ביותר ממחצית מן הימים',2],['כמעט כל יום',3]],
  items:['עניין או הנאה מועטים מעשיית דברים','תחושת דכדוך, דיכאון, או חוסר תקווה','קשיים בהירדמות או בשינה רציפה, או עודף שינה','תחושה של עייפות או אנרגיה מועטה','תיאבון מועט או אכילת יתר','מרגיש רע לגבי עצמך- מרגיש שאתה כישלון או שאכזבת את עצמך או את משפחתך','קושי להתרכז בדברים, כמו קריאה בעיתון או צפייה בטלוויזיה','היית מדבר או נע באיטיות עד כי שאחרים הבחינו בכך? או להיפך- היית חסר שקט ומנוחה כך שהיית צריך להסתובב יותר מהרגיל','מחשבות שהיה עדיף לו היית מת או מחשבות על פגיעה בעצמך בדרך כלשהי'],
  extra:['אם סימנת בעיות כלשהן, עד כמה בעיות אלה הקשו עליך לבצע את עבודתך, לטפל בדברים בבית, או להסתדר עם אנשים אחרים?',['לא הקשו כלל','הקשו במידה מה','הקשו מאוד','הקשו באופן קיצוני']]},
 gad7:{title:'שאלון חרדה (GAD-7)',short:'שאלון GAD-7',max:21,sos:-1,intro:T.gadIntro,male:1,
  stem:'במהלך 14 הימים האחרונים, באיזו תדירות היית מוטרד מהבעיות הבאות? בחר את תשובתך',
  opts:[['כלל לא',0],['כמה ימים',1],['יותר ממחצית הימים',2],['כמעט כל יום',3]],
  items:['הרגשתי עצבני, חרד או מתוח מאוד','לא הייתי מסוגל להפסיק לדאוג או לשלוט בדאגה','הייתי מודאג יותר מידי בנוגע לדברים שונים','התקשיתי להירגע','הייתי כל כך חסר מנוחה שהיה לי קשה לשבת מבלי לנוע','הייתי מתעצבן או מתרגז בקלות','פחדתי כאילו משהו נורא עלול לקרות']},
 gds15:{title:'שאלון להערכת דכאון בגיל המבוגר',short:'שאלון GDS-15',max:15,sos:-1,
  intro:['ד״ר אורי דביר ביקש שתמלא/י שאלון קצר. המילוי לוקח כ-2 דקות.','לכל שאלה תשובה אחת אפשרית. בחר את התשובה המתארת באופן המדויק יותר את מצבך במהלך השבוע האחרון.'],
  male:'(השאלון נכתב בלשון זכר אך מתייחס לשני המינים).',
  stem:'',
  /* Zalsman Hebrew version (Geha 1997), verbatim; 'כן' always first (approved); 1 point = the depressive answer */
  items:[
   ['האם אתה מרוצה באופן בסיסי מחייך?',[['כן',0],['לא',1]]],
   ['האם זנחת רבות מפעילויותיך ותחומי העניין שלך?',[['כן',1],['לא',0]]],
   ['האם אתה חש שחייך ריקניים?',[['כן',1],['לא',0]]],
   ['האם אתה משתעמם לעיתים קרובות?',[['כן',1],['לא',0]]],
   ['האם אתה במצב רוח טוב רוב הזמן?',[['כן',0],['לא',1]]],
   ['האם אתה פוחד שמשהו רע עומד לקרות לך?',[['כן',1],['לא',0]]],
   ['האם אתה חש מאושר רוב הזמן?',[['כן',0],['לא',1]]],
   ['האם אתה חש לעיתים קרובות חסר אונים?',[['כן',1],['לא',0]]],
   ['האם אתה מעדיף להשאר בבית על פני יציאה החוצה ועשיית דברים חדשים?',[['כן',1],['לא',0]]],
   ['האם אתה חש שיש לך בעיות בזכרון יותר מאחרים?',[['כן',1],['לא',0]]],
   ['האם אתה חושב שזה נפלא להיות חי כעת?',[['כן',0],['לא',1]]],
   ['האם אתה חש די חסר ערך במצבך הנוכחי?',[['כן',1],['לא',0]]],
   ['האם אתה חש מלא באנרגיה?',[['כן',0],['לא',1]]],
   ['האם אתה חש שמצבך חסר תקווה?',[['כן',1],['לא',0]]],
   ['האם אתה חש שרוב האנשים טובים ממך?',[['כן',1],['לא',0]]]
  ]},
 ftnd:{title:'עד כמה אתם מכורים לעישון',short:'שאלון פגרסטרום',max:10,sos:-1,
  intro:['ד״ר אורי דביר ביקש שתמלא/י שאלון קצר. המילוי לוקח כדקה.', 'התמכרות לעישון לרוב מורכבת מהתמכרות גופנית לניקוטין והתמכרות התנהגותית-פסיכולוגית.', 'שאלון זה מבוסס על מדד פגרסטרום, מדד המחשב את מידת ההתמכרות לניקוטין במטרה לסייע בבחירת השיטה המועדפת לגמילה. בחירת שיטת גמילה שתתאים לרמת ההתמכרות שלכם תסייע להגדיל את סיכויי ההצלחה של תהליך הגמילה.'],male:1,
  stem:'',
  /* Ministry of Health (me.health.gov.il, 2025), male wording, verbatim incl. scoring (Dr. Devir's decision) */
  items:[
   ['כמה סיגריות אתה מעשן ביום?', [['עד 20 סיגריות', 1], ['בין 21 ל-40 סיגריות', 2], ['מעל 40 סיגריות', 3]]],
   ['כמה זמן עובר מרגע שאתה מקיץ בבוקר ועד לסיגריה הראשונה שאתה מעשן?', [['5 דקות', 3], ['6 – 30 דקות', 2], ['31 – 60 דקות', 1], ['יותר מ-60 דקות', 0]]],
   ['על איזו סיגריה הכי קשה לך לוותר?', [['על הסיגריה הראשונה בבוקר', 1], ['על כל סיגריה אחרת', 0]]],
   ['האם קשה לך להימנע מעישון במקומות שבהם העישון אסור?', [['כן', 1], ['לא', 0]]],
   ['האם אתה מעשן יותר בבוקר מאשר בשאר שעות היום?', [['כן', 1], ['לא', 0]]],
   ['האם אתה מעשן גם כשאתה חולה וחייב להישאר במיטה?', [['כן', 1], ['לא', 0]]]
  ]},
 cat:{title:'מה מצב ה-COPD (מחלת הריאות החסימתית הכרונית) שלך?',short:'שאלון CAT',max:40,sos:-1,page:1,
  intro:['ד״ר אורי דביר ביקש שתמלא/י שאלון קצר. המילוי לוקח כ-2 דקות.'],
  /* GSK Hebrew CAT (catestonline.org), verbatim. Clinical-practice terms: all 8 items together on one page, in order,
     no other logo/branding on the page, GSK trade mark + copyright notice kept (see Clinic docs/questionnaires/plan.md) */
  sub:'מלא/י את השאלון להערכת COPD&rlm; - <bdi dir="ltr">COPD Assessment Test™ (CAT)</bdi>',
  head:['שאלון זה יעזור לך ולאיש הצוות הרפואי המטפל בך להעריך את ההשפעה של COPD (מחלת ריאות חסימתית כרונית) על הרווחה ועל חיי היומיום שלך. תשובותיך והניקוד שתקבל במבדק יכולים לסייע לך ולאיש הצוות הרפואי המטפל בך, לשפר את ניהול ה-COPD שלך ולהפיק את מרב התועלת מן הטיפול.',
   'עבור כל סעיף שלהלן, סמן/י X במשבצת המתארת את מצבך הנוכחי בצורה הטובה ביותר. הקפד/י לבחור תשובה אחת בלבד לכל שאלה.'],
  example:['אני שמח/ה מאוד','אני עצוב/ה מאוד',1],
  legal:['קבוצה רב-מקצועית של מומחים בינלאומיים ל-COPD פיתחה את המבחן להערכת COPD בתמיכתה של חברת GSK. ועדת ממשליות מפקחת על הפעילות של חברת GSK בכל הקשור למבחן להערכת COPD. בין חברי הוועדה נמנים מומחים חיצוניים בלתי-תלויים שאחד מהם גם משמש כיושב ראש הוועדה.',
   'CAT, המבחן להערכת COPD והלוגו של CAT הם סמלים מסחריים של קבוצת החברות של GSK. <bdi dir="ltr">©2009 GSK</bdi> כל הזכויות שמורות.'],
  stem:'',
  /* [statement for 0, statement for 5] */
  items:[
   ['אינני משתעל/ת כלל','אני משתעל/ת כל הזמן'],
   ['אין לי ליחה (כיח) בריאות','יש לי הרבה ליחה בריאות'],
   ['אין לי תחושת לחץ בחזה','יש לי תחושה רבה של לחץ בחזה'],
   ['אין לי קוצר נשימה כשאני הולך בעליה או כשאני מטפס קומת מדרגות אחת','יש לי קוצר נשימה רב כשאני הולך בעליה או כשאני מטפס קומת מדרגות אחת'],
   ['אני לא מוגבל/ת בביצוע פעילויות בבית','אני מוגבל/ת מאוד בביצוע פעילויות בבית'],
   ['אני מרגיש/ה בטוח/ה כשאני יוצא/ת מהבית, למרות מצב הנשימה שלי','אני מרגיש/ה מאוד לא בטוח/ה כשאני יוצא/ת מהבית, בגלל מצב הנשימה שלי'],
   ['אני ישן/ה היטב','אינני ישן/ה טוב בגלל מצב הנשימה שלי'],
   ['יש לי הרבה מרץ','אין לי בכלל מרץ']
  ].map(pair => [pair, [0,1,2,3,4,5].map(n => [String(n), n])])}
};

/* ---- logic (texts above are verbatim and approved — do not edit without Dr. Devir) ---- */
const CLINIC_WA = '972555588571';
const VIEWER = 'https://drdevir.com/admin';
const MAIL_FN = 'https://hisivqsuiuehsizenxas.supabase.co/functions/v1/questionnaire-email';
const SB_KEY = 'sb_publishable_OUajjGh6R35UE3SpF4rW3A_GrC4tFvP';
const PRIV = 'https://drdevir.com/privacy-policy.html', ACC = 'https://drdevir.com/accessibility-statement.html';
const ID = {privacy:'למען הפרטיות, מבקשים כאן פרטים מינימליים בלבד: בלי מספר תעודת זהות ובלי שם משפחה.',first:'שם פרטי בלבד',digit:'הספרה האחרונה בתעודת הזהות',digitHint:'ספרת הביקורת',firstErr:'יש לכתוב שם פרטי',digitErr:'יש לכתוב ספרה אחת',
  phWhy:'המייל נשלח מהאתר ולא מתיבת המייל שלך, ולכן צריך פרט נוסף כדי שנדע של מי השאלון.',ph:'מספר טלפון',phErr:'יש לכתוב מספר טלפון תקין',
  mailErr:'השליחה במייל לא הצליחה. אפשר לנסות שוב בעוד רגע, או לשלוח בוואטסאפ.',mailBusy:'השליחה במייל אינה זמינה כרגע. אפשר לשלוח בוואטסאפ.'};
const IC = {
 clip:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4.5h6v-1a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1z"/><path d="M8.5 10.5l1.5 1.5 3-3M8.5 16h7"/></svg>',
 lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/></svg>',
 tick:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 wa:'<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3z"/></svg>',
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>',
 ok:'<svg viewBox="0 0 24 24" width="50" height="50" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const itemsOf = q => q.items.map(it => typeof it === 'string' ? [it, q.opts] : it);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const key = document.currentScript.dataset.q;
const q = Q[key];
const its = itemsOf(q);
const stage = document.getElementById('stage');
const prog = document.getElementById('prog'), barFill = document.getElementById('barFill'), plabel = document.getElementById('plabel');
/* state lives in memory only — nothing is written to localStorage or sent anywhere until the patient presses send */
const st = {step:'intro', i:0, pick:[], extra:null, note:'', consent:false, sosShown:false, first:'', digit:'', phone:'', mailOpen:false, via:null};

const points = () => its.map(([, opts], i) => st.pick[i] == null ? 0 : opts[st.pick[i]][1]);
const sosPositive = () => q.sos >= 0 && st.pick[q.sos] != null && its[q.sos][1][st.pick[q.sos]][1] > 0;
function today(){ const d = new Date(); return {show: d.getDate()+'.'+(d.getMonth()+1)+'.'+d.getFullYear(), code: ''+d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')}; }
/* link for the admin viewer: option index per question (+ summary question), then digit + first name — approved exception to the URL PII rule */
function viewerLink(){ const t = today();
  return VIEWER + '#q=' + key + '.' + t.code + '.' + st.pick.join('') + (q.extra ? '.' + st.extra : '') + '&p=' + st.digit + '.' + encodeURIComponent(st.first.trim()); }
function clinicMessage(){ const t = today();
  let m = q.short + ' — מולא ' + t.show + '\n' + st.first.trim() + ' · ספרה אחרונה בת״ז: ' + st.digit;
  if (q.comments && st.note.trim()) m += '\nהערות: ' + st.note.trim();
  return m + '\nלצפייה בתשובות (לצוות המרפאה):\n' + viewerLink(); }

const sosHTML = () => '<div class="sos" role="alert"><h2>' + T.sosT + '</h2><p>' + T.sosP + '</p>' +
  '<a class="call" href="tel:1201"><span>' + T.eran + '</span><b>1201</b></a><a class="call" href="tel:101"><span>' + T.mda + '</span><b>101</b></a></div>';
const foot = '<div class="foot"><a href="' + PRIV + '" target="_blank" rel="noopener">מדיניות פרטיות<span class="sr"> (נפתח בחלון חדש)</span></a><a href="' + ACC + '" target="_blank" rel="noopener">הצהרת נגישות<span class="sr"> (נפתח בחלון חדש)</span></a></div>';
const optBtn = (label, attr, on) => '<button type="button" class="opt" ' + attr + ' aria-pressed="' + on + '"><span class="rd" aria-hidden="true">' + IC.tick + '</span><span>' + esc(label) + '</span></button>';

function setProg(){
  const n = its.length; let p = null;
  if (st.step === 'all') p = st.pick.filter(x => x != null).length;
  else if (st.step === 'q') p = st.i; else if (st.step === 'sos') p = st.i + 1; else if (['extra','note','send'].includes(st.step)) p = n;
  prog.hidden = p == null;
  if (p != null){ barFill.style.width = (p / n * 100) + '%'; plabel.textContent = st.step === 'all' ? 'נענו ' + p + ' מתוך ' + n : st.step === 'q' ? 'שאלה ' + (st.i + 1) + ' מתוך ' + n : st.step === 'send' ? 'כל השאלות נענו' : q.short; }
}
function html(){
  if (st.step === 'intro') return '<div class="ico">' + IC.clip + '</div><h1 id="qt" tabindex="-1">' + esc(q.title) + '</h1>' + q.intro.map(p => '<p' + (q.page ? ' class="c"' : '') + '>' + esc(p) + '</p>').join('') + (q.male ? '<p class="soft">' + (typeof q.male === 'string' ? q.male : T.male) + '</p>' : '') +
    '<div class="lockbox">' + IC.lock + '<span>' + T.lock + '</span></div>' +
    '<div class="fields"><p class="soft" id="privNote">' + ID.privacy + '</p><div class="fld"><label for="fn">' + ID.first + '</label><input id="fn" autocomplete="given-name" maxlength="30" value="' + esc(st.first) + '" aria-describedby="privNote fnErr"><p id="fnErr" class="err" hidden>' + ID.firstErr + '</p></div>' +
    '<div class="fld"><label for="dg">' + ID.digit + ' <span class="soft">(' + ID.digitHint + ')</span></label><input id="dg" inputmode="numeric" maxlength="1" class="digit" value="' + esc(st.digit) + '" aria-describedby="dgErr"><p id="dgErr" class="err" hidden>' + ID.digitErr + '</p></div></div>' +
    '<label class="chk"><input type="checkbox" id="consent"' + (st.consent ? ' checked' : '') + ' aria-describedby="cerr"><span>' + T.consent + '<a href="' + PRIV + '" target="_blank" rel="noopener">מדיניות הפרטיות<span class="sr"> (נפתח בחלון חדש)</span></a></span></label>' +
    '<p id="cerr" class="err c" hidden>' + T.cerr + '</p><button type="button" class="btn" id="go">התחלה</button>';
  if (st.step === 'q'){ const [txt, opts] = its[st.i];
    return '<span class="qnum">שאלה ' + (st.i + 1) + '</span>' + (q.stem ? '<p class="stem">' + esc(q.stem) + '</p>' : '') + '<h2 class="q" id="qt" tabindex="-1">' + esc(txt) + '</h2><div class="opts" role="group" aria-labelledby="qt">' +
      opts.map(([o], j) => optBtn(o, 'data-j="' + j + '"', st.pick[st.i] === j)).join('') + '</div><button type="button" class="back" id="back">→ הקודם</button>'; }
  if (st.step === 'all'){
    const scale = (name, sel, dis) => '<span class="scale">' + [0,1,2,3,4,5].map(n => '<label class="box"><input type="radio" name="' + name + '" value="' + n + '"' + (sel === n ? ' checked' : '') + (dis ? ' disabled' : '') + '><span>' + n + '</span></label>').join('') + '</span>';
    const ex = q.example;
    /* layout A (Dr. Devir, 6.12.2026): the two statements as coloured cards, scale, colour ramp from 0 to 5 */
    const ends = (pair, mid) => '<div class="ends" aria-hidden="true"><div class="st lo"><b>0</b>' + esc(pair[0]) + '</div><div class="st hi"><b>5</b>' + esc(pair[1]) + '</div></div>' + mid + '<div class="ramp" aria-hidden="true"></div>';
    return '<h1 id="qt" tabindex="-1">' + esc(q.title) + '</h1><p class="stem c"><b>' + q.sub + '</b></p>' + q.head.map(p => '<p>' + esc(p) + '</p>').join('') +
      '<div class="ex" aria-hidden="true"><span class="exl">דוגמה:</span>' + ends(ex, scale('ex', ex[2], true)) + '</div>' +
      its.map(([pair], i) => '<fieldset class="cat" id="it' + i + '"><legend class="sr">שאלה ' + (i + 1) + ' מתוך ' + its.length + ': 0 — ' + esc(pair[0]) + ', 5 — ' + esc(pair[1]) + '</legend>' +
        ends(pair, scale('c' + i, st.pick[i])) + '</fieldset>').join('') +
      '<p id="allErr" class="err c" role="alert" hidden></p><button type="button" class="btn" id="allGo">המשך</button><button type="button" class="back" id="back">→ הקודם</button>' +
      '<div class="legal"><h2 class="lh">על השאלון</h2>' + q.legal.map(p => '<p>' + p + '</p>').join('') + '</div>';
  }
  if (st.step === 'sos') return sosHTML() + '<button type="button" class="btn" id="cont">המשך בשאלון</button>';
  if (st.step === 'extra') return '<span class="qnum">שאלה מסכמת</span><h2 class="q" id="qt" tabindex="-1">' + esc(q.extra[0]) + '</h2><div class="opts" role="group" aria-labelledby="qt">' +
    q.extra[1].map((o, j) => optBtn(o, 'data-x="' + j + '"', st.extra === j)).join('') + '</div><button type="button" class="back" id="back">→ הקודם</button>';
  if (st.step === 'note') return '<h2 class="q" id="qt" tabindex="-1">' + esc(q.comments) + '</h2><label for="nt" class="qnum">לא חובה</label><textarea id="nt" maxlength="500">' + esc(st.note) + '</textarea><button type="button" class="btn" id="fin">סיום</button><button type="button" class="back" id="back">→ הקודם</button>';
  if (st.step === 'send') return '<div class="ico">' + IC.send + '</div><h2 id="qt" tabindex="-1">' + T.sendT + '</h2><p class="c">' + T.sendP + '</p>' + (sosPositive() ? sosHTML() : '') +
    '<button type="button" class="btn wa" id="sw">' + IC.wa + 'שליחה לד״ר דביר בוואטסאפ</button>' +
    '<button type="button" class="btn ghost" id="sm" aria-expanded="' + st.mailOpen + '" aria-controls="mailBox">' + IC.mail + 'שליחה לד״ר דביר במייל</button>' +
    '<div id="mailBox" class="mailbox"' + (st.mailOpen ? '' : ' hidden') + '><p class="soft">' + ID.phWhy + '</p><div class="fld"><label for="ph">' + ID.ph + '</label><input id="ph" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" maxlength="20" value="' + esc(st.phone) + '" aria-describedby="phErr"><p id="phErr" class="err" hidden>' + ID.phErr + '</p></div>' +
    '<button type="button" class="btn" id="smGo">' + IC.mail + 'שליחה</button><p id="mailErr" class="err c" role="alert" hidden></p></div>' +
    '<button type="button" class="back" id="back">→ חזרה לשאלות</button>';
  return '<div class="done">' + IC.ok + '</div><h2 id="qt" tabindex="-1">' + T.doneT + '</h2><p class="c">' + T.doneP1 + '</p>' +
    (st.via === 'wa' ? '<p class="c">' + T.doneP2 + '</p><button type="button" class="btn ghost" id="again">חזרה למסך השליחה</button>' : '');
}
/* dir: 1 forward, -1 back, null none. RTL: forward content arrives from the left */
let busy = false;
function go(dir){
  setProg();
  /* CAT (GSK terms): no other logo or branding on the questionnaire screen itself */
  const brand = document.querySelector('.brand'); if (brand && q.page) brand.hidden = st.step === 'all';
  const swap = () => { stage.innerHTML = (st.step === 'intro' ? '' : '<h1 class="sr">' + esc(q.title) + '</h1>') + html() + foot; window.scrollTo(0, 0); const qt = document.getElementById('qt'); if (qt) qt.focus({preventScroll: true}); bind(); };
  if (reduce || dir == null || !stage.animate){ swap(); return; }
  busy = true;
  const out = stage.animate([{transform:'translateX(0)',opacity:1},{transform:'translateX(' + (dir * 60) + 'px)',opacity:0}], {duration:170, easing:'ease-in'});
  out.onfinish = () => { swap(); stage.animate([{transform:'translateX(' + (-dir * 60) + 'px)',opacity:0},{transform:'translateX(0)',opacity:1}], {duration:260, easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish = () => { busy = false; }; };
}
function next(){ const n = its.length;
  if (st.i < n - 1){ st.i++; st.step = 'q'; } else if (q.extra) st.step = 'extra'; else if (q.comments) st.step = 'note'; else st.step = 'send';
  go(1); }
function bind(){
  const $ = id => document.getElementById(id);
  const bad = (el, errId) => { $(errId).hidden = false; el.setAttribute('aria-invalid', 'true'); };
  const good = (el, errId) => { $(errId).hidden = true; el.removeAttribute('aria-invalid'); };
  if ($('consent')) $('consent').onchange = e => { st.consent = e.target.checked; good(e.target, 'cerr'); };
  if ($('go')) $('go').onclick = () => { let first = null;
    if (!st.consent){ bad($('consent'), 'cerr'); first = $('consent'); }
    if (!st.digit){ bad($('dg'), 'dgErr'); first = $('dg'); }
    if (!st.first.trim()){ bad($('fn'), 'fnErr'); first = $('fn'); }
    if (first){ first.focus(); return; } st.step = q.page ? 'all' : 'q'; st.i = 0; go(1); };
  stage.querySelectorAll('.opt[data-j]').forEach(b => b.onclick = () => { if (busy) return;
    st.pick[st.i] = +b.dataset.j;
    stage.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', x === b)); busy = true;
    setTimeout(() => { busy = false; if (st.i === q.sos && sosPositive() && !st.sosShown){ st.sosShown = true; st.step = 'sos'; go(1); } else next(); }, reduce ? 0 : 380); });
  stage.querySelectorAll('.opt[data-x]').forEach(b => b.onclick = () => { if (busy) return; st.extra = +b.dataset.x;
    stage.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', x === b)); busy = true;
    setTimeout(() => { busy = false; st.step = 'send'; go(1); }, reduce ? 0 : 380); });
  stage.querySelectorAll('fieldset.cat input').forEach(r => r.onchange = () => { st.pick[+r.name.slice(1)] = +r.value; setProg(); if (!$('allErr').hidden && st.pick.filter(x => x != null).length === its.length) $('allErr').hidden = true; });
  if ($('allGo')) $('allGo').onclick = () => { const miss = its.findIndex((_, i) => st.pick[i] == null);
    if (miss < 0){ st.step = 'send'; go(1); return; }
    $('allErr').textContent = 'יש לענות על כל השאלות. חסרה תשובה בשאלה ' + (miss + 1) + '.'; $('allErr').hidden = false;
    const f = $('it' + miss); f.scrollIntoView({block:'center', behavior: reduce ? 'auto' : 'smooth'}); f.querySelector('input').focus({preventScroll:true}); };
  if ($('cont')) $('cont').onclick = next;
  if ($('nt')) $('nt').oninput = e => { st.note = e.target.value; };
  if ($('fin')) $('fin').onclick = () => { st.step = 'send'; go(1); };
  if ($('fn')) $('fn').oninput = e => { st.first = e.target.value; good(e.target, 'fnErr'); };
  if ($('dg')) $('dg').oninput = e => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 1); st.digit = e.target.value; good(e.target, 'dgErr'); };
  if ($('sw')) $('sw').onclick = () => {
    window.open('https://wa.me/' + CLINIC_WA + '?text=' + encodeURIComponent(clinicMessage()), '_blank', 'noopener');
    st.via = 'wa'; st.step = 'done'; go(1); };
  if ($('sm')) $('sm').onclick = () => { st.mailOpen = true; $('mailBox').hidden = false; $('sm').setAttribute('aria-expanded', 'true'); $('ph').focus(); };
  if ($('ph')) $('ph').oninput = e => { st.phone = e.target.value; good(e.target, 'phErr'); };
  if ($('smGo')) $('smGo').onclick = async () => {
    const phone = st.phone.replace(/[\s\-()]/g, '').replace(/^\+972/, '0');
    if (!/^0\d{8,9}$/.test(phone)){ bad($('ph'), 'phErr'); $('ph').focus(); return; }
    const btn = $('smGo'), err = $('mailErr'); btn.disabled = true; err.hidden = true;
    try {
      const r = await fetch(MAIL_FN, {method:'POST', headers:{'Content-Type':'application/json', apikey:SB_KEY},
        body: JSON.stringify({q:key, date:today().code, ans:st.pick.join(''), x:q.extra ? st.extra : null, first:st.first.trim(), digit:st.digit, phone, note:q.comments ? st.note.trim() : ''})});
      if (r.ok){ st.via = 'mail'; st.step = 'done'; go(1); return; }
      err.textContent = r.status === 429 ? ID.mailBusy : ID.mailErr;
    } catch (_) { err.textContent = ID.mailErr; }
    err.hidden = false; btn.disabled = false; };
  if ($('again')) $('again').onclick = () => { st.step = 'send'; go(-1); };
  if ($('back')) $('back').onclick = () => { if (busy) return;
    if (st.step === 'all') st.step = 'intro';
    else if (st.step === 'q'){ if (st.i > 0) st.i--; else st.step = 'intro'; }
    else if (st.step === 'extra' || st.step === 'note'){ st.step = 'q'; st.i = its.length - 1; }
    else if (st.step === 'send'){ st.step = q.page ? 'all' : q.comments ? 'note' : q.extra ? 'extra' : 'q'; st.i = its.length - 1; }
    go(-1); };
}
go(null);
})();
