/* ==========================================================================
   Waking Willow Wellness — Interactive Behaviors
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Program Outline Data (Brochure-grounded sample flows) ---------- */
  const PROGRAMS = {
    'movement-melodies': {
      title: 'Movement & Melodies',
      eyebrow: 'Signature Experience 01 · Music & Joy',
      summary: 'A lively, uplifting gathering blending light resistance weights, simple handheld rhythm instruments, and beloved familiar songs that get feet tapping and arms moving together.',
      duration: '45 minutes',
      settings: 'IL · AL · Memory Care',
      props: 'Light weights, maracas / shakers, scarves',
      options: 'Seated, standing, walker, wheelchair',
      flow: [
        { phase: 'Warm Welcome (5 min)', detail: 'Name greeting, gentle breath check-in, and opening familiar tune.' },
        { phase: 'Joint Wake-Up & Rhythm (10 min)', detail: 'Shoulder rolls, ankle circles, and rhythmic clapping or shaker patterns.' },
        { phase: 'Strength to Song (18 min)', detail: 'Light weights or bodyweight curls, presses, and reaches timed to uplifting melodies.' },
        { phase: 'Sing-Along & Cool Down (12 min)', detail: 'Slower nostalgic favorites, soft stretching, and calm closing breaths.' }
      ],
      adaptNote: 'Rhythm cues reduce cognitive load so residents with memory changes can join naturally without needing to memorize steps.'
    },
    'bend-balance-breathe': {
      title: 'Bend, Balance & Breathe',
      eyebrow: 'Signature Experience 02 · Calm & Breath',
      summary: 'An unhurried restorative class emphasizing gentle stretching, steady breathing, and calm nervous-system grounding — ideal for mornings or peaceful afternoon resets.',
      duration: '45 minutes',
      settings: 'IL · AL · Memory Care',
      props: 'Sturdy chair, optional yoga strap or towel',
      options: 'Seated or supported standing',
      flow: [
        { phase: 'Settling & Breath (7 min)', detail: 'Grounding feet on the floor, lengthening the spine, and guided soft exhales.' },
        { phase: 'Neck, Spine & Ribcage Flow (15 min)', detail: 'Gentle cat-cow, seated twists, and side bends synced to breath.' },
        { phase: 'Steady Balance Options (13 min)', detail: 'Optional chair-supported weight shifts and posture holds for stability.' },
        { phase: 'Guided Rest (10 min)', detail: 'Progressive relaxation and quiet stillness to leave the body light and calm.' }
      ],
      adaptNote: 'Every stretch is offered with three gentle depths so residents honor their exact range of comfort without strain.'
    },
    'beats-balance': {
      title: 'Beats & Balance',
      eyebrow: 'Signature Experience 03 · Music & Joy',
      summary: 'Playful, dance-inspired movement sequences that spark joy while building cross-body coordination, balance confidence, and bright community energy.',
      duration: '45 minutes',
      settings: 'IL · AL',
      props: 'Curated playlist across classic eras',
      options: 'Seated, standing, or behind-chair',
      flow: [
        { phase: 'Arrival Groove (6 min)', detail: 'Toe taps, heel lifts, and arm sways to ease into the beat.' },
        { phase: 'Dance-Inspired Combinations (22 min)', detail: 'Repeatable, joyful patterns — box steps, reaches, and swaying waltzes.' },
        { phase: 'Partner / Circle Mirroring (9 min)', detail: 'Smiles across the circle as residents lead and echo favorite moves.' },
        { phase: 'Slow Sway Cool Down (8 min)', detail: 'Deep breaths, calf and hip ease, and appreciative closing applause.' }
      ],
      adaptNote: 'Seated dancers experience the exact same musicality and full upper-body joy right alongside standing neighbors.'
    },
    'tunes-tales': {
      title: 'Tunes & Tales',
      eyebrow: 'Signature Experience 04 · Memory & Play',
      summary: 'A heartwarming blend of curated songs, gentle movement, storytelling, and sparked conversation — thoughtfully honoring lived memories and personal voices.',
      duration: '45–50 minutes',
      settings: 'AL · Memory Care · Small Groups',
      props: 'Song lyrics, imagery prompts, silk scarves',
      options: 'Primarily seated · Wheelchair friendly',
      flow: [
        { phase: 'Sensory Opening (7 min)', detail: 'Theme song cue, seasonal scent or visual prompt, and welcoming smiles.' },
        { phase: 'Music & Memory Rounds (20 min)', detail: 'Classic melodies paired with easy hand gestures and open-ended storytelling prompts.' },
        { phase: 'Shared Movement Interlude (10 min)', detail: 'Flowing scarf arcs and rhythmic tapping that weave the story into the body.' },
        { phase: 'Gratitude & Farewell Song (10 min)', detail: 'Honoring each voice shared and closing with a comforting melody.' }
      ],
      adaptNote: 'Especially meaningful in Memory Care: no right or wrong answers — just warm invitation, listening, and shared recognition.'
    },
    'movement-meditation': {
      title: 'Movement & Meditation',
      eyebrow: 'Signature Experience 05 · Calm & Breath',
      summary: 'Tai chi–inspired continuous flowing movement paired with soothing nature imagery and deep guided rest to nurture balance, clarity, and peaceful energy.',
      duration: '45 minutes',
      settings: 'IL · AL · Memory Care',
      props: 'Calm ambient or acoustic instrumentals',
      options: 'Seated, standing, or wheelchair',
      flow: [
        { phase: 'Centering Posture (6 min)', detail: 'Soft shoulders, grounded heels, and three unhurried Willow breaths.' },
        { phase: 'Tai Chi–Inspired Flow (20 min)', detail: 'Slow sweeping movements — “Parting the Clouds,” “Willow in the Breeze,” gentle shifts.' },
        { phase: 'Visual Imagery Practice (10 min)', detail: 'Colorado mountain sunrise and warm sunlight visualizations to calm the mind.' },
        { phase: 'Restful Stillness (9 min)', detail: 'Quiet hands-on-heart integration and gentle transition back into the day.' }
      ],
      adaptNote: 'Slow continuous motion encourages calm focus, lubricates stiff joints, and supports residents experiencing anxiety or restlessness.'
    },
    'movement-makers': {
      title: 'Movement Makers',
      eyebrow: 'Signature Experience 06 · Strength & Balance',
      summary: 'Practical, empowering functional strength designed for everyday living — reaching overhead, standing tall, rotating comfortably, and feeling steady through daily routines.',
      duration: '45 minutes',
      settings: 'IL · AL',
      props: 'Light bands, soft therapy balls, optional weights',
      options: 'Seated, standing, walker-supported',
      flow: [
        { phase: 'Mobility Warm-Up (8 min)', detail: 'Wrist, elbow, ankle, and hip prep to wake up supportive stabilizers.' },
        { phase: 'Everyday Strength Circuits (22 min)', detail: 'Gentle sit-to-stand prep, posture rows, grip work, and safe overhead reaches.' },
        { phase: 'Functional Agility & Core (8 min)', detail: 'Seated marches, gentle torso stability, and step-and-pause awareness.' },
        { phase: 'Recovery & Hydration Cue (7 min)', detail: 'Stretching working muscles and celebrating consistent progress.' }
      ],
      adaptNote: 'Supports everyday wellness and functional confidence; complements — and does not replace — individualized physical or occupational therapy.'
    },
    'focus-feel-flow': {
      title: 'Focus, Feel & Flow',
      eyebrow: 'Signature Experience 07 · Memory & Play',
      summary: 'Playful, laughter-filled games that gently awaken body and mind — combining hand-eye coordination, playful sequencing, rhythm cues, and light social teamwork.',
      duration: '45 minutes',
      settings: 'IL · AL · Memory Care',
      props: 'Soft beach ball, balloons, beanbags, scarves',
      options: 'Seated, standing, walker, wheelchair',
      flow: [
        { phase: 'Playful Icebreaker (6 min)', detail: 'Call-and-response rhythm patterns to spark alertness and smiles.' },
        { phase: 'Brain-Body Games (22 min)', detail: 'Balloon volleys, color/number reach games, and gentle sequencing challenges.' },
        { phase: 'Creative Expression (9 min)', detail: 'Imaginative mirror games and improvised “pass the movement” circles.' },
        { phase: 'Calm Reset (8 min)', detail: 'Deep sighing breaths and soothing shoulder rolls to balance lively energy.' }
      ],
      adaptNote: 'Play removes self-consciousness and invites joyful focus — wonderful for cross-level community socials.'
    },
    'walker-workshop': {
      title: 'Walker Workshop',
      eyebrow: 'Specialized Workshop',
      summary: 'A focused, encouraging workshop built around upright posture, mindful transitions, safe turns, and steadier, more confident steps alongside everyday mobility support.',
      duration: '45–60 minutes (Single or Series)',
      settings: 'IL · AL · Small Groups',
      props: 'Resident’s own walker & sturdy chairs',
      options: 'Walker-supported & seated rest breaks',
      flow: [
        { phase: 'Posture & Grip Check-In (10 min)', detail: 'Tall spine, relaxed shoulders, comfortable hand placement, and confident gaze forward.' },
        { phase: 'Seated-to-Standing Awareness (15 min)', detail: 'Paced breath and safe transition cues from chair to standing without rushing.' },
        { phase: 'Steadier Steps & Turns (15 min)', detail: 'Slow mindful walking patterns, weight-shift pauses, and confident wide turns.' },
        { phase: 'Ease & Cool Down (10 min)', detail: 'Ankle/calf mobility, hand & forearm release, and Q&A celebration.' }
      ],
      adaptNote: 'Educational wellness workshop supporting confidence and body awareness; individualized PT/OT recommendations always remain primary.'
    },
    'wheelchair-movement': {
      title: 'Wheelchair Movement',
      eyebrow: 'Specialized Workshop',
      summary: 'Empowering, dignity-centered movement focused on upper-body strength, healthy circulation, spinal decompression, and celebrating each person’s full range of motion.',
      duration: '45–60 minutes (Single or Series)',
      settings: 'AL · Memory Care · Small Groups',
      props: 'Soft bands, light weights, scarves, music',
      options: 'Custom wheelchair positioning',
      flow: [
        { phase: 'Posture & Grounding (8 min)', detail: 'Comfortable brakes-locked setup, shoulder drop, and expansive belly breathing.' },
        { phase: 'Circulation & Joint Flow (15 min)', detail: 'Wrist/finger articulation, rhythmic arm sweeps, and gentle seated leg/foot activation as able.' },
        { phase: 'Strength & Range of Motion (15 min)', detail: 'Chest openers, gentle rows, side reaches, and overhead arcs with bands or music.' },
        { phase: 'Relaxation & Hand Care (10 min)', detail: 'Self-massage for hands and neck, deep exhales, and warm community connection.' }
      ],
      adaptNote: 'Every exercise honors individual range of motion — welcoming manual and power wheelchair users equally.'
    }
  };

  /* ---------- Mobility Adaptation Data ---------- */
  const ADAPTATIONS = {
    seated: {
      desc: 'Fully supported chair-based movement opens the chest, strengthens the core, and keeps joints supple — welcoming residents to move freely without worry about balance or fatigue.',
      tags: ['Spinal Mobility', 'Breath & Posture', 'Safe & Grounded'],
      note: '“Adapted for physical, cognitive and sensory needs — every seated reach, tap, or breath counts.”'
    },
    standing: {
      desc: 'Residents who feel steady standing can move alongside a sturdy chair or open space, layering gentle leg strength, dance-inspired balance, and full-body energy into the shared song.',
      tags: ['Balance Confidence', 'Functional Strength', 'Shared Rhythm'],
      note: '“Standing and seated neighbors share the exact same music, cues, and sense of belonging.”'
    },
    walker: {
      desc: 'Thoughtful cues encourage relaxed shoulders, tall posture, safe turning patterns, and mindful transitions — turning everyday stability into assured, joyful momentum.',
      tags: ['Upright Posture', 'Steady Transitions', 'Hand & Forearm Relief'],
      note: '“Built around confidence, dignity, and pacing — never rushed, always encouraging.”'
    },
    wheelchair: {
      desc: 'Expansive upper-body arcs, rhythmic circulation, gentle core engagement, and breathwork honor each person’s full range of motion with manual or power chairs locked and supported.',
      tags: ['Full Range of Motion', 'Healthy Circulation', 'Upper-Body Strength'],
      note: '“Every class begins with comfort and honors the person before the limitation.”'
    }
  };

  /* ---------- State ---------- */
  const selectedPrograms = new Set();
  let activeDrawerId = null;

  /* ---------- Sticky Header Scroll Polish ---------- */
  const header = document.getElementById('site-header');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 18);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile Menu ---------- */
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const closeMobile = () => {
    mobileNav.classList.remove('is-open');
    mobileBtn.setAttribute('aria-expanded', 'false');
    mobileBtn.setAttribute('aria-label', 'Open navigation menu');
  };

  mobileBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('is-open');
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
    mobileBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });

  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobile));

  /* ---------- Accessible Text-Size Comfort Control ---------- */
  const scaleBtns = document.querySelectorAll('.text-scale__btn');
  const applyScale = (scale) => {
    document.documentElement.setAttribute('data-font-scale', scale);
    scaleBtns.forEach(btn => {
      const match = btn.dataset.scale === scale;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', String(match));
    });
    try { localStorage.setItem('ww_font_scale', scale); } catch (_) {}
  };

  scaleBtns.forEach(btn => btn.addEventListener('click', () => applyScale(btn.dataset.scale)));
  try {
    const saved = localStorage.getItem('ww_font_scale');
    if (saved && ['md', 'lg', 'xl'].includes(saved)) applyScale(saved);
  } catch (_) {}

  /* ---------- Gentle Scroll Reveals ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -36px 0px' });
    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Interactive 3-Breath Willow Pause ---------- */
  const breathOrb = document.getElementById('breath-orb');
  const breathStatus = document.getElementById('breath-status');
  const breathBtn = document.getElementById('breath-toggle-btn');
  let breathTimer = null;
  let breathing = false;

  const stopBreathing = (message = 'Inhale softly for 4 · Hold 2 · Exhale 6.') => {
    breathing = false;
    clearTimeout(breathTimer);
    breathOrb.classList.remove('is-inhale', 'is-hold', 'is-exhale');
    breathStatus.textContent = message;
    breathBtn.textContent = 'Begin Pause';
  };

  const runBreathCycle = (round) => {
    if (!breathing) return;
    if (round > 3) {
      stopBreathing('Quiet, grounded, and ready. Take that ease with you.');
      return;
    }
    breathOrb.classList.remove('is-exhale');
    breathOrb.classList.add('is-inhale');
    breathStatus.textContent = `Breath ${round} of 3 — Inhale gently...`;

    breathTimer = setTimeout(() => {
      if (!breathing) return;
      breathOrb.classList.remove('is-inhale');
      breathOrb.classList.add('is-hold');
      breathStatus.textContent = `Breath ${round} of 3 — Soften & hold...`;

      breathTimer = setTimeout(() => {
        if (!breathing) return;
        breathOrb.classList.remove('is-hold');
        breathOrb.classList.add('is-exhale');
        breathStatus.textContent = `Breath ${round} of 3 — Exhale slowly...`;

        breathTimer = setTimeout(() => runBreathCycle(round + 1), 6000);
      }, 2000);
    }, 4000);
  };

  breathBtn.addEventListener('click', () => {
    if (breathing) {
      stopBreathing();
    } else {
      breathing = true;
      breathBtn.textContent = 'Stop Pause';
      runBreathCycle(1);
    }
  });

  /* ---------- Mobility Adaptation Tabs ---------- */
  const adaptTabs = document.querySelectorAll('.adapt-tab');
  const adaptDesc = document.getElementById('adapt-desc');
  const adaptTags = document.getElementById('adapt-tags');
  const adaptNote = document.getElementById('adapt-note');

  adaptTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const data = ADAPTATIONS[tab.dataset.adapt];
      if (!data) return;
      adaptTabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      adaptDesc.textContent = data.desc;
      adaptNote.textContent = data.note;
      adaptTags.innerHTML = data.tags
        .map(tag => `<span class="adaptation-tag">${tag}</span>`)
        .join('');
    });
  });

  /* ---------- Experience Filters ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const expCards = document.querySelectorAll('.exp-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.toggle('is-active', b === btn));
      expCards.forEach(card => {
        const cats = (card.dataset.cats || '').split(' ');
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ---------- Sync Selected Programs Across Cards, Drawer & Form ---------- */
  const navCount = document.getElementById('nav-inquiry-count');
  const selectedBox = document.getElementById('selected-programs-box');
  const drawerToggleBtn = document.getElementById('drawer-toggle-btn');

  const syncProgramsUI = () => {
    // Nav count badge
    const count = selectedPrograms.size;
    navCount.textContent = String(count);
    navCount.classList.toggle('is-empty', count === 0);

    // Card buttons & highlight
    document.querySelectorAll('[data-toggle-program]').forEach(btn => {
      const name = btn.dataset.toggleProgram;
      const added = selectedPrograms.has(name);
      btn.classList.toggle('is-added', added);
      btn.textContent = added ? '✓ Added' : '+ Add to inquiry';
      const card = btn.closest('.exp-card');
      if (card) card.classList.toggle('is-selected', added);
    });

    // Drawer toggle button
    if (activeDrawerId && PROGRAMS[activeDrawerId]) {
      const name = PROGRAMS[activeDrawerId].title;
      const added = selectedPrograms.has(name);
      drawerToggleBtn.textContent = added ? '✓ Added to Inquiry' : '+ Add to Inquiry';
      drawerToggleBtn.classList.toggle('btn--primary', added);
      drawerToggleBtn.classList.toggle('btn--outline', !added);
    }

    // Form selected chips
    if (count === 0) {
      selectedBox.innerHTML = '<span class="selected-programs-empty">Click “+ Add to inquiry” on any experience above, or describe below.</span>';
    } else {
      selectedBox.innerHTML = Array.from(selectedPrograms).map(name => (
        `<span class="selected-chip">${name}<button type="button" aria-label="Remove ${name}" data-remove-program="${name}">×</button></span>`
      )).join('');
      selectedBox.querySelectorAll('[data-remove-program]').forEach(rm => {
        rm.addEventListener('click', () => {
          selectedPrograms.delete(rm.dataset.removeProgram);
          syncProgramsUI();
        });
      });
    }
  };

  document.querySelectorAll('[data-toggle-program]').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.toggleProgram;
      if (selectedPrograms.has(name)) {
        selectedPrograms.delete(name);
      } else {
        selectedPrograms.add(name);
      }
      syncProgramsUI();
    });
  });

  /* ---------- Slide-Over Class Outline Drawer ---------- */
  const drawer = document.getElementById('class-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const drawerEyebrow = document.getElementById('drawer-eyebrow');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerBody = document.getElementById('drawer-body');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const drawerInquireLink = document.getElementById('drawer-inquire-link');

  const openDrawer = (id) => {
    const p = PROGRAMS[id];
    if (!p) return;
    activeDrawerId = id;
    drawerEyebrow.textContent = p.eyebrow;
    drawerTitle.textContent = p.title;
    drawerBody.innerHTML = `
      <p class="drawer-summary">${p.summary}</p>
      <div class="drawer-meta-grid">
        <div class="drawer-meta-card"><span>Typical Length</span><strong>${p.duration}</strong></div>
        <div class="drawer-meta-card"><span>Communities</span><strong>${p.settings}</strong></div>
        <div class="drawer-meta-card"><span>Props &amp; Tools</span><strong>${p.props}</strong></div>
        <div class="drawer-meta-card"><span>Mobility Options</span><strong>${p.options}</strong></div>
      </div>
      <h3 class="drawer-section-title">Sample Session Flow</h3>
      <ul class="flow-list">
        ${p.flow.map(step => `<li><strong>${step.phase}</strong>${step.detail}</li>`).join('')}
      </ul>
      <div class="drawer-adapt-note">
        <strong>Adaptive &amp; Inclusive Note:</strong> ${p.adaptNote}
      </div>
    `;
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    syncProgramsUI();
    drawerCloseBtn.focus();
  };

  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    activeDrawerId = null;
  };

  document.querySelectorAll('[data-open-drawer]').forEach(btn => {
    btn.addEventListener('click', () => openDrawer(btn.dataset.openDrawer));
  });

  drawerCloseBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  drawerInquireLink.addEventListener('click', () => {
    if (activeDrawerId && PROGRAMS[activeDrawerId]) {
      selectedPrograms.add(PROGRAMS[activeDrawerId].title);
      syncProgramsUI();
    }
    closeDrawer();
  });

  drawerToggleBtn.addEventListener('click', () => {
    if (!activeDrawerId || !PROGRAMS[activeDrawerId]) return;
    const name = PROGRAMS[activeDrawerId].title;
    if (selectedPrograms.has(name)) {
      selectedPrograms.delete(name);
    } else {
      selectedPrograms.add(name);
    }
    syncProgramsUI();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  /* ---------- Community Inquiry Form & Copy Draft ---------- */
  const form = document.getElementById('inquiry-form');
  const feedback = document.getElementById('inq-feedback');
  const copyBtn = document.getElementById('inq-copy-btn');
  let lastDraft = '';

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inq-name').value.trim();
    const community = document.getElementById('inq-community').value.trim();
    const contact = document.getElementById('inq-email').value.trim();
    const format = document.getElementById('inq-format').value;
    const message = document.getElementById('inq-message').value.trim();
    const levels = Array.from(form.querySelectorAll('input[name="level"]:checked')).map(el => el.value);

    if (!name || !community || !contact) {
      feedback.classList.add('is-visible');
      feedback.innerHTML = '<strong>Almost there!</strong>Please enter your name, community name, and email or phone so Stephanie can follow up.';
      copyBtn.hidden = true;
      return;
    }

    const programsLine = selectedPrograms.size > 0
      ? Array.from(selectedPrograms).join(', ')
      : 'General Waking Willow Wellness overview';

    lastDraft = [
      `Subject: Waking Willow Wellness Inquiry — ${community}`,
      '',
      `Hi Stephanie,`,
      '',
      `I would love to learn more about bringing Waking Willow Wellness programs to ${community}.`,
      '',
      `• Name: ${name}`,
      `• Contact: ${contact}`,
      `• Community Levels: ${levels.length ? levels.join(', ') : 'To be discussed'}`,
      `• Preferred Format: ${format}`,
      `• Programs of Interest: ${programsLine}`,
      message ? `• Notes: ${message}` : '',
      '',
      `Warmly,`,
      name
    ].filter(line => line !== null).join('\n');

    feedback.classList.add('is-visible');
    feedback.innerHTML = `
      <strong>Thank you, ${name}! Your inquiry draft is ready.</strong>
      Because this is a static website preview with placeholder contact details, no email has been sent automatically.
      Click <em>Copy Email Draft</em> to paste it into your email client once Stephanie’s contact email is added!
    `;
    copyBtn.hidden = false;
  });

  copyBtn.addEventListener('click', async () => {
    if (!lastDraft) return;
    try {
      await navigator.clipboard.writeText(lastDraft);
      copyBtn.textContent = '✓ Draft Copied!';
      setTimeout(() => { copyBtn.textContent = 'Copy Email Draft'; }, 2400);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = lastDraft;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      copyBtn.textContent = '✓ Draft Copied!';
      setTimeout(() => { copyBtn.textContent = 'Copy Email Draft'; }, 2400);
    }
  });
})();
