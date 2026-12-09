/* CHROMA 공통 스크립트 (2026 유지보수)
 * 4개 페이지 JS에 똑같이 복사돼 있던 전체 메뉴, 스크롤, 헤더 색, 제목 글자 등장을 한 곳으로 모았다.
 */
var Chroma = (function ($) {
  // 헤더 색: 같은 색을 다시 칠하지 않도록 현재 상태를 기억한다
  var headerState = null;
  function headerColor(light) {
    if (headerState === light) return;
    headerState = light;
    var fg = light ? "#fff" : "#000";
    $("header a").css({ color: light ? "white" : "black", transition: "0.5s" });
    $("#header h1 img").css({ filter: light ? "invert(1)" : "invert(0)", transition: "0.5s" });
    $("#header ul li a span").css({ background: fg, transition: "0.5s" });
    $("#header .menubar .barinner p").css({ background: fg, transition: "0.5s" });
  }

  // 전체 메뉴: 열려 있을 때만 문구 슬라이드를 돌린다
  function initMenu() {
    var $mb = $(".mbbox");
    var $boxes = $mb.children(".box");
    var total = $(".mbbox .box2 p").length;
    var index = 0;
    var timer = null;
    var zoomed = false;

    function slide() {
      $(".mbbox .box2 p").eq(index).removeClass("on");
      $(".mbbox .box4 p").eq(index).removeClass("on");
      index = (index + 1) % total;
      $(".mbbox .box2 p").eq(index).addClass("on");
      $(".mbbox .box4 p").eq(index).addClass("on");
    }
    function start() {
      clearInterval(timer);
      timer = setInterval(slide, 3000);
    }
    function stop() {
      clearInterval(timer);
      timer = null;
    }

    $("#header .menubar").on("click", function () {
      $mb.addClass("on");
      $(".mbbox .title").addClass("on");
      start();
    });
    $(".mbbox .menubar").on("click", function () {
      $mb.removeClass("on");
      $(".mbbox .title").removeClass("on");
      stop();
      setTimeout(function () {
        $boxes.css({ width: "100%" });
        zoomed = false;
      }, 1000);
    });
    $boxes.on("click", function () {
      if (!zoomed) {
        $(this).siblings(".box").css({ width: "0%" });
        $(this).css({ width: "400%" });
      } else {
        $boxes.css({ width: "100%" });
      }
      zoomed = !zoomed;
      start();
    });
  }

  // 부드러운 스크롤 (CHROMA 2026)
  // 2023은 휠 한 번에 한 섹션씩 넘기는 구조였다. 휠 · 트랙패드마다 넘어가는 느낌이 다르고,
  // 기본 스크롤을 막아 스크롤바 · 키보드 이동이 안 돼서 기본 스크롤 + Lenis 보간으로 바꿨다.
  var lenis = null;
  function initSmoothScroll() {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof Lenis === "undefined") return;
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    function raf(t) {
      lenis.raf(t);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    // 메뉴가 열려 있는 동안은 뒤 페이지가 움직이지 않게
    $("#header .menubar").on("click", function () { lenis.stop(); });
    $(".mbbox .menubar").on("click", function () { lenis.start(); });
  }

  // 섹션이 화면에 들어오면 한 번 실행 (2023: 페이지를 열 때 잰 위치값과 scroll 이벤트로 판단)
  function onEnter(selector, fn, ratio) {
    var el = document.querySelector(selector);
    if (!el) return;
    var run = once(fn);
    var io = new IntersectionObserver(
      function (entries) {
        if (entries[0].isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: ratio || 0.3 }
    );
    io.observe(el);
  }

  // 헤더 아래에 있는 섹션의 배경에 맞춰 헤더 색을 바꾼다. map: { "#visual": true(밝은 글자), ... }
  function watchHeader(map) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) headerColor(map["#" + en.target.id]);
        });
      },
      { rootMargin: "0px 0px -96% 0px" }
    );
    Object.keys(map).forEach(function (sel) {
      var el = document.querySelector(sel);
      if (el) io.observe(el);
    });
  }

  // 제목 글자를 gap(ms) 간격으로 하나씩 올린다. 마지막 글자 뒤에는 타이머를 멈춘다
  function revealLetters(selector, gap, transition) {
    var $spans = $(selector).find("span");
    var i = 0;
    var timer = setInterval(function () {
      if (i >= $spans.length) {
        clearInterval(timer);
        return;
      }
      $spans.eq(i).css({ transform: "translateY(0%)", transition: transition, opacity: "100%" });
      i++;
    }, gap);
    return timer;
  }

  // 같은 연출을 한 번만 실행
  function once(fn) {
    var done = false;
    return function () {
      if (done) return;
      done = true;
      fn.apply(this, arguments);
    };
  }

  return {
    headerColor: headerColor,
    initMenu: initMenu,
    initSmoothScroll: initSmoothScroll,
    onEnter: onEnter,
    watchHeader: watchHeader,
    revealLetters: revealLetters,
    once: once,
  };
})(jQuery);
