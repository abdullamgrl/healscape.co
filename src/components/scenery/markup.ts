/*
 * Hand-drawn Kerala scenery for the website, as SVG markup (static, written by us).
 * Shared shapes (palm, fishing net, houseboat, flower) and gradients live in sceneDefs,
 * which the site layout renders once; the scenes reference them with <use href="#...">.
 * Coordinates: dawn scene x -320..1600 (the 1280-wide design plus room for wide screens),
 * care banner 1152 x 320, night scene x -640..1280.
 */

export const sceneDefs = String.raw`<g id="hsFrond"><path d="M0 0 C 34 -30 92 -34 132 4 C 118 -6 104 -9 94 -7 C 70 -17 34 -13 0 0 Z"></path><path d="M6 -2 C 40 -20 84 -22 124 0" fill="none" stroke="#0d3b34" stroke-opacity=".25" stroke-width="1.5"></path></g>
<g id="hsCrown">
<g fill="#174f3d"><use href="#hsFrond" transform="rotate(-78)"></use><use href="#hsFrond" transform="scale(-1 1) rotate(-78)"></use><use href="#hsFrond" transform="rotate(-40)"></use><use href="#hsFrond" transform="scale(-1 1) rotate(-40)"></use></g>
<g fill="#226b51"><use href="#hsFrond" transform="rotate(-8)"></use><use href="#hsFrond" transform="scale(-1 1) rotate(-8)"></use></g>
<g fill="#2b7d5e"><use href="#hsFrond" transform="rotate(28)"></use><use href="#hsFrond" transform="scale(-1 1) rotate(28)"></use><use href="#hsFrond" transform="rotate(62) scale(.8)"></use></g>
<circle cx="-6" cy="8" r="6.5" fill="#6b4a2a"></circle><circle cx="7" cy="9" r="6.5" fill="#5a3d22"></circle><circle cx="1" cy="15" r="6" fill="#7a5532"></circle>
</g>
<g id="hsTiny" fill="none" stroke="currentColor" stroke-linecap="round"><path d="M0 0 C 1 -8 2 -16 1 -24" stroke-width="1.8"></path><path d="M1 -24 q -8 -3 -13 4 M1 -24 q 8 -3 13 4 M1 -24 q -4 -8 -12 -7 M1 -24 q 4 -8 12 -7 M1 -24 q 1 -8 -1 -11" stroke-width="2.4"></path></g>
<g id="hsNet" stroke="currentColor" fill="none" stroke-linecap="round">
<rect x="-46" y="-3" width="104" height="6" fill="currentColor" stroke="none"></rect>
<path d="M-40 3 V 24 M-16 3 V 24 M10 3 V 24 M34 3 V 24 M54 3 V 22" stroke-width="3"></path>
<path d="M-26 -2 L0 -38 L26 -2" stroke-width="4"></path>
<path d="M0 -38 L260 -212" stroke-width="5.5"></path>
<path d="M0 -38 L-112 -112" stroke-width="4"></path>
<path d="M260 -212 Q 80 -170 -112 -112" stroke-width="1.4"></path>
<path d="M260 -212 L180 -82 M260 -212 L226 -62 M260 -212 L292 -62 M260 -212 L340 -86" stroke-width="2.4"></path>
<path d="M-62 -79 V -50 M-82 -92 V -58 M-102 -105 V -70" stroke-width="1.3"></path>
<circle cx="-62" cy="-46" r="5" fill="currentColor" stroke="none"></circle><circle cx="-82" cy="-54" r="5.5" fill="currentColor" stroke="none"></circle><circle cx="-102" cy="-66" r="5" fill="currentColor" stroke="none"></circle>
<path d="M180 -82 L226 -62 L292 -62 L340 -86 Q 262 0 180 -82 Z" stroke-width="1.6"></path>
<g stroke-width=".9" opacity=".8"><path d="M200 -73 V -65 M220 -64 V -52 M240 -62 V -46 M261 -62 V -42 M280 -62 V -46 M300 -62 V -53 M320 -75 V -67"></path><path d="M194 -74 Q 262 -30 328 -79 M210 -65 Q 262 -40 312 -68"></path></g>
</g>
<g id="hsBoat">
<path d="M0 -12 C 20 -8 30 8 60 12 L 280 12 C 310 8 322 -8 342 -16 C 332 4 312 26 280 30 L 60 30 C 30 26 10 6 0 -12 Z" fill="#5b3720"></path>
<path d="M30 14 L 312 14" stroke="#8a5a32" stroke-width="2"></path>
<clipPath id="hsRoofClip"><path d="M50 12 C 60 -40 100 -58 170 -58 C 240 -58 282 -40 292 12 Z"></path></clipPath>
<path d="M50 12 C 60 -40 100 -58 170 -58 C 240 -58 282 -40 292 12 Z" fill="#d9a352"></path>
<g clip-path="url(#hsRoofClip)" stroke="#b47b36" stroke-width="2" fill="none"><path d="M70 12 C 80 -30 110 -50 140 -58 M100 12 C 106 -30 124 -50 150 -60 M132 12 C 134 -30 146 -54 162 -60 M170 12 V -60 M208 12 C 206 -30 194 -54 178 -60 M240 12 C 234 -30 216 -50 190 -60 M270 12 C 260 -30 230 -50 200 -58"></path><path d="M40 -20 H 300 M40 -40 H 300" stroke-opacity=".5"></path></g>
<g fill="#2b1d12" fill-opacity=".72"><path d="M78 12 v -10 a 11 11 0 0 1 22 0 v 10 Z"></path><path d="M118 12 v -12 a 11 11 0 0 1 22 0 v 12 Z"></path><path d="M158 12 v -13 a 11 11 0 0 1 22 0 v 13 Z"></path><path d="M198 12 v -12 a 11 11 0 0 1 22 0 v 12 Z"></path><path d="M238 12 v -10 a 11 11 0 0 1 22 0 v 10 Z"></path></g>
<path d="M300 12 L 300 -30" stroke="#5b3720" stroke-width="3"></path>
</g>
<g id="hsFlower"><circle cx="0" cy="-6" r="5.5"></circle><circle cx="5.7" cy="-1.9" r="5.5"></circle><circle cx="3.5" cy="4.9" r="5.5"></circle><circle cx="-3.5" cy="4.9" r="5.5"></circle><circle cx="-5.7" cy="-1.9" r="5.5"></circle></g>


<linearGradient id="hsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4f0e9"></stop><stop offset=".45" stop-color="#fbeacb"></stop><stop offset=".85" stop-color="#f9cd94"></stop><stop offset="1" stop-color="#f5b97f"></stop></linearGradient>
<radialGradient id="hsSunGlow"><stop offset="0" stop-color="#fff6dc" stop-opacity=".95"></stop><stop offset=".3" stop-color="#fcd98a" stop-opacity=".55"></stop><stop offset="1" stop-color="#f9cd94" stop-opacity="0"></stop></radialGradient>
<linearGradient id="hsWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1c48f"></stop><stop offset=".1" stop-color="#9cc7ac"></stop><stop offset=".5" stop-color="#3f8a70"></stop><stop offset="1" stop-color="#0d3b34"></stop></linearGradient>


<linearGradient id="hmBlend" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2f0e8"></stop><stop offset=".5" stop-color="#f7f1e3"></stop><stop offset="1" stop-color="#fbe4c0"></stop></linearGradient>
<linearGradient id="hmPulse" gradientUnits="userSpaceOnUse" x1="330" y1="0" x2="870" y2="0"><stop offset="0" stop-color="#187052"></stop><stop offset=".55" stop-color="#2f8f7a"></stop><stop offset="1" stop-color="#c98a2c"></stop></linearGradient>


<linearGradient id="ftSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a2430"></stop><stop offset="1" stop-color="#124139"></stop></linearGradient>
<linearGradient id="ftWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f3833"></stop><stop offset="1" stop-color="#05191a"></stop></linearGradient>
<radialGradient id="ftMoonGlow"><stop offset="0" stop-color="#fdf0c8" stop-opacity=".35"></stop><stop offset="1" stop-color="#fdf0c8" stop-opacity="0"></stop></radialGradient>
<mask id="ftMoonMask"><rect x="-640" width="1920" height="470" fill="#ffffff"></rect><circle cx="1144" cy="68" r="30" fill="#000000"></circle></mask>
<filter id="ftBlur" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="2.5"></feGaussianBlur></filter>`;

