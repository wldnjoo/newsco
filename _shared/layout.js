(() => {
  'use strict';

  const include = document.currentScript;
  const escapeHtml = (value) => value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
  const siteRoot = new URL('../', include.src);
  const root = escapeHtml(siteRoot.href);

  const header = `
<header id="hd">
  <h1 id="hd_h1">@HEADER_TITLE@</h1>
  <div id="skip_to_container"><a href="#container">Skip to content</a></div>
  
@HOME_POPUP@  <div id="hd_wrapper">
  
    <div class="wrap">
					
				
				<div id="lang">
					<button type="button" aria-label="Current language English" aria-expanded="false" aria-controls="language-options">
						<img src="@SITE_ROOT@/assets/img/main/lang_ico.png" alt="">
						ENG
						<img src="@SITE_ROOT@/assets/img/main/lang_arrow.png" alt="" class="arrow">
					</button>
					<ul id="language-options" class="de_lang" role="list">
						<li><a href="https://newsco.co.kr/">KOR</a></li>
						<li><a href="https://www.screwvacuum.com/cn/">CHN</a></li>
					</ul>
				</div>
				<div id="tnb">
					<button type="button" class="btnMenu">Menu</button>
				</div>
		
		<div id="logo"><a href="@SITE_ROOT@/index.html"><img src="@SITE_ROOT@/assets/img/main/logo_r.png" alt="SVC" class="logo_w"><img src="@SITE_ROOT@/assets/img/main/logo_r.png" alt="SVC" class="logo_r"></a></div>
	
    
  
  <nav id="gnb">

	  <h2>메인메뉴</h2>
	
 

      <ul id="gnb_1dul">
		           <li class="gnb_1dli" data-section="company" style="z-index:999"> <a href="@SITE_ROOT@/sub/introduce.html" target="_self" class="gnb_1da @ACTIVE_1@">Company</a>
            <ul class="gnb_2dul">
                    <li class="gnb_2dli"><a href="@SITE_ROOT@/sub/introduce.html" target="_self" class="gnb_2da">Company</a></li>
                              <li class="gnb_2dli"><a href="@SITE_ROOT@/sub/ceo.html" target="_self" class="gnb_2da">CEO Greetings</a></li>
                              <li class="gnb_2dli"><a href="@SITE_ROOT@/sub/history.html" target="_self" class="gnb_2da">History</a></li>
                              <li class="gnb_2dli"><a href="@SITE_ROOT@/sub/vision.html" target="_self" class="gnb_2da">Vision &amp; Mission</a></li>
                              <li class="gnb_2dli"><a href="@SITE_ROOT@/sub/organ.html" target="_self" class="gnb_2da">Organization</a></li>
          </ul>
          </li>

                    <li class="gnb_1dli" data-section="products" style="z-index:998"> <a href="@SITE_ROOT@/shop/list-10.html" target="_self" class="gnb_1da @ACTIVE_2@">Products</a>
            <ul class="gnb_2dul">
                    <li class="gnb_2dli"><a href="@SITE_ROOT@/shop/item-1771545201-10.html" target="_self" class="gnb_2da">Dry Screw Vacuum Pump</a></li>
                              <li class="gnb_2dli"><a href="@SITE_ROOT@/shop/item-1771545403-10.html" target="_self" class="gnb_2da">Dry Screw Vacuum Pumping System</a></li>
          </ul>
          </li>

                    <li class="gnb_1dli" data-section="solution" style="z-index:997"> <a href="@SITE_ROOT@/sub/success.html" target="_self" class="gnb_1da @ACTIVE_5@">Solution</a>
            <ul class="gnb_2dul">
                    <li class="gnb_2dli"><a href="@SITE_ROOT@/sub/success.html" target="_self" class="gnb_2da">Success Stories</a></li>
            </ul>
          </li>

                    <li class="gnb_1dli" data-section="exhibitions" style="z-index:996"> <a href="@SITE_ROOT@/bbs/board-exhibition.html" target="_self" class="gnb_1da @ACTIVE_3@">Exhibitions</a>
            <ul class="gnb_2dul">
                    <li class="gnb_2dli"><a href="@SITE_ROOT@/bbs/board-exhibition.html" target="_self" class="gnb_2da">Exhibitions</a></li>
          </ul>
          </li>

          		</ul>
  <!--single_dropdown e-->


   
		
  </nav><!--gnb e-->

  </div>
  <div id="total_m_lay">
	<div class="total_m_wrap">

		<div class="m_tnb">
		  <a href="@SITE_ROOT@/index.html"><img src="@SITE_ROOT@/assets/img/main/logo.png" alt="SVC"></a>
		</div>

		<div class="total_m">
		  <ul>

			          <li class="has-sub" style="z-index:999"> <a href="@SITE_ROOT@/sub/introduce.html" target="_self" class="gnb_1da">Company</a>
            <button type="button">Expand</button>
            <ul>
          <li><a href="@SITE_ROOT@/sub/introduce.html" target="_self">Company</a></li>
                    <li><a href="@SITE_ROOT@/sub/ceo.html" target="_self">CEO Greetings</a></li>
                    <li><a href="@SITE_ROOT@/sub/history.html" target="_self">History</a></li>
                    <li><a href="@SITE_ROOT@/sub/vision.html" target="_self">Vision &amp; Mission</a></li>
                    <li><a href="@SITE_ROOT@/sub/organ.html" target="_self">Organization</a></li>
          </ul>
          </li>
                    <li class="has-sub" style="z-index:998"> <a href="@SITE_ROOT@/shop/list-10.html" target="_self" class="gnb_1da">Products</a>
            <button type="button">Expand</button>
            <ul>
          <li><a href="@SITE_ROOT@/shop/item-1771545201-10.html" target="_self">Dry Screw Vacuum Pump</a></li>
                    <li><a href="@SITE_ROOT@/shop/item-1771545403-10.html" target="_self">Dry Screw Vacuum Pumping System</a></li>
          </ul>
          </li>
                    <li class="has-sub" style="z-index:997"> <a href="@SITE_ROOT@/sub/success.html" target="_self" class="gnb_1da">Solution</a>
            <button type="button">Expand</button>
            <ul>
              <li><a href="@SITE_ROOT@/sub/success.html" target="_self">Success Stories</a></li>
            </ul>
          </li>

                    <li class="has-sub" style="z-index:996"> <a href="@SITE_ROOT@/bbs/board-exhibition.html" target="_self" class="gnb_1da">Exhibitions</a>
            <button type="button">Expand</button>
            <ul>
          <li><a href="@SITE_ROOT@/bbs/board-exhibition.html" target="_self">Exhibitions</a></li>
          </ul>
          </li>
          
		</ul>

		  <button class="btnClose" type="button">닫기</button>

		
	</div>

</div>
	  </div>
  </div>

  <!-- //전체메뉴 -->
  <div class="fix_bg"></div>
  <script type="text/javascript">
					var $navi = '0_0';
				</script> 
</header>
`;

  const popup = `
<!-- 팝업레이어 시작 { -->
<div id="hd_pop">
    <h2>팝업레이어 알림</h2>

<span class="sound_only">팝업레이어 알림이 없습니다.</span></div>

<script>
$(function() {
    $(".hd_pops_reject").click(function() {
        var id = $(this).attr('class').split(' ');
        var ck_name = id[1];
        var exp_time = parseInt(id[2]);
        $("#"+id[1]).css("display", "none");
        set_cookie(ck_name, 1, exp_time, g5_cookie_domain);
    });
    $('.hd_pops_close').click(function() {
        var idb = $(this).attr('class').split(' ');
        $('#'+idb[1]).css('display','none');
    });
    $("#hd").css("z-index", 1000);
});
</script>
<!-- } 팝업레이어 끝 -->
`;

  const footer = `
<footer>
<div id="ft">
<div class="wrap">
  <div class="ft_ul">
      <div class="fot_logo"><img src="@SITE_ROOT@/assets/img/main/logo_r.png" alt="SVC"></div>
			<!-- <a href="http://newsco.ing25.co.kr/shop" title="HOME 페이지로 이동">HOME</a> -->
			<a href="@SITE_ROOT@/sub/introduce.html" title="회사소개로이동">Company</a>
			<a href="@SITE_ROOT@/shop/list-10.html" title="상품으로 이동">Products</a>
		  <a href="@SITE_ROOT@/sub/privacy.html" title="개인정보처리방침 페이지로 이동">Privacy Policy</a>
  </div><!--ft_ul-->



  <div class="ft_info">
			<div class="ft_tex">
        <p>
          <span><strong>SVC Co.,Ltd.</strong></span>
          <span>CEO : YoungSu Yee</span>
        </p>
        <p>
          <span>Address : 11, Mieumgukje 5-ro, Gangseo-gu, Busan, Republic of Korea</span>
          <span>Business No : 606-86-33211</span>
        </p>
        <p>
          <span>Tel : +82-51-831-9013<!--051-831-9013--></span>
          <span>Fax : +82-51-831-9017<!--051-831-9017--></span>
          <span>Email : svc.sales@screwvacuum.com</span>
        </p>

				

        <!--<p><span>개인정보책임자 : 이영수 </span></p>-->

				<!--<span>통신판매업신고번호 : </span>
				<span>개인정보 보호책임자 : SVC</span>-->

								<p>Copyright@SVC Co.,Ltd.<!-- Design by  <a href="http://pibs.co.kr/" target="_blank" class="copy">MakeDesign</a>--></p>
			</div>
  </div><!--ft_info-->



		<!-- <ul class="click_btn">
			<li class="kakao"><a href="http://pf.kakao.com/_xoUztb" target="_brank"></a></li>
		</ul> -->
		<!-- <a href="#main11"><img src="http://newsco.ing25.co.kr/img/main/click.png"></a> -->


  </div>     

</div>
</footer>
`;

  function makeSubMenu(label, entries, currentUrl) {
    const menu = document.createElement('details');
    const trigger = document.createElement('summary');
    const text = document.createElement('span');
    const list = document.createElement('ul');
    text.textContent = label;
    trigger.append(text);
    list.setAttribute('role', 'list');

    for (const [title, url] of entries) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.textContent = title;
      link.href = url;
      if (url === currentUrl) link.setAttribute('aria-current', 'true');
      item.append(link);
      list.append(item);
    }
    menu.append(trigger, list);
    return menu;
  }

  function setupSubVisual(siteHeader) {
    const visual = document.querySelector('.sVisual[data-sub-menu]');
    if (!visual) return;

    const categoryName = visual.dataset.subMenu;
    const categories = [...siteHeader.querySelectorAll('#gnb_1dul > li[data-section]')];
    const category = categories.find((item) => item.dataset.section === categoryName);
    const mainLink = category?.querySelector('.gnb_1da');
    const label = mainLink?.textContent.trim() || include.dataset.heading?.trim();
    if (!label) return;
    const sectionLinks = categories.map((item) => {
      const link = item.querySelector('.gnb_1da');
      return [link.textContent.trim(), link.href];
    });

    const title = document.createElement('h2');
    title.className = 'sub-visual-title';
    title.textContent = label;

    const nav = document.createElement('nav');
    nav.className = 'sub-visual-nav';
    nav.setAttribute('aria-label', 'Section navigation');
    const home = document.createElement('a');
    home.className = 'sub-visual-home';
    home.href = siteHeader.querySelector('#logo a').href;
    home.setAttribute('aria-label', 'Home');
    const homeIcon = document.createElement('img');
    homeIcon.src = new URL('assets/img/main/home.png', siteRoot).href;
    homeIcon.alt = '';
    home.append(homeIcon);

    const menus = [makeSubMenu(mainLink ? label : 'Menu', sectionLinks, mainLink?.href)];
    if (category) {
      const pageLinks = [...category.querySelectorAll('.gnb_2da')].map((link) => [
        link.textContent.trim(), link.href
      ]);
      const [currentLabel, currentUrl] = pageLinks.find(([, url]) => new URL(url).pathname === location.pathname)
        || [include.dataset.heading || label, ''];
      menus.push(makeSubMenu(currentLabel, pageLinks, currentUrl));
    }
    nav.append(home, ...menus);
    visual.append(title, nav);

    function alignSubMenu(menu) {
      const panel = menu.querySelector('ul');
      const trigger = menu.querySelector('summary').getBoundingClientRect();
      const center = trigger.left + trigger.width / 2;
      const halfWidth = panel.getBoundingClientRect().width / 2;
      const edge = halfWidth + 8;
      const viewportWidth = document.documentElement.clientWidth;
      const fittedCenter = Math.max(edge, Math.min(center, viewportWidth - edge));
      panel.style.setProperty('--sub-menu-offset', fittedCenter - center + 'px');
    }

    for (const menu of menus) {
      menu.addEventListener('toggle', () => {
        if (!menu.open) return;
        for (const other of menus) {
          if (other !== menu) other.open = false;
        }
        alignSubMenu(menu);
      });
    }
    window.addEventListener('resize', () => {
      const openMenu = nav.querySelector('details[open]');
      if (openMenu) alignSubMenu(openMenu);
    });
    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target)) {
        for (const menu of menus) menu.open = false;
      }
    });
    nav.addEventListener('keydown', (event) => {
      const openMenu = nav.querySelector('details[open]');
      if (event.key === 'Escape' && openMenu) {
        openMenu.open = false;
        openMenu.querySelector('summary').focus();
      }
    });
  }

  const fragments = { header, footer };
  const markup = fragments[include.dataset.include];
  const active = (include.dataset.active || '').split(',');
  if (!markup) return;

  // The parser-blocking include keeps the original DOM position and runs
  // before the site's jQuery ready handlers bind the menus.
  document.write(markup
    .replace('@HOME_POPUP@', () => include.hasAttribute('data-home') ? popup : '')
    .replaceAll('@SITE_ROOT@/', () => root)
    .replace('@HEADER_TITLE@', () => escapeHtml(include.dataset.heading || ''))
    .replace(/@ACTIVE_(\d+)@/g, (_, index) => active.includes(index) ? 'on' : ''));

  if (include.dataset.include === 'header') {
    document.addEventListener('DOMContentLoaded', () => {
      const siteHeader = document.getElementById('hd');
      const updateHeader = () => siteHeader.classList.toggle('move', window.scrollY > 0);

      updateHeader();
      window.addEventListener('scroll', updateHeader, { passive: true });
      setupSubVisual(siteHeader);

      const language = document.getElementById('lang');
      const languageButton = language.querySelector('button');
      const languageOptions = $(language.querySelector('.de_lang'));
      const isLanguageOpen = () => languageButton.getAttribute('aria-expanded') === 'true';
      const setLanguageOpen = (open) => {
        languageButton.setAttribute('aria-expanded', String(open));
        const options = languageOptions.stop(true);
        if (open) {
          options.slideDown(200);
        } else {
          options.slideUp(200);
        }
      };

      languageButton.addEventListener('click', () => setLanguageOpen(!isLanguageOpen()));
      document.addEventListener('click', (event) => {
        if (isLanguageOpen() && !language.contains(event.target)) setLanguageOpen(false);
      });
      language.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && isLanguageOpen()) {
          event.preventDefault();
          setLanguageOpen(false);
          languageButton.focus();
        }
      });
    }, { once: true });
  }
})();
