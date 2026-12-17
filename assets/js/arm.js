(() => {
  // Rigid parts traced in the original drawings' coordinates. The overlapping
  // edges sit behind the bearing covers as the links turn.
  const landscapeArm = {
    image: 'assets/images/home/arm.png',
    width: 750,
    height: 600,
    // Keep the motor housing continuous under the moving shoulder.
    socket: 'M377 315 L397 290 L436 304 L510 315 L520 361 L383 368Z',

    jaws: [
      'M95 315L107 317L101 334L96 371H77V342Z',
      'M143 328L157 333L142 370L114 379V350L131 344Z'
    ],

    shoulder: {
      x: 461,
      y: 343,
      angle: -1.8,
      path: `M377 322 L412 274 Q455 209 474 174 L492 122
      Q515 78 559 97 Q594 105 590 151 L528 245 L497 316 Q453 288 427 341 Z
      M454 100 Q481 47 550 58 C627 74 624 198 575 226
      C530 252 514 257 515 327 L503 327 C492 267 529 238 561 217
      C616 169 596 74 537 73 Q493 68 467 105 Z`
    },

    elbow: {
      x: 548,
      y: 143,
      angle: -4,
      path: `M204 218 Q214 157 258 162 L284 164 L406 125
      L418 111 L447 100 L449 91 L480 86 Q522 72 557 95
      Q505 87 501 189 L470 180 L320 231 L253 253 L214 264 Z`
    },

    wrist: {
      x: 208,
      y: 237,
      angle: 9,
      path: `M136 268 L134 251 L148 237 Q145 190 197 194
      Q247 204 231 249 L198 270 Q189 291 170 293 L158 312
      L169 327 L141 371 L116 379 L115 352 L131 329 L112 324
      L94 370 L80 368 L79 343 L93 308 L113 296 L125 275 Z`
    }
  };

  const portraitArm = {
    image: 'assets/images/home/arm-mobile.jpg',
    width: 484,
    height: 860,
    socket: 'M179 512 L214 487 L266 506 L312 514 L315 578 L181 579Z',

    jaws: [
      'M25 188L41 190L32 212L30 249H8V214Z',
      'M83 200L100 207L84 242L51 259V227L69 220Z'
    ],

    shoulder: {
      x: 270,
      y: 555,
      angle: 2,
      path: `M183 520 L224 473 L289 300 L281 232
      L324 190 L386 195 Q429 207 426 267 L388 323 L309 533
      Q248 502 227 567 Z
      M352 164 C414 109 481 228 419 304 C348 384 326 492 337 551
      L321 551 C300 471 354 348 406 296 C449 238 418 141 360 174 Z`
    },

    elbow: {
      x: 383,
      y: 258,
      angle: -6,
      path: `M119 102 L145 57 L185 58 L192 53 L228 67
      L227 84 L317 147 L336 149 L349 157 L354 148 L379 166 L403 201
      Q336 181 333 245 L222 166 L159 138 L128 143 Z`
    },

    wrist: {
      x: 145,
      y: 96,
      angle: -6,
      path: `M79 91 Q87 43 117 51 Q181 59 174 105
      Q159 134 131 130 L111 158 L99 181 L110 193 L83 244
      L54 258 L51 230 L69 203 L45 199 L27 250 L10 248
      L9 212 L18 176 L36 159 L55 133 L62 111 Z`
    }
  };

  function clipPath(id, path) {
    return `<clipPath id="${id}"><path d="${path}"/></clipPath>`;
  }

  function renderJaw(path, index) {
    const offset = index === 0 ? '6px, 1px' : '-6px, -1px';

    return `
      <path d="${path}" fill="black"/>
      <g class="joint" style="--stroke: translate(${offset})">
        <use href="#drawing" clip-path="url(#jaw-${index})"/>
      </g>`;
  }

  function renderJoint({ x, y, angle }, id, child, grip = '') {
    return `
      <g class="joint" style="transform-origin: ${x}px ${y}px; --stroke: rotate(${angle}deg)">
        ${child}
        <use href="#drawing" clip-path="url(#${id})"/>
        ${grip}
      </g>`;
  }

  function renderArm({ image, width, height, socket, jaws, shoulder, elbow, wrist }) {
    const parts = [shoulder, elbow, wrist];
    const jawClips = jaws.map((path, i) => clipPath('jaw-' + i, path));
    const partClips = parts.map(({ path }, i) => clipPath('part-' + i, path));
    const cutouts = parts.map(({ path }) =>
      `<path d="${path}" fill="black" stroke="black" stroke-width="2"/>`
    );

    // The wrist moves with the elbow, and both move with the shoulder.
    const grip = jaws.map(renderJaw).join('');
    const hand = renderJoint(wrist, 'part-2', '', grip);
    const forearm = renderJoint(elbow, 'part-1', hand);
    const links = renderJoint(shoulder, 'part-0', forearm);

    return `
      <svg aria-hidden="true" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMaxYMid meet">
        <defs>
          <image id="drawing" href="${image}" width="${width}" height="${height}" preserveAspectRatio="none"/>
          ${jawClips.join('')}
          ${clipPath('socket', socket)}
          ${partClips.join('')}
        </defs>

        <g id="pedestal">
          <use href="#drawing"/>
          ${cutouts.join('')}
          <use href="#drawing" clip-path="url(#socket)"/>
        </g>

        ${links}
      </svg>`;
  }

  function initArm(arm) {
    const portrait = matchMedia('(max-width: 740px)');
    let releaseTimer;

    function drawArm() {
      arm.innerHTML = renderArm(portrait.matches ? portraitArm : landscapeArm);
    }

    function moveArm(durationMs) {
      clearTimeout(releaseTimer);
      arm.classList.add('moving');
      releaseTimer = setTimeout(() => arm.classList.remove('moving'), durationMs);
    }

    drawArm();
    portrait.addEventListener('change', drawArm);

    // The button animates once. Resizing only replaces the drawing inside it.
    const hint = () => moveArm(300);
    const cancelHint = () => arm.removeEventListener('animationend', hint);

    arm.addEventListener('animationend', hint, { once: true });
    arm.addEventListener('pointerenter', cancelHint, { once: true });
    arm.addEventListener('click', () => {
      cancelHint();
      moveArm(700);
    });
  }

  initArm(document.querySelector('.arm'));
})();