export const dawnScene = String.raw`<rect x="-320" width="1920" height="500" fill="url(#hsSky)"></rect>
<g class="hs-sunglow"><circle cx="880" cy="392" r="250" fill="url(#hsSunGlow)"></circle></g>
<circle cx="880" cy="392" r="64" fill="#fbbf4f"></circle>
<circle cx="870" cy="382" r="50" fill="#fde3a0" opacity=".35"></circle>
<path d="M-320 440 C -220 428 -110 466 0 452 C 90 420 170 428 250 442 C 330 456 400 414 500 418 C 600 422 650 450 740 440 C 840 430 900 398 1000 410 C 1100 422 1180 436 1280 424 C 1390 414 1500 442 1600 430 L1600 500 L-320 500 Z" fill="#d7e0c6" opacity=".95"></path>
<path d="M-320 470 C -210 476 -100 482 0 478 C 110 462 200 470 300 474 C 420 478 480 458 600 462 C 720 466 800 480 900 470 C 1000 460 1120 474 1280 466 C 1400 460 1500 472 1600 468 L1600 500 L-320 500 Z" fill="#b5ccb0"></path>
<g style="color: #6c9a80">
<path d="M-320 492 C -200 488 -100 496 0 494 C 200 486 400 497 640 491 C 900 486 1100 497 1280 491 C 1400 488 1500 494 1600 492 L1600 504 L-320 504 Z" fill="currentColor"></path>
<ellipse cx="120" cy="492" rx="40" ry="7" fill="currentColor"></ellipse><ellipse cx="350" cy="490" rx="50" ry="8" fill="currentColor"></ellipse><ellipse cx="560" cy="490" rx="44" ry="7" fill="currentColor"></ellipse><ellipse cx="1150" cy="490" rx="60" ry="8" fill="currentColor"></ellipse>
<use href="#hsTiny" x="-286" y="493"></use><use href="#hsTiny" transform="translate(-232 492) scale(1.2)"></use><use href="#hsTiny" x="-150" y="494"></use><use href="#hsTiny" transform="translate(-80 492) scale(1.3)"></use><use href="#hsTiny" transform="translate(1330 492) scale(1.1)"></use><use href="#hsTiny" x="1470" y="493"></use><use href="#hsTiny" transform="translate(1540 492) scale(1.25)"></use><use href="#hsTiny" x="40" y="494"></use><use href="#hsTiny" transform="translate(64 494) scale(1.2)"></use><use href="#hsTiny" x="96" y="492"></use><use href="#hsTiny" transform="translate(150 494) scale(.8)"></use><use href="#hsTiny" transform="translate(178 492) scale(1.3)"></use><use href="#hsTiny" x="236" y="494"></use><use href="#hsTiny" transform="translate(300 492) scale(1.1)"></use><use href="#hsTiny" transform="translate(322 491) scale(1.35)"></use><use href="#hsTiny" x="392" y="493"></use><use href="#hsTiny" transform="translate(462 492) scale(1.2)"></use><use href="#hsTiny" transform="translate(484 493) scale(.85)"></use><use href="#hsTiny" transform="translate(546 491) scale(1.25)"></use><use href="#hsTiny" x="612" y="492"></use><use href="#hsTiny" transform="translate(790 493) scale(1.1)"></use><use href="#hsTiny" transform="translate(1000 492) scale(1.2)"></use><use href="#hsTiny" x="1040" y="493"></use><use href="#hsTiny" transform="translate(1120 492) scale(1.3)"></use><use href="#hsTiny" transform="translate(1146 491) scale(.9)"></use>
</g>
<rect x="-320" y="500" width="1920" height="280" fill="url(#hsWater)"></rect>
<g stroke="#fde7b0" stroke-linecap="round" opacity=".85"><path d="M818 516 H 942" stroke-width="4"></path><path d="M834 534 H 926" stroke-width="3.5"></path><path d="M848 554 H 912" stroke-width="3"></path><path d="M858 578 H 902" stroke-width="2.5"></path><path d="M866 606 H 894" stroke-width="2"></path></g>
<use href="#hsNet" transform="translate(720 506)" style="color: #10392f"></use>
<g opacity=".1"><use href="#hsNet" transform="translate(720 534) scale(1 -.5)" style="color: #10392f"></use></g>
<g class="hs-ripple" stroke="#ffffff" stroke-linecap="round" stroke-width="2" opacity=".35"><path d="M90 560 H 170 M300 548 H 360 M520 572 H 600 M1000 560 H 1060 M140 620 H 250 M640 660 H 720 M60 700 H 120 M420 720 H 520 M-260 580 H -180 M-200 690 H -120 M1340 560 H 1420 M1420 700 H 1500"></path></g>
<g class="hs-ripple slow" stroke="#ffffff" stroke-linecap="round" stroke-width="1.5" opacity=".25"><path d="M220 590 H 270 M720 610 H 790 M960 640 H 1010 M300 680 H 380 M780 740 H 860"></path></g>
<use href="#hsBoat" transform="translate(372 592)"></use>
<g opacity=".2"><use href="#hsBoat" transform="translate(372 652) scale(1 -1)"></use></g>
<g transform="translate(150 664)"><path d="M0 0 Q 60 14 124 0 Q 118 10 102 13 L 22 13 Q 6 10 0 0 Z" fill="#3b2617"></path><circle cx="62" cy="-34" r="6" fill="#1f2c26"></circle><path d="M55 -26 L 69 -26 L 73 1 L 51 1 Z" fill="#1f2c26"></path><path d="M40 -22 L 94 22" stroke="#1f2c26" stroke-width="3" stroke-linecap="round"></path></g>
<g opacity=".18"><path d="M150 678 Q 210 692 274 678" stroke="#0d3b34" stroke-width="10" fill="none"></path></g>
<g><ellipse cx="70" cy="742" rx="34" ry="9" fill="#2a7a5e"></ellipse><ellipse cx="128" cy="756" rx="26" ry="7" fill="#24705a"></ellipse><ellipse cx="40" cy="764" rx="22" ry="6" fill="#2f8566"></ellipse><g transform="translate(78 736)"><use href="#hsFlower" fill="#fbeff1" transform="scale(1.2)"></use><circle r="3.5" fill="#f2b441"></circle></g><g transform="translate(132 750) scale(.8)"><use href="#hsFlower" fill="#f6c9d2"></use><circle r="3" fill="#f2b441"></circle></g></g>
<path d="M1600 536 L1280 548 C 1200 560 1120 596 1066 640 C 1028 672 1008 724 998 780 L1600 780 Z" fill="#123f36"></path>
<path d="M1600 590 L1280 600 C 1220 610 1160 640 1120 680 C 1090 712 1080 750 1078 780 L1600 780 Z" fill="#0d3530"></path>
<g stroke="#2b7d5e" stroke-width="2.5" stroke-linecap="round" fill="none"><path d="M1060 660 q 4 -18 12 -26 M1068 660 q 0 -16 -8 -24 M1100 630 q 4 -16 12 -22 M1108 630 q -2 -14 -10 -20 M1022 712 q 4 -18 12 -24 M1030 712 q 0 -16 -8 -22"></path></g>
<path d="M1141 612 Q 1112 410 1058 236 L1068 234 Q 1130 410 1161 612 Z" fill="#4a3424"></path>
<g stroke="#2e2015" stroke-width="1.4" opacity=".55"><path d="M1144 560 h 14 M1136 500 h 13 M1126 440 h 12 M1114 390 h 11 M1100 340 h 10 M1086 292 h 9 M1076 260 h 8"></path></g>
<use href="#hsCrown" transform="translate(1063 236) scale(1.1)"></use>
<path d="M1220 604 Q 1250 380 1224 176 L1234 176 Q 1264 380 1240 604 Z" fill="#3f2c1e"></path>
<use href="#hsCrown" transform="translate(1229 176) rotate(8) scale(.95)"></use>
<path d="M1330 600 Q 1360 420 1420 262 L1430 264 Q 1374 420 1350 600 Z" fill="#4a3424"></path><use href="#hsCrown" transform="translate(1425 262) scale(1.05)"></use><path d="M-320 610 C -260 618 -204 652 -176 700 C -158 732 -150 760 -148 780 L-320 780 Z" fill="#123f36"></path><path d="M-246 650 Q -236 470 -196 312 L-186 314 Q -222 470 -228 650 Z" fill="#4a3424"></path><use href="#hsCrown" transform="translate(-191 312)"></use><g transform="translate(150 -40)" stroke="#0d3b34" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".7"><path d="M690 210 q 7 -7 14 0 q 7 -7 14 0"></path><path d="M726 192 q 6 -6 12 0 q 6 -6 12 0"></path><path d="M752 222 q 5 -5 10 0 q 5 -5 10 0"></path></g>`;

