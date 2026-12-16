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
      {label: '① 교과서 내용', title: '생태계는 무엇으로 이루어질까요?', description: '교과서 문장을 함께 읽고 ‘생물 요소’와 ‘비생물 요소’가 어떤 뜻인지 물어봅니다.', rect: [.049, .294, .280, .509]},
      {label: '② 그림 분류', title: '물은 어디에 놓을까요?', description: '나무와 곤충, 물과 햇빛을 두 무리로 나눠 봅니다. 학생이 어떤 기준으로 나누었는지 들어 봅니다.', rect: [.369,.292,.582,.27]},
      {label: '③ 단어의 뜻', title: '생태계를 쉬운 말로', description: '분류가 어려우면 교과 맞춤쓰기에서 ‘단어의 뜻’을 엽니다. “나무는 물과 햇빛을 받아 자라요. 나무가 만든 그늘은 땅을 시원하게 해 줘요.”라고 설명한 뒤 다시 분류해 봅니다.', view: 0},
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
    if (slide.reportScenes) {
      return [...slide.media, ...(slide.extraMedia ?? [])].map(media => ({
        label: media.tab, title: media.label, media, description: media.description
      }));
    }
    if (slide.captureLesson) return slide.media.map(media=>({label:'화면 확대',title:media.label,media,description:media.description}));
    if ((sourcePage === 17 || sourcePage === 5) && slide.media.length) {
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

  // Keep the lesson content and replace the printed footer in all presentation views.
  function pageWithoutCaption(image, item, className) {
    const paper = node('div',className);
    const dark = item.cleanFooter === 'dark';
    paper.style.cssText = 'width:100%;aspect-ratio:16/9;overflow:hidden;container-type:inline-size;position:' +
      (className === 'slide-image' ? 'absolute' : 'relative') + ';background:' + (dark ? '#142c26' : '#fcfcf7');
    image.className = '';
    image.style.cssText = 'display:block;width:100%;height:100%;object-fit:contain;clip-path:inset(0 0 7.4% 0)';
    if (!className) image.loading = 'lazy';
    const number = node('div','',pad(item.number));
    number.setAttribute('aria-hidden','true');
    number.style.cssText = 'position:absolute;right:5%;bottom:2.9%;line-height:1;font-size:1.56cqw;font-weight:700;pointer-events:none;color:' +
      (dark ? '#dfefa9' : '#195b4c');
    paper.append(image,number);
    return paper;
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
    return item.cleanFooter ? pageWithoutCaption(image,item,className) : image;
  }

  // Scale the Korean app's combine cards to the slide and its enlarged activity.
  const combineStyles = document.createElement('style');
  combineStyles.textContent = `
    .lesson-combine{position:absolute;inset:0;z-index:3;container-type:inline-size;background:white;color:#195b4c;overflow:hidden;font-family:"Malgun Gothic",sans-serif}
    .lesson-combine .cap{height:7.6cqw;display:flex;align-items:center;justify-content:space-between;padding:0 3cqw;font-size:2.6cqw;font-weight:700}
    .lesson-combine .cap button{border:0;background:transparent;cursor:pointer;color:#276758;font-size:2.5cqw}
    .lesson-combine .combine-card{display:block;width:95%;margin:0 auto 1.4cqw;padding:1.8cqw 0 0;height:28.4cqw;border:.23cqw solid #86dfb0;border-radius:2.8cqw;background:linear-gradient(135deg,#f0fdf4,#f0f9ff);cursor:pointer}
    .lesson-combine .combine-card:hover{border-color:#2a9578}
    .lesson-combine .combine-row{display:flex;align-items:center;justify-content:center;gap:2.4cqw}
    .lesson-combine .combine-box{width:18.4cqw;height:18.4cqw;font-size:10.2cqw;line-height:1;font-weight:900;display:grid;place-items:center;border:.24cqw solid #93c5fd;border-radius:3cqw;position:relative;background:#dbeafe;color:#1e40af;z-index:1}
    .lesson-combine .combine-op{font-size:6cqw;color:#94a3b8;line-height:1;font-weight:bold}
    .lesson-combine :is(.combine-right,.combine-dot-right,.combine-dot-left){background:rgba(252,231,243,.62);color:#9d174d;border-color:#f9a8d4;z-index:5}
    .lesson-combine .combine-result{background:#ccfbf1;color:#0d9488;border-color:#5eead4}
    .lesson-combine .combine-replay{display:block;line-height:7.3cqw;font-size:2.65cqw;color:#3b6574;font-weight:600}
    .lesson-combine .playing .combine-box{animation-duration:4.7s;animation-timing-function:ease-in-out;animation-fill-mode:backwards}
    .lesson-combine .playing .combine-left{animation-name:combineLeft}
    .lesson-combine .playing .combine-right{animation-name:combineRight}
    .lesson-combine .playing .combine-dot-right{animation-name:dotToRightOfVertical}
    .lesson-combine .playing .combine-dot-left{animation-name:dotToLeftOfVertical}
    .lesson-combine .playing .combine-result{animation-name:resultPop}
    .lesson-combine .playing .combine-op:first-of-type{opacity:0}
    @keyframes combineLeft  { 0%,28%{transform:translateX(0);opacity:1} 68%,100%{transform:translateX(54.667%);opacity:1} }
@keyframes combineRight { 0%,28%{transform:translateX(0);opacity:1} 68%,100%{transform:translateX(-54.667%);opacity:1} }
@keyframes resultPop    { 0%,56%{transform:scale(.72);opacity:0} 70%{transform:scale(1.12);opacity:1} 84%,100%{transform:scale(1);opacity:1} }
@keyframes dotToRightOfVertical { 0%,28%{transform:translate(0,0);opacity:1} 68%,100%{transform:translate(-96%,0);opacity:1} }
@keyframes dotToLeftOfVertical { 0%,28%{transform:translate(0,0);opacity:1} 68%,100%{transform:translate(96%,0);opacity:1} }
  `;
  document.head.append(combineStyles);
  let spoken = false;
  let soundTimers = [];
  function stopComboSound(){
    soundTimers.forEach(clearTimeout);
    soundTimers = [];
    if (spoken) window.speechSynthesis?.cancel();
    spoken = false;
  }
  function combinationPanel(slide,full){
    const panel=node('div','lesson-combine');
    if(!full) {
      panel.style.inset='auto';
      boxPosition(panel,slide.media[0]);
    }
    const caption=node('div','cap','📖 이해하기');
    if(!full && !isPresenter){
      const expand=makeButton('화면 확대 ↗','detail','expand-combo');
      expand.dataset.step='1';
      caption.append(expand);
    }
    panel.append(caption);
    const sounds={'ㅣ':'이','ㆍ':'어','ㅏ':'아','ㅓ':'어','ㄱ':'그','ㅋ':'크'};
    const canSpeak=Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance);
    for(const [left,right,result] of slide.combinations){
      const card=node('button','combine-card');
      card.type='button';
      card.setAttribute('aria-label',left+' 더하기 '+right+' 합치기 · '+result);
      const row=node('span','combine-row');
      const a=left==='ㆍ'?'dot-left':right==='ㆍ'?'vowel-base':'left';
      const b=right==='ㆍ'?'dot-right':left==='ㆍ'?'vowel-base':'right';
      row.append(node('span','combine-box combine-'+a,left),node('span','combine-op','+'),
        node('span','combine-box combine-'+b,right),node('span','combine-op','→'),node('span','combine-box combine-result',result));
      card.append(row,node('span','combine-replay',canSpeak?'▶ 합쳐 보기  ·  소리 듣기':'▶ 합쳐 보기'));
      card.addEventListener('click',()=>{
        stopComboSound();
        panel.querySelectorAll('.playing').forEach(el=>el.classList.remove('playing'));
        void card.offsetWidth;
        card.classList.add('playing');
        if(!canSpeak) return;
        function say(s) {
          if(!card.isConnected) return;
          const u=new SpeechSynthesisUtterance(sounds[s]||s);
          u.lang='ko-KR';u.rate=.88;
          const voice=window.speechSynthesis.getVoices().find(v=>v.lang.startsWith('ko'));
          if(voice) u.voice=voice;
          spoken=true;
          window.speechSynthesis.speak(u);
        }
        say(left);
        soundTimers=[setTimeout(()=>say(right),1100),setTimeout(()=>say(result),2500)];
      });
      if(!isPresenter && !matchMedia('(prefers-reduced-motion: reduce)').matches) card.classList.add('playing');
      panel.append(card);
    }
    return panel;
  }

  function focusPanel(item, step, slide) {
    const section = node('section', 'focus-screen');
    const mediaArea = node('div', 'focus-image-area');
    const mediaBox = node('div', 'focus-media-box');
    mediaBox.dataset.aspect = item.media.aspect;
    mediaBox.append(slide.combinations ? combinationPanel(slide,true) : picture(item.media, 'focus-image', item.media.label));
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
      node('span','focus-explain-kicker', item.media.kicker || (slide.media.length || item.screenshot ? '에이두 한글 실제 화면' : '수업 사례 자세히 보기')),
      node('h2','',item.title),
      node('p','',item.description),
      node('strong','', pad(slide.number) + ' / ' + pad(slides.length)),
    );

    if (item.media.portal) {
      const guide = node('p','portal-guide','한글 또박또박은 국가기초학력지원포털에서 이용할 수 있습니다. 메인 화면 중앙의 [로그인]을 누르세요.');
      const link = node('a','portal-link',item.media.portal + ' ↗');
      link.href = item.media.portal;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label','국가기초학력지원포털 열기 (새 탭)');
      explanation.lastElementChild.before(guide,link);
    }
    section.append(mediaArea, explanation);
    return {section, mediaArea};
  }


  // Load each sound-enabled MP4 only on the classroom slide and reuse it on return.
  const lessonClips = new Map();
  function loadLessonClip(path) {
    if (!lessonClips.has(path)) {
      const pending = fetch(path).then(async response => {
        if (!response.ok) throw new Error('Video ' + response.status);
        const binary = atob(await response.text());
        const bytes = new Uint8Array(binary.length);
        for (let i=0;i<bytes.length;i++) bytes[i] = binary.charCodeAt(i);
        return URL.createObjectURL(new Blob([bytes], {type:'video/mp4'}));
      }).catch(err => { lessonClips.delete(path); throw err; });
      lessonClips.set(path,pending);
    }
    return lessonClips.get(path);
  }
  function slidePanel(slide) {
    const fragment = document.createDocumentFragment();
    fragment.append(picture(slide,'slide-image',slide.alt));
    if (slide.combinations) fragment.append(combinationPanel(slide,false));
    if (slide.sectionCaption) {
      const caption = node('span','',slide.sectionCaption);
      caption.setAttribute('aria-hidden','true');
      caption.style.cssText = 'position:absolute;left:4.6%;top:4.4%;width:40%;height:6.2%;padding-left:.4%;display:flex;align-items:center;background:#fafbf5;color:#195b4c;font-size:1.75cqw;font-weight:700;pointer-events:none';
      fragment.append(caption);
    }
    if (!slide.cleanFooter && (slide.originalPage || slide.captureLesson || slide.reportScenes)) {
      const page = node('span','',pad(slide.number));
      page.setAttribute('aria-hidden','true');
      page.style.cssText = 'position:absolute;left:91%;top:93.65%;width:3.8%;height:4.1%;display:grid;place-items:center;background:#f8f9f3;color:#195b4c;font-size:1.56cqw;font-weight:700;z-index:1;pointer-events:none';
      if (slide.folio) page.style.background = slide.folio;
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
        if (item.soundClip) {
          const connect = () => {
            video.setAttribute('aria-busy','true');
            loadLessonClip(item.soundClip).then(url => {
              video.src = url;
              video.removeAttribute('aria-busy');
            }).catch(() => {
              const retry = document.createElement('button');
              retry.type = 'button';
              retry.textContent = '영상 다시 불러오기';
              retry.style.cssText = 'position:absolute;z-index:2;background:#132e28;color:white;font-size:1.7cqw;border:0;cursor:pointer';
              boxPosition(retry,item);
              retry.onclick = () => { retry.remove(); connect(); };
              video.after(retry);
            });
          };
          connect();
        } else video.src = item.src;
        video.poster = item.poster;
        video.controls = true;
        video.playsInline = true;
        video.preload = item.soundClip ? 'metadata' : 'none';
        video.muted = false;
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
      if (slide.meaningDemo) {
        const demo = makeButton('', 'detail', 'slide-link slide-media-hit');
        demo.dataset.step = '1';
        demo.title = '단어의 뜻 · 생태계 단어 카드 열기';
        demo.setAttribute('aria-label', demo.title);
        demo.style.borderRadius = '1.65cqw';
        boxPosition(demo,slide.meaningDemo);
        fragment.append(demo);
      }
      for (const [i, media] of slide.media.entries()) {
        if (slide.combinations) continue;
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
      if (isPresenter) buttons.push(makeButton('닫기', 'close-detail'));
      for (const [i,item] of details.entries()) {
        const option = makeButton(item.label, 'detail', 'button quiet step-button');
        option.dataset.step = String(i + 1);
        option.setAttribute('aria-pressed', String(i + 1 === step));
        buttons.push(option);
      }
    } else {
      buttons.push(makeButton(slide.media.length ? '화면 확대' : '순서대로 살펴보기', 'detail'));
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
      stopComboSound();
      frame.querySelectorAll('video').forEach(video => video.pause());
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
      if (!isPresenter) document.querySelector('.zoom-close').hidden = !detail;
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

  const projectionTools = $('.projection-tools');
  let toolTimer;
  function hideTools() {
    clearTimeout(toolTimer);
    projectionTools.classList.remove('revealed');
  }
  function revealTools() {
    if (isPresenter || !document.body.classList.contains('fullscreen-view')) return;
    projectionTools.classList.add('revealed');
    clearTimeout(toolTimer);
    toolTimer = setTimeout(hideTools, 2800);
  }
  if (!isPresenter) {
    document.addEventListener('pointermove', event => {
      if (event.pointerType === 'mouse' && event.clientY < 100) revealTools();
    });
    document.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse') revealTools();
    });
    window.addEventListener('blur', hideTools);
  }

  // Some browsers leave native fullscreen when a new window gains focus.
  let openingPresenterUntil = 0;
  function showPresenter() {
    if (document.fullscreenElement === document.documentElement) {
      openingPresenterUntil = Date.now() + 1800;
    }
    hideTools();
    if (projectionTools.contains(document.activeElement)) document.activeElement.blur();
    if (sync.openPresenter()) {
      $('#popup-help').hidden = true;
      return;
    }
    openingPresenterUntil = 0;
    $('#presenter-tab-link').href = sync.presenterURL();
    $('#popup-help').hidden = false;
    $('#presenter-tab-link').focus();
  }

  let manualFullscreen = false;
  function updateFullscreen() {
    const full = Boolean(document.fullscreenElement || manualFullscreen);
    document.body.classList.toggle('fullscreen-view',full);
    $$('.header-actions [data-action="fullscreen"]').forEach(button => {
      button.textContent = full ? '전체 화면 끝내기' : '전체 화면';
    });
    if (!full) hideTools();
  }
  async function toggleFullscreen() {
    openingPresenterUntil = 0;
    document.activeElement.closest?.('[data-action="fullscreen"]')?.blur();
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (manualFullscreen) manualFullscreen = false;
    else {
      try {
        await document.documentElement.requestFullscreen();
      } catch {
        manualFullscreen = true;
        $('#announcement').textContent = '브라우저 창 크기에 맞춰 표시합니다.';
      }
    }
    updateFullscreen();
    revealTools();
  }
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && Date.now() < openingPresenterUntil) {
      manualFullscreen = true;
      openingPresenterUntil = 0;
    }
    updateFullscreen();
  });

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

  function goHome() {
    if (contents.open) contents.close();
    if (notesDialog.open) notesDialog.close();
    $('.file-menu').open = false;
    $('#popup-help').hidden = true;
    hideTools();
    document.activeElement?.closest('[data-action="home"]')?.blur();
    goTo(0);
    window.scrollTo(0, 0);
  }

  const actions = {
    home: goHome,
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
    if (event.target.closest('input, textarea, select, [contenteditable]')) return;
    const key = event.key.toLowerCase();
    if (key === 'home' || event.code === 'Home') {
      event.preventDefault();
      goHome();
      return;
    }
    if (contents.open || notesDialog.open) return;
    const presenterKey = key === 'p' || event.code === 'KeyP';
    const fullKey = key === 'f' || event.code === 'KeyF';
    if (event.target.closest('video') && !['pageup','pagedown'].includes(key) && !presenterKey && !fullKey) return;
    const navNext = ['arrowright','arrowdown','pagedown',' '];
    const navPrev = ['arrowleft','arrowup','pageup'];
    if (key === ' ' && event.target.closest('button, summary')) return;
    if (navNext.includes(key) || navPrev.includes(key)) hideTools();
    if (navNext.includes(key)) move(1);
    else if (navPrev.includes(key)) move(-1);
    else if (key === 'end') goTo(slides.length-1);
    else if (fullKey) { if (!event.repeat) toggleFullscreen(); }
    else if (presenterKey && !isPresenter) { if (!event.repeat) showPresenter(); }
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
