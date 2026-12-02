(() => {
  if (!location.pathname.endsWith('/articles/beethoven.html')) return;

  const q = (selector) => document.querySelector(selector);
  const credit = (src, alt, caption, source, licence = '') =>
    `<figure class="beethoven-figure"><img src="${src.startsWith('http') ? src : `../assets/${src}`}" alt="${alt}"><figcaption>${caption} ${source ? `<a href="${source}" target="_blank" rel="noopener noreferrer">圖源 ↗</a>` : ''} ${licence ? `<a href="${licence}" target="_blank" rel="noopener noreferrer">授權 ↗</a>` : ''}</figcaption></figure>`;
  const youtube = (href, label) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;

  q('#life')?.insertAdjacentHTML('beforeend', `
    <aside class="timeline-media">
      <p class="eyebrow">依年表延伸聽</p>
      <h3>每個階段的補充影音</h3>
      <ul class="media-list">
        <li>${youtube('https://www.youtube.com/watch?v=FjrP7PqWukM', '波昂出生故居導覽（英文）')}</li>
        <li>${youtube('https://www.youtube.com/watch?v=MjSHIV8W7_Y', '《德雷斯勒進行曲變奏曲》WoO 63・普雷特涅夫')}</li>
        <li>${youtube('https://www.youtube.com/watch?v=A6h4Gi2_LA4', '第一號交響曲')}</li>
        <li><a href="https://www.abc.net.au/listen/classic/read-and-watch/videos/john-bell-reads-beethovens-heiligenstadt-testament/11186814" target="_blank" rel="noopener noreferrer">《海利根施塔特遺書》朗讀（英文）↗</a></li>
        <li>${youtube('https://www.youtube.com/watch?v=t9i78r3BKVM', '《槌子鍵琴》Op. 106 第一樂章・巴倫波因')}</li>
        <li>${youtube('https://www.youtube.com/watch?v=bOBSoZp0TP4', '《大賦格》Op. 133')}</li>
      </ul>
    </aside>`);
  q('#places h2')?.insertAdjacentHTML('afterend', `
    <aside class="revolution-card">
      <p class="eyebrow">地圖與街景</p>
      <h3>Google 地圖怎麼進入街景？</h3>
      <p>點選各地點的「Google 地圖定位／街景」後，在電腦版地圖<strong>右下角</strong>點黃色小人（Pegman），再點附近的藍線或藍點即可進入 Street View。手機版可點「圖層」後選「街景」。若沒有藍線或藍點，則可切換衛星圖查看周邊環境。</p>
    </aside>`);

  const places = {
    '貝多芬故居': ['自波昂中央車站（Bonn Hbf）步行約 10 分鐘，或搭輕軌至 Bertha-von-Suttner-Platz 站。', 'https://www.google.com/maps/search/?api=1&query=50.736853%2C7.101250'],
    '帕斯夸拉蒂宅': ['地鐵 U2 線至 Schottentor 站出口步行約 3 分鐘；或搭環城電車 1、71、D 線至 Schottentor 站。', 'https://www.google.com/maps/search/?api=1&query=48.212390%2C16.362260'],
    '海利根施塔特博物館': ['地鐵 U4 線終點 Heiligenstadt 轉乘 38A 公車至 Armbrustergasse 站；或搭電車 D 線至 Nussdorf, Beethovengang，沿溪畔步行約 10 分鐘。', 'https://www.google.com/maps/search/?api=1&query=48.254890%2C16.356060'],
    '巴登貝多芬之家': ['自維也納歌劇院前（Oper / Karlsplatz）搭巴登地方鐵路 Badner Bahn 至 Baden Josefsplatz 終點站，步行約 5 分鐘。', 'https://www.google.com/maps/search/?api=1&query=48.007770%2C16.232920']
  };
  q('.place-grid')?.querySelectorAll('.place-card').forEach(card => {
    const name = card.querySelector('h3')?.textContent;
    const data = places[name];
    if (data) card.insertAdjacentHTML('beforeend', `<p class="transit"><strong>交通指南：</strong>${data[0]}</p><a class="map-link" href="${data[1]}" target="_blank" rel="noopener noreferrer">Google 地圖定位／街景 ↗</a>`);
  });
  q('.place-grid')?.querySelectorAll('.place-card').forEach(card => {
    const title = card.querySelector('h3')?.textContent || '';
    if (title === '貝多芬故居') card.querySelector('a')?.insertAdjacentHTML('beforeend', '（English）');
    if (title === '巴登貝多芬之家') card.querySelector('a')?.insertAdjacentHTML('beforeend', '（English）');
    if (title === '帕斯夸拉蒂宅' || title === '海利根施塔特博物館') card.querySelector('a')?.insertAdjacentHTML('afterend', '　<a href="https://www.wienmuseum.at/fileadmin/user_upload/Presse_Neu/Allgemein/Wien_Museum_Press_Kit/Locations_Wien_Museum_English_2019.pdf#page=4" target="_blank" rel="noopener noreferrer">官方英文導覽（PDF）↗</a>');
  });
  q('.place-grid')?.insertAdjacentHTML('beforeend', `
    <article class="place-card"><p class="eyebrow">維也納第 9 區</p><h3>維也納最後住處舊址</h3><p>Schwarzspanierhaus・Schwarzspanierstraße 15，1825–1827。貝多芬在此辭世；原建築已拆除，現址設紀念牌。</p><p class="transit"><strong>交通指南：</strong>搭電車 43、44 線至 Landesgerichtsstraße，或自 U2 Schottentor 站沿大學路步行約 6 分鐘。</p><a href="https://austria-forum.org/af/Wissenssammlungen/Musik_Kolleg/Beethoven/Sterbehaus" target="_blank" rel="noopener noreferrer">奧地利文化資料 ↗</a><a class="map-link" href="https://www.google.com/maps/search/?api=1&query=48.216744%2C16.357458" target="_blank" rel="noopener noreferrer">Google 地圖定位／街景 ↗</a></article>
    <article class="place-card"><p class="eyebrow">維也納第 11 區</p><h3>維也納中央公墓</h3><p>Zentralfriedhof・Simmeringer Hauptstraße 234。貝多芬 1888 年遷葬至第 32A 區，與舒伯特、布拉姆斯及小約翰・史特勞斯比鄰。</p><p class="transit"><strong>交通指南：</strong>自市中心 Schwarzenbergplatz 搭電車 71 線直達 Zentralfriedhof 2. Tor（二號門）。</p><a href="https://www.friedhoefewien.at/" target="_blank" rel="noopener noreferrer">維也納公墓資訊 ↗</a><a class="map-link" href="https://www.google.com/maps/search/?api=1&query=48.154081%2C16.441719" target="_blank" rel="noopener noreferrer">Google 地圖定位／街景 ↗</a></article>
    <article class="place-card"><p class="eyebrow">克雷姆斯附近</p><h3>格奈克森多夫・Wasserhof</h3><p>Gneixendorf・Schloss Wasserhof，1826 年秋。弟弟約翰的莊園，貝多芬在此度過最後一個秋天，完成 Op. 130 的新終樂章後返回維也納。</p><p class="transit"><strong>交通指南：</strong>自維也納 Franz-Josefs-Bahnhof 搭 ÖBB REX4 至 Krems an der Donau，再轉乘區域公車。</p><a href="https://www.noemuseen.at/museum/detail/beethovenhaus-erinnerungsraeume/" target="_blank" rel="noopener noreferrer">下奧地利博物館資料 ↗</a><a class="map-link" href="https://www.google.com/maps/search/?api=1&query=48.441250%2C15.622330" target="_blank" rel="noopener noreferrer">Google 地圖定位／街景 ↗</a></article>`);
  q('#places')?.insertAdjacentHTML('beforeend', credit('https://commons.wikimedia.org/wiki/Special:FilePath/Gneixendorf_Schloss_Wasserhof01.jpg', '格奈克森多夫 Wasserhof 莊園', '格奈克森多夫・Wasserhof 莊園今貌。BSonne 攝，CC BY-SA 4.0。', 'https://commons.wikimedia.org/wiki/File:Gneixendorf_Schloss_Wasserhof01.jpg', 'https://creativecommons.org/licenses/by-sa/4.0/'));

  q('#listen > p')?.insertAdjacentHTML('afterend', credit('https://commons.wikimedia.org/wiki/Special:FilePath/Wien-TieferGraben.jpg', '維也納深溝街街景', '維也納舊城・深溝街，SchiDD 攝，CC BY-SA 4.0。', 'https://commons.wikimedia.org/wiki/File:Wien-TieferGraben.jpg', 'https://creativecommons.org/licenses/by-sa/4.0/'));
  const works = q('.work-list');
  const cards = [...(works?.querySelectorAll('.beethoven-work') || [])];
  const byTitle = Object.fromEntries(cards.map(card => [card.querySelector('h3')?.textContent || '', card]));
  const extraRecording = (needle, href, label) => {
    const card = Object.entries(byTitle).find(([title]) => title.includes(needle))?.[1];
    card?.querySelector('.listen-link')?.insertAdjacentHTML('beforeend', `　・　${youtube(href, label)}`);
  };
  extraRecording('《悲愴》', 'https://www.youtube.com/watch?v=evsVA9wpFLI', 'Nobuyuki Tsujii・第二樂章');
  extraRecording('《月光》', 'https://www.youtube.com/watch?v=1vcSbPZXc8Q', 'Nobuyuki Tsujii・第一樂章');
  extraRecording('《英雄》', 'https://www.youtube.com/results?search_query=Paavo+Jarvi+Beethoven+Eroica+Symphony', '在 YouTube 搜尋：Paavo Järvi《英雄》');
  extraRecording('第五號', 'https://www.youtube.com/watch?v=_4IRMYuE1hI', 'Carlos Kleiber／維也納愛樂');
  extraRecording('第六號', 'https://www.youtube.com/watch?v=Zv4PIFRpYcw', 'Orozco-Estrada／法蘭克福廣播交響樂團');
  extraRecording('《皇帝》', 'https://www.youtube.com/watch?v=gNQoZUudosU', 'Melnikov／Emelyanychev／WDR 交響樂團');
  extraRecording('第七號', 'https://www.youtube.com/watch?v=vCHREyE5GzQ', 'Carlos Kleiber／維也納愛樂');
  extraRecording('Op. 111', 'https://www.youtube.com/watch?v=WGg9cE-ceso', 'Mitsuko Uchida・全曲演奏');
  extraRecording('第九號', 'https://www.youtube.com/results?search_query=Karajan+Beethoven+Symphony+No+9+Ode+to+Joy', '在 YouTube 搜尋：Karajan 第九號〈歡樂頌〉');
  extraRecording('Op. 131', 'https://www.youtube.com/watch?v=MSkhbw4ePHE', '丹麥弦樂四重奏・第一樂章');

  const waldstein = `<article class="beethoven-work"><p class="eyebrow">1803–1804・鋼琴奏鳴曲</p><h3>第二十一號鋼琴奏鳴曲《華德斯坦》｜C 大調，Op. 53</h3><p class="work-meta">奧伯德布林與帕斯夸拉蒂宅・「英雄時期」高峰</p><p>第一樂章由低音域反覆敲擊的和弦開始，第二主題卻在意外的 E 大調展開；終樂章前的短慢板 Introduzione 幾乎不停留，便接入輪旋曲。可留意踏板如何把上方旋律和下方流動音型連在一起。</p><p class="listen-link">${youtube('https://www.youtube.com/watch?v=oVcdTZH7qvM', 'András Schiff・第三樂章')}　・　${youtube('https://www.youtube.com/watch?v=lbblMw6k1cU', 'Claudio Arrau・全曲演奏')}</p></article>`;
  const appassionata = `<article class="beethoven-work"><p class="eyebrow">1804–1806・鋼琴奏鳴曲</p><h3>第二十三號鋼琴奏鳴曲《熱情》｜F 小調，Op. 57</h3><p class="work-meta">帕斯夸拉蒂宅、海利根施塔特與布倫斯維克莊園</p><p>第一樂章從低音域輕聲出發，短動機很快在高半音位置重複；第二樂章的變奏逐漸細密，直接衝入終樂章。比較轉接處如何壓縮平靜感，及尾聲加速後中低音的方向是否仍清楚。</p><p class="listen-link">${youtube('https://www.youtube.com/watch?v=QImi-242v0E', 'Wilhelm Kempff・全曲演奏')}　・　${youtube('https://www.youtube.com/watch?v=9J1z1GOq1ss', 'Nobuyuki Tsujii・第一樂章')}</p></article>`;
  const violin = `<article class="beethoven-work"><p class="eyebrow">1806・協奏曲</p><h3>小提琴協奏曲｜D 大調，Op. 61</h3><p class="work-meta">帕斯夸拉蒂宅與夏秋旅行</p><p>定音鼓的五下輕敲先建立全曲的節奏種子；樂團充分鋪陳後，小提琴才進場。慢板的旋律在獨奏與樂隊間輪流浮現，短暫過門直接引入輪旋曲。重聽獨奏入場前後，尤其能比較兩個樂團如何襯托同一位獨奏者。</p><p class="listen-link">${youtube('https://www.youtube.com/watch?v=hb0BaqptoLo', 'Hahn／Altinoglu／法蘭克福廣播交響樂團')}　・　${youtube('https://www.youtube.com/watch?v=0Cg_0jepxow', 'Hahn／Zinman／巴爾的摩交響樂團')}</p></article>`;
  const fidelio = `<article class="beethoven-work"><p class="eyebrow">1814 定稿・歌劇</p><h3>《費黛里奧》｜Fidelio，Op. 72</h3><p class="work-meta">帕斯夸拉蒂宅與巴登・自由與救援的歌劇</p><p>蕾奧諾拉化名費黛里奧進入監獄尋找丈夫。第一幕四重唱〈Mir ist so wunderbar〉讓四人先後接上同一旋律，各自唱出不同心思；再聽〈Abscheulicher!〉，由憤怒的宣敘調轉向圓號襯托的希望呼求。</p><p class="listen-link">${youtube('https://www.youtube.com/watch?v=QPTueAQUEFw', 'Bernstein・第一幕四重唱')}　・　${youtube('https://www.youtube.com/results?search_query=Beethoven+Fidelio+Abscheulicher+Klemperer+Ludwig', '在 YouTube 搜尋：Ludwig／Klemperer 第一幕詠嘆調')}</p></article>`;
  const moonCard = Object.entries(byTitle).find(([title]) => title.includes('《月光》'))?.[1];
  moonCard?.insertAdjacentHTML('afterend', waldstein + appassionata + violin);
  const heroCard = Object.entries(byTitle).find(([title]) => title.includes('《英雄》'))?.[1];
  heroCard?.insertAdjacentHTML('afterend', credit('https://commons.wikimedia.org/wiki/Special:FilePath/Eroica_Beethoven_title.jpg', '英雄交響曲總譜抄本標題頁', '《英雄》總譜抄本標題頁局部；波拿巴名字原處可見刮痕。維也納音樂之友協會藏，公有領域。', 'https://commons.wikimedia.org/wiki/File:Eroica_Beethoven_title.jpg'));
  const fifthCard = Object.entries(byTitle).find(([title]) => title.includes('第五號'))?.[1];
  fifthCard?.insertAdjacentHTML('beforebegin', credit('https://commons.wikimedia.org/wiki/Special:FilePath/Beethovengang_-_Wien_Heiligenstadt.jpg', '海利根施塔特貝多芬小徑', '海利根施塔特・貝多芬小徑。Herbert Josl 攝，CC BY-SA 3.0。', 'https://commons.wikimedia.org/wiki/File:Beethovengang_-_Wien_Heiligenstadt.jpg', 'https://creativecommons.org/licenses/by-sa/3.0/'));
  const seventhCard = Object.entries(byTitle).find(([title]) => title.includes('第七號'))?.[1];
  seventhCard?.insertAdjacentHTML('afterend', fidelio);
  const ninthCard = Object.entries(byTitle).find(([title]) => title.includes('第九號'))?.[1];
  ninthCard?.insertAdjacentHTML('beforebegin', credit('https://commons.wikimedia.org/wiki/Special:FilePath/Baden_bei_Wien_Beethovenhaus.JPG', '巴登貝多芬之家', '巴登夏居・Rathausgasse 10。Wolfgang Glock 攝，CC BY-SA 3.0。', 'https://commons.wikimedia.org/wiki/File:Baden_bei_Wien_Beethovenhaus.JPG', 'https://creativecommons.org/licenses/by-sa/3.0/'));
  const waldCard = Object.entries(byTitle).find(([title]) => title.includes('《月光》'))?.[1];
  waldCard?.insertAdjacentHTML('afterend', credit('https://commons.wikimedia.org/wiki/Special:FilePath/Beethoven_Pasqualatihaus_Wien1.jpg', '帕斯夸拉蒂宅外觀', '帕斯夸拉蒂宅・Mölker Bastei 8。Welleschik 攝，CC BY-SA 3.0。', 'https://commons.wikimedia.org/wiki/File:Beethoven_Pasqualatihaus_Wien1.jpg', 'https://creativecommons.org/licenses/by-sa/3.0/'));
  const op111Card = Object.entries(byTitle).find(([title]) => title.includes('Op. 111'))?.[1];
  op111Card?.insertAdjacentHTML('beforebegin', credit('https://commons.wikimedia.org/wiki/Special:FilePath/Franz_Xaver_Stoeber_Kaertnertortheater.jpg', '維也納凱恩特納門劇院石版畫', '維也納凱恩特納門劇院。Franz Xaver Stöber 於 1821 年所作石版畫，公有領域。', 'https://commons.wikimedia.org/wiki/File:Franz_Xaver_Stoeber_Kaertnertortheater.jpg'));

  q('#compare')?.insertAdjacentHTML('beforeend', `<ul class="media-list"><li>${youtube('https://www.youtube.com/watch?v=evsVA9wpFLI', '《悲愴》第二樂章・Tsujii')}，再回到霍洛維茲的《悲愴》搜尋結果比較句尾。</li><li>${youtube('https://www.youtube.com/watch?v=_4IRMYuE1hI', '第五號・Kleiber')} 與 ${youtube('https://www.youtube.com/watch?v=VCMyFAOa5Fs', '第六號・Jansons')}：比較跨樂章轉折。</li><li>${youtube('https://www.youtube.com/watch?v=vCHREyE5GzQ', '第七號第二樂章・Kleiber')}：固定追蹤低弦步伐。</li><li>${youtube('https://www.youtube.com/watch?v=WGg9cE-ceso', 'Op. 111・Uchida')} 與 ${youtube('https://www.youtube.com/watch?v=MSkhbw4ePHE', 'Op. 131・丹麥弦樂四重奏')}：比較兩種變奏。</li></ul><aside class="revolution-card"><p class="eyebrow">再選五位鋼琴家</p><h3>從不同演奏個性走進貝多芬</h3><ul><li>${youtube('https://www.youtube.com/watch?v=ByYi1JMD__Q', 'Martha Argerich：第一號鋼琴協奏曲')}</li><li><a href="https://www.youtube.com/results?search_query=Lang+Lang+Beethoven+Piano+Concerto+No+4" target="_blank" rel="noopener noreferrer">在 YouTube 搜尋：朗朗・第四號鋼琴協奏曲 ↗</a></li><li><a href="https://www.youtube.com/results?search_query=Yuja+Wang+Beethoven+Piano+Concerto+No+5+Emperor" target="_blank" rel="noopener noreferrer">在 YouTube 搜尋：王羽佳・第五號《皇帝》協奏曲 ↗</a></li><li><a href="https://www.youtube.com/results?search_query=Vladimir+Horowitz+Beethoven+Pathetique+Sonata" target="_blank" rel="noopener noreferrer">在 YouTube 搜尋：霍洛維茲・《悲愴》奏鳴曲 ↗</a></li><li><a href="https://www.youtube.com/results?search_query=Kit+Armstrong+Beethoven+Diabelli+Variations" target="_blank" rel="noopener noreferrer">在 YouTube 搜尋：Kit Armstrong・狄亞貝里變奏曲 ↗</a></li></ul></aside>`);
  q('#sources')?.insertAdjacentHTML('beforeend', `<ul class="media-list"><li><a href="https://www.beethoven.de/en/g/zeittafel-beethoven-in-bonn" target="_blank" rel="noopener noreferrer">Beethoven-Haus Bonn：波昂年表 ↗</a></li><li><a href="https://www.beethoven.de/en/g/zeittafel-beethoven-in-wien" target="_blank" rel="noopener noreferrer">Beethoven-Haus Bonn：維也納年表 ↗</a></li><li><a href="https://internet.beethoven.de/biography/picturebiography.html" target="_blank" rel="noopener noreferrer">Beethoven-Haus：圖像傳記 ↗</a></li><li><a href="https://www.beethoven.de/en/work/search" target="_blank" rel="noopener noreferrer">Beethoven-Haus：作品檔案 ↗</a></li><li><a href="https://www.esm.rochester.edu/beethoven/" target="_blank" rel="noopener noreferrer">Eastman School of Music：Beethoven 導讀 ↗</a></li></ul>`);
})();
