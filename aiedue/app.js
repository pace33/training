(() => {
  'use strict';
  const {slides, files} = window.AIEDUE_DECK;
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const pad = (value) => String(value).padStart(2, '0');
  const node = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  };

  const writingSteps = [
    {label: '전체', title: '획순 따라쓰기', description: '글자 연습 탭, 주황색 획, 하단의 조작 버튼을 함께 봅니다.'},
    {label: '① 시작점', title: '숫자 1에서 시작', description: '주황색 원 안의 숫자 1이 시작 위치입니다. 교사가 먼저 짚어 줍니다.', rect: [.365, .291, .083, .10]},
    {label: '② 쓰는 방향', title: '오른쪽으로 한 획', description: '숫자 1에서 출발해 주황색 선을 따라 오른쪽으로 씁니다.', rect: [.405, .300, .204, .079]},
    {label: '③ 완료 버튼', title: '다 썼어요', description: '쓰기를 마친 뒤 화면 하단의 파란색 「다 썼어요」 버튼을 확인합니다.', rect: [.348, .924, .283, .065]},
  ];
  const explanation = {
    4: [
      {label: '① 학생의 질문', title: '물도 생태계에 들어가요?', description: '생태계를 동식물만 모여 있는 곳으로 생각하면 물과 햇빛을 어느 쪽에 놓아야 할지 헷갈릴 수 있습니다.', rect: [.049, .294, .280, .509]},
      {label: '② 단어의 뜻', title: '생태계를 쉬운 말로', description: '‘단어의 뜻’을 열고 그림을 보며 설명합니다. “나무는 물과 햇빛을 받아 자라요. 나무가 만든 그늘은 땅을 시원하게 해 줘요.”', view: 0},
      {label: '③ 그림 분류', title: '물은 어디에 놓을까요?', description: '나무와 곤충은 생물 요소, 물과 햇빛은 비생물 요소로 나눕니다. 학생이 물 카드를 놓으면 왜 그쪽에 놓았는지 물어봅니다.', rect: [.369,.535,.582,.269]},
    ],
    6: [
      {label: '① 수준별 학습', title: '개별 수준과 반복 지도', description: '학생이 지금 할 수 있는 활동부터 시작하고 글자·소리·쓰기 안내를 활용하여 필요한 부분을 반복 지도합니다.', rect: [.057,.359,.891,.126]},
      {label: '② 교과 연계', title: '교과자료 제작과 실제 교과 학습 연결', description: '실제 교과자료에서 핵심어를 선정하여 학생 수준에 맞는 자료로 재구성하고 교과 어휘와 문해력으로 연결합니다.', rect: [.057,.493,.891,.126]},
      {label: '③ 기록과 복습', title: '학습 기록을 다음 지도에 활용', description: '학습 기록과 교실에서 관찰한 수행을 함께 확인하여 학생에게 필요한 후속 학습을 정합니다.', rect: [.057,.626,.891,.059]},
    ],
  };
  const mediaDescription = {
    1: ['학생이 처음 보게 되는 네 단계 선택 화면입니다.'],
    15: ['로그인하거나 아래의 「학생 체험」을 눌러 시작합니다.', '대시보드에서 필요한 학습 단계를 고릅니다.'],
    16: ['색과 붓 크기를 고른 뒤 점선을 따라 그립니다. 그림을 마치면 「완료하기」를 누릅니다.'],
    18: ['오른쪽 위 「오늘의 노트 사진 찍기」에서 교과서나 활동지 사진을 넣습니다.'],
    19: ['「단어의 뜻」을 살펴보고, 쓰기 칸에 낱말을 손으로 써 봅니다.'],
    20: ['왼쪽 글에서 답을 찾고, 오른쪽 문해력 문제에 짧게 답합니다.'],
    21: ['「나의 기록」에서 정답과 틀린 문제를 살펴보고 다음 연습을 정합니다.'],
  };

  function detailsFor(slide) {
    const sourcePage = slide.originalPage ?? slide.number;
    if ((slide.originalPage ?? slide.number) === 5 && slide.detailMedia?.length >= 2) {
      const [listen, practice, lessonList] = slide.detailMedia;
      const list = lessonList || slide.media[0];
      return [
        {label:'① 배움 선택', title:'배움 2 고르기', description:'『찬찬한글』의 배움 순서를 따른 목록입니다. ㅏ와 ㅓ의 짧은 획을 헷갈리면 1단원에서 ‘배움 2’를 고릅니다.',media:list,rect:[.049,.609,.914,.182]},
        {label:'② 듣기', title:'듣고 고르기', description:'‘소리 듣기’를 누르고 알맞은 글자를 고릅니다. ㅏ와 ㅓ를 소리로 구별하는지 살펴봅니다.',media:listen},
        {label:'③ 쓰기', title:'짧은 획의 방향', description:'ㅏ는 오른쪽, ㅓ는 왼쪽에 짧은 획이 붙습니다. 주황색 획을 따라 쓰고, 더 연습하려면 ‘다시 쓰기’를 누릅니다.',media:practice},
        {label:'④ 복습', title:'같은 배움 다시 열기', description:'배움 2 오른쪽의 ‘복습하기’를 누릅니다. 혼자서 ㅏ와 ㅓ를 구분해 쓰는지 보고 다음 배움으로 넘어갈지 정합니다.',media:list,rect:[.811,.625,.139,.145]},
      ];
    }
    if (slide.lessonDemo) {
      const [listen,practice,list] = slides.find(s=>s.originalPage===5).detailMedia;
      return [
        {label:'① 듣기',title:'모음 소리 듣기',description:'위쪽의 ㅏ, ㅓ, ㅡ, ㅣ를 눌러 소리를 듣고 따라 말해 보세요.',media:listen},
        {label:'② 고르기',title:'듣고 글자 고르기',description:'‘소리 듣기’를 누르고 아래에서 들은 소리와 같은 글자를 고르세요.',media:listen},
        {label:'③ 쓰기',title:'획순 따라 쓰기',description:'손가락이나 마우스로 네 글자를 따라 써 보세요. ‘다시 쓰기’를 누르면 쓴 선이 지워집니다.',media:practice},
        {label:'④ 복습',title:'같은 배움 다시 열기',description:'배움 2의 ‘복습하기’를 눌러 다시 연습하세요. 마지막에는 화면을 가리고 혼자 써 봅니다.',media:list},
        {label:'⑤ 글자 연습',title:'글자 연습 화면',description:'글자·낱말·문장 중 글자 연습을 고른 화면입니다. 주황색 선을 따라 ㅡ를 써 보세요.',media:slide.media[0]}
      ];
    }
    if (sourcePage === 17 || sourcePage === 5) {
      return writingSteps.map((item) => ({...item, media: slide.media[0]}));
    }
    if (explanation[sourcePage]) {
      const media = {image: slide.image, aspect: 16 / 9, label: slide.alt};
      return explanation[sourcePage].map((item) => {
        const actual = slide.detailMedia?.[item.view];
        return {...item, media: actual || media, screenshot: Boolean(actual)};
      });
    }
    return slide.media.map((media, i) => ({
      label: sourcePage === 15 ? (i ? '단계 선택' : '로그인') : '전체',
      title: media.label,
      media,
      description: mediaDescription[sourcePage]?.[i] || '',
    }));
  }
  const slideDetails = slides.map(detailsFor);
  const sync = new window.PresentationSync({
    slideCount: slides.length,
    onState: render,
    onConnection(connected) {
      const status = $('#connection');
      status.textContent = connected ? '관객 화면 연결됨' : '관객 화면 연결 대기';
      status.className = connected ? 'connected' : 'disconnected';
      if (connected) $('#popup-help').hidden = true;
    },
  });
  const isPresenter = sync.mode === 'presenter';
  const frame = isPresenter ? $('#presenter-frame') : $('#audience-frame');
  const focusTools = isPresenter ? $('#presenter-focus-tools') : $('#audience-focus-tools');
  $('#audience').hidden = isPresenter;
  $('#presenter').hidden = !isPresenter;
  const contents = $('#contents-dialog');
  const notesDialog = $('#notes-dialog');
  let currentMediaArea;
  let lastFrameKey = '';
  let lastSlide = -1;
  let lastFocusKey = '';
  let contentsReady = false;

  const fitMedia = new ResizeObserver((entries) => {
    for (const {target, contentRect} of entries) {
      const box = target.firstElementChild;
      const aspect = Number(box.dataset.aspect);
      const width = Math.min(contentRect.width, contentRect.height * aspect);
      box.style.width = width + 'px';
      box.style.height = width / aspect + 'px';
    }
  });

  function boxPosition(element, bounds) {
    for (const [part, value] of [
      ['left', bounds.x], ['top', bounds.y], ['width', bounds.w], ['height', bounds.h],
    ]) element.style[part] = 100 * value + '%';
  }

  function picture(item, className, alt) {
    const image = node('img', className);
    image.alt = alt;
    const source = item.image;
    const isAsset = typeof source === 'string' && source.startsWith('assets/');
    let attempt = 0;
    image.addEventListener('error', () => {
      attempt += 1;
      if (isAsset && attempt === 1) {
        image.src = new URL(source + '?v=20261214-repair', document.baseURI).href;
      } else if (isAsset && attempt === 2) {
        image.src = 'https://raw.githubusercontent.com/pace33/training/main/aiedue/' + source;
      } else if (attempt <= (isAsset ? 3 : 1)) {
        const words = String(alt || item.title || '자료를 불러오지 못했습니다.').match(/.{1,34}/gu) || ['자료를 불러오지 못했습니다.'];
        const escape = value => String(value).replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
        const lines = words.slice(0, 10).map((word,i) => '<text x="100" y="' + (240+i*65) + '" font-size="46" fill="#132e28">' + escape(word) + '</text>').join('');
        image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><rect width="1920" height="1080" fill="#f8f9f3"/><text x="100" y="125" font-size="35" fill="#195b4c">원본 이미지 로딩 실패 · 내용 미리보기</text>' + lines + '</svg>');
      }
    });
    image.src = isAsset ? new URL(source, document.baseURI).href : source;
    image.draggable = false;
    return image;
  }

  function lessonHit(parent,label,[x,y,w,h],run,highlight=false) {
    const b=node('button','slide-link');
    b.type='button'; b.title=label; b.setAttribute('aria-label',label);
    b.style.cssText='padding:0;border:0;background:transparent;cursor:pointer;';
    if(highlight)b.style.boxShadow='inset 0 0 0 0.28cqw #f59a23';
    b.onmouseenter=()=>b.style.background='#1b67501a';
    b.onmouseleave=()=>b.style.background='transparent';
    boxPosition(b,{x,y,w,h}); b.onclick=run; parent.append(b);return b;
  }
  function lessonActivity(box,copy,step){
    copy.firstElementChild.textContent='배움 2 · 연수용 체험';
    const status=copy.querySelector('p');
    status.setAttribute('aria-live','polite');
    const next=makeButton(step===4?'복습하기':step===5?'배움 목록':'다음 활동','detail');
    next.dataset.step=String(step===4?1:step===5?0:step+1);
    copy.insertBefore(next,copy.lastElementChild);
    const hit=(...args)=>lessonHit(box,...args);
    if(step===4){
      hit('배움 2 복습하기',[.79,.619,.16,.165],()=>openDetail(1),true);
      hit('배움 2 다시 열기',[.05,.62,.73,.16],()=>openDetail(1));return;
    }
    if(step<=2){
      const sounds={'ㅏ':'아','ㅓ':'어','ㅡ':'으','ㅣ':'이'};
      function speak(g){
        const fallback=()=>status.textContent='소리가 나지 않으면 교사가 “'+sounds[g]+'”라고 읽어 주세요.';
        if(!window.speechSynthesis)return fallback();
        speechSynthesis.cancel();
        const u=new SpeechSynthesisUtterance(sounds[g]); u.lang='ko-KR';u.rate=.82;
        u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))fallback()};
        speechSynthesis.speak(u);
      }
      let goal='ㅓ', solved=false, played=false;
      ['ㅏ','ㅓ','ㅡ','ㅣ'].forEach((g,i)=>hit(g+' 듣기',[.028+i%2*.477,.093+Math.floor(i/2)*.155,.466,.14],()=>{
        status.textContent=g+' 소리를 듣고 따라 말해 보세요.';speak(g);
      },step===1));
      hit('문제 소리 듣기',[.374,.53,.25,.1],()=>{
        if(solved)goal=({'ㅓ':'ㅏ','ㅏ':'ㅣ','ㅣ':'ㅡ','ㅡ':'ㅓ'})[goal];
        solved=false;played=true;status.textContent='아래에서 들은 소리와 같은 글자를 고르세요.';speak(goal);
      },step===2);
      ['ㅣ','ㅏ','ㅓ','ㅡ'].forEach((g,i)=>hit(g+' 선택',[.028+i%2*.477,.698+Math.floor(i/2)*.155,.466,.14],()=>{
        if(!played||solved){status.textContent='먼저 ‘소리 듣기’를 눌러 주세요.';return}
        solved=g===goal;status.textContent=solved?'맞아요! '+goal+'입니다. ‘소리 듣기’를 누르면 다음 문제가 나옵니다.':'다시 들어 보세요.';if(!solved)speak(goal);
      }));return;
    }
    const canvas=node('canvas','');canvas.width=1600;canvas.height=600;
    canvas.style.cssText='position:absolute;touch-action:none;cursor:crosshair';
    boxPosition(canvas,step===3?{x:.07,y:.33,w:.856,h:.44}:{x:.16,y:.1,w:.68,h:.72});
    const ctx=canvas.getContext('2d');ctx.lineWidth=17;ctx.lineCap='round';ctx.strokeStyle='#1257ac';
    function point(e){let r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*1600/r.width,(e.clientY-r.top)*600/r.height]}
    canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...point(e))};
    canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){ctx.lineTo(...point(e));ctx.stroke()}};
    box.append(canvas);
    hit('다시 쓰기',step===3?[.055,.868,.888,.081]:[.65,.92,.31,.08],()=>ctx.clearRect(0,0,1600,600),true);
  }
  function focusPanel(item, step, slide) {
    const section = node('section', 'focus-screen');
    const mediaArea = node('div', 'focus-image-area');
    const mediaBox = node('div', 'focus-media-box');
    mediaBox.dataset.aspect = item.media.aspect;
    mediaBox.append(picture(item.media, 'focus-image', item.media.label));
    if (item.rect) {
      const [x,y,w,h] = item.rect;
      const spot = node('div','focus-ring');
      boxPosition(spot,{x,y,w,h});
      spot.setAttribute('aria-hidden','true');
      const number = (slide.originalPage ?? slide.number) === 17 ? step - 1 : step;
      spot.append(node('span','ring-number', String(number)));
      mediaBox.append(spot);
    }
    mediaArea.append(mediaBox);
    const explanation = node('div', [4,5].includes(slide.originalPage ?? slide.number) ? 'focus-explain lesson-copy' : 'focus-explain');
    explanation.append(
      node('span','focus-explain-kicker', slide.media.length || item.screenshot ? '에이두 한글 실제 화면' : '수업 사례 자세히 보기'),
      node('h2','',item.title),
      node('p','',item.description),
      node('strong','', pad(slide.number) + ' / ' + pad(slides.length)),
    );
    if (slide.lessonDemo) lessonActivity(mediaBox,explanation,step);
    section.append(mediaArea, explanation);
    return {section, mediaArea};
  }

  function slidePanel(slide) {
    const fragment = document.createDocumentFragment();
    fragment.append(picture(slide,'slide-image',slide.alt));
    if (slide.lessonDemo) {
      const list=picture(slideDetails[slide.number-1][3].media,'','1단원 모음 배움 목록');
      list.style.cssText='position:absolute;left:4.95%;top:33%;width:55.5%;height:53.74%;border-radius:1cqw';
      fragment.append(list);
      lessonHit(fragment,'배움 2 열기',[.079,.664,.499,.091],()=>openDetail(1),true);
      slideDetails[slide.number-1].slice(0,4).forEach((item,i)=>lessonHit(fragment,item.title,[.64,(380+149*i)/1080,.308,.115],()=>openDetail(i+1)));
    }
    if (slide.sectionCaption) {
      const caption = node('span','',slide.sectionCaption);
      caption.setAttribute('aria-hidden','true');
      caption.style.cssText = 'position:absolute;left:4.6%;top:4.4%;width:40%;height:6.2%;padding-left:.4%;display:flex;align-items:center;background:#fafbf5;color:#195b4c;font-size:1.75cqw;font-weight:700;pointer-events:none';
      fragment.append(caption);
    }
    if (slide.originalPage) {
      const page = node('span','',pad(slide.number));
      page.setAttribute('aria-hidden','true');
      page.style.cssText = 'position:absolute;left:91%;top:93.65%;width:3.8%;height:4.1%;display:grid;place-items:center;background:#f8f9f3;color:#195b4c;font-size:1.56cqw;font-weight:700;z-index:1;pointer-events:none';
      if (slide.title === 'AI는 학생의 배움을 돕는 도구입니다') {
        page.style.background = '#132b25';
        page.style.color = '#dfefa9';
      }
      fragment.append(page);
    }
    for (const item of slide.caseVideos ?? []) {
      const video = document.createElement(isPresenter ? 'img' : 'video');
      video.style.cssText = 'position:absolute;display:block;object-fit:contain;background:#173b37;border-radius:4px;z-index:1';
      boxPosition(video,item);
      if (isPresenter) {
        video.src = item.poster;
        video.alt = item.title;
      } else {
        video.src = item.src;
        video.poster = item.poster;
        video.controls = true;
        video.playsInline = true;
        video.preload = 'none';
        video.muted = true;
        video.setAttribute('aria-label',item.title);
        video.addEventListener('play',() => {
          frame.querySelectorAll('video').forEach(other => { if (other !== video) other.pause(); });
        });
      }
      fragment.append(video);
    }
    for (const jump of slide.jumps ?? []) {
      const link = makeButton('', 'go', 'slide-link agenda-hit');
      link.dataset.index = String(jump.target - 1);
      link.setAttribute('aria-label', jump.label + ' · ' + jump.target + '쪽으로 이동');
      link.title = jump.label + ' · ' + jump.target + '쪽';
      boxPosition(link, jump);
      fragment.append(link);
    }
    if (!isPresenter) {
      for (const link of slide.links) {
        const anchor = node('a','slide-link');
        anchor.href = link.url;
        anchor.target = '_blank';
        anchor.rel = 'noreferrer noopener';
        anchor.setAttribute('aria-label',link.label);
        anchor.title = link.label;
        boxPosition(anchor,link);
        fragment.append(anchor);
      }
      for (const [i, media] of (slide.lessonDemo?[]:slide.media).entries()) {
        const enlarge = node('button','slide-link slide-media-hit');
        enlarge.type = 'button';
        enlarge.dataset.action = 'detail';
        enlarge.dataset.step = String((slide.originalPage ?? slide.number) === 5 && slide.detailMedia?.length >= 3 ? 3 : i + 1);
        enlarge.setAttribute('aria-label',media.label + ' 확대');
        enlarge.title = '실제 화면 확대';
        boxPosition(enlarge,media);
        fragment.append(enlarge);
      }
    }
    return fragment;
  }

  function makeButton(label, action, className = 'button quiet') {
    const elem = node('button',className,label);
    elem.type = 'button';
    elem.dataset.action = action;
    return elem;
  }

  function renderFocusTools(slide, details, step) {
    if (!details.length) {
      if (focusTools.childNodes.length) focusTools.replaceChildren();
      return;
    }
    const buttons = [];
    if (step > 0) {
      buttons.push(makeButton('슬라이드로', 'close-detail'));
      for (const [i,item] of details.entries()) {
        const option = makeButton(item.label, 'detail', 'button quiet step-button');
        option.dataset.step = String(i + 1);
        option.setAttribute('aria-pressed', String(i + 1 === step));
        buttons.push(option);
      }
    } else {
      buttons.push(makeButton(slide.lessonDemo ? '배움 2 열기' : slide.media.length ? '화면 확대' : '순서대로 살펴보기', 'detail'));
    }
    focusTools.replaceChildren(...buttons);
  }

  function render(state) {
    const slide = slides[state.slide];
    const details = slideDetails[state.slide];
    const step = state.step <= details.length ? state.step : 0;
    const detail = step ? details[step - 1] : null;
    const frameKey = state.slide + '/' + step;
    if (lastFrameKey !== frameKey) {
      const priorFocus = document.activeElement?.closest('.focus-tools, .slide-media-hit');
      if (currentMediaArea) fitMedia.unobserve(currentMediaArea);
      currentMediaArea = null;
      if (detail) {
        const {section, mediaArea} = focusPanel(detail,step,slide);
        frame.replaceChildren(section);
        currentMediaArea = mediaArea;
        fitMedia.observe(mediaArea);
      } else {
        frame.replaceChildren(slidePanel(slide));
      }
      renderFocusTools(slide,details,step);
      if (priorFocus) focusTools.querySelector('[aria-pressed="true"], button')?.focus({preventScroll:true});
      lastFrameKey = frameKey;
    }

    const mask = frame.querySelector('.blackout');
    if (state.blackout && !isPresenter && !mask) {
      const blackout = node('div','blackout');
      blackout.setAttribute('aria-label','관객 화면 가림');
      frame.append(blackout);
    } else if ((!state.blackout || isPresenter) && mask) mask.remove();
    document.body.classList.toggle('blackout-active', state.blackout && !isPresenter);
    $$('[data-action="blackout"]').forEach((button) => {
      button.setAttribute('aria-pressed',String(state.blackout));
      button.textContent = state.blackout ? '관객 화면 다시 보이기' : '관객 화면 가리기';
    });

    if (lastSlide !== state.slide) {
      const counter = pad(slide.number) + ' / ' + pad(slides.length);
      $('#audience-counter').textContent = $('#presenter-counter').textContent = counter;
      $('#audience-section').textContent = slide.section;
      $('.progress-track').setAttribute('aria-valuemax', String(slides.length));
      $('.progress-track').setAttribute('aria-valuenow', String(slide.number));
      $('.progress-track span').style.width = 100 * slide.number / slides.length + '%';
      $('#presenter-title').textContent = slide.title;
      $('#presenter-notes').textContent = slide.notes;
      $('#inline-notes').textContent = slide.notes;
      $('#presenter-notes').scrollTop = 0;
      const next = slides[state.slide+1];
      $('#next-preview').replaceChildren(next ? picture(next, '', '다음 슬라이드 ' + next.title) : node('p','','마지막 슬라이드입니다.'));
      $('#next-title').textContent = next?.title ?? '';
      $('#next-title').hidden = !next;
      $('#next-number').textContent = next ? pad(next.number) : '';
      if (contentsReady) setCurrentInContents();
      $('#announcement').textContent = slide.number + '쪽, ' + slide.title;
      if (!isPresenter && next) new Image().src = next.image;
      lastSlide = state.slide;
    }
    if (lastFocusKey !== frameKey) {
      for (const el of [$('#mobile-focus-description'), $('#presenter-step-description')]) {
        el.textContent = detail ? detail.title + ' · ' + detail.description : '';
        el.hidden = !detail;
      }
      if (detail) $('#announcement').textContent = detail.title + '. ' + detail.description;
      lastFocusKey = frameKey;
    }
    $$('[data-action="previous"]').forEach((button) => {button.disabled = state.slide === 0 && !step;});
    $$('[data-action="next"]').forEach((button) => {button.disabled = state.slide === slides.length-1 && (!step || step === details.length);});
  }

  function goTo(slide) {
    sync.setState({slide,step:0});
  }

  function move(direction) {
    const {slide,step} = sync.state;
    const max = slideDetails[slide].length;
    if (step && step <= max && (direction < 0 || step < max)) {
      sync.setState({step:step + direction});
      return;
    }
    const target = slide + direction;
    if (target >= 0 && target < slides.length) goTo(target);
  }

  function openDetail(step = 1) {
    const max = slideDetails[sync.state.slide].length;
    if (max) sync.setState({step:Math.max(0, Math.min(max, step))});
  }

  function setCurrentInContents() {
    for (const thumb of $$('#contents-grid button')) {
      if (Number(thumb.dataset.index) === sync.state.slide) thumb.setAttribute('aria-current','page');
      else thumb.removeAttribute('aria-current');
    }
  }

  function openContents() {
    if (!contentsReady) {
      const pool = document.createDocumentFragment();
      for (const [i,slide] of slides.entries()) {
        const thumbnail = makeButton('', 'go', 'thumbnail');
        thumbnail.dataset.index = String(i);
        const preview = picture(slide, '', '');
        preview.loading = 'lazy';
        thumbnail.append(preview,node('span','',pad(slide.number) + ' · ' + slide.section),node('strong','',slide.title));
        pool.append(thumbnail);
      }
      $('#contents-grid').append(pool);
      contentsReady = true;
    }
    setCurrentInContents();
    if (!contents.open) contents.showModal();
    const current = $('#contents-grid [aria-current="page"]');
    current?.focus({preventScroll:true});
    current?.scrollIntoView({block:'nearest'});
  }

  function showPresenter() {
    if (sync.openPresenter()) {
      $('#popup-help').hidden = true;
      return;
    }
    $('#presenter-tab-link').href = sync.presenterURL();
    $('#popup-help').hidden = false;
    $('#presenter-tab-link').focus();
  }

  let manualFullscreen = false;
  function updateFullscreen() {
    const full = Boolean(document.fullscreenElement || manualFullscreen);
    document.body.classList.toggle('fullscreen-view',full);
    $('.header-actions [data-action="fullscreen"]').textContent = full ? '전체 화면 끝내기' : '전체 화면';
  }
  async function toggleFullscreen() {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (manualFullscreen) manualFullscreen = false;
    else {
      try {
        await document.documentElement.requestFullscreen();
      } catch {
        manualFullscreen = true;
        $('#announcement').textContent = '발표 화면의 조작 도구를 숨겼습니다.';
      }
    }
    updateFullscreen();
  }
  document.addEventListener('fullscreenchange',updateFullscreen);

  let elapsed = 0;
  let timerStart = null;
  function updateTimer() {
    const seconds = Math.max(0,Math.floor((elapsed+(timerStart ? Date.now()-timerStart : 0))/1000));
    const hours = Math.floor(seconds/3600);
    const minutes = Math.floor(seconds/60)%60;
    $('#timer').textContent = (hours ? pad(hours) + ':' : '') + pad(minutes) + ':' + pad(seconds%60);
    $('#timer-toggle').textContent = timerStart ? '일시정지' : (elapsed ? '계속' : '시작');
  }
  function toggleTimer() {
    if (timerStart) {elapsed += Date.now()-timerStart; timerStart = null;}
    else timerStart = Date.now();
    updateTimer();
  }
  if (isPresenter) window.setInterval(updateTimer,250);

  const actions = {
    previous: () => move(-1),
    next: () => move(1),
    go: (button) => { if (contents.open) contents.close(); goTo(Number(button.dataset.index)); },
    contents: openContents,
    'close-dialog': (button) => button.closest('dialog').close(),
    detail: (button) => openDetail(Number(button.dataset.step || 1)),
    'close-detail': () => sync.setState({step:0}),
    presenter: showPresenter,
    'dismiss-popup': () => { $('#popup-help').hidden = true; },
    'inline-notes': () => { $('#popup-help').hidden = true; notesDialog.showModal(); },
    fullscreen: toggleFullscreen,
    blackout: () => sync.setState({blackout:!sync.state.blackout}),
    'focus-audience': () => {
      if (sync.focusAudience()) return;
      window.open(sync.audienceURL(),'aiedue-audience-' + sync.session);
    },
    'timer-toggle': toggleTimer,
    'timer-reset': () => { elapsed = 0; timerStart = null; updateTimer(); },
  };
  document.addEventListener('click',(event) => {
    const button = event.target.closest('button[data-action]');
    if (button && !button.disabled) actions[button.dataset.action]?.(button);
    const fileMenu = $('.file-menu');
    if (fileMenu.open && !fileMenu.contains(event.target)) fileMenu.open = false;
  });
  $('.skip-link').addEventListener('click',(event) => {
    event.preventDefault();
    const target = isPresenter ? $('#presenter-content') : $('#main-content');
    target.tabIndex = -1;
    target.focus();
  });

  document.addEventListener('keydown',(event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    if (contents.open || notesDialog.open) return;
    if (event.target.closest('input, textarea, select, video, [contenteditable]')) return;
    const key = event.key.toLowerCase();
    const navNext = ['arrowright','arrowdown','pagedown',' '];
    const navPrev = ['arrowleft','arrowup','pageup'];
    if (key === ' ' && event.target.closest('button, summary')) return;
    if (navNext.includes(key)) move(1);
    else if (navPrev.includes(key)) move(-1);
    else if (key === 'home') goTo(0);
    else if (key === 'end') goTo(slides.length-1);
    else if (key === 'f' && !isPresenter) toggleFullscreen();
    else if (key === 'p' && !isPresenter) showPresenter();
    else if (key === 'b') actions.blackout();
    else if (key === 'd') {
      const {slide,step} = sync.state;
      openDetail(step >= slideDetails[slide].length ? 0 : step + 1);
    } else if (key === 'escape') {
      if (manualFullscreen) {manualFullscreen = false; updateFullscreen();}
      else if (sync.state.step) sync.setState({step:0});
      else if (sync.state.blackout) sync.setState({blackout:false});
      else {$('#popup-help').hidden = true; return;}
    } else return;
    event.preventDefault();
  });

  const fileMenu = $('#files');
  for (const file of files) {
    const link = node('a','',file.label);
    link.href = file.url;
    if (!file.inline || file.embedded) link.download = file.name;
    else {link.target = '_blank'; link.rel = 'noopener';}
    if (file.embedded) {
      link.addEventListener('click',(event) => {
        event.preventDefault();
        const bytes = Uint8Array.from(atob(file.embedded), (char)=>char.charCodeAt(0));
        const url = URL.createObjectURL(new Blob([bytes],{type:file.mime}));
        const save = node('a','');
        save.href = url;
        save.download = file.name;
        save.click();
        setTimeout(()=>URL.revokeObjectURL(url),1200);
      });
    }
    fileMenu.append(link);
  }
})();
