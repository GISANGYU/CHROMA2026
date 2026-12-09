/* CHROMA 공통 스크립트 (2026 유지보수)
 * 네 페이지 JS에 똑같이 복사돼 있던 전체 메뉴, 섹션 휠 이동, 헤더 색, 제목 글자 등장을 한 곳으로 모았다.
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

  // 섹션 단위 휠 이동: 이동하는 0.8초 동안은 다음 휠을 받지 않는다
  function initSectionWheel(onMove) {
    var $sections = $(".move");
    var moving = false;

    $sections.each(function (index) {
      $(this).on("wheel", function (e) {
        e.preventDefault();
        if (moving) return;

        var dy = e.originalEvent.deltaY;
        if (dy === 0) return;
        var $target = dy > 0 ? $(this).next() : $(this).prev();
        if (!$target.length) return;

        if (onMove) onMove(index, dy > 0 ? 1 : -1);

        moving = true;
        $("html, body")
          .stop()
          .animate({ scrollTop: $target.offset().top }, 800, function () {
            moving = false;
          });
      });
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

  // 섹션 기준 위치. 이미지가 다 불러와진 뒤와 창 크기가 바뀔 때 다시 잰다
  function sectionMarks(ids, baseLine) {
    var marks = [];
    function measure() {
      marks.length = 0;
      for (var k = 0; k < ids.length; k++) {
        marks.push($(ids[k]).offset().top + baseLine);
      }
    }
    measure();
    $(window).on("load resize", measure);
    return marks;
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
    initSectionWheel: initSectionWheel,
    revealLetters: revealLetters,
    sectionMarks: sectionMarks,
    once: once,
  };
})(jQuery);
