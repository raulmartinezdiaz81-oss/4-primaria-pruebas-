/* =========================================================================
   MÓDULO DE JUEGOS EDUCATIVOS · 4º PRIMARIA (asignaturas/juegos.js)
   - Conecta con window.JUEGOS_EDUCATIVOS y suma puntos al perfil de 4º.
   - Incorpora selección sin repetición de retos por partida y el Tycoon
     infinito "Ciudad del Euro" estilo Roblox con diseño compacto y limpio.
   ========================================================================= */
(function () {
  window.JUEGOS_EDUCATIVOS = window.JUEGOS_EDUCATIVOS || [];

  function createMiniGame(meta, renderRoundFn) {
    return {
      id: meta.id,
      icon: meta.icon,
      name: meta.name,
      desc: meta.desc,
      badge: meta.badge,
      subj: meta.subj,
      bg: meta.bg,
      mount: function (container, api) {
        let round = 1;
        const maxRounds = 6;
        let score = 0;
        let timeLeft = 60;
        let usedIndices = new Set();

        container.innerHTML = [
          '<div class="card" style="gap:14px;">',
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding-bottom:10px;border-bottom:1px solid var(--border);">',
              '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">',
                '<span class="round-badge">' + meta.icon + ' ' + meta.name + '</span>',
                '<span id="g4-round" style="font-weight:800;color:var(--muted);font-size:0.86rem;">Ronda 1/' + maxRounds + '</span>',
              '</div>',
              '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">',
                '<span id="g4-timer" style="font-weight:900;color:#ea580c;">⏱ 60s</span>',
                '<span id="g4-score" style="font-weight:900;color:#15803d;">⭐ +0 pts</span>',
              '</div>',
            '</div>',
            '<div id="g4-canvas" style="min-height:200px;"></div>',
            '<div id="g4-msg" class="feedback-box" style="display:none;"></div>',
            '<div style="display:flex;justify-content:flex-end;gap:10px;">',
              '<button type="button" class="btn-primary" id="g4-next" style="display:none;max-width:220px;">Siguiente ➔</button>',
            '</div>',
          '</div>'
        ].join('');

        const canvas = container.querySelector('#g4-canvas');
        const msgBox = container.querySelector('#g4-msg');
        const nextBtn = container.querySelector('#g4-next');
        const roundLbl = container.querySelector('#g4-round');
        const timerLbl = container.querySelector('#g4-timer');
        const scoreLbl = container.querySelector('#g4-score');

        function award(pts, subjId) {
          score += pts;
          scoreLbl.textContent = '⭐ +' + score + ' pts';
          api.addPoints(pts, subjId || meta.subj);
        }

        function showFeedback(text, ok) {
          msgBox.style.display = 'block';
          msgBox.className = 'feedback-box visible ' + (ok ? 'is-correct' : 'is-wrong');
          msgBox.innerHTML = '<div class="feedback-header">' + (ok ? '🎉 ¡Excelente!' : '💡 ¡Repasa este dato!') + '</div><div>' + text + '</div>';
          nextBtn.style.display = 'inline-flex';
        }

        function hideFeedback() {
          msgBox.style.display = 'none';
          nextBtn.style.display = 'none';
        }

        function pickUnique(list) {
          const avail = [];
          for (let i = 0; i < list.length; i++) {
            if (!usedIndices.has(i)) avail.push(i);
          }
          if (!avail.length) usedIndices.clear();
          const pool = avail.length ? avail : list.map(function (_, i) { return i; });
          const idx = pool[api.randInt(0, pool.length - 1)];
          usedIndices.add(idx);
          return list[idx];
        }

        function showEnd(title) {
          clearInterval(timerId);
          hideFeedback();
          canvas.innerHTML = [
            '<div style="text-align:center;padding:20px 10px;">',
              '<div style="font-size:3.2rem;">🏆</div>',
              '<h3 style="margin:8px 0 6px;font-size:1.35rem;font-weight:900;">' + title + '</h3>',
              '<p style="margin:0 0 16px;color:var(--muted);font-weight:700;">Has ganado <strong>+' + score + ' puntos</strong> para 4º de Primaria.</p>',
              '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">',
                '<button type="button" class="btn-primary" id="g4-retry" style="max-width:200px;">🔁 Jugar otra vez</button>',
                '<button type="button" class="btn-secondary" id="g4-menu" style="max-width:200px;">🎮 Ver los juegos</button>',
              '</div>',
            '</div>'
          ].join('');
          canvas.querySelector('#g4-retry').addEventListener('click', function () {
            window.GAMES_ENGINE.launch(meta.id);
          });
          canvas.querySelector('#g4-menu').addEventListener('click', api.backToMenu);
        }

        function renderChoice(promptText, options, correctIdx, explanation, pts, subjId) {
          const letters = ['A', 'B', 'C', 'D'];
          canvas.innerHTML = [
            '<div style="text-align:center;">',
              '<p style="font-size:1.2rem;font-weight:900;margin:8px 0 18px;color:#0f172a;">' + promptText + '</p>',
              '<div class="options-grid" style="max-width:540px;margin:0 auto;">',
                options.map(function (opt, i) {
                  return '<button type="button" class="option-btn" data-opt="' + i + '"><span class="option-letter">' + letters[i] + '</span><span>' + opt + '</span></button>';
                }).join(''),
              '</div>',
            '</div>'
          ].join('');

          canvas.querySelectorAll('[data-opt]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              canvas.querySelectorAll('[data-opt]').forEach(function (b) { b.disabled = true; });
              const picked = parseInt(btn.getAttribute('data-opt'), 10);
              if (picked === correctIdx) {
                btn.classList.add('correct');
                award(pts, subjId);
                showFeedback(explanation + ' (+' + pts + ' pts)', true);
              } else {
                btn.classList.add('wrong');
                const right = canvas.querySelector('[data-opt="' + correctIdx + '"]');
                if (right) right.classList.add('correct');
                showFeedback(explanation, false);
              }
            });
          });
        }

        function step() {
          hideFeedback();
          roundLbl.textContent = 'Ronda ' + round + '/' + maxRounds;
          renderRoundFn({
            round: round,
            maxRounds: maxRounds,
            canvas: canvas,
            api: api,
            award: award,
            showFeedback: showFeedback,
            hideFeedback: hideFeedback,
            renderChoice: renderChoice,
            pickUnique: pickUnique
          });
        }

        nextBtn.addEventListener('click', function () {
          if (timeLeft <= 0 || round >= maxRounds) {
            showEnd(timeLeft <= 0 ? '¡Tiempo agotado!' : '¡Partida completada!');
          } else {
            round++;
            step();
          }
        });

        const timerId = setInterval(function () {
          timeLeft--;
          timerLbl.textContent = '⏱ ' + Math.max(0, timeLeft) + 's';
          timerLbl.style.color = timeLeft <= 10 ? '#dc2626' : '#ea580c';
          if (timeLeft <= 0) {
            clearInterval(timerId);
            showEnd('¡Se acabó el tiempo!');
          }
        }, 1000);

        step();
        return function cleanup() {
          clearInterval(timerId);
        };
      }
    };
  }

  // 1. Tablas y Divisiones Exprés (1 al 12)
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'tablas_reto', icon: '✖️', name: 'Tablas y Divisiones (1-12)', desc: 'Multiplicaciones hasta el 12 y divisiones exactas.', badge: '+15 pts', subj: 'mates', bg: 'bg-mates' },
    function (ctx) {
      const isDiv = ctx.round % 2 === 0;
      const a = ctx.api.randInt(3, 12);
      const b = ctx.api.randInt(2, 12);
      const prod = a * b;
      const ans = isDiv ? b : prod;
      const prompt = isDiv ? ('¿Cuánto es ' + prod + ' ÷ ' + a + '?') : ('¿Cuánto es ' + a + ' × ' + b + '?');
      const set = new Set([ans]);
      while (set.size < 4) {
        const c = ans + ctx.api.randInt(-12, 12);
        if (c > 0 && c !== ans) set.add(c);
      }
      const opts = ctx.api.shuffle(Array.from(set));
      ctx.renderChoice(prompt, opts, opts.indexOf(ans), a + ' × ' + b + ' = ' + prod + '.', 15, 'mates');
    }
  ));

  // 2. Memory Trilingüe 4º
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'memory_vocab', icon: '🃏', name: 'Memory Trilingüe 4º', desc: 'Empareja conceptos de Castellano, Valencià e Inglés.', badge: '+25 pts', subj: 'valencia', bg: 'bg-valencia' },
    function (ctx) {
      const bank = [
        { id: '1', a: 'Biblioteca', b: 'Biblioteca / Library', subj: 'ingles' },
        { id: '2', a: 'Bombero', b: 'Bomber / Firefighter', subj: 'ingles' },
        { id: '3', a: 'Al colegio (a+el)', b: 'Al col·legi / To school', subj: 'valencia' },
        { id: '4', a: 'Historia', b: 'La història (sense apòstrof)', subj: 'valencia' },
        { id: '5', a: 'Y cuarto (3:15)', b: 'Quarter past three', subj: 'ingles' },
        { id: '6', a: 'Película', b: 'Pel·lícula / Movie', subj: 'valencia' }
      ];
      const pairs = ctx.api.shuffle(bank).slice(0, 4);
      const cards = ctx.api.shuffle(
        pairs.map(function (p) { return { pid: p.id, txt: p.a, subj: p.subj }; })
          .concat(pairs.map(function (p) { return { pid: p.id, txt: p.b, subj: p.subj }; }))
      );
      let selected = [];
      const matched = new Set();

      ctx.canvas.innerHTML = [
        '<p style="text-align:center;font-weight:800;color:var(--muted);margin:0 0 12px;">Toca dos tarjetas equivalentes:</p>',
        '<div class="options-grid" style="max-width:560px;margin:0 auto;">',
          cards.map(function (c, i) {
            return '<button type="button" class="option-btn" data-mc="' + i + '" data-pid="' + c.pid + '" data-subj="' + c.subj + '">' + c.txt + '</button>';
          }).join(''),
        '</div>'
      ].join('');

      ctx.canvas.querySelectorAll('[data-mc]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const pid = btn.getAttribute('data-pid');
          if (matched.has(pid) || selected.indexOf(btn) !== -1) return;
          btn.style.borderColor = '#2563eb';
          selected.push(btn);

          if (selected.length === 2) {
            const b1 = selected[0], b2 = selected[1];
            selected = [];
            if (b1.getAttribute('data-pid') === b2.getAttribute('data-pid')) {
              matched.add(pid);
              b1.classList.add('correct'); b2.classList.add('correct');
              b1.disabled = true; b2.disabled = true;
              if (matched.size === pairs.length) {
                ctx.award(25, b1.getAttribute('data-subj'));
                ctx.showFeedback('¡Has completado todas las parejas de 4º! (+25 pts)', true);
              }
            } else {
              setTimeout(function () { b1.style.borderColor = ''; b2.style.borderColor = ''; }, 380);
            }
          }
        });
      });
    }
  ));

  // 3. Sopa de Letras 4º (cuadrícula 4x3)
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'sopa_letras', icon: '🔤', name: 'Sopa de Letras 4º', desc: 'Localiza términos de Ciencias, Lengua y Valencià.', badge: '+20 pts', subj: 'lengua', bg: 'bg-lengua' },
    function (ctx) {
      const targets = [
        { word: 'HIATO', clue: 'Dos vocales seguidas en sílabas distintas', grid: ['H','I','A','T','O','M','R','L','S','E','P','N'], subj: 'lengua' },
        { word: 'PRISMA', clue: 'Cuerpo geométrico con dos bases iguales', grid: ['P','R','I','S','M','A','T','O','L','E','C','U'], subj: 'mates' },
        { word: 'IBEROS', clue: 'Pueblo prerromano de la Dama de Elche', grid: ['I','B','E','R','O','S','A','L','M','T','P','C'], subj: 'cmedio' },
        { word: 'CAIXA', clue: '"Caja" en valencià (amb dígraf ix)', grid: ['C','A','I','X','A','P','E','L','S','O','R','T'], subj: 'valencia' },
        { word: 'ROMBO', clue: 'Cuadrilátero con 4 lados iguales y ángulos no rectos', grid: ['R','O','M','B','O','A','S','I','L','E','T','P'], subj: 'mates' },
        { word: 'FORTE', clue: 'Matiz musical que indica tocar fuerte', grid: ['F','O','R','T','E','M','I','A','L','S','P','O'], subj: 'musica' }
      ];
      const t = ctx.pickUnique(targets);
      let picked = '';
      ctx.canvas.innerHTML = [
        '<div style="text-align:center;">',
          '<p style="font-weight:900;margin:0 0 4px;">Pista: <span style="color:var(--primary-dark);">' + t.clue + '</span> (' + t.word.length + ' letras)</p>',
          '<div id="s4-word" style="min-height:32px;font-size:1.25rem;font-weight:900;margin-bottom:10px;color:#15803d;"></div>',
          '<div style="display:grid;grid-template-columns:repeat(4,60px);gap:8px;justify-content:center;margin-bottom:12px;">',
            t.grid.map(function (ch, idx) {
              return '<button type="button" class="mode-btn" data-s4="' + idx + '" data-ch="' + ch + '" style="justify-content:center;font-size:1.1rem;">' + ch + '</button>';
            }).join(''),
          '</div>',
          '<button type="button" class="pill-btn" id="s4-reset" style="padding:6px 14px;">Limpiar letras</button>',
        '</div>'
      ].join('');

      const disp = ctx.canvas.querySelector('#s4-word');
      ctx.canvas.querySelectorAll('[data-s4]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (btn.disabled) return;
          btn.disabled = true;
          btn.classList.add('active-green');
          picked += btn.getAttribute('data-ch');
          disp.textContent = picked;
          if (picked === t.word) {
            ctx.award(20, t.subj);
            ctx.showFeedback('¡Palabra descubierta: ' + t.word + '! (+20 pts)', true);
          } else if (picked.length >= t.word.length) {
            ctx.showFeedback('La palabra buscada era: ' + t.word + '.', false);
          }
        });
      });

      ctx.canvas.querySelector('#s4-reset').addEventListener('click', function () {
        picked = '';
        disp.textContent = '';
        ctx.hideFeedback();
        ctx.canvas.querySelectorAll('[data-s4]').forEach(function (b) {
          b.disabled = false;
          b.classList.remove('active-green');
        });
      });
    }
  ));

  // 4. El Intruso 4º
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'el_intruso', icon: '🕵️', name: 'El Intruso 4º', desc: 'Descubre el elemento que no encaja en el grupo.', badge: '+15 pts', subj: 'cmedio', bg: 'bg-cmedio' },
    function (ctx) {
      const groups = [
        { q: '¿Cuál NO pertenece al aparato digestivo?', opts: ['Estómago', 'Intestino delgado', 'Alvéolos pulmonares', 'Esófago'], ans: 2, exp: 'Los alvéolos pertenecen al aparato respiratorio.', subj: 'cmedio' },
        { q: '¿Cuál NO es una energía renovable?', opts: ['Energía solar', 'Energía eólica', 'Gas natural', 'Energía hidráulica'], ans: 2, exp: 'El gas natural es un combustible fósil no renovable.', subj: 'cmedio' },
        { q: '¿Cuál NO es una palabra esdrújula?', opts: ['Brújula', 'Teléfono', 'Examen', 'Música'], ans: 2, exp: 'E-xa-men es llana (su sílaba tónica es la penúltima).', subj: 'lengua' },
        { q: '¿Cuál NO es un cuadrilátero paralelogramo?', opts: ['Cuadrado', 'Rombo', 'Triángulo isósceles', 'Rectángulo'], ans: 2, exp: 'El triángulo tiene 3 lados, no 4.', subj: 'mates' },
        { q: '¿Cuál NO es una provincia de la Comunitat Valenciana?', opts: ['Alacant', 'València', 'Murcia', 'Castelló'], ans: 2, exp: 'La Comunitat Valenciana está formada por Castelló, València y Alacant.', subj: 'valencia' },
        { q: '¿Cuál NO es un instrumento de viento madera?', opts: ['Clarinete', 'Flauta dulce', 'Trompeta', 'Fagot'], ans: 2, exp: 'La trompeta es de viento metal.', subj: 'musica' }
      ];
      const item = ctx.pickUnique(groups);
      ctx.renderChoice(item.q, item.opts, item.ans, item.exp, 15, item.subj);
    }
  ));

  // 5. Escalera de Cálculo 4º
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'escalera_calculo', icon: '🪜', name: 'Escalera de Cálculo 4º', desc: 'Supera 6 peldaños de cálculo mental de 4 cifras y jerarquía.', badge: '+15 pts', subj: 'mates', bg: 'bg-mates' },
    function (ctx) {
      const challenges = [
        { q: 'Peldaño 1/6 · Jerarquía:  10 + 4 × 5', ans: 30, exp: 'Primero 4 × 5 = 20; después 10 + 20 = 30.' },
        { q: 'Peldaño 2/6 · Centenas:  1.450 + 350', ans: 1800, exp: '1.450 + 350 = 1.800.' },
        { q: 'Peldaño 3/6 · Paréntesis:  (18 − 6) × 3', ans: 36, exp: '18 − 6 = 12; 12 × 3 = 36.' },
        { q: 'Peldaño 4/6 · Doble y mitad:  El doble de 375', ans: 750, exp: '375 × 2 = 750.' },
        { q: 'Peldaño 5/6 · División mental:  480 ÷ 6', ans: 80, exp: '48 ÷ 6 = 8, añadiendo el cero = 80.' },
        { q: 'Peldaño 6/6 · Cima:  2.000 − 650', ans: 1350, exp: '2.000 − 650 = 1.350.' }
      ];
      const ch = challenges[(ctx.round - 1) % challenges.length];
      const set = new Set([ch.ans]);
      while (set.size < 4) {
        const delta = ch.ans >= 100 ? ctx.api.pick([-100, -50, 50, 100, 150]) : ctx.api.pick([-10, -5, 5, 10, 14]);
        if (ch.ans + delta > 0) set.add(ch.ans + delta);
      }
      const opts = ctx.api.shuffle(Array.from(set));
      ctx.renderChoice(ch.q, opts, opts.indexOf(ch.ans), ch.exp, 15, 'mates');
    }
  ));

  // 6. Ordena la Frase (Castellano, Valencià, Inglés)
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'ordena_frase', icon: '🧩', name: 'Ordena la Frase 4º', desc: 'Construye oraciones en Castellano, Valencià e Inglés.', badge: '+15 pts', subj: 'lengua', bg: 'bg-lectura' },
    function (ctx) {
      const sents = [
        { words: ['Los', 'íberos', 'esculpieron', 'la', 'Dama', 'de', 'Elche.'], subj: 'cmedio' },
        { words: ['Nosaltres', 'vam', 'pujar', 'al', 'castell', "d'Alacant."], subj: 'valencia' },
        { words: ['She', 'usually', 'goes', 'to', 'the', 'library.'], subj: 'ingles' },
        { words: ['El', 'sujeto', 'concuerda', 'siempre', 'con', 'el', 'verbo.'], subj: 'lengua' },
        { words: ['Demà', 'estudiarem', 'els', 'rius', 'valencians.'], subj: 'valencia' },
        { words: ['They', 'are', 'playing', 'football', 'right', 'now.'], subj: 'ingles' }
      ];
      const s = ctx.pickUnique(sents);
      const target = s.words.join(' ');
      const scr = ctx.api.shuffle(s.words);
      let tokens = [];

      ctx.canvas.innerHTML = [
        '<div style="text-align:center;">',
          '<p style="font-weight:800;color:var(--muted);margin:0 0 10px;">Pulsa las palabras en el orden correcto:</p>',
          '<div id="o4-box" style="min-height:46px;padding:10px;border-radius:12px;border:2px dashed #cbd5e1;background:#f8fafc;font-weight:900;margin-bottom:12px;"></div>',
          '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:12px;">',
            scr.map(function (w, i) {
              return '<button type="button" class="mode-btn" data-w4="' + i + '" data-val="' + w + '">' + w + '</button>';
            }).join(''),
          '</div>',
          '<div style="display:flex;gap:8px;justify-content:center;">',
            '<button type="button" class="pill-btn" id="o4-clear" style="padding:7px 14px;">Borrar</button>',
            '<button type="button" class="mode-btn active-green" id="o4-check" style="padding:7px 16px;">Comprobar</button>',
          '</div>',
        '</div>'
      ].join('');

      const box = ctx.canvas.querySelector('#o4-box');
      const wBtns = Array.from(ctx.canvas.querySelectorAll('[data-w4]'));
      wBtns.forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.disabled) return;
          b.disabled = true;
          b.style.opacity = '0.45';
          tokens.push(b.getAttribute('data-val'));
          box.textContent = tokens.join(' ');
        });
      });

      ctx.canvas.querySelector('#o4-clear').addEventListener('click', function () {
        tokens = [];
        box.textContent = '';
        ctx.hideFeedback();
        wBtns.forEach(function (b) { b.disabled = false; b.style.opacity = '1'; });
      });

      ctx.canvas.querySelector('#o4-check').addEventListener('click', function () {
        if (tokens.join(' ') === target) {
          ctx.award(15, s.subj);
          ctx.showFeedback('¡Oración perfecta!: "' + target + '" (+15 pts)', true);
        } else {
          ctx.showFeedback('El orden correcto era: "' + target + '"', false);
        }
      });
    }
  ));

  // 7. Verdadero o Falso 4º
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'verdadero_falso', icon: '✅', name: 'Verdadero o Falso 4º', desc: 'Afirmaciones clave de Ciencias, Mates, Lengua y Valencià.', badge: '+15 pts', subj: 'cmedio', bg: 'bg-musica' },
    function (ctx) {
      const bank = [
        { q: 'Todas las palabras esdrújulas llevan tilde en castellano y accent en valencià.', ans: true, exp: '¡Verdadero! Por ejemplo: brújula, música, història.', subj: 'lengua' },
        { q: 'Un ángulo obtuso mide menos de 90 grados.', ans: false, exp: 'Falso: el ángulo agudo mide menos de 90°; el obtuso mide más de 90°.', subj: 'mates' },
        { q: 'En valencià s’escriu "la història" sense apòstrof perquè comença per i àtona.', ans: true, exp: '¡Cert! Els noms femenins començats per i/u àtones no s’apostrofen.', subj: 'valencia' },
        { q: 'Los riñones forman parte del aparato circulatorio.', ans: false, exp: 'Falso: los riñones pertenecen al aparato excretor.', subj: 'cmedio' },
        { q: 'El color complementario del amarillo es el violeta.', ans: true, exp: '¡Verdadero! Están opuestos en el círculo cromático.', subj: 'plastica' },
        { q: 'En el Paleolítico los seres humanos ya cultivaban cereales y vivían en ciudades.', ans: false, exp: 'Falso: la agricultura y la vida sedentaria comenzaron en el Neolítico.', subj: 'cmedio' }
      ];
      const item = ctx.pickUnique(bank);
      ctx.renderChoice(item.q, ['Verdadero', 'Falso'], item.ans ? 0 : 1, item.exp, 15, item.subj);
    }
  ));

  // 8. Completa el Hueco 4º
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'completa_hueco', icon: '✍️', name: 'Completa el Hueco 4º', desc: 'Elige la forma exacta de gramática, ortografía o cálculo.', badge: '+15 pts', subj: 'ingles', bg: 'bg-ingles' },
    function (ctx) {
      const bank = [
        { q: 'Complete: "My sister ___ her homework every afternoon."', opts: ['does', 'do', 'doing', 'is do'], ans: 0, exp: 'Con "my sister" (she) en Present Simple añadimos -es: does.', subj: 'ingles' },
        { q: 'Completa: "Nosotros ___ al polideportivo todos los sábados." (verbo ir en pasado)', opts: ['íbamos', 'ívamos', 'ibamos', 'y vamos'], ans: 0, exp: 'Las formas del pretérito imperfecto de ir llevan tilde y b: íbamos.', subj: 'lengua' },
        { q: 'Completa la contracció: "Anem ___ cinema aquest dissabte (a + el)."', opts: ['al', 'a el', "a l'", 'del'], ans: 0, exp: 'a + el = al.', subj: 'valencia' },
        { q: 'Completa: "3/8 + 4/8 = ___"', opts: ['7/8', '7/16', '1/8', '12/8'], ans: 0, exp: 'Se suman los numeradores (3 + 4 = 7) y se mantiene el denominador 8.', subj: 'mates' },
        { q: 'Completa: "El río ___ nace en la sierra de Alcaraz y desemboca en Guardamar del Segura."', opts: ['Segura', 'Ebro', 'Miño', 'Tajo'], ans: 0, exp: 'El río Segura desemboca en Guardamar del Segura (Alicante).', subj: 'cmedio' },
        { q: 'Complete: "It is 5:45 → It is quarter ___ six."', opts: ['to', 'past', 'at', 'on'], ans: 0, exp: 'Menos cuarto se dice "quarter to" + la hora siguiente.', subj: 'ingles' }
      ];
      const item = ctx.pickUnique(bank);
      ctx.renderChoice(item.q, item.opts, item.ans, item.exp, 15, item.subj);
    }
  ));

  // 9. Mayor, Menor o Igual (Fracciones, Decimales y Romanos)
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'mayor_menor', icon: '⚖️', name: 'Mayor, Menor o Igual 4º', desc: 'Compara decimales, fracciones y números romanos.', badge: '+15 pts', subj: 'mates', bg: 'bg-plastica' },
    function (ctx) {
      const comparisons = [
        { q: 'Compara:  3,7  [ ? ]  3,68', ans: '>', exp: '3,7 = 3,70, que tiene 7 décimas frente a 6 décimas de 3,68.' },
        { q: 'Compara:  5/8  [ ? ]  7/8', ans: '<', exp: 'Con el mismo denominador, es mayor la fracción con mayor numerador: 5/8 < 7/8.' },
        { q: 'Compara:  XLIV  [ ? ]  44', ans: '=', exp: 'XL (40) + IV (4) = 44.' },
        { q: 'Compara:  2 km 400 m  [ ? ]  2.040 m', ans: '>', exp: '2 km 400 m = 2.400 m, que es mayor que 2.040 m.' },
        { q: 'Compara:  0,5 €  [ ? ]  50 céntimos', ans: '=', exp: '0,5 € = 0,50 € = 50 céntimos.' },
        { q: 'Compara:  1/2  [ ? ]  1/4', ans: '>', exp: 'La mitad (1/2 = 0,5) es mayor que un cuarto (1/4 = 0,25).' }
      ];
      const c = ctx.pickUnique(comparisons);
      const opts = ['>', '<', '='];
      ctx.renderChoice(c.q, opts, opts.indexOf(c.ans), c.exp, 15, 'mates');
    }
  ));

  // 10. Reto Relámpago 4º
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'reto_relampago', icon: '⚡', name: 'Reto Relámpago 4º', desc: 'Preguntas rápidas de todas las asignaturas de 4º.', badge: '+20 pts', subj: 'lectura', bg: 'bg-efisica' },
    function (ctx) {
      const rapid = [
        { q: '¿Cuántos lados tiene un octógono?', opts: ['6', '7', '8', '10'], ans: 2, exp: 'Un octógono tiene 8 lados y 8 vértices.', subj: 'mates' },
        { q: '¿Qué yacimiento íbero-romano se encuentra en la Albufereta de Alicante?', opts: ['Lucentum', 'Numancia', 'Itálica', 'Ampurias'], ans: 0, exp: 'Lucentum es el antiguo asentamiento romano de Alicante.', subj: 'cmedio' },
        { q: '¿Cómo se dice "nueve menos cuarto" en inglés?', opts: ['Quarter past nine', 'Quarter to nine', 'Half past nine', 'Nine o’clock'], ans: 1, exp: 'Quarter to nine = las nueve menos cuarto (8:45).', subj: 'ingles' },
        { q: '¿Qué palabra es un hiato?', opts: ['aéreo', 'cielo', 'ciudad', 'puerta'], ans: 0, exp: 'A-é-re-o separa las vocales abiertas en sílabas distintas.', subj: 'lengua' },
        { q: 'Com es diu "el verano" en valencià?', opts: ["l'estiu", 'la tardor', "l'hivern", 'la primavera'], ans: 0, exp: "El verano és l'estiu.", subj: 'valencia' },
        { q: '¿Cuántas semicorcheas entran en 1 pulso de negra?', opts: ['2', '3', '4', '8'], ans: 2, exp: '4 semicorcheas = 1 negra.', subj: 'musica' }
      ];
      const item = ctx.pickUnique(rapid);
      ctx.renderChoice(item.q, item.opts, item.ans, item.exp, 20, item.subj);
    }
  ));

  // 11. Roblox Tycoon 4º: Ciudad del Euro (Infinito, sin repetición y con compras)
  window.JUEGOS_EDUCATIVOS.push({
    id: 'ciudad_euro_tycoon',
    icon: '🏙️',
    name: 'Roblox Tycoon: Ciudad del Euro',
    desc: 'Construye tu ciudad de 4º, gana euros respondiendo retos sin repetir y practica compras y vueltas.',
    badge: '€ · Infinito',
    subj: 'mates',
    bg: 'bg-mates',
    mount: function (container, api) {
      const SAVE_KEY = 'roblox_tycoon_ciudad_euro_4p_v1';
      const PLOTS_DEF = [
        { id: 'mates', name: 'Banco de Mates', subj: 'mates', icon: '🧮', baseCost: 12, growth: 1.55, perHit: 2.5 },
        { id: 'lengua', name: 'Editorial Lengua', subj: 'lengua', icon: '📖', baseCost: 18, growth: 1.55, perHit: 3.0 },
        { id: 'valencia', name: 'Casal del Valencià', subj: 'valencia', icon: '🍊', baseCost: 24, growth: 1.55, perHit: 3.5 },
        { id: 'ingles', name: 'Academia English', subj: 'ingles', icon: '🇬🇧', baseCost: 32, growth: 1.55, perHit: 4.0 },
        { id: 'lectura', name: 'Biblioteca Central', subj: 'lectura', icon: '📚', baseCost: 42, growth: 1.55, perHit: 4.5 },
        { id: 'cmedio', name: 'Eco-Lab Ciencias', subj: 'cmedio', icon: '🌿', baseCost: 55, growth: 1.6, perHit: 5.5 },
        { id: 'musica', name: 'Auditorio Musical', subj: 'musica', icon: '🎵', baseCost: 70, growth: 1.6, perHit: 6.0 },
        { id: 'plastica', name: 'Taller de Arte', subj: 'plastica', icon: '🎨', baseCost: 90, growth: 1.6, perHit: 7.0 },
        { id: 'efisica', name: 'Estadio Olímpico', subj: 'efisica', icon: '⚽', baseCost: 115, growth: 1.65, perHit: 8.5 },
        { id: 'religion', name: 'Mirador Valores', subj: 'religion', icon: '✨', baseCost: 145, growth: 1.65, perHit: 10.0 }
      ];

      const UPGRADES_DEF = [
        { id: 'caja_rapida', name: 'Caja Registradora Pro', desc: '+1,50 € extra por cada respuesta acertada.', baseCost: 20, mult: 1.7, addHit: 1.5 },
        { id: 'racha_turbo', name: 'Multiplicador de Racha', desc: 'Aumenta el bonus extra al encadenar aciertos.', baseCost: 45, mult: 1.8, streakBonus: 0.75 },
        { id: 'recompensa_euro', name: 'Bono de Compras (€)', desc: '+3,00 € extra en los retos de compras y vueltas.', baseCost: 65, mult: 1.85, shopBonus: 3.0 }
      ];

      function defaultState() {
        const levels = {};
        PLOTS_DEF.forEach(function (p) { levels[p.id] = 0; });
        const upg = {};
        UPGRADES_DEF.forEach(function (u) { upg[u.id] = 0; });
        return {
          euros: 15.0,
          totalEarned: 15.0,
          totalSpent: 0.0,
          streak: 0,
          bestStreak: 0,
          prestige: 1,
          uniqueCount: 0,
          levels: levels,
          upgrades: upg,
          history: ['Inicio con 15,00 € en la cartera']
        };
      }

      let tycoon = defaultState();
      try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          const def = defaultState();
          tycoon = Object.assign({}, def, parsed);
          tycoon.levels = Object.assign({}, def.levels, parsed.levels || {});
          tycoon.upgrades = Object.assign({}, def.upgrades, parsed.upgrades || {});
          tycoon.history = Array.isArray(parsed.history) ? parsed.history.slice(0, 8) : def.history;
        }
      } catch (e) {}

      const seenSignatures = new Set();
      let activeTab = 'city';
      let currentChallenge = null;
      let modalType = null;

      function fmtEur(val) {
        return Number(val || 0).toFixed(2).replace('.', ',') + ' €';
      }

      function logHistory(msg) {
        tycoon.history.unshift(msg);
        if (tycoon.history.length > 8) tycoon.history.length = 8;
      }

      function saveTycoon() {
        try {
          localStorage.setItem(SAVE_KEY, JSON.stringify(tycoon));
        } catch (e) {}
      }

      function getPlotCost(plot) {
        const lv = tycoon.levels[plot.id] || 0;
        return Math.round(plot.baseCost * Math.pow(plot.growth, lv) * 100) / 100;
      }

      function getUpgradeCost(upg) {
        const lv = tycoon.upgrades[upg.id] || 0;
        return Math.round(upg.baseCost * Math.pow(upg.mult, lv) * 100) / 100;
      }

      function getBuiltCount() {
        return PLOTS_DEF.filter(function (p) { return (tycoon.levels[p.id] || 0) > 0; }).length;
      }

      function getTotalBuildingLevels() {
        return PLOTS_DEF.reduce(function (acc, p) { return acc + (tycoon.levels[p.id] || 0); }, 0);
      }

      function getRewardPerHit(isShopChallenge) {
        let base = 2.0;
        PLOTS_DEF.forEach(function (p) {
          const lv = tycoon.levels[p.id] || 0;
          if (lv > 0) base += p.perHit * lv;
        });
        const cajaLv = tycoon.upgrades.caja_rapida || 0;
        const rachaLv = tycoon.upgrades.racha_turbo || 0;
        const shopLv = tycoon.upgrades.recompensa_euro || 0;

        base += cajaLv * 1.5;
        const streakExtra = tycoon.streak * (0.35 + rachaLv * 0.75);
        const shopExtra = isShopChallenge ? (2.0 + shopLv * 3.0) : 0;
        const total = (base + streakExtra + shopExtra) * (tycoon.prestige || 1);
        return Math.round(total * 100) / 100;
      }

      function getPrestigeCost() {
        return Math.round(250 * Math.pow(2.2, (tycoon.prestige || 1) - 1) * 100) / 100;
      }

      function getNextRecommendedPlot() {
        const unbuilt = PLOTS_DEF.filter(function (p) { return (tycoon.levels[p.id] || 0) === 0; });
        if (unbuilt.length) {
          return unbuilt.slice().sort(function (a, b) { return getPlotCost(a) - getPlotCost(b); })[0];
        }
        return PLOTS_DEF.slice().sort(function (a, b) { return getPlotCost(a) - getPlotCost(b); })[0];
      }

      function getCashBreakdown(amount) {
        let cents = Math.round(Math.max(0, amount) * 100);
        const denoms = [
          { label: '50 €', c: 5000 },
          { label: '20 €', c: 2000 },
          { label: '10 €', c: 1000 },
          { label: '5 €', c: 500 },
          { label: '2 €', c: 200 },
          { label: '1 €', c: 100 },
          { label: '0,50 €', c: 50 },
          { label: '0,20 €', c: 20 },
          { label: '0,10 €', c: 10 },
          { label: '0,05 €', c: 5 }
        ];
        const out = [];
        denoms.forEach(function (d) {
          if (cents >= d.c) {
            const count = Math.floor(cents / d.c);
            cents -= count * d.c;
            out.push(count + '× ' + d.label);
          }
        });
        if (cents > 0) out.push(cents + ' cént.');
        return out.length ? out : ['0,00 €'];
      }

      function generateUniqueChallenge(preferredSubj) {
        for (let attempt = 0; attempt < 40; attempt++) {
          const modeRoll = api.randInt(1, 100);
          let ch = null;

          if (modeRoll <= 32) {
            const items = [
              { name: 'cuaderno de 4º', price: 3.4 },
              { name: 'caja de rotuladores', price: 4.8 },
              { name: 'compás geométrico', price: 5.25 },
              { name: 'mochila escolar', price: 18.5 },
              { name: 'balón de fútbol', price: 12.6 },
              { name: 'libro de aventuras', price: 9.75 },
              { name: 'flauta dulce', price: 7.3 },
              { name: 'estuche completo', price: 6.45 }
            ];
            const item = items[api.randInt(0, items.length - 1)];
            const paid = item.price <= 10 ? api.pick([10, 20]) : api.pick([20, 50]);
            const change = Math.round((paid - item.price) * 100) / 100;
            const correctStr = fmtEur(change);
            const pool = new Set([correctStr]);
            while (pool.size < 4) {
              const delta = api.pick([-2.5, -1.2, -0.5, 0.5, 1.0, 1.5, 2.25]);
              const cand = Math.round((change + delta) * 100) / 100;
              if (cand >= 0 && cand < paid) pool.add(fmtEur(cand));
            }
            const opts = api.shuffle(Array.from(pool));
            ch = {
              sig: 'shop_' + item.name + '_' + item.price + '_' + paid,
              subj: 'mates',
              isShop: true,
              tag: '🛒 Compras y Vueltas (€)',
              q: 'Compras un/a ' + item.name + ' de ' + fmtEur(item.price) + ' y pagas con ' + paid + ',00 €. ¿Cuánto te devuelven?',
              opts: opts,
              ans: opts.indexOf(correctStr),
              exp: paid + ',00 € − ' + fmtEur(item.price) + ' = ' + fmtEur(change) + ' de vuelta.'
            };
          } else {
            const subj = preferredSubj || PLOTS_DEF[api.randInt(0, PLOTS_DEF.length - 1)].subj;
            if (subj === 'mates') {
              const kind = api.randInt(1, 3);
              if (kind === 1) {
                const a = api.randInt(12, 95);
                const b = api.randInt(4, 12);
                const c = api.randInt(5, 35);
                const ans = a * b - c;
                const pool = new Set([ans]);
                while (pool.size < 4) {
                  const cand = ans + api.pick([-25, -12, -6, 6, 12, 24]);
                  if (cand > 0) pool.add(cand);
                }
                const opts = api.shuffle(Array.from(pool));
                ch = {
                  sig: 'm_comb_' + a + '_' + b + '_' + c,
                  subj: 'mates',
                  isShop: false,
                  tag: '🧮 Cálculo Combinado · 4º',
                  q: 'Resuelve: (' + a + ' × ' + b + ') − ' + c + ' = ?',
                  opts: opts,
                  ans: opts.indexOf(ans),
                  exp: 'Primero ' + a + ' × ' + b + ' = ' + (a * b) + ', y luego − ' + c + ' = ' + ans + '.'
                };
              } else if (kind === 2) {
                const d = api.randInt(4, 9);
                const qVal = api.randInt(20, 85);
                const rem = api.randInt(1, d - 1);
                const total = d * qVal + rem;
                const correctStr = qVal + ' (resto ' + rem + ')';
                const pool = new Set([correctStr]);
                while (pool.size < 4) {
                  const altQ = Math.max(5, qVal + api.pick([-8, -4, 4, 7]));
                  const altR = api.randInt(0, d - 1);
                  pool.add(altQ + ' (resto ' + altR + ')');
                }
                const opts = api.shuffle(Array.from(pool));
                ch = {
                  sig: 'm_div_' + total + '_' + d,
                  subj: 'mates',
                  isShop: false,
                  tag: '➗ División con Resto · 4º',
                  q: 'Divide ' + total + ' ÷ ' + d + ':',
                  opts: opts,
                  ans: opts.indexOf(correctStr),
                  exp: total + ' = (' + d + ' × ' + qVal + ') + ' + rem + '.'
                };
              } else {
                const n1 = api.randInt(1, 5);
                const n2 = api.randInt(1, 4);
                const den = api.pick([6, 8, 10, 12]);
                const sum = n1 + n2;
                const ansStr = sum + '/' + den;
                const pool = new Set([ansStr]);
                while (pool.size < 4) {
                  const altNum = Math.max(1, sum + api.pick([-2, -1, 1, 2, 3]));
                  const altDen = api.pick([den, den * 2]);
                  pool.add(altNum + '/' + altDen);
                }
                const opts = api.shuffle(Array.from(pool));
                ch = {
                  sig: 'm_frac_' + n1 + '_' + n2 + '_' + den,
                  subj: 'mates',
                  isShop: false,
                  tag: '🍕 Fracciones · 4º',
                  q: 'Suma las fracciones: ' + n1 + '/' + den + ' + ' + n2 + '/' + den,
                  opts: opts,
                  ans: opts.indexOf(ansStr),
                  exp: 'Mismo denominador (' + den + '): sumamos ' + n1 + ' + ' + n2 + ' = ' + sum + '/' + den + '.'
                };
              }
            } else if (subj === 'valencia') {
              const vBank = [
                { id: 'v1', q: 'Com s’escriu "el castillo" en valencià?', opts: ['el castell', 'lo castillo', 'el castill', 'la castell'], ans: 0, exp: 'En valencià és "el castell".' },
                { id: 'v2', q: 'Tria la forma correcta: "Ells ___ a casa prompte."', opts: ['tornen', 'tornan', 'tornen.', 'tornen!'], ans: 0, exp: 'La 3a persona del plural en present acaba en -en: tornen.' },
                { id: 'v3', q: 'Com es diu "la playa" en valencià?', opts: ['la platja', 'la playa', 'el platja', 'la plaça'], ans: 0, exp: '"Playa" en valencià és "la platja".' },
                { id: 'v4', q: 'Completa: "L’aigua del riu és ___."', opts: ['neta', 'net', 'nete', 'netes'], ans: 0, exp: 'L’aigua és femení singular: neta.' },
                { id: 'v5', q: 'Com es diu "los lunes" en valencià?', opts: ['els dilluns', 'los dilluns', 'els dillunsos', 'el dilluns'], ans: 0, exp: 'Els dies de la setmana invariables: els dilluns.' }
              ];
              const v = vBank[api.randInt(0, vBank.length - 1)];
              ch = { sig: v.id, subj: 'valencia', isShop: false, tag: '🍊 Valencià · 4t', q: v.q, opts: v.opts, ans: v.ans, exp: v.exp };
            } else if (subj === 'ingles') {
              const iBank = [
                { id: 'i1', q: 'How do you say "panadería" in English?', opts: ['bakery', 'library', 'hospital', 'museum'], ans: 0, exp: 'Bakery = panadería.' },
                { id: 'i2', q: 'Choose the right verb: "We ___ football on Mondays."', opts: ['play', 'plays', 'playing', 'are play'], ans: 0, exp: 'With "we", use base verb "play".' },
                { id: 'i3', q: 'What time is "half past four"?', opts: ['4:30', '4:15', '3:30', '5:30'], ans: 0, exp: 'Half past four = las cuatro y media (4:30).' },
                { id: 'i4', q: 'Opposite of "tall" is:', opts: ['short', 'fast', 'loud', 'clean'], ans: 0, exp: 'Tall (alto) ↔ short (bajo/corto).' }
              ];
              const item = iBank[api.randInt(0, iBank.length - 1)];
              ch = { sig: item.id, subj: 'ingles', isShop: false, tag: '🇬🇧 English · 4th', q: item.q, opts: item.opts, ans: item.ans, exp: item.exp };
            } else {
              const gBank = [
                { id: 'g1', subj: 'lengua', tag: '📖 Lengua · 4º', q: '¿Qué tipo de palabra es "camión"?', opts: ['Aguda con tilde', 'Llana sin tilde', 'Esdrújula', 'Aguda sin tilde'], ans: 0, exp: 'Ca-mión: aguda acabada en -n → lleva tilde.' },
                { id: 'g2', subj: 'lectura', tag: '📚 Lectura · 4º', q: '¿Cómo se llama quien escribe un libro?', opts: ['Autor/a', 'Personaje', 'Portada', 'Capítulo'], ans: 0, exp: 'El autor o autora es quien redacta la obra.' },
                { id: 'g3', subj: 'cmedio', tag: '🌿 C. Medio · 4º', q: '¿Qué órgano bombea la sangre por todo el cuerpo?', opts: ['El corazón', 'El estómago', 'El pulmón', 'El hígado'], ans: 0, exp: 'El corazón impulsa la sangre a través de los vasos sanguíneos.' },
                { id: 'g4', subj: 'musica', tag: '🎵 Música · 4º', q: '¿Cuántos tiempos tiene un compás de 3/4?', opts: ['3 tiempos', '2 tiempos', '4 tiempos', '6 tiempos'], ans: 0, exp: 'El numerador 3 indica 3 pulsos o tiempos por compás.' },
                { id: 'g5', subj: 'plastica', tag: '🎨 Plástica · 4º', q: '¿Cuáles son los tres colores primarios pigmento?', opts: ['Cian, magenta y amarillo', 'Verde, naranja y violeta', 'Blanco, gris y negro', 'Rojo, marrón y rosa'], ans: 0, exp: 'Los colores primarios básicos son amarillo, cian/azul y magenta/rojo.' },
                { id: 'g6', subj: 'efisica', tag: '⚽ E. Física · 4º', q: '¿Qué es importante hacer antes de un esfuerzo físico?', opts: ['Calentar', 'Dormir de golpe', 'Correr sin parar', 'No beber agua'], ans: 0, exp: 'Calentar prepara los músculos y articulaciones.' },
                { id: 'g7', subj: 'religion', tag: '✨ Valores · 4º', q: '¿Qué valor consiste en ponerse en el lugar de otra persona?', opts: ['Empatía', 'Impaciencia', 'Egoísmo', 'Envídia'], ans: 0, exp: 'La empatía nos ayuda a comprender cómo se sienten los demás.' }
              ];
              const filtered = gBank.filter(function (x) { return x.subj === subj; });
              const pickObj = filtered.length ? filtered[0] : gBank[api.randInt(0, gBank.length - 1)];
              ch = { sig: pickObj.id + '_' + attempt, subj: pickObj.subj, isShop: false, tag: pickObj.tag, q: pickObj.q, opts: pickObj.opts, ans: pickObj.ans, exp: pickObj.exp };
            }
          }

          if (ch && !seenSignatures.has(ch.sig)) {
            seenSignatures.add(ch.sig);
            tycoon.uniqueCount++;
            return ch;
          }
        }
        seenSignatures.clear();
        return generateUniqueChallenge(preferredSubj);
      }

      function getBuildingVisual(lv) {
        if (lv <= 0) return { stage: 'SOLAR', art: '🚧' };
        if (lv === 1) return { stage: 'BASE NV.1', art: '🏠' };
        if (lv === 2) return { stage: 'EDIFICIO NV.2', art: '🏢' };
        if (lv === 3) return { stage: 'TORRE NV.3', art: '🏬' };
        return { stage: 'MEGA NV.' + lv, art: '🏙️' };
      }

      container.innerHTML = [
        '<div class="card" style="gap:10px;padding:14px;background:linear-gradient(180deg,#0f172a 0%,#1e293b 100%);color:#f8fafc;border-color:#334155;box-sizing:border-box;width:100%;max-width:100%;overflow:hidden;">',
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">',
            '<div style="min-width:0;flex:1;">',
              '<div style="font-size:1.02rem;font-weight:900;line-height:1.25;">🏙️ Roblox Tycoon · Ciudad del Euro (4º)</div>',
              '<div style="font-size:0.74rem;color:#94a3b8;font-weight:700;margin-top:2px;">Responde pruebas sin repetir para ganar € y construir tu ciudad</div>',
            '</div>',
            '<span id="tyc-unique-badge" style="background:#1e3a8a;color:#bfdbfe;padding:4px 9px;border-radius:99px;font-size:0.72rem;font-weight:800;white-space:nowrap;">🧠 Únicas: ' + tycoon.uniqueCount + '</span>',
          '</div>',

          '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">',
            '<button type="button" id="tyc-open-wallet" style="background:#064e3b;border:1.5px solid #10b981;border-radius:12px;padding:8px 6px;color:#ecfdf5;cursor:pointer;text-align:left;min-width:0;overflow:hidden;">',
              '<div style="font-size:0.62rem;font-weight:800;text-transform:uppercase;color:#6ee7b7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">💶 Cartera ▸</div>',
              '<div id="tyc-hud-euros" style="font-size:0.92rem;font-weight:900;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + fmtEur(tycoon.euros) + '</div>',
            '</button>',
            '<button type="button" id="tyc-open-streak" style="background:#451a03;border:1.5px solid #f59e0b;border-radius:12px;padding:8px 6px;color:#fffbeb;cursor:pointer;text-align:left;min-width:0;overflow:hidden;">',
              '<div style="font-size:0.62rem;font-weight:800;text-transform:uppercase;color:#fcd34d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">⚡ Acierto / Racha ▸</div>',
              '<div id="tyc-hud-hit" style="font-size:0.86rem;font-weight:900;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">+' + fmtEur(getRewardPerHit(false)) + ' · 🔥' + tycoon.streak + '</div>',
            '</button>',
            '<button type="button" id="tyc-open-build" style="background:#1e1b4b;border:1.5px solid #818cf8;border-radius:12px;padding:8px 6px;color:#eef2ff;cursor:pointer;text-align:left;min-width:0;overflow:hidden;">',
              '<div style="font-size:0.62rem;font-weight:800;text-transform:uppercase;color:#a5b4fc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">🏗️ Obras ▸</div>',
              '<div id="tyc-hud-built" style="font-size:0.9rem;font-weight:900;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + getBuiltCount() + '/10 · Nv.' + getTotalBuildingLevels() + '</div>',
            '</button>',
          '</div>',

          '<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;background:#0f172a;padding:5px;border-radius:12px;">',
            '<button type="button" class="mode-btn active" data-tyctab="city" style="font-size:0.72rem;padding:7px 4px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;justify-content:center;">🗺️ Ciudad</button>',
            '<button type="button" class="mode-btn" data-tyctab="challenge" style="font-size:0.72rem;padding:7px 4px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;justify-content:center;">🎯 Reto (€)</button>',
            '<button type="button" class="mode-btn" data-tyctab="shop" style="font-size:0.72rem;padding:7px 4px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;justify-content:center;">🛒 Mejoras</button>',
            '<button type="button" class="mode-btn" data-tyctab="prestige" style="font-size:0.72rem;padding:7px 4px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;justify-content:center;">👑 ×' + tycoon.prestige + '</button>',
          '</div>',

          '<div id="tyc-body" style="display:flex;flex-direction:column;gap:10px;min-width:0;"></div>',
          '<div id="tyc-modal-slot"></div>',
        '</div>'
      ].join('');

      const bodyEl = container.querySelector('#tyc-body');
      const modalSlot = container.querySelector('#tyc-modal-slot');

      function refreshTopHud() {
        const eurEl = container.querySelector('#tyc-hud-euros');
        const hitEl = container.querySelector('#tyc-hud-hit');
        const builtEl = container.querySelector('#tyc-hud-built');
        const uniqEl = container.querySelector('#tyc-unique-badge');
        if (eurEl) eurEl.textContent = fmtEur(tycoon.euros);
        if (hitEl) hitEl.textContent = '+' + fmtEur(getRewardPerHit(false)) + ' · 🔥' + tycoon.streak;
        if (builtEl) builtEl.textContent = getBuiltCount() + '/10 · Nv.' + getTotalBuildingLevels();
        if (uniqEl) uniqEl.textContent = '🧠 Únicas: ' + tycoon.uniqueCount;
        saveTycoon();
      }

      function buyOrUpgradePlot(plotId) {
        const plot = PLOTS_DEF.find(function (p) { return p.id === plotId; });
        if (!plot) return;
        const cost = getPlotCost(plot);
        if (tycoon.euros + 0.0001 < cost) {
          activeTab = 'challenge';
          currentChallenge = generateUniqueChallenge(plot.subj);
          renderAll();
          return;
        }
        tycoon.euros = Math.round((tycoon.euros - cost) * 100) / 100;
        tycoon.totalSpent = Math.round((tycoon.totalSpent + cost) * 100) / 100;
        tycoon.levels[plot.id] = (tycoon.levels[plot.id] || 0) + 1;
        logHistory('Construido/mejorado ' + plot.name + ' (Nv.' + tycoon.levels[plot.id] + ') por ' + fmtEur(cost));
        api.addPoints(10, plot.subj);
        renderAll();
      }

      function renderDetailModal() {
        if (!modalType) {
          modalSlot.innerHTML = '';
          return;
        }

        let innerHtml = '';
        if (modalType === 'wallet') {
          const bills = getCashBreakdown(tycoon.euros);
          innerHtml = [
            '<div style="font-size:1.05rem;font-weight:900;color:#0f172a;">💶 Tu Cartera en Euros</div>',
            '<div style="font-size:1.75rem;font-weight:900;color:#15803d;margin:6px 0;">' + fmtEur(tycoon.euros) + '</div>',
            '<div style="font-size:0.8rem;font-weight:800;color:#334155;margin-bottom:6px;">Billetes y monedas equivalentes:</div>',
            '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">',
              bills.map(function (b) {
                return '<span style="background:#ecfdf5;border:1px solid #86efac;color:#14532d;padding:4px 9px;border-radius:99px;font-size:0.78rem;font-weight:800;">' + b + '</span>';
              }).join(''),
            '</div>',
            '<div style="font-size:0.8rem;color:#475569;font-weight:700;">Total ganado: <strong>' + fmtEur(tycoon.totalEarned) + '</strong> · Total invertido: <strong>' + fmtEur(tycoon.totalSpent) + '</strong></div>',
            '<div style="margin-top:10px;background:#f8fafc;border-radius:12px;padding:8px;font-size:0.76rem;color:#334155;">',
              tycoon.history.map(function (h) { return '<div>• ' + h + '</div>'; }).join(''),
            '</div>',
            '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">',
              '<button type="button" class="btn-primary" id="tyc-m-shopreto" style="flex:1;">🛒 Reto de Compras</button>',
              '<button type="button" class="btn-secondary" id="tyc-m-close" style="flex:1;">Cerrar</button>',
            '</div>'
          ].join('');
        } else if (modalType === 'streak') {
          const hitNorm = getRewardPerHit(false);
          const hitShop = getRewardPerHit(true);
          innerHtml = [
            '<div style="font-size:1.05rem;font-weight:900;color:#0f172a;">⚡ Premio por Acierto y Racha</div>',
            '<p style="margin:6px 0;font-size:0.86rem;color:#334155;font-weight:700;">Cada respuesta correcta te da <strong>' + fmtEur(hitNorm) + '</strong> (y <strong>' + fmtEur(hitShop) + '</strong> en retos de Compras y Vueltas).</p>',
            '<div style="background:#fffbeb;border:1px solid #fcd34d;border-radius:12px;padding:10px;font-size:0.82rem;color:#78350f;font-weight:800;">',
              '🔥 Racha actual: ' + tycoon.streak + ' aciertos seguidos · 🏆 Mejor racha: ' + tycoon.bestStreak + ' · 👑 Prestigio: ×' + tycoon.prestige,
            '</div>',
            '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">',
              '<button type="button" class="btn-primary" id="tyc-m-play" style="flex:1;">🎯 Responder Reto</button>',
              '<button type="button" class="btn-secondary" id="tyc-m-close" style="flex:1;">Cerrar</button>',
            '</div>'
          ].join('');
        } else if (modalType === 'build') {
          const nextP = getNextRecommendedPlot();
          const nextCost = getPlotCost(nextP);
          const missing = Math.max(0, Math.round((nextCost - tycoon.euros) * 100) / 100);
          innerHtml = [
            '<div style="font-size:1.05rem;font-weight:900;color:#0f172a;">🏗️ Estado de Construcción</div>',
            '<p style="margin:6px 0;font-size:0.86rem;color:#334155;font-weight:700;">Edificios levantados: <strong>' + getBuiltCount() + ' de 10</strong> (suma de niveles: <strong>Nv.' + getTotalBuildingLevels() + '</strong>).</p>',
            '<div style="background:#eef2ff;border:1px solid #c7d2fe;border-radius:12px;padding:10px;font-size:0.84rem;color:#1e1b4b;font-weight:800;">',
              'Próxima obra recomendada: ' + nextP.icon + ' ' + nextP.name + ' (' + fmtEur(nextCost) + ')' +
              (missing > 0 ? (' — Te faltan ' + fmtEur(missing)) : ' — ¡Ya puedes construirla!'),
            '</div>',
            '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">',
              '<button type="button" class="btn-primary" id="tyc-m-buy" style="flex:1;">' + (missing > 0 ? '🎯 Ganar Euros' : '🏗️ Construir Ahora') + '</button>',
              '<button type="button" class="btn-secondary" id="tyc-m-close" style="flex:1;">Cerrar</button>',
            '</div>'
          ].join('');
        }

        modalSlot.innerHTML = [
          '<div style="position:fixed;inset:0;background:rgba(15,23,42,0.7);display:flex;align-items:center;justify-content:center;padding:16px;z-index:10000;">',
            '<div style="background:#ffffff;color:#0f172a;border-radius:20px;padding:18px;max-width:420px;width:100%;box-shadow:0 20px 40px rgba(0,0,0,0.35);">',
              innerHtml,
            '</div>',
          '</div>'
        ].join('');

        const closeBtn = modalSlot.querySelector('#tyc-m-close');
        if (closeBtn) {
          closeBtn.addEventListener('click', function () {
            modalType = null;
            renderDetailModal();
          });
        }
        const shopRetoBtn = modalSlot.querySelector('#tyc-m-shopreto');
        if (shopRetoBtn) {
          shopRetoBtn.addEventListener('click', function () {
            modalType = null;
            activeTab = 'challenge';
            currentChallenge = generateUniqueChallenge('mates');
            renderAll();
          });
        }
        const playBtn = modalSlot.querySelector('#tyc-m-play');
        if (playBtn) {
          playBtn.addEventListener('click', function () {
            modalType = null;
            activeTab = 'challenge';
            currentChallenge = generateUniqueChallenge();
            renderAll();
          });
        }
        const buyBtn = modalSlot.querySelector('#tyc-m-buy');
        if (buyBtn) {
          buyBtn.addEventListener('click', function () {
            const targetId = getNextRecommendedPlot().id;
            modalType = null;
            buyOrUpgradePlot(targetId);
          });
        }
      }

      function renderCityView() {
        const mapHtml = [
          '<div style="background:linear-gradient(180deg,#166534 0%,#15803d 100%);border-radius:14px;padding:10px;border:1.5px solid #4ade80;min-width:0;">',
            '<div style="font-size:0.74rem;font-weight:900;color:#dcfce7;margin-bottom:7px;">🗺️ Mapa de la Ciudad (toca una parcela para construir o mejorar)</div>',
            '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px;">',
              PLOTS_DEF.map(function (p) {
                const lv = tycoon.levels[p.id] || 0;
                const vis = getBuildingVisual(lv);
                return [
                  '<button type="button" data-mapplot="' + p.id + '" style="background:rgba(15,23,42,0.75);border:1.5px solid ' + (lv > 0 ? '#4ade80' : '#94a3b8') + ';border-radius:10px;padding:6px 4px;color:#fff;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;">',
                    '<span style="font-size:0.58rem;font-weight:900;color:#fde047;white-space:nowrap;">' + vis.stage + '</span>',
                    '<span style="font-size:1.15rem;line-height:1.1;">' + vis.art + '</span>',
                    '<span style="font-size:0.62rem;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">' + p.icon + ' ' + p.subj.toUpperCase() + '</span>',
                  '</button>'
                ].join('');
              }).join(''),
            '</div>',
          '</div>'
        ].join('');

        const cardsHtml = [
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;min-width:0;">',
            PLOTS_DEF.map(function (p) {
              const lv = tycoon.levels[p.id] || 0;
              const cost = getPlotCost(p);
              const canAfford = tycoon.euros + 0.0001 >= cost;
              return [
                '<div style="background:#0f172a;border:1.5px solid ' + (canAfford ? '#22c55e' : '#334155') + ';border-radius:12px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;gap:7px;min-width:0;">',
                  '<div>',
                    '<div style="display:flex;justify-content:space-between;align-items:center;">',
                      '<span style="font-size:1.15rem;">' + p.icon + '</span>',
                      '<span style="background:#1e293b;color:#f8fafc;padding:2px 7px;border-radius:99px;font-size:0.68rem;font-weight:800;">Nv. ' + lv + '</span>',
                    '</div>',
                    '<div style="font-size:0.88rem;font-weight:900;color:#fff;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + p.name + '</div>',
                    '<div style="font-size:0.7rem;color:#94a3b8;font-weight:700;">Suma +' + fmtEur(p.perHit) + ' por acierto</div>',
                  '</div>',
                  '<button type="button" data-buyplot="' + p.id + '" style="width:100%;padding:8px 6px;border-radius:9px;border:none;cursor:pointer;font-weight:900;font-size:0.75rem;background:' + (canAfford ? '#16a34a' : '#2563eb') + ';color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">',
                    (canAfford ? (lv === 0 ? 'Construir · ' : 'Mejorar · ') + fmtEur(cost) : 'Reto ' + p.icon + ' (Faltan ' + fmtEur(cost - tycoon.euros) + ')'),
                  '</button>',
                '</div>'
              ].join('');
            }).join(''),
          '</div>'
        ].join('');

        bodyEl.innerHTML = mapHtml + cardsHtml;

        bodyEl.querySelectorAll('[data-mapplot]').forEach(function (b) {
          b.addEventListener('click', function () {
            buyOrUpgradePlot(b.getAttribute('data-mapplot'));
          });
        });
        bodyEl.querySelectorAll('[data-buyplot]').forEach(function (b) {
          b.addEventListener('click', function () {
            buyOrUpgradePlot(b.getAttribute('data-buyplot'));
          });
        });
      }

      function renderChallengeView() {
        if (!currentChallenge) currentChallenge = generateUniqueChallenge();
        const letters = ['A', 'B', 'C', 'D'];

        bodyEl.innerHTML = [
          '<div style="background:#0f172a;border:1.5px solid #334155;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px;min-width:0;">',
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">',
              '<span style="background:#1d4ed8;color:#fff;padding:4px 9px;border-radius:99px;font-size:0.72rem;font-weight:800;">' + currentChallenge.tag + '</span>',
              '<button type="button" id="tyc-new-q" class="mode-btn" style="padding:5px 10px;font-size:0.74rem;">🔀 Otra pregunta</button>',
            '</div>',
            '<div style="font-size:1.02rem;font-weight:900;color:#f8fafc;">' + currentChallenge.q + '</div>',
            '<div class="options-grid" id="tyc-opts">',
              currentChallenge.opts.map(function (opt, idx) {
                return '<button type="button" class="option-btn" data-topt="' + idx + '"><span class="option-letter">' + letters[idx] + '</span><span>' + opt + '</span></button>';
              }).join(''),
            '</div>',
            '<div id="tyc-q-fb" class="feedback-box" style="display:none;"></div>',
          '</div>'
        ].join('');

        bodyEl.querySelector('#tyc-new-q').addEventListener('click', function () {
          currentChallenge = generateUniqueChallenge();
          renderChallengeView();
        });

        bodyEl.querySelectorAll('[data-topt]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            bodyEl.querySelectorAll('[data-topt]').forEach(function (x) { x.disabled = true; });
            const picked = parseInt(btn.getAttribute('data-topt'), 10);
            const fb = bodyEl.querySelector('#tyc-q-fb');
            fb.style.display = 'block';

            if (picked === currentChallenge.ans) {
              btn.classList.add('correct');
              tycoon.streak++;
              if (tycoon.streak > tycoon.bestStreak) tycoon.bestStreak = tycoon.streak;
              const earnedEur = getRewardPerHit(currentChallenge.isShop);
              tycoon.euros = Math.round((tycoon.euros + earnedEur) * 100) / 100;
              tycoon.totalEarned = Math.round((tycoon.totalEarned + earnedEur) * 100) / 100;
              logHistory('Acierto: +' + fmtEur(earnedEur));
              api.addPoints(15, currentChallenge.subj);
              fb.className = 'feedback-box visible is-correct';
              fb.innerHTML = '<div class="feedback-header">🎉 ¡Cobras +' + fmtEur(earnedEur) + '!</div><div>' + currentChallenge.exp + '</div><div style="margin-top:8px;"><button type="button" class="btn-primary" id="tyc-next-q" style="max-width:240px;">Siguiente reto ➔</button></div>';
            } else {
              btn.classList.add('wrong');
              const right = bodyEl.querySelector('[data-topt="' + currentChallenge.ans + '"]');
              if (right) right.classList.add('correct');
              tycoon.streak = 0;
              fb.className = 'feedback-box visible is-wrong';
              fb.innerHTML = '<div class="feedback-header">💡 ¡A por la siguiente!</div><div>' + currentChallenge.exp + '</div><div style="margin-top:8px;"><button type="button" class="btn-secondary" id="tyc-next-q" style="max-width:240px;">Nueva pregunta ➔</button></div>';
            }

            refreshTopHud();
            const nxt = fb.querySelector('#tyc-next-q');
            if (nxt) {
              nxt.addEventListener('click', function () {
                currentChallenge = generateUniqueChallenge();
                renderChallengeView();
              });
            }
          });
        });
      }

      function renderShopView() {
        bodyEl.innerHTML = [
          '<div style="display:flex;flex-direction:column;gap:8px;">',
            UPGRADES_DEF.map(function (u) {
              const lv = tycoon.upgrades[u.id] || 0;
              const cost = getUpgradeCost(u);
              const ok = tycoon.euros + 0.0001 >= cost;
              return [
                '<div style="background:#0f172a;border:1.5px solid ' + (ok ? '#22c55e' : '#334155') + ';border-radius:12px;padding:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">',
                  '<div style="flex:1;min-width:160px;">',
                    '<div style="font-weight:900;color:#fff;font-size:0.88rem;">' + u.name + ' <span style="color:#93c5fd;font-size:0.74rem;">(Nv.' + lv + ')</span></div>',
                    '<div style="font-size:0.72rem;color:#94a3b8;font-weight:700;">' + u.desc + '</div>',
                  '</div>',
                  '<button type="button" data-buyupg="' + u.id + '" style="padding:8px 12px;border-radius:9px;border:none;cursor:pointer;font-weight:900;font-size:0.76rem;background:' + (ok ? '#16a34a' : '#475569') + ';color:#fff;">',
                    'Comprar · ' + fmtEur(cost),
                  '</button>',
                '</div>'
              ].join('');
            }).join(''),
          '</div>'
        ].join('');

        bodyEl.querySelectorAll('[data-buyupg]').forEach(function (b) {
          b.addEventListener('click', function () {
            const upg = UPGRADES_DEF.find(function (x) { return x.id === b.getAttribute('data-buyupg'); });
            if (!upg) return;
            const cost = getUpgradeCost(upg);
            if (tycoon.euros + 0.0001 < cost) return;
            tycoon.euros = Math.round((tycoon.euros - cost) * 100) / 100;
            tycoon.totalSpent = Math.round((tycoon.totalSpent + cost) * 100) / 100;
            tycoon.upgrades[upg.id] = (tycoon.upgrades[upg.id] || 0) + 1;
            logHistory('Mejora comprada: ' + upg.name + ' por ' + fmtEur(cost));
            api.addPoints(15, 'mates');
            renderAll();
          });
        });
      }

      function renderPrestigeView() {
        const pCost = getPrestigeCost();
        const canP = tycoon.euros + 0.0001 >= pCost;
        bodyEl.innerHTML = [
          '<div style="background:#0f172a;border:1.5px solid #a855f7;border-radius:14px;padding:14px;text-align:center;display:flex;flex-direction:column;gap:8px;">',
            '<div style="font-size:2rem;">👑</div>',
            '<div style="font-size:1.05rem;font-weight:900;color:#fff;">Prestigio Actual: ×' + tycoon.prestige + '</div>',
            '<p style="margin:0;font-size:0.78rem;color:#cbd5e1;font-weight:700;">Sube tu multiplicador permanente de euros a <strong>×' + (tycoon.prestige + 1) + '</strong>. Reinicia tus edificios pero conservas tu multiplicador y progreso de preguntas únicas.</p>',
            '<button type="button" id="tyc-do-prestige" style="padding:10px 14px;border-radius:10px;border:none;cursor:pointer;font-weight:900;font-size:0.8rem;background:' + (canP ? '#9333ea' : '#334155') + ';color:#fff;">',
              'Subir a Prestigio ×' + (tycoon.prestige + 1) + ' · Requiere ' + fmtEur(pCost),
            '</button>',
          '</div>'
        ].join('');

        bodyEl.querySelector('#tyc-do-prestige').addEventListener('click', function () {
          if (!canP) return;
          const nextP = tycoon.prestige + 1;
          tycoon = defaultState();
          tycoon.prestige = nextP;
          tycoon.euros = 15.0;
          logHistory('¡Ascenso a Prestigio ×' + nextP + '!');
          api.addPoints(50, 'mates');
          renderAll();
        });
      }

      function renderAll() {
        refreshTopHud();
        container.querySelectorAll('[data-tyctab]').forEach(function (btn) {
          btn.classList.toggle('active', btn.getAttribute('data-tyctab') === activeTab);
        });
        if (activeTab === 'city') renderCityView();
        else if (activeTab === 'challenge') renderChallengeView();
        else if (activeTab === 'shop') renderShopView();
        else renderPrestigeView();
        renderDetailModal();
      }

      container.querySelectorAll('[data-tyctab]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeTab = btn.getAttribute('data-tyctab');
          renderAll();
        });
      });

      container.querySelector('#tyc-open-wallet').addEventListener('click', function () {
        modalType = 'wallet';
        renderDetailModal();
      });
      container.querySelector('#tyc-open-streak').addEventListener('click', function () {
        modalType = 'streak';
        renderDetailModal();
      });
      container.querySelector('#tyc-open-build').addEventListener('click', function () {
        modalType = 'build';
        renderDetailModal();
      });

      renderAll();
      return function cleanup() {
        saveTycoon();
      };
    }
  });
})();
