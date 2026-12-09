const HBML_TAG_MAP = {
  "HBML": "html",
  "THIS-SITES-EVIL-GENIUS-MIND": "head",
  "OFFICIAL-GOVERNMENT-NAME-OF-THIS-SITE": "title",
  "THIS-SITES-PHYSICAL-MORTAL-FORM": "body",
  "SECRET-WIZARD-SPELLS": "script",
  "LOOKSMAXXING-TAG": "style",
  "INTRUDER-FILE": "link",
  "INVISIBLE-GOVERNMENT-DATA": "meta",
  "EVIL-TEXT-LOOKING-DOWN-UPON-US-ALL": "header",
  "EVIL-UNDERGROUND-BASEMENT": "footer",
  "MAJOR-MAIN-CHARACTER-ENERGY": "main",
  "COMPASS-OF-THE-WEBSITE": "nav",
  "IRRELEVANT-SIDE-QUEST": "aside",
  "DISTRICT-LIKE-HUNGER-GAMES": "section",
  "EVIL-FAKE-NEWS": "article",
  "VERY-ORGANISED-GROUP": "div",
  "INVISIBLE-TEXT-WRAPPER": "span",
  "BIGGEST-TEXT-EVER": "h1",
  "NOT-BIGGEST-BUT-STILL-ABSOLUTELY-MASSIVE": "h2",
  "NORMAL-SIZE-BUT-STILL-CONFIDENT": "h3",
  "STARTING-TO-LOSE-CONFIDENCE": "h4",
  "BARELY-AUDIBLE-HEADING": "h5",
  "TINY-WHISPER-HEADING": "h6",
  "YEAR-LONG-ESSAY": "p",
  "TOWER-OF-PISA-TEXT": "i",
  "TOWER-OF-PISA-TEXT-BUT-WEIRD": "em",
  "TEXT-SO-STRONG-IT-PARTICIPATED-IN-WWE": "strong",
  "UNBREAKABLE-REINFORCED-TEXT": "b",
  "WEIRD-SUSPICIOUS-TEXT": "u",
  "TEXT-THAT-WAS-SENT-INTO-THE-SHADOW-REALM-BUT-STILL-EXISTS": "s",
  "CENSORED-BY-THE-GOVERNMENT": "del",
  "IMPORTANT-READ-THIS-RIGHT-NOW": "ins",
  "TEXT-WITH-TOO-MUCH-CAMOUFLAGE-SO-THEY-NEEDED-CONTRAST": "mark",
  "WORDS-OF-VERY-WISE-PEOPLE": "blockquote",
  "WORDS-OF-MODERATELY-WISE-PEOPLE": "q",
  "EVIL-HAX-TEXT": "code",
  "OBEDIENT-TEXT-WITH-NO-UNNECESSARY-FREE-WILL": "pre",
  "MAGIC-FLYING-MINI-TEXT": "sup",
  "BIG-NERD-CHEMISTRY-TEXT": "sub",
  "FINE-PRINT-WHEN-ASKING-FOR-COOKIES-SO-USERS-ACCIDENTALLY-SELL": "small",
  "VOID-AND-EMPTINESS": "br",
  "WE-ARE-GONNA-BUILD-A-WALL": "hr",
  "AAAAA": "a",
  "LIST-OF-CHAOS": "ul",
  "LIST-OF-PEACE-AND-ORDER": "ol",
  "BULLET-PEW-PEW": "li",
  "EVIL-DICTIONARY": "dl",
  "EVIL-DICTIONARY-WORD": "dt",
  "WHAT-DOES-IT-MEAN": "dd",
  "PHENOMENAL-VISUALS": "img",
  "PHENOMENAL-MAGIC-MOVING-VISUALS": "video",
  "PEAK-MUSIC": "audio",
  "MEDIA-POCKET-DIMENSION": "source",
  "DIFFERENT-SITE-POCKET-DIMENSION": "embed",
  "SOULSLIKE-DODGE": "iframe",
  "PEAK-ARTWORK": "canvas",
  "PEAK-ARTWORK-BUT-NERD": "svg",
  "INTERROGATION-ROOM": "form",
  "INTERROGATION-ROOM-BUT-PROFESSIONAL": "fieldset",
  "PROFESSIONAL-INTERROGATION-ROOM-TITLE": "legend",
  "NAME-OF-OTHER-THING": "label",
  "PERSONAL-INFORMATION-HERE-TRUST": "input",
  "PERSONAL-INFORMATION-GOLD-MINE-HEHE": "textarea",
  "BIG-POSSIBLY-RED-BUTTON-DO-NOT-PRESS": "button",
  "ILLUSION-OF-FREE-WILL": "select",
  "FREE-WILL-ILLUSION-GROUP": "optgroup",
  "QUOTE-UNQUOTE-CHOICE": "option",
  "THE-VOICES-TALKING": "dialog",
  "EVIL-DROPDOWN": "details",
  "COLLAPSED-EVIL-DROPDOWN-TEXT": "summary",
  "BAR-OF-BOREDOM": "progress",
  "THE-ROUND-TABLE": "table",
  "NAME-OF-THE-ROUND-TABLE": "caption",
  "HEAD-ROW-OF-THE-ROUND-TABLE": "thead",
  "MOST-OF-THE-ROUND-TABLE": "tbody",
  "BOTTOM-OF-THE-ROUND-TABLE": "tfoot",
  "OPPOSING-SEATS-OF-THE-ROUND-TABLE": "tr",
  "HEAD-OF-THE-ROUND-TABLE": "th",
  "KNIGHT-OF-THE-ROUND-TABLE": "td"
};

