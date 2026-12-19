// Infinite Maze Studios — 21 Bespoke 2.5D Paper-Cutout Storyboard Scenes
function svgLayer(className, inner) {
      return `
        <div class="paper-layer ${className}">
          <svg viewBox="0 0 480 176" preserveAspectRatio="xMidYMid slice" overflow="hidden" class="w-full h-full block" fill="none" xmlns="http://www.w3.org/2000/svg">
            ${inner}
          </svg>
        </div>`;
    }

    function wrapDiorama(sky, far, mid, hero, fore) {
      return `
        <div id="dioramaCamera" class="diorama-camera scene-enter">
          ${svgLayer('layer-sky', sky)}
          <div class="paper-floor"></div>
          ${svgLayer('layer-far', far)}
          ${svgLayer('layer-mid', mid)}
          ${svgLayer('layer-hero', hero)}
          ${svgLayer('layer-fore', fore)}
        </div>`;
    }

    // =========================================================================
    // 21 BESPOKE SENTENCE-LEVEL 2.5D PAPER DIORAMA SHOTS ACROSS ALL 5 STORIES
    // =========================================================================
    function buildSentenceSceneMarkup(sceneKey) {
      const warmSky = `<defs><linearGradient id="g-warm" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="68%" stop-color="#FFF5F6"/><stop offset="100%" stop-color="#FFE4E7"/></linearGradient></defs><rect width="480" height="176" fill="url(#g-warm)"/>`;
      const calmSky = `<rect width="480" height="176" fill="#FAFAFB"/>`;

      switch (sceneKey) {
        // ---------- STORY 1: محطة القطار قبل الغروب ----------
        case 'st-1': // Close-up on cold wooden bench, Platform 3
          return wrapDiorama(
            warmSky + `<circle cx="110" cy="76" r="34" fill="#FFF1F2" stroke="#D92732" stroke-width="1.4" opacity="0.8"/>`,
            `<path class="paper-cutout-soft" d="M0 140V108H42V96H76V112H118V92H164V116H480V140H0Z" fill="#ECEEF1"/>`,
            `<g class="paper-cutout">
               <rect x="86" y="42" width="54" height="24" rx="4" fill="#FFFFFF" stroke="#191B1E" stroke-width="2"/>
               <line x1="113" y1="22" x2="113" y2="42" stroke="#191B1E" stroke-width="2"/>
               <circle cx="99" cy="54" r="5" fill="#D92732"/>
               <line x1="110" y1="54" x2="130" y2="54" stroke="#191B1E" stroke-width="2.2" stroke-linecap="round"/>
             </g>
             <g class="paper-cutout">
               <rect x="176" y="106" width="136" height="8" rx="2.5" fill="#191B1E"/>
               <rect x="176" y="92" width="136" height="6" rx="2" fill="#2D3138"/>
               <line x1="192" y1="114" x2="192" y2="144" stroke="#191B1E" stroke-width="4"/>
               <line x1="296" y1="114" x2="296" y2="144" stroke="#191B1E" stroke-width="4"/>
             </g>`,
            `<g class="paper-cutout-hero">
               <ellipse cx="244" cy="145" rx="28" ry="5" fill="#191B1E" opacity="0.2"/>
               <g class="anim-paper-rock">
                 <circle cx="244" cy="64" r="12" fill="#191B1E"/>
                 <path class="anim-scarf" d="M238 75C224 77 212 81 202 87C212 91 226 88 240 82Z" fill="#D92732"/>
                 <path d="M230 77C230 74 258 74 260 79L266 117C254 120 234 120 224 117L230 77Z" fill="#191B1E"/>
                 <path d="M236 117L232 142M252 117L257 142" stroke="#191B1E" stroke-width="4.8" stroke-linecap="round"/>
               </g>
             </g>`,
            `<path class="anim-wind" d="M296 76H368" stroke="#191B1E" stroke-width="1.3" stroke-linecap="round" opacity="0.35"/>
             <path class="anim-wind" d="M124 88H180" stroke="#D92732" stroke-width="1.3" stroke-linecap="round" opacity="0.35" style="animation-delay:1.2s"/>`
          );

        case 'st-2': // Looking up at the hanging station clock under the glass canopy
          return wrapDiorama(
            warmSky + `<path d="M60 20C140 58 340 58 420 20" stroke="#191B1E" stroke-width="1.5" opacity="0.22"/>
                       <line x1="0" y1="20" x2="480" y2="20" stroke="#191B1E" stroke-width="3.2"/>`,
            `<line x1="110" y1="20" x2="110" y2="160" stroke="#191B1E" stroke-width="2.4" opacity="0.2"/>
             <line x1="370" y1="20" x2="370" y2="160" stroke="#191B1E" stroke-width="2.4" opacity="0.2"/>`,
            `<g class="paper-cutout-hero">
               <line x1="240" y1="20" x2="240" y2="38" stroke="#191B1E" stroke-width="3"/>
               <circle cx="240" cy="74" r="36" fill="#FFFFFF" stroke="#191B1E" stroke-width="3.2"/>
               <circle cx="240" cy="74" r="29" stroke="#E5E7EB" stroke-width="1.5" stroke-dasharray="2 5.6"/>
               <line x1="240" y1="74" x2="240" y2="54" stroke="#191B1E" stroke-width="3" stroke-linecap="round"/>
               <line class="anim-clock-tick" x1="240" y1="74" x2="262" y2="74" stroke="#D92732" stroke-width="2.4" stroke-linecap="round"/>
               <circle cx="240" cy="74" r="3.6" fill="#D92732"/>
             </g>`,
            `<g class="paper-cutout-hero">
               <g class="anim-paper-rock">
                 <circle cx="348" cy="116" r="13" fill="#191B1E"/>
                 <path d="M324 168L332 134C335 127 360 127 366 135L378 168H324Z" fill="#191B1E"/>
                 <path d="M336 132L322 136L334 140Z" fill="#D92732"/>
               </g>
               <!-- Subtle gaze line toward clock -->
               <line x1="330" y1="108" x2="286" y2="86" stroke="#D92732" stroke-width="1.5" stroke-dasharray="4 5" opacity="0.45"/>
             </g>`,
            `<circle cx="240" cy="74" r="46" stroke="#D92732" stroke-width="1" opacity="0.16"/>`
          );

        case 'st-3': // Thought cloud realizing the train he chased wasn't his true destination
          return wrapDiorama(
            warmSky,
            `<path class="paper-cutout-soft" d="M0 144H480V176H0Z" fill="#F4F5F6"/>`,
            `<g class="paper-cutout-hero anim-float">
               <!-- Thought cloud bubbles -->
               <circle cx="294" cy="112" r="4.5" fill="#FFFFFF" stroke="#191B1E" stroke-width="1.8"/>
               <circle cx="276" cy="100" r="7" fill="#FFFFFF" stroke="#191B1E" stroke-width="1.8"/>
               <!-- Main Paper Thought Cloud -->
               <path d="M108 98H246C260 98 270 88 270 75C270 63 260 53 248 53C244 34 226 22 205 22C189 22 175 30 168 43C162 39 154 37 146 37C126 37 110 52 109 71C98 73 92 80 92 88C92 94 99 98 108 98Z" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.4"/>
               <!-- Miniature Train inside Thought Cloud -->
               <rect x="130" y="56" width="76" height="24" rx="5" fill="#191B1E"/>
               <rect x="130" y="73" width="76" height="2.6" fill="#D92732"/>
               <rect x="139" y="61" width="14" height="8" rx="1.5" fill="#FFF1F2"/>
               <rect x="159" y="61" width="14" height="8" rx="1.5" fill="#FFF1F2"/>
               <rect x="179" y="61" width="14" height="8" rx="1.5" fill="#FFF1F2"/>
               <!-- Clear Crimson X over the wrong destination -->
               <circle cx="228" cy="66" r="14" fill="#FFF1F2" stroke="#D92732" stroke-width="2"/>
               <path d="M222 60L234 72M234 60L222 72" stroke="#D92732" stroke-width="2.8" stroke-linecap="round"/>
             </g>`,
            `<g class="paper-cutout-hero">
               <g class="anim-paper-rock">
                 <circle cx="348" cy="94" r="12" fill="#191B1E"/>
                 <path d="M326 154L334 112C337 106 359 106 364 113L374 154H326Z" fill="#191B1E"/>
                 <path d="M337 112C328 114 320 116 314 119L324 123L339 117Z" fill="#D92732"/>
               </g>
             </g>`,
            `<circle cx="114" cy="40" r="2.2" fill="#D92732" opacity="0.45"/>`
          );

        case 'st-4': // Wind, distant train whistle waves, smiling & tucking crimson ticket into pocket
          return wrapDiorama(
            warmSky + `<circle cx="96" cy="70" r="28" fill="#FFF1F2" stroke="#D92732" stroke-width="1.3"/>`,
            `<g opacity="0.55">
               <!-- Distant tiny train silhouette on horizon + acoustic whistle ripples -->
               <rect x="44" y="114" width="66" height="12" rx="3" fill="#191B1E"/>
               <circle class="anim-ripple" cx="106" cy="112" r="12" stroke="#D92732" stroke-width="1.8"/>
               <circle class="anim-ripple" cx="106" cy="112" r="22" stroke="#191B1E" stroke-width="1.3" style="animation-delay:0.8s"/>
             </g>`,
            `<path class="anim-wind" d="M126 76Q180 62 234 76" stroke="#191B1E" stroke-width="1.6" stroke-linecap="round" opacity="0.4"/>
             <path class="anim-wind" d="M148 94Q200 84 252 94" stroke="#D92732" stroke-width="1.6" stroke-linecap="round" opacity="0.45" style="animation-delay:1s"/>`,
            `<g class="paper-cutout-hero">
               <g class="anim-paper-rock">
                 <circle cx="316" cy="64" r="14" fill="#191B1E"/>
                 <!-- Subtle calm smile arc -->
                 <path d="M306 67Q310 71 314 68" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
                 <path d="M294 152L302 84C305 78 329 78 334 85L344 152H294Z" fill="#191B1E"/>
                 <!-- Pocket & folded crimson ticket sliding cleanly in -->
                 <rect x="303" y="116" width="22" height="16" rx="2.5" fill="#2D3138" stroke="#FFFFFF" stroke-width="1.2"/>
                 <g class="anim-float">
                   <rect x="307" y="106" width="14" height="12" rx="2" fill="#D92732"/>
                   <line x1="310" y1="112" x2="318" y2="112" stroke="#FFF1F2" stroke-width="1.4" stroke-linecap="round"/>
                 </g>
               </g>
             </g>`,
            ``
          );

        case 'st-5': // Walking out past station gate into open glowing city street
          return wrapDiorama(
            warmSky,
            `<path class="paper-cutout-soft" d="M206 138V86H234V70H264V94H294V60H330V88H360V74H396V98H434V66H480V138H206Z" fill="#ECEEF1"/>`,
            `<g class="paper-cutout">
               <!-- Station archway behind on the left -->
               <path d="M44 142V58C44 38 62 24 88 24C114 24 132 38 132 58V142" stroke="#191B1E" stroke-width="4" fill="#F4F5F6" opacity="0.6"/>
               <!-- Glowing streetlamps leading into the open street -->
               <line x1="258" y1="64" x2="258" y2="142" stroke="#191B1E" stroke-width="2.4"/>
               <circle cx="264" cy="62" r="18" fill="#D92732" opacity="0.16"/>
               <circle cx="264" cy="62" r="3.5" fill="#D92732"/>
               <line x1="392" y1="54" x2="392" y2="142" stroke="#191B1E" stroke-width="2.6"/>
               <circle cx="386" cy="52" r="22" fill="#D92732" opacity="0.22"/>
               <circle cx="386" cy="52" r="4" fill="#D92732"/>
             </g>`,
            `<g class="paper-cutout-hero">
               <ellipse cx="204" cy="144" rx="18" ry="4" fill="#191B1E" opacity="0.22"/>
               <g class="anim-paper-rock">
                 <circle cx="204" cy="78" r="9.5" fill="#191B1E"/>
                 <path class="anim-scarf" d="M198 87C186 88 176 92 170 96C178 99 188 96 200 92Z" fill="#D92732"/>
                 <path d="M194 88C194 86 214 86 215 90L220 121C210 123 196 123 189 120L194 88Z" fill="#191B1E"/>
                 <path d="M198 121L189 142M211 121L221 142" stroke="#191B1E" stroke-width="3.8" stroke-linecap="round"/>
               </g>
             </g>`,
            `<line x1="0" y1="146" x2="480" y2="146" stroke="#D92732" stroke-width="1.6" stroke-dasharray="14 10" opacity="0.35"/>`
          );

        // ---------- STORY 2: دفتر الحسابات القديم ----------
        case 'cf-1': // Cozy eastern corner of the vintage carpenter shop with ledger
          return wrapDiorama(
            calmSky + `<ellipse cx="240" cy="84" rx="180" ry="74" fill="#FFF1F2" opacity="0.75"/>`,
            `<g class="paper-cutout-soft">
               <rect x="64" y="54" width="132" height="5" rx="2" fill="#191B1E" opacity="0.35"/>
               <rect x="78" y="32" width="18" height="22" rx="2" fill="#FFFFFF" stroke="#191B1E" stroke-width="1.6"/>
               <path d="M138 24V48H164" stroke="#191B1E" stroke-width="3" opacity="0.45"/>
             </g>`,
            `<g class="anim-sway paper-cutout">
               <line x1="240" y1="0" x2="240" y2="28" stroke="#191B1E" stroke-width="2.2"/>
               <path d="M218 46L230 28H250L262 46H218Z" fill="#191B1E"/>
               <circle cx="240" cy="47" r="4" fill="#D92732"/>
             </g>
             <rect class="paper-cutout" x="58" y="132" width="364" height="10" rx="3" fill="#191B1E"/>`,
            `<g class="paper-cutout-hero">
               <g class="anim-paper-rock">
                 <circle cx="322" cy="72" r="11.5" fill="#191B1E"/>
                 <path d="M296 132L304 92C306 84 328 83 338 90L352 132H296Z" fill="#191B1E"/>
                 <path d="M312 86L320 94L328 86" stroke="#D92732" stroke-width="2.4" stroke-linecap="round"/>
               </g>
               <!-- Closed vintage leather ledger -->
               <rect x="196" y="114" width="76" height="18" rx="3" fill="#FFF1F2" stroke="#191B1E" stroke-width="2.4"/>
               <rect x="206" y="114" width="10" height="18" fill="#D92732"/>
             </g>`,
            ``
          );

        case 'cf-2': // Writing small margin notes + floating paper table & chair cutouts
          return wrapDiorama(
            calmSky + `<ellipse cx="240" cy="88" rx="170" ry="70" fill="#FFF1F2" opacity="0.7"/>`,
            ``,
            `<g class="paper-cutout-hero anim-float">
               <!-- Floating tiny table & chair memory vignettes above ledger -->
               <g transform="translate(132, 26)">
                 <rect x="0" y="18" width="54" height="6" rx="2" fill="#191B1E"/>
                 <line x1="8" y1="24" x2="8" y2="44" stroke="#191B1E" stroke-width="3"/>
                 <line x1="46" y1="24" x2="46" y2="44" stroke="#191B1E" stroke-width="3"/>
                 <circle cx="27" cy="11" r="4" fill="#D92732"/>
               </g>
               <g transform="translate(298, 22)">
                 <line x1="10" y1="6" x2="10" y2="46" stroke="#191B1E" stroke-width="3.2" stroke-linecap="round"/>
                 <line x1="10" y1="28" x2="36" y2="28" stroke="#D92732" stroke-width="3.5" stroke-linecap="round"/>
                 <line x1="34" y1="28" x2="34" y2="46" stroke="#191B1E" stroke-width="3.2" stroke-linecap="round"/>
               </g>
             </g>`,
            `<g class="paper-cutout-hero">
               <path d="M240 94C214 82 168 82 146 92V138C168 128 214 128 240 138C266 128 312 128 334 138V92C312 82 266 82 240 94Z" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.8" stroke-linejoin="round"/>
               <line x1="240" y1="94" x2="240" y2="138" stroke="#191B1E" stroke-width="1.8"/>
               <line x1="164" y1="104" x2="222" y2="104" stroke="#191B1E" stroke-width="2" stroke-linecap="round"/>
               <line x1="164" y1="115" x2="212" y2="115" stroke="#191B1E" stroke-width="1.6" stroke-linecap="round" opacity="0.5"/>
               <line x1="258" y1="104" x2="316" y2="104" stroke="#D92732" stroke-width="2.4" stroke-linecap="round"/>
               <line x1="258" y1="115" x2="304" y2="115" stroke="#D92732" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
               <!-- Writing pen -->
               <g class="anim-write">
                 <line x1="336" y1="84" x2="304" y2="114" stroke="#191B1E" stroke-width="4" stroke-linecap="round"/>
                 <circle cx="303" cy="115" r="2.8" fill="#D92732"/>
               </g>
             </g>`,
            ``
          );

        case 'cf-3': // Wood grain rings + steaming evening coffee aligning tired thoughts
          return wrapDiorama(
            calmSky + `<ellipse cx="240" cy="86" rx="180" ry="74" fill="#FFF1F2" opacity="0.65"/>`,
            `<g class="paper-cutout-soft">
               <!-- Wood growth rings symbolizing passage of time -->
               <circle cx="152" cy="96" r="36" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.2"/>
               <circle cx="152" cy="96" r="25" stroke="#191B1E" stroke-width="1.5" opacity="0.45"/>
               <circle cx="152" cy="96" r="14" stroke="#D92732" stroke-width="1.8" opacity="0.75"/>
               <circle cx="152" cy="96" r="4" fill="#D92732"/>
             </g>`,
            `<rect class="paper-cutout" x="62" y="132" width="356" height="9" rx="3" fill="#191B1E"/>`,
            `<g class="paper-cutout-hero">
               <!-- Large warm ceramic coffee cup -->
               <path d="M266 86H326V116C326 126 318 132 308 132H284C274 132 266 126 266 116V86Z" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.8"/>
               <path d="M326 95H336C342 95 346 99 346 105C346 111 342 115 336 115H326" stroke="#191B1E" stroke-width="2.6"/>
               <rect x="276" y="98" width="40" height="5" rx="2.5" fill="#D92732" opacity="0.24"/>
               <!-- Rising curling steam turning into neat aligned thought bars -->
               <path class="steam-1" d="M282 78C278 68 286 60 282 48" stroke="#D92732" stroke-width="2.3" stroke-linecap="round"/>
               <path class="steam-2" d="M296 76C292 66 300 58 296 44" stroke="#191B1E" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
               <path class="steam-3" d="M310 78C306 68 314 60 310 48" stroke="#D92732" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
             </g>`,
            ``
          );

        case 'cf-4': // Spotlight on the 20-year-old crimson golden-rule line in the ledger
          return wrapDiorama(
            calmSky + `<polygon points="240,0 110,160 370,160" fill="#FFF1F2" opacity="0.88"/>`,
            `<g class="paper-cutout-soft">
               <rect x="198" y="24" width="84" height="24" rx="12" fill="#191B1E"/>
               <circle cx="216" cy="36" r="4" fill="#D92732"/>
               <line x1="228" y1="36" x2="266" y2="36" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
             </g>`,
            `<rect class="paper-cutout" x="72" y="136" width="336" height="8" rx="3" fill="#191B1E"/>`,
            `<g class="paper-cutout-hero">
               <path d="M240 88C210 76 158 76 134 86V136C158 126 210 126 240 136C270 126 322 126 346 136V86C322 76 270 76 240 88Z" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.8" stroke-linejoin="round"/>
               <line x1="240" y1="88" x2="240" y2="136" stroke="#191B1E" stroke-width="1.6"/>
               <path d="M240 136L236 152L244 148L248 152V136" fill="#D92732"/>
               <!-- Highlighted crimson rule -->
               <rect x="254" y="102" width="76" height="12" rx="3" fill="#FFF1F2"/>
               <line x1="262" y1="108" x2="322" y2="108" stroke="#D92732" stroke-width="3" stroke-linecap="round"/>
               <line x1="154" y1="102" x2="220" y2="102" stroke="#191B1E" stroke-width="1.8" stroke-linecap="round" opacity="0.45"/>
               <line x1="154" y1="114" x2="208" y2="114" stroke="#191B1E" stroke-width="1.8" stroke-linecap="round" opacity="0.35"/>
             </g>`,
            ``
          );

        // ---------- STORY 3: المصباح الذي لم ينطفئ ----------
        case 'lp-1': // Midnight room like a serene island floating in a quiet dark sea
          return wrapDiorama(
            `<rect width="480" height="176" fill="#191B1E"/>
             <circle class="anim-twinkle" cx="84" cy="36" r="2.2" fill="#FFFFFF"/>
             <circle class="anim-twinkle" cx="154" cy="26" r="1.8" fill="#D92732" style="animation-delay:0.8s"/>
             <circle class="anim-twinkle" cx="352" cy="32" r="2" fill="#FFFFFF" style="animation-delay:1.4s"/>
             <path d="M398 26C389 27 383 34 385 43C387 51 395 55 403 52C393 58 381 54 377 45C373 36 377 25 387 22C391 21 395 22 398 26Z" fill="#FFF1F2"/>`,
            `<g class="anim-wave" opacity="0.4">
               <path d="M-20 132Q40 120 100 132T220 132T340 132T460 132T540 132V176H-20Z" fill="#2A2E35"/>
             </g>`,
            `<g class="paper-cutout-hero anim-float">
               <!-- Lit serene room floating like an island -->
               <rect x="172" y="56" width="136" height="74" rx="8" fill="#FFF1F2" stroke="#FFFFFF" stroke-width="2.5"/>
               <rect x="192" y="106" width="96" height="6" rx="2" fill="#191B1E"/>
               <path d="M232 82H248L252 72H228L232 82Z" fill="#191B1E"/>
               <line x1="240" y1="82" x2="240" y2="106" stroke="#191B1E" stroke-width="2.2"/>
               <circle cx="240" cy="83" r="4" fill="#D92732"/>
             </g>`,
            `<g class="anim-wave">
               <path d="M-20 144Q40 134 100 144T220 144T340 144T460 144T540 144" stroke="#D92732" stroke-width="2" opacity="0.65"/>
             </g>`,
            ``
          );

        case 'lp-2': // Writer reading morning pages under brass lamp for one calm hour
          return wrapDiorama(
            calmSky + `<polygon points="240,36 122,144 358,144" fill="#FFF1F2" opacity="0.9"/>`,
            `<g class="paper-cutout-soft">
               <!-- One-hour timer / hourglass icon -->
               <path d="M108 54H136L122 76L136 98H108L122 76L108 54Z" fill="#FFFFFF" stroke="#191B1E" stroke-width="2"/>
               <path d="M116 92H128L122 82L116 92Z" fill="#D92732"/>
             </g>`,
            `<rect class="paper-cutout" x="78" y="132" width="324" height="9" rx="3" fill="#191B1E"/>
             <g class="paper-cutout">
               <path d="M254 132V90L236 52" stroke="#191B1E" stroke-width="3" stroke-linecap="round"/>
               <path d="M218 52L228 34H248L256 52H218Z" fill="#191B1E"/>
               <circle cx="237" cy="53" r="4.5" fill="#D92732"/>
             </g>`,
            `<g class="paper-cutout-hero">
               <g class="anim-paper-rock">
                 <circle cx="334" cy="70" r="11" fill="#191B1E"/>
                 <circle cx="346" cy="65" r="5" fill="#191B1E"/>
                 <path d="M312 132L320 90C322 83 342 82 350 89L362 132H312Z" fill="#191B1E"/>
               </g>
               <rect x="174" y="116" width="76" height="16" rx="2.5" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.2"/>
               <line x1="186" y1="122" x2="238" y2="122" stroke="#191B1E" stroke-width="1.8" stroke-linecap="round"/>
               <line x1="186" y1="127" x2="226" y2="127" stroke="#D92732" stroke-width="1.8" stroke-linecap="round"/>
             </g>`,
            ``
          );

        case 'lp-3': // Daily honest discipline vs crossed-out sudden lightning inspiration
          return wrapDiorama(
            calmSky + `<ellipse cx="240" cy="88" rx="170" ry="70" fill="#FFF1F2" opacity="0.65"/>`,
            `<g class="paper-cutout-soft" opacity="0.8">
               <!-- Crossed-out sudden lightning bolt (no waiting for sudden inspiration) -->
               <circle cx="116" cy="68" r="24" fill="#FFFFFF" stroke="#191B1E" stroke-width="2"/>
               <polygon points="118,52 106,70 116,70 112,84 128,65 118,65" fill="#9CA3AF"/>
               <line x1="99" y1="51" x2="133" y2="85" stroke="#D92732" stroke-width="2.8" stroke-linecap="round"/>
             </g>`,
            `<rect class="paper-cutout" x="150" y="134" width="240" height="8" rx="3" fill="#191B1E"/>`,
            `<g class="paper-cutout-hero">
               <!-- Neat daily pages stack + steady pen -->
               <rect x="206" y="64" width="112" height="70" rx="6" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.6"/>
               <rect x="218" y="76" width="22" height="22" rx="4" fill="#FFF1F2" stroke="#D92732" stroke-width="1.8"/>
               <path d="M224 87L228 91L235 83" stroke="#D92732" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
               <line x1="252" y1="84" x2="304" y2="84" stroke="#191B1E" stroke-width="2.2" stroke-linecap="round"/>
               <line x1="252" y1="95" x2="294" y2="95" stroke="#191B1E" stroke-width="1.8" stroke-linecap="round" opacity="0.5"/>
               <line x1="220" y1="114" x2="304" y2="114" stroke="#191B1E" stroke-width="2" stroke-linecap="round"/>
               <g class="anim-write">
                 <line x1="352" y1="74" x2="314" y2="112" stroke="#191B1E" stroke-width="4.2" stroke-linecap="round"/>
                 <circle cx="312" cy="114" r="3" fill="#D92732"/>
               </g>
             </g>`,
            ``
          );

        case 'lp-4': // Editing & striking out excess words cleanly without regret
          return wrapDiorama(
            calmSky + `<ellipse cx="240" cy="88" rx="180" ry="72" fill="#FFF1F2" opacity="0.8"/>`,
            ``,
            `<g class="paper-cutout-soft anim-drift" opacity="0.55">
               <!-- Trimmed excess paper scraps drifting away -->
               <rect x="86" y="74" width="26" height="8" rx="2" transform="rotate(-14 86 74)" fill="#E5E7EB"/>
               <rect x="372" y="66" width="24" height="8" rx="2" transform="rotate(16 372 66)" fill="#E5E7EB"/>
             </g>`,
            `<g class="paper-cutout-hero">
               <rect x="166" y="34" width="148" height="106" rx="8" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.6"/>
               <!-- Clean purified line -->
               <line x1="188" y1="60" x2="292" y2="60" stroke="#191B1E" stroke-width="3" stroke-linecap="round"/>
               <!-- Struck-out excess line in crimson -->
               <line x1="188" y1="84" x2="292" y2="84" stroke="#9CA3AF" stroke-width="2.2" stroke-linecap="round"/>
               <line x1="182" y1="84" x2="298" y2="84" stroke="#D92732" stroke-width="3.2" stroke-linecap="round"/>
               <!-- Clean purified final line -->
               <line x1="188" y1="108" x2="274" y2="108" stroke="#191B1E" stroke-width="3" stroke-linecap="round"/>
               <circle cx="288" cy="108" r="3.5" fill="#D92732"/>
             </g>`,
            ``
          );

        // ---------- STORY 4: رسالة بين صفحات كتاب ----------
        case 'lt-1': // Folded note slipping from a borrowed book at the university café
          return wrapDiorama(
            calmSky + `<polygon points="24,0 170,0 280,144 130,144" fill="#FFF1F2" opacity="0.88"/>`,
            `<g class="paper-cutout-soft">
               <rect x="44" y="20" width="84" height="72" rx="4" fill="#FFFFFF" stroke="#191B1E" stroke-width="2"/>
               <line x1="86" y1="20" x2="86" y2="92" stroke="#191B1E" stroke-width="1.2" opacity="0.25"/>
             </g>`,
            `<rect class="paper-cutout" x="76" y="132" width="328" height="9" rx="3" fill="#191B1E"/>
             <g class="paper-cutout">
               <path d="M240 108C218 98 182 98 160 106V132C182 124 218 124 240 132C262 124 298 124 320 132V106C298 98 262 98 240 108Z" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.5" stroke-linejoin="round"/>
             </g>`,
            `<g class="paper-cutout-hero anim-float">
               <rect x="202" y="42" width="76" height="48" rx="4" fill="#FFF1F2" stroke="#191B1E" stroke-width="2.4"/>
               <path d="M202 44L240 68L278 44" stroke="#191B1E" stroke-width="2" stroke-linejoin="round"/>
               <circle cx="240" cy="67" r="6.5" fill="#D92732"/>
             </g>`,
            `<g class="paper-cutout">
               <path d="M108 112H134V124C134 128 131 132 127 132H115C111 132 108 128 108 124V112Z" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.2"/>
               <path class="steam-1" d="M117 106C115 100 119 96 117 89" stroke="#D92732" stroke-width="1.8" stroke-linecap="round"/>
             </g>`
          );

        case 'lt-2': // Close-up on the unfolded letter: neat balanced lines, no signature or date
          return wrapDiorama(
            calmSky + `<ellipse cx="240" cy="88" rx="180" ry="74" fill="#FFF1F2" opacity="0.75"/>`,
            ``,
            `<rect class="paper-cutout-soft" x="150" y="34" width="180" height="112" rx="8" transform="rotate(-3 240 90)" fill="#F4F5F6"/>`,
            `<g class="paper-cutout-hero anim-float">
               <rect x="152" y="30" width="176" height="114" rx="8" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.6"/>
               <line x1="176" y1="58" x2="304" y2="58" stroke="#191B1E" stroke-width="2.4" stroke-linecap="round"/>
               <line x1="176" y1="76" x2="296" y2="76" stroke="#191B1E" stroke-width="2.4" stroke-linecap="round"/>
               <line x1="176" y1="94" x2="278" y2="94" stroke="#D92732" stroke-width="2.6" stroke-linecap="round"/>
               <!-- Empty unsigned/undated corner -->
               <line x1="176" y1="122" x2="226" y2="122" stroke="#9CA3AF" stroke-width="1.8" stroke-dasharray="4 4"/>
               <circle cx="298" cy="122" r="5" fill="#FFF1F2" stroke="#D92732" stroke-width="1.8"/>
             </g>`,
            ``
          );

        case 'lt-3': // Two silhouettes across a gentle gap bridged by the crimson letter of apology
          return wrapDiorama(
            warmSky,
            `<path d="M148 110Q240 66 332 110" stroke="#D92732" stroke-width="2.2" stroke-dasharray="6 6" opacity="0.55"/>`,
            `<g class="paper-cutout-hero">
               <!-- Left silhouette -->
               <circle cx="136" cy="76" r="11" fill="#191B1E"/>
               <path d="M116 142L122 96C124 89 146 89 150 96L158 142H116Z" fill="#191B1E"/>
               <!-- Right silhouette -->
               <circle cx="344" cy="76" r="11" fill="#191B1E"/>
               <path d="M322 142L330 96C334 89 356 89 358 96L364 142H322Z" fill="#191B1E"/>
             </g>`,
            `<g class="paper-cutout-hero anim-float">
               <rect x="210" y="64" width="60" height="38" rx="4" fill="#FFF1F2" stroke="#D92732" stroke-width="2.4"/>
               <path d="M210 66L240 86L270 66" stroke="#D92732" stroke-width="2"/>
             </g>`,
            ``
          );

        case 'lt-4': // Carefully tucking the note back into the book, radiating a quiet deeper insight
          return wrapDiorama(
            calmSky + `<ellipse cx="240" cy="82" rx="150" ry="66" fill="#FFF1F2" opacity="0.9"/>`,
            `<g opacity="0.55">
               <line x1="240" y1="32" x2="240" y2="54" stroke="#D92732" stroke-width="2.4" stroke-linecap="round"/>
               <line x1="202" y1="42" x2="216" y2="60" stroke="#D92732" stroke-width="2" stroke-linecap="round"/>
               <line x1="278" y1="42" x2="264" y2="60" stroke="#D92732" stroke-width="2" stroke-linecap="round"/>
             </g>`,
            `<rect class="paper-cutout" x="86" y="136" width="308" height="8" rx="3" fill="#191B1E"/>`,
            `<g class="paper-cutout-hero">
               <rect x="166" y="96" width="148" height="40" rx="6" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.8"/>
               <line x1="166" y1="116" x2="314" y2="116" stroke="#191B1E" stroke-width="1.6" opacity="0.3"/>
               <!-- Crimson bookmark / tucked letter glowing neatly out of the book -->
               <rect x="228" y="68" width="24" height="36" rx="3" fill="#D92732"/>
               <circle cx="240" cy="84" r="3.5" fill="#FFF1F2"/>
             </g>`,
            ``
          );

        // ---------- STORY 5: الطريق الجبلي بعد المطر ----------
        case 'rd-1': // Last rain clearing over autumn hills, mist & wild herbs
          return wrapDiorama(
            warmSky,
            `<path class="paper-cutout-soft" d="M0 132L90 58L170 98L264 38L364 98L480 56V132H0Z" fill="#E6E8EC"/>`,
            `<path class="paper-cutout" d="M0 142L82 88L164 118L244 74L338 118L422 82L480 112V142H0Z" fill="#F4F5F6" stroke="#191B1E" stroke-width="2"/>`,
            `<g class="paper-cutout-soft">
               <path class="anim-drift" d="M74 116Q150 104 226 116" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="0.75"/>
               <path class="anim-drift" d="M268 108Q344 96 420 108" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="0.7" style="animation-delay:1.5s"/>
             </g>`,
            `<g>
               <line class="rain-drop" x1="112" y1="18" x2="104" y2="38" stroke="#191B1E" stroke-width="1.6" opacity="0.45"/>
               <line class="rain-drop" x1="216" y1="14" x2="208" y2="34" stroke="#D92732" stroke-width="1.6" opacity="0.5" style="animation-delay:0.5s"/>
               <line class="rain-drop" x1="336" y1="20" x2="328" y2="40" stroke="#191B1E" stroke-width="1.6" opacity="0.4" style="animation-delay:0.9s"/>
             </g>`
          );

        case 'rd-2': // Car moving slowly along winding mountain road beside flowing water channel
          return wrapDiorama(
            warmSky,
            `<path class="paper-cutout-soft" d="M0 130L100 66L190 104L296 44L396 100L480 68V130H0Z" fill="#ECEEF1"/>`,
            `<g class="paper-cutout-soft" fill="#191B1E" opacity="0.72">
               <polygon points="74,132 82,102 90,132"/>
               <polygon points="368,132 376,98 384,132"/>
             </g>
             <path d="M0 136Q140 124 250 136T480 130" stroke="#191B1E" stroke-width="3"/>
             <!-- Side water stream ripples -->
             <path class="anim-wave" d="M0 148Q60 142 120 148T240 148T360 148T480 148" stroke="#D92732" stroke-width="1.8" opacity="0.55"/>`,
            `<g class="paper-cutout-hero anim-car-bounce">
               <ellipse cx="240" cy="134" rx="34" ry="4" fill="#191B1E" opacity="0.22"/>
               <path d="M204 126V117C204 114 207 112 211 112H220L229 100H250L259 112H267C271 112 274 114 274 117V126H204Z" fill="#191B1E"/>
               <path d="M231 103H248L255 112H224L231 103Z" fill="#FFF1F2"/>
               <rect x="203" y="115" width="4" height="6" rx="1" fill="#D92732"/>
               <circle cx="222" cy="127" r="6" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.5"/>
               <circle cx="222" cy="127" r="2.2" fill="#D92732"/>
               <circle cx="256" cy="127" r="6" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.5"/>
               <circle cx="256" cy="127" r="2.2" fill="#D92732"/>
             </g>`,
            ``
          );

        case 'rd-3': // Leaving city noise behind on the left, opening into peaceful hills ahead
          return wrapDiorama(
            warmSky,
            `<g opacity="0.45">
               <!-- Fading distant noisy city silhouette on the left -->
               <path d="M18 136V90H36V76H54V96H74V70H94V136H18Z" fill="#9CA3AF"/>
             </g>`,
            `<path class="paper-cutout" d="M174 136L258 66L334 108L416 54L480 96V136H174Z" fill="#F4F5F6" stroke="#191B1E" stroke-width="2"/>`,
            `<g class="paper-cutout-hero">
               <path d="M60 144Q210 132 420 134" stroke="#191B1E" stroke-width="2.6" stroke-dasharray="10 8"/>
               <circle cx="386" cy="52" r="20" fill="#FFF1F2" stroke="#D92732" stroke-width="1.8"/>
             </g>`,
            ``
          );

        case 'rd-4': // Car paused at serene mountain overlook facing the warm crimson sun
        default:
          return wrapDiorama(
            warmSky,
            `<g class="paper-cutout-soft anim-float">
               <circle cx="336" cy="64" r="42" fill="#FFF1F2"/>
               <circle cx="336" cy="64" r="24" fill="#FFFFFF" stroke="#D92732" stroke-width="2"/>
               <circle cx="336" cy="64" r="10" fill="#D92732" opacity="0.22"/>
             </g>`,
            `<path class="paper-cutout" d="M0 142L96 86L186 118L296 72L398 118L480 86V142H0Z" fill="#F4F5F6" stroke="#191B1E" stroke-width="2"/>`,
            `<g class="paper-cutout-hero">
               <path d="M110 132V123C110 120 113 118 117 118H126L135 106H156L165 118H173C177 118 180 120 180 123V132H110Z" fill="#191B1E"/>
               <path d="M137 109H154L161 118H130L137 109Z" fill="#FFF1F2"/>
               <rect x="109" y="121" width="4" height="6" rx="1" fill="#D92732"/>
               <circle cx="128" cy="133" r="6" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.5"/>
               <circle cx="162" cy="133" r="6" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.5"/>
             </g>`,
            ``
          );
      }
    }
