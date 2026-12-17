/* Escáner de piel — usa CS_DIAG (js/logica.js) para calcular y guardar el perfil,
   por lo que resultado.html funciona sin cambios.
   Fase 3: 5 tipos de piel (incluye normal), 11 preocupaciones con selección
   múltiple, y hábitos/preferencias (Q6). */
(() => {
  'use strict';

  const PREGUNTAS = [
    {
      n: 1, tipo: 'single', campo: 'q1',
      titulo: '¿Cómo describirías tu piel en general?',
      sub: 'Elige la descripción que más te represente hoy.',
      opciones: [
        { v: 'normal', e: '🌿', t: 'Normal', d: 'Equilibrada, sin brillos ni tirantez marcada.' },
        { v: 'mixta', e: '🌗', t: 'Mixta', d: 'Brillo en la zona T y zonas secas en mejillas.' },
        { v: 'seca', e: '🏜️', t: 'Seca', d: 'Tirantez, aspereza y sensación de opacidad.' },
        { v: 'grasa', e: '💧', t: 'Grasa', d: 'Brillo constante, poros visibles y tendencia a acné.' },
        { v: 'sensible', e: '🌸', t: 'Sensible', d: 'Se irrita, enrojece o reacciona fácilmente.' }
      ]
    },
    {
      n: 2, tipo: 'multi', campo: 'q2',
      titulo: '¿Qué te gustaría mejorar?',
      sub: 'Puedes elegir varias preocupaciones. Ordena según tu prioridad.',
      opciones: [
        { v: 'hidratacion', e: '💦', t: 'Hidratación', d: 'Tirantez, piel opaca o descamada.' },
        { v: 'luminosidad', e: '✨', t: 'Luminosidad', d: 'Piel apagada, sin brillo natural.' },
        { v: 'textura', e: '🪨', t: 'Textura irregular', d: 'Aspereza o relieve desigual.' },
        { v: 'poros', e: '🔍', t: 'Poros visibles', d: 'Poros dilatados en zona T.' },
        { v: 'sebo', e: '💧', t: 'Exceso de sebo y brillo', d: 'Brillo constante durante el día.' },
        { v: 'imperfecciones', e: '🔬', t: 'Imperfecciones', d: 'Brotes, puntos negros o marcas.' },
        { v: 'manchas', e: '☀️', t: 'Manchas y tono desigual', d: 'Marcas de acné, melasma o solares.' },
        { v: 'lineas', e: '⏳', t: 'Líneas de expresión', d: 'Arrugas finas y líneas de gesto.' },
        { v: 'firmeza', e: '🛡️', t: 'Firmeza y elasticidad', d: 'Pérdida de densidad y flacidez.' },
        { v: 'sensibilidad', e: '🌸', t: 'Sensibilidad y rojeces', d: 'Enrojecimiento o reacciones.' },
        { v: 'contorno', e: '👁️', t: 'Contorno de ojos', d: 'Ojeras, bolsas o líneas en la mirada.' }
      ]
    },
    {
      n: 3, tipo: 'single', campo: 'q3',
      titulo: '¿Cómo es tu rutina actual?',
      sub: 'Nos ayuda a no saturar tu piel ni quedarnos cortos.',
      opciones: [
        { v: 'basica', e: '🧴', t: 'Básica', d: 'Limpiador + hidratante, sin activos.' },
        { v: 'multi', e: '🧪', t: 'Varios pasos', d: 'Varias capas y activos a la semana.' },
        { v: 'cambiante', e: '🔄', t: 'Probando productos', d: 'Rutina cambiante o con cambios recientes.' },
        { v: 'ninguna', e: '🤷', t: 'Sin rutina fija', d: 'Uso lo que tengo, sin constancia.' }
      ]
    },
    {
      n: 4, tipo: 'single', campo: 'q4',
      titulo: '¿Cuánto te afectan el sol y el clima?',
      sub: 'Define la protección y la hidratación ideales.',
      opciones: [
        { v: 'bajo', e: '🏢', t: 'Poco sol / clima controlado', d: 'Casi siempre en interiores o clima estable.' },
        { v: 'moderado', e: '🌤️', t: 'Exposición moderada', d: 'Sol varias veces por semana o clima cambiante.' },
        { v: 'alto', e: '🏖️', t: 'Mucho sol o calor', d: 'Exposición frecuente al sol o calor extremo.' },
        { v: 'reactivo_clima', e: '🌬️', t: 'Mi piel reacciona al clima', d: 'Frío, calor o humedad me irritan.' }
      ]
    },
    {
      n: 5, tipo: 'single', campo: 'q5',
      titulo: '¿Qué quieres lograr en los próximos meses?',
      sub: 'Priorizamos lo que más te importa.',
      opciones: [
        { v: 'brillo_poros', e: '✨', t: 'Controlar brillo y poros', d: 'Mejorar textura y aspecto general.' },
        { v: 'hidratar_calmar', e: '🫧', t: 'Hidratar y calmar', d: 'Reducir tirantez y ganar comodidad.' },
        { v: 'iluminar', e: '🌟', t: 'Iluminar y unificar tono', d: 'Reducir manchas, piel más uniforme.' },
        { v: 'prevenir', e: '🛡️', t: 'Prevenir y mantener', d: 'Priorizar salud y equilibrio general.' }
      ]
    },
    {
      n: 6, tipo: 'habitos', campo: 'q6',
      titulo: 'Tus hábitos y preferencias',
      sub: 'Nos ayudan a personalizar tu rutina. Todo es opcional.',
      opciones: []
    }
  ];

  const ICONOS = {
    balance: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M12 5c-3 1-4.8 3.1-4.8 5.5S9 15 12 16M12 8c3 .8 4.5 2.5 4.5 4.5"/></svg>',
    drop: '<svg viewBox="0 0 24 24"><path d="M12 3c-2.2 3.2-6.5 7.4-6.5 11.5a6.5 6.5 0 0 0 13 0C18.5 10.4 14.2 6.2 12 3Z"/><path d="M9 15.5c.4 1.2 1.3 1.8 2.5 2"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>',
    leaf: '<svg viewBox="0 0 24 24"><path d="M20.5 3.5C12 3.5 5 5.7 5 12.5a5 5 0 0 0 5 5c6.8 0 9-7 10.5-14Z"/><path d="M3.5 21c3.2-5.5 6.7-8.3 12-11"/></svg>',
    spark: '<svg viewBox="0 0 24 24"><path d="m12 2 1.6 6.4L20 10l-6.4 1.6L12 18l-1.6-6.4L4 10l6.4-1.6L12 2Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
    bottle: '<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v3l-2 2v11a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V8l-2-2V3M8 11h8"/></svg>',
    layers: '<svg viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></svg>',
    cycle: '<svg viewBox="0 0 24 24"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9A7 7 0 0 1 18 6l2 2M4 16l2 2a7 7 0 0 0 12.5-3"/></svg>',
    minus: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/></svg>',
    building: '<svg viewBox="0 0 24 24"><path d="M4 21V5l8-3v19M12 9h8v12M8 7h.01M8 11h.01M8 15h.01M16 13h.01M16 17h.01M2 21h20"/></svg>',
    cloud: '<svg viewBox="0 0 24 24"><path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18Z"/><path d="m8 22 1-2m5 2 1-2"/></svg>',
    wind: '<svg viewBox="0 0 24 24"><path d="M3 8h12a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M4 16h8a2.5 2.5 0 1 1-2.5 2.5"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 3 20 6v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6l8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></svg>',
    eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    texture: '<svg viewBox="0 0 24 24"><path d="M3 8c2-2 4 2 6 0s4 2 6 0 4 2 6 0M3 14c2-2 4 2 6 0s4 2 6 0 4 2 6 0"/></svg>'
  };
  /* Iconos propios (SVG) para tipos de piel y preocupaciones. */
  const ICONO_ARCHIVO = {
    normal: 'icono-piel-normal', mixta: 'icono-piel-mixta', seca: 'icono-piel-seca',
    grasa: 'icono-piel-grasa', sensible: 'icono-piel-sensible',
    hidratacion: 'icono-hidratacion', luminosidad: 'icono-luminosidad', textura: 'icono-textura',
    poros: 'icono-poros', sebo: 'icono-sebo', imperfecciones: 'icono-imperfecciones',
    manchas: 'icono-manchas', lineas: 'icono-lineas', firmeza: 'icono-firmeza',
    sensibilidad: 'icono-sensibilidad', contorno: 'icono-contorno'
  };
  const RUTA_ICONOS = 'img/diagnostico/';
  const rutaIcono = (v) => {
    if (ICONO_ARCHIVO[v]) {
      const carpeta = ['normal', 'mixta', 'seca', 'grasa', 'sensible'].indexOf(v) !== -1
        ? 'clinical_skin_iconos_tipos_piel/'
        : 'clinical_skin_iconos_preocupaciones/';
      return RUTA_ICONOS + carpeta + ICONO_ARCHIVO[v] + '.svg';
    }
    return null;
  };
  const ICONO_OPCION = {
    normal: 'balance', mixta: 'balance', seca: 'drop', grasa: 'spark', sensible: 'leaf',
    hidratacion: 'drop', luminosidad: 'sun', textura: 'texture', poros: 'spark', sebo: 'drop',
    imperfecciones: 'spark', manchas: 'sun', lineas: 'clock', firmeza: 'shield',
    sensibilidad: 'leaf', contorno: 'eye',
    basica: 'bottle', multi: 'layers', cambiante: 'cycle', ninguna: 'minus',
    bajo: 'building', moderado: 'cloud', alto: 'sun', reactivo_clima: 'wind',
    brillo_poros: 'spark', hidratar_calmar: 'drop', iluminar: 'sun', prevenir: 'shield'
  };

  /* Zonas de la foto del rostro (data-zone). */
  const ZONAS = ['frente', 'mejillaI', 'mejillaD', 'mentón'];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const vistas = {};
  $$('[data-view]').forEach((el) => { vistas[el.dataset.view] = el; });

  const respuestas = {};
  let paso = 0;
  let bloqueado = false;
  let rafScan = 0;
  const timers = [];

  const mostrar = (nombre) => {
    Object.keys(vistas).forEach((k) => { vistas[k].hidden = k !== nombre; });
  };

  const clamp = (n) => Math.max(0, Math.min(100, n));
  const metricas = () => {
    const r = respuestas;
    const m = {};
    if (r.q1) {
      m.hidra = { normal: 70, seca: 25, sensible: 40, mixta: 60, grasa: 75 }[r.q1];
      m.sebo = { normal: 50, grasa: 30, mixta: 55, sensible: 75, seca: 90 }[r.q1];
      m.sens = { normal: 20, sensible: 85, seca: 45, mixta: 30, grasa: 25 }[r.q1];
      m.tol = { normal: 85, mixta: 80, grasa: 85, seca: 55, sensible: 25 }[r.q1];
    }
    if (Array.isArray(r.q2) && m.hidra !== undefined) {
      if (r.q2.indexOf('hidratacion') !== -1) m.hidra -= 15;
      if (r.q2.indexOf('sebo') !== -1 || r.q2.indexOf('imperfecciones') !== -1) m.sebo -= 15;
      if (r.q2.indexOf('sensibilidad') !== -1) m.sens = (m.sens ?? 40) + 10;
    }
    if (r.q4) {
      m.sol = { bajo: 20, moderado: 55, alto: 90, reactivo_clima: 50 }[r.q4];
      if (r.q4 === 'reactivo_clima') {
        m.sens = (m.sens ?? 40) + 15;
        if (m.tol !== undefined) m.tol -= 15;
      }
    }
    return m;
  };

  /* Ilumina las zonas de la foto según el avance. */
  const pintarPerfil = () => {
    const m = metricas();
    ['hidra', 'sebo', 'sens', 'sol', 'tol'].forEach((k) => {
      const b = $(`[data-m="${k}"]`);
      if (b) b.style.width = (m[k] === undefined ? 0 : clamp(m[k])) + '%';
    });
    const hechas = Object.keys(respuestas).length;
    const pct = Math.round((hechas / PREGUNTAS.length) * 100);
    $('[data-dx-pct]').textContent = pct + '%';
    const activas = Math.round((hechas / PREGUNTAS.length) * ZONAS.length);
    ZONAS.forEach((z, i) => {
      const el = $(`[data-zone="${z}"]`);
      if (el) el.classList.toggle('on', i < activas);
    });
  };

  const pintarPregunta = (atras) => {
    const q = PREGUNTAS[paso];
    const cont = $('[data-dx-question]');
    /* La clase se quita aquí y se vuelve a poner tras el innerHTML con un
       reflow: si se reasigna la misma clase, el navegador no reinicia la
       animación de entrada y el cambio de pregunta se ve instantáneo. */
    cont.classList.remove('dx-question', 'back');
    const esMulti = q.tipo === 'multi';
    const esHabitos = q.tipo === 'habitos';
    cont.innerHTML = `
      <span class="eyebrow">Pregunta ${q.n} de ${PREGUNTAS.length}</span>
      <h2></h2><p></p>
      ${esMulti ? '<span class="dx-selected-count" data-dx-selcount hidden></span>' : ''}
      <div class="dx-options" role="${esMulti ? 'group' : 'radiogroup'}"></div>
      ${esMulti ? '<button type="button" class="btn btn-primary dx-continue" data-dx-continue>Continuar</button>' : ''}`;
    $('h2', cont).textContent = q.titulo;
    $('p', cont).textContent = q.sub;
    const grid = $('.dx-options', cont);

    if (esHabitos) {
      pintarHabitos(grid);
    } else {
      const seleccion = esMulti
        ? (Array.isArray(respuestas[q.campo]) ? respuestas[q.campo] : [])
        : [respuestas[q.campo]];
      q.opciones.forEach((o, i) => {
        const activo = seleccion.indexOf(o.v) !== -1;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'dx-opt' + (activo ? ' selected' : '');
        b.setAttribute('role', esMulti ? 'checkbox' : 'radio');
        b.setAttribute('aria-checked', activo ? 'true' : 'false');
        b.innerHTML = `<span class="dx-emoji" aria-hidden="true"></span><span><h3></h3><p></p></span><span class="dx-key" aria-hidden="true">${i + 1}</span>`;
        const archivo = rutaIcono(o.v);
        const emojiEl = $('.dx-emoji', b);
        if (archivo) {
          emojiEl.innerHTML = `<img src="${archivo}" alt="" width="44" height="44" loading="lazy">`;
        } else {
          emojiEl.innerHTML = ICONOS[ICONO_OPCION[o.v]] || ICONOS.spark;
        }
        $('h3', b).textContent = o.t;
        $('p', b).textContent = o.d;
        b.style.setProperty('--i', i);
        b.addEventListener('click', () => (esMulti ? alternarMulti(i) : elegir(i)));
        grid.appendChild(b);
      });
      if (esMulti) {
        const contBtn = $('[data-dx-continue]', cont);
        if (contBtn) {
          contBtn.addEventListener('click', continuarMulti);
          contBtn.style.setProperty('--i', q.opciones.length);
        }
      }
    }

    void cont.offsetWidth;
    cont.classList.add('dx-question');
    if (atras) cont.classList.add('back');

    const bar = $('.dx-bar');
    $('[data-dx-bar]').style.width = (paso / PREGUNTAS.length) * 100 + '%';
    bar.setAttribute('aria-valuenow', paso);
    $('[data-dx-count]').textContent = `${q.n}/${PREGUNTAS.length}`;
    /* Pulso del paso en la barra superior: refuerza que se avanzó. */
    const top = $('.dx-top');
    if (top) {
      top.classList.remove('dx-step');
      void top.offsetWidth;
      top.classList.add('dx-step');
    }
    $('[data-dx-back]').disabled = paso === 0;
    actualizarContador();
    pintarPerfil();
    /* Al cambiar de pregunta, volver arriba para que no quede fuera de foco
       (la pregunta 2 es mucho más larga que las demás). Se descuenta el alto
       del header fijo (sticky) para que el panel quede visible debajo de él. */
    const panel = $('.dx-panel');
    if (panel) {
      const header = $('.site-header');
      const margen = (header ? header.getBoundingClientRect().height : 0) + 14;
      const y = panel.getBoundingClientRect().top + window.pageYOffset - margen;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  const pintarHabitos = (grid) => {
    const h = respuestas.q6 || {};
    grid.className = 'dx-habitos';
    grid.innerHTML = `
      <label class="dx-habito"><input type="checkbox" name="protector" ${h.protector ? 'checked' : ''}><span><strong>Uso protector solar a diario</strong><small>Protejo mi piel todos los días.</small></span></label>
      <label class="dx-habito"><input type="checkbox" name="sin_fragancia" ${h.sin_fragancia ? 'checked' : ''}><span><strong>Prefiero productos sin fragancia</strong><small>Piel reactiva o sensibilidad a aromas.</small></span></label>
      <fieldset class="dx-preferencia">
        <legend>¿Qué tipo de rutina prefieres?</legend>
        <label><input type="radio" name="preferencia" value="simple" ${h.preferencia === 'simple' || !h.preferencia ? 'checked' : ''}> Simple (pocos pasos)</label>
        <label><input type="radio" name="preferencia" value="completa" ${h.preferencia === 'completa' ? 'checked' : ''}> Completa (más pasos)</label>
      </fieldset>
      <button type="button" class="btn btn-primary dx-continue" data-dx-continue>Ver mi resultado</button>`;
    $$('.dx-habito, .dx-preferencia, .dx-continue', grid).forEach((el, i) => el.style.setProperty('--i', i));
    const btn = $('[data-dx-continue]', grid);
    if (btn) btn.addEventListener('click', () => {
      const protector = $('input[name="protector"]', grid).checked;
      const sinFragancia = $('input[name="sin_fragancia"]', grid).checked;
      const pref = ($('input[name="preferencia"]:checked', grid) || {}).value || 'simple';
      respuestas.q6 = { protector, sin_fragancia: sinFragancia, preferencia: pref };
      pintarPerfil();
      analizar();
    });
  };

  const elegir = (i) => {
    if (bloqueado) return;
    const q = PREGUNTAS[paso];
    const o = q.opciones[i];
    if (!o) return;
    bloqueado = true;
    respuestas[q.campo] = o.v;
    $$('.dx-opt').forEach((b, k) => {
      b.classList.toggle('selected', k === i);
      b.setAttribute('aria-checked', k === i ? 'true' : 'false');
    });
    pintarPerfil();
    $('[data-dx-bar]').style.width = ((paso + 1) / PREGUNTAS.length) * 100 + '%';
    timers.push(setTimeout(() => {
      bloqueado = false;
      if (paso < PREGUNTAS.length - 1) { paso++; pintarPregunta(false); }
      else analizar();
    }, 380));
  };

  const actualizarContador = () => {
    const el = $('[data-dx-selcount]');
    if (!el) return;
    const q = PREGUNTAS[paso];
    const lista = Array.isArray(respuestas[q.campo]) ? respuestas[q.campo] : [];
    if (lista.length) {
      el.hidden = false;
      el.innerHTML = `<b>${lista.length}</b> ${lista.length === 1 ? 'preocupación seleccionada' : 'preocupaciones seleccionadas'}`;
    } else {
      el.hidden = true;
    }
  };

  const alternarMulti = (i) => {
    const q = PREGUNTAS[paso];
    const o = q.opciones[i];
    if (!o) return;
    const lista = Array.isArray(respuestas[q.campo]) ? respuestas[q.campo].slice() : [];
    const pos = lista.indexOf(o.v);
    if (pos === -1) lista.push(o.v);
    else lista.splice(pos, 1);
    respuestas[q.campo] = lista;
    $$('.dx-opt').forEach((b, k) => {
      const on = lista.indexOf(q.opciones[k].v) !== -1;
      b.classList.toggle('selected', on);
      b.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    actualizarContador();
    pintarPerfil();
  };

  const continuarMulti = () => {
    if (bloqueado) return;
    const q = PREGUNTAS[paso];
    const lista = Array.isArray(respuestas[q.campo]) ? respuestas[q.campo] : [];
    if (!lista.length) {
      const p = $('.dx-question > p');
      if (p) { p.textContent = 'Elige al menos una preocupación para continuar.'; p.style.color = 'var(--color-accent)'; }
      return;
    }
    bloqueado = true;
    timers.push(setTimeout(() => {
      bloqueado = false;
      if (paso < PREGUNTAS.length - 1) { paso++; pintarPregunta(false); }
      else analizar();
    }, 250));
  };

  const volver = () => {
    if (bloqueado || paso === 0) return;
    const q = PREGUNTAS[paso];
    if (q.tipo === 'single') delete respuestas[q.campo];
    paso--;
    pintarPregunta(true);
  };

  const analizar = () => {
    mostrar('analyzing');
    /* Animación de escaneo sobre el rostro. */
    const wrap = $('.dx-face-wrap');
    if (wrap) wrap.classList.add('scanning');
    ZONAS.forEach((z) => { const el = $(`[data-zone="${z}"]`); if (el) el.classList.add('on'); });
    const E = window.CS_DIAG.CONFIG.etiquetas;
    const data = window.CS_DIAG.guardar({ ...respuestas });
    const P = data.perfil;
    const pasos = [
      `Tipo de piel identificado: ${(E.tipos[P.tipo] || '').toLowerCase()}`,
      `Sensibilidad evaluada: ${(E.sensibilidad[P.sensibilidad] || '').toLowerCase()}`,
      `Tolerancia a activos: ${P.tolerancia}`,
      'Seleccionando los productos de tu rutina'
    ];
    const fases = [
      'Identificando tu tipo de piel',
      'Evaluando tu sensibilidad',
      'Calculando tu tolerancia',
      'Seleccionando productos'
    ];
    const log = $('[data-dx-log]');
    log.innerHTML = '';

    /* Anillo de escaneo: el arco y el porcentaje avanzan en sincronía con la
       duración total del análisis. */
    const pctEl = $('[data-dx-scan-pct]');
    const labelEl = $('[data-dx-scan-label]');
    const arc = $('[data-dx-scan-arc]');
    const CIRC = 2 * Math.PI * 70;
    const DURACION = 250 + pasos.length * 520 + 400;
    if (arc) arc.style.strokeDashoffset = String(CIRC);
    if (pctEl) pctEl.textContent = '0%';
    if (labelEl) labelEl.textContent = 'Iniciando análisis';

    const inicio = performance.now();
    const pintarAvance = (ahora) => {
      const t = Math.min(1, (ahora - inicio) / DURACION);
      if (pctEl) pctEl.textContent = Math.round(t * 100) + '%';
      if (arc) arc.style.strokeDashoffset = String(CIRC * (1 - t));
      if (t < 1) rafScan = requestAnimationFrame(pintarAvance);
    };
    cancelAnimationFrame(rafScan);
    rafScan = requestAnimationFrame(pintarAvance);

    pasos.forEach((t, i) => {
      const li = document.createElement('li');
      li.textContent = t;
      log.appendChild(li);
      timers.push(setTimeout(() => {
        li.classList.add('show');
        if (labelEl) labelEl.textContent = fases[i] || 'Finalizando análisis';
      }, 250 + i * 520));
    });
    timers.push(setTimeout(() => resultado(), DURACION));
  };

  /* Al terminar el análisis se pasa directo al resultado completo
     (resultado.html); ya no hay un resumen intermedio en esta pantalla. */
  const resultado = () => {
    cancelAnimationFrame(rafScan);
    rafScan = 0;
    $('[data-dx-pct]').textContent = '100%';
    ZONAS.forEach((z) => { const el = $(`[data-zone="${z}"]`); if (el) el.classList.add('on'); });
    const wrapScan = $('.dx-face-wrap');
    if (wrapScan) wrapScan.classList.remove('scanning');
    window.location.href = 'resultado.html';
  };

  $('[data-dx-start]').addEventListener('click', () => { mostrar('quiz'); pintarPregunta(false); });
  $('[data-dx-back]').addEventListener('click', volver);
  document.addEventListener('keydown', (e) => {
    if (vistas.quiz.hidden) return;
    const q = PREGUNTAS[paso];
    if (q.tipo === 'single' && e.key >= '1' && e.key <= '9') elegir(Number(e.key) - 1);
    else if (e.key === 'Backspace' || e.key === 'ArrowLeft') volver();
  });

  pintarPerfil();
})();