const HBML_ATTR_MAP = {
  "PORTAL-DESTINATION": "href",
  "STOLEN-STUFF-SOURCE": "src",
  "SOON-TO-BE-STOLEN-IDENTITY": "id",
  "PREFERRED-FASHION-TREND": "class",
  "AURAFARMING-ATTRIBUTES": "style",
  "BLIND-PEOPLE-DESCRIPTION": "alt",
  "SECRET-HOVER-TEXT": "title",
  "EVIL-SPECIES": "type",
  "GOVERNMENT-NAME": "name",
  "ACTUAL-CONTENTS": "value",
  "EVIL-TYPING-HINT": "placeholder",
  "MANDATORY-OR-ELSE": "required",
  "IN-THE-SHADOW-REALM": "disabled",
  "EVIL-ANTI-TYPING-THING": "readonly",
  "SECRET-BASE-COORDS": "target",
  "EVIL-MANIPULATION-THING": "controls",
  "IMPATIENT-MEDIA": "autoplay",
  "INFINITE-TIME-LOOP": "loop",
  "SHUT-UP": "muted"
};

document.addEventListener("DOMContentLoaded", () => {
  if (!window.location.pathname.endsWith(".hbml")) {
    console.error("HBML ERROR: Coward detected. Rename your file to .hbml to unleash the chaos.");
    return;
  }

  document.querySelectorAll("*").forEach((el) => {
    Array.from(el.attributes).forEach((attr) => {
      const upperAttr = attr.name.toUpperCase();
      if (HBML_ATTR_MAP[upperAttr]) {
        el.setAttribute(HBML_ATTR_MAP[upperAttr], attr.value);
        el.removeAttribute(attr.name);
      }
    });
  });

  Object.entries(HBML_TAG_MAP).forEach(([hbmlTag, htmlTag]) => {
    const elements = Array.from(document.getElementsByTagName(hbmlTag));
    elements.reverse().forEach((oldEl) => {
      const newEl = document.createElement(htmlTag);

      for (const attr of oldEl.attributes) {
        newEl.setAttribute(attr.name, attr.value);
      }

      while (oldEl.firstChild) {
        newEl.appendChild(oldEl.firstChild);
      }

      oldEl.replaceWith(newEl);
    });
  });
});