export const careBanner = String.raw`<rect width="1152" height="320" rx="28" fill="url(#hmBlend)"></rect>
<ellipse cx="190" cy="284" rx="160" ry="12" fill="#cfe3d6"></ellipse>
<rect x="66" y="176" width="52" height="106" rx="4" fill="#f3f8f5" stroke="#b9d6c7" stroke-width="2"></rect>
<rect x="262" y="150" width="56" height="132" rx="4" fill="#f3f8f5" stroke="#b9d6c7" stroke-width="2"></rect>
<rect x="110" y="110" width="160" height="172" rx="6" fill="#ffffff" stroke="#b9d6c7" stroke-width="2"></rect>
<g fill="#bfe2d2"><rect x="124" y="128" width="18" height="16" rx="2"></rect><rect x="152" y="128" width="18" height="16" rx="2"></rect><rect x="180" y="128" width="18" height="16" rx="2"></rect><rect x="208" y="128" width="18" height="16" rx="2"></rect><rect x="236" y="128" width="18" height="16" rx="2"></rect><rect x="124" y="156" width="18" height="16" rx="2"></rect><rect x="152" y="156" width="18" height="16" rx="2"></rect><rect x="180" y="156" width="18" height="16" rx="2"></rect><rect x="208" y="156" width="18" height="16" rx="2"></rect><rect x="236" y="156" width="18" height="16" rx="2"></rect><rect x="124" y="184" width="18" height="16" rx="2"></rect><rect x="152" y="184" width="18" height="16" rx="2"></rect><rect x="180" y="184" width="18" height="16" rx="2"></rect><rect x="208" y="184" width="18" height="16" rx="2"></rect><rect x="236" y="184" width="18" height="16" rx="2"></rect><rect x="124" y="212" width="18" height="16" rx="2"></rect><rect x="152" y="212" width="18" height="16" rx="2"></rect><rect x="208" y="212" width="18" height="16" rx="2"></rect><rect x="236" y="212" width="18" height="16" rx="2"></rect><rect x="78" y="192" width="28" height="14" rx="2"></rect><rect x="78" y="222" width="28" height="14" rx="2"></rect><rect x="274" y="168" width="32" height="14" rx="2"></rect><rect x="274" y="198" width="32" height="14" rx="2"></rect><rect x="274" y="228" width="32" height="14" rx="2"></rect></g>
<rect x="160" y="242" width="60" height="8" rx="2" fill="#0d3b34"></rect><rect x="170" y="250" width="40" height="32" fill="#187052"></rect><path d="M190 250 V 282" stroke="#e2f0e8" stroke-width="1.5"></path>
<rect x="188" y="100" width="4" height="10" fill="#9cc7b3"></rect><circle cx="190" cy="86" r="18" fill="#1f8a64"></circle><rect x="185" y="75" width="10" height="22" rx="1.5" fill="#ffffff"></rect><rect x="179" y="81" width="22" height="10" rx="1.5" fill="#ffffff"></rect>
<g style="color: #1f8a64"><use href="#hsTiny" transform="translate(48 284) scale(2.3)"></use><use href="#hsTiny" transform="translate(336 284) scale(2.6)"></use></g>
<path d="M330 236 L380 236 Q 392 220 404 236 L420 236 L430 250 L446 150 L462 268 L474 236 L500 236 Q 518 210 536 236 L566 236 C 596 236 606 204 636 204 C 666 204 676 266 706 266 C 736 266 746 198 776 198 C 806 198 816 262 846 252 C 860 247 866 236 876 230" fill="none" stroke="url(#hmPulse)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity=".12"></path>
<path d="M330 236 L380 236 Q 392 220 404 236 L420 236 L430 250 L446 150 L462 268 L474 236 L500 236 Q 518 210 536 236 L566 236 C 596 236 606 204 636 204 C 666 204 676 266 706 266 C 736 266 746 198 776 198 C 806 198 816 262 846 252 C 860 247 866 236 876 230" fill="none" stroke="url(#hmPulse)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M1030 232 C 1050 150 1096 96 1132 58 C 1146 120 1120 196 1064 234 Z" fill="#7cc49e"></path><path d="M1040 230 C 1066 170 1100 116 1130 64" stroke="#4f9e76" stroke-width="2" fill="none"></path><path d="M1060 200 l 24 -8 M1072 176 l 24 -10 M1086 150 l 22 -12 M1100 124 l 20 -12 M1056 210 l -8 -16 M1068 186 l -8 -18 M1082 160 l -6 -18" stroke="#4f9e76" stroke-width="1.4"></path>
<path d="M880 226 C 870 190 862 160 868 124" stroke="#3f8a5f" stroke-width="2.4" fill="none"></path>
<g fill="#3f9a6c"><ellipse cx="860" cy="196" rx="11" ry="5" transform="rotate(-30 860 196)"></ellipse><ellipse cx="880" cy="180" rx="11" ry="5" transform="rotate(25 880 180)"></ellipse><ellipse cx="858" cy="160" rx="11" ry="5" transform="rotate(-35 858 160)"></ellipse><ellipse cx="878" cy="146" rx="10" ry="4.5" transform="rotate(30 878 146)"></ellipse><ellipse cx="866" cy="122" rx="9" ry="4.5" transform="rotate(-80 866 122)"></ellipse></g>
<ellipse cx="990" cy="298" rx="124" ry="10" fill="#ead3a5"></ellipse>
<path d="M955 298 L1025 298 L1032 310 L948 310 Z" fill="#a86f20"></path>
<path d="M868 226 C 878 286 938 302 990 302 C 1042 302 1102 286 1112 226 Z" fill="#c98a2c"></path>
<path d="M890 240 C 904 272 936 288 972 292" stroke="#e8b456" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"></path>
<path d="M880 254 C 940 270 1040 270 1100 254" stroke="#a86f20" stroke-width="2" fill="none" opacity=".5"></path>
<ellipse cx="990" cy="226" rx="124" ry="22" fill="#e7b65a"></ellipse>
<ellipse cx="990" cy="226" rx="108" ry="15" fill="#8ccfb7"></ellipse>
<ellipse cx="990" cy="226" rx="62" ry="8" fill="none" stroke="#d7f0e5" stroke-width="1.5"></ellipse><ellipse cx="990" cy="226" rx="88" ry="11.5" fill="none" stroke="#d7f0e5" stroke-width="1.2" opacity=".7"></ellipse>
<ellipse cx="934" cy="227" rx="11" ry="4" fill="#2f8a5f" transform="rotate(-12 934 227)"></ellipse><ellipse cx="1046" cy="224" rx="12" ry="4" fill="#2f8a5f" transform="rotate(14 1046 224)"></ellipse>
<g transform="translate(958 222) scale(.85 .55)"><use href="#hsFlower" fill="#f2b441"></use><circle r="3" fill="#c0662b"></circle></g>
<g transform="translate(1018 228) scale(.95 .6)"><use href="#hsFlower" fill="#e2584a"></use><circle r="3" fill="#f6d36b"></circle></g>
<g transform="translate(992 216) scale(.8 .5)"><use href="#hsFlower" fill="#fff7ea"></use><circle r="3" fill="#f2b441"></circle></g>
<g transform="translate(1066 230) scale(.6 .4)"><use href="#hsFlower" fill="#f2b441"></use></g>
<g transform="translate(916 232) scale(.6 .4)"><use href="#hsFlower" fill="#fff7ea"></use></g>`;

export const nightScene = String.raw`<rect x="-640" width="1920" height="330" fill="url(#ftSky)"></rect>
<circle cx="1130" cy="80" r="110" fill="url(#ftMoonGlow)"></circle>
<circle cx="1130" cy="80" r="32" fill="#fdf0c8" mask="url(#ftMoonMask)"></circle>
<g fill="#ffffff"><circle cx="-520" cy="60" r="1.2"></circle><circle class="hs-star" cx="-380" cy="130" r="1.4"></circle><circle cx="-220" cy="40" r="1"></circle><circle cx="-60" cy="180" r="1.1"></circle><circle class="hs-star" cx="120" cy="70" r="1.3"></circle><circle cx="300" cy="150" r="1"></circle><circle class="hs-star" cx="470" cy="40" r="1.4"></circle><circle class="hs-star" cx="720" cy="40" r="1.4"></circle><circle cx="780" cy="90" r="1"></circle><circle class="hs-star" cx="860" cy="30" r="1.6" style="animation-delay: 1s"></circle><circle cx="930" cy="140" r="1"></circle><circle cx="990" cy="40" r="1.2"></circle><circle class="hs-star" cx="1140" cy="50" r="1.5" style="animation-delay: 2s"></circle><circle cx="1210" cy="120" r="1"></circle><circle cx="1180" cy="20" r="1.2"></circle><circle class="hs-star" cx="640" cy="110" r="1.2" style="animation-delay: 3s"></circle><circle cx="1240" cy="200" r="1"></circle><circle cx="820" cy="170" r="1.1"></circle><circle class="hs-star" cx="700" cy="200" r="1.3" style="animation-delay: .5s"></circle></g>
<path d="M-640 312 C -440 300 -200 322 0 318 C 160 300 300 312 460 306 C 620 300 760 290 900 300 C 1040 310 1160 298 1280 304 L1280 332 L-640 332 Z" fill="#0b2d2e"></path>
<rect x="-640" y="330" width="1920" height="140" fill="url(#ftWater)"></rect>
<g stroke="#fdf0c8" stroke-linecap="round" opacity=".5"><path d="M1090 346 H 1170" stroke-width="3"></path><path d="M1102 364 H 1158" stroke-width="2.5"></path><path d="M1112 384 H 1148" stroke-width="2"></path><path d="M1120 408 H 1140" stroke-width="1.6"></path></g>
<use href="#hsNet" transform="translate(800 334) scale(.78)" style="color: #04161a"></use>
<use href="#hsNet" transform="translate(640 332) scale(.45)" style="color: #082426"></use>
<path d="M1196 470 C 1196 400 1180 330 1150 300 L1160 296 C 1192 330 1210 400 1214 470 Z" fill="#04161a"></path>
<g transform="translate(1154 298) scale(.9) rotate(-10)" fill="#04161a"><use href="#hsFrond" transform="rotate(-78)"></use><use href="#hsFrond" transform="scale(-1 1) rotate(-78)"></use><use href="#hsFrond" transform="rotate(-40)"></use><use href="#hsFrond" transform="scale(-1 1) rotate(-40)"></use><use href="#hsFrond" transform="rotate(-8)"></use><use href="#hsFrond" transform="scale(-1 1) rotate(-8)"></use><use href="#hsFrond" transform="rotate(28)"></use><use href="#hsFrond" transform="scale(-1 1) rotate(28)"></use></g>
<path d="M1262 470 C 1262 380 1252 260 1236 200 L1246 198 C 1266 260 1278 380 1280 470 Z" fill="#04161a"></path>
<g transform="translate(1241 200) scale(.85)" fill="#04161a"><use href="#hsFrond" transform="rotate(-78)"></use><use href="#hsFrond" transform="scale(-1 1) rotate(-78)"></use><use href="#hsFrond" transform="rotate(-40)"></use><use href="#hsFrond" transform="scale(-1 1) rotate(-40)"></use><use href="#hsFrond" transform="rotate(-8)"></use><use href="#hsFrond" transform="scale(-1 1) rotate(-8)"></use><use href="#hsFrond" transform="rotate(28)"></use><use href="#hsFrond" transform="scale(-1 1) rotate(28)"></use></g>
<path d="M1280 400 C 1220 404 1170 420 1130 470 L1280 470 Z" fill="#04161a"></path>
<g fill="#ffd27a" filter="url(#ftBlur)"><circle class="hs-fly" cx="1120" cy="380" r="3"></circle><circle class="hs-fly b" cx="1170" cy="250" r="2.6"></circle><circle class="hs-fly c" cx="1060" cy="300" r="2.4"></circle><circle class="hs-fly" cx="980" cy="390" r="2.2" style="animation-delay: .6s"></circle><circle class="hs-fly b" cx="1230" cy="330" r="2.8"></circle><circle class="hs-fly c" cx="900" cy="350" r="2"></circle></g>
<g fill="#ffe6a8"><circle class="hs-fly" cx="1120" cy="380" r="1.2"></circle><circle class="hs-fly b" cx="1170" cy="250" r="1"></circle><circle class="hs-fly c" cx="1060" cy="300" r="1"></circle><circle class="hs-fly" cx="980" cy="390" r="1" style="animation-delay: .6s"></circle><circle class="hs-fly b" cx="1230" cy="330" r="1.1"></circle><circle class="hs-fly c" cx="900" cy="350" r="1"></circle></g>`;
