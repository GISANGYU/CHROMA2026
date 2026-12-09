$(document).ready(function () {
  Chroma.initMenu();

  // ── visual ──
  setTimeout(function () {
    Chroma.revealLetters("#visual .inner h2", 100, "0.5s");
  }, 200);
  setTimeout(function () {
    $("#visual").addClass("on");
    $("#visual .text").css({ right: "-5%", transition: "0.5s" });
  }, 1500);

  // ── 브랜드 필터 ──
  // 2023: 카드 번호 범위(0~11, 11~26, 26~35)로 끄고 켜서 경계 카드 2장이 이웃 브랜드와 같이 움직였다
  //       → 카드에 적힌 브랜드 이름으로 고른다
  // 2023: .circle 클래스를 물방울 버튼과 같이 써서 토글 코드가 물방울 원까지 잡았다 → .buttonC 안으로 좁힌다
  var FILTERS = [
    { btn: ".buttonF", brand: "Benjamin Moore", on: true },
    { btn: ".buttonS", brand: "PANTONE", on: true },
    { btn: ".buttonT", brand: "Sherwin-williams", on: true },
  ];
  var $cards = $(".white_con");

  function cardsOf(brand) {
    return $cards
      .filter(function () {
        return $(this).children("h3").text() === brand;
      })
      .parent("li");
  }
  FILTERS.forEach(function (f) {
    f.$cards = cardsOf(f.brand);
  });

  function paintToggle($btn, on) {
    $btn.toggleClass("on", on);
    $btn.find(".circle, .move_on").toggleClass("on", on);
    $btn.attr("aria-checked", on ? "true" : "false");
  }
  // 2026: 토글은 스위치. 동그라미만이 아니라 버튼 전체를 누를 수 있게 하고(모바일 터치 영역), 키보드로도 켜고 끈다
  $(".buttonC").attr({ role: "switch", tabindex: 0 }).each(function () {
    $(this).attr("aria-label", $(this).children("p").text().trim() + " 카드 보기");
  });
  $(".buttonC").on("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      $(this).trigger("click");
    }
  });
  function setFilter(f, on) {
    f.on = on;
    paintToggle($(f.btn), on);
    if (on) f.$cards.fadeIn();
    else f.$cards.fadeOut();
  }
  function allOn() {
    return FILTERS.every(function (f) {
      return f.on;
    });
  }
  function refreshAllAndEmpty() {
    $(".buttonAll .circle").toggleClass("on", allOn());
    var none = FILTERS.every(function (f) {
      return !f.on;
    });
    $(".none").css({ display: none ? "block" : "none" });
  }

  paintToggle($(".buttonAll"), true);
  FILTERS.forEach(function (f) {
    paintToggle($(f.btn), true);
  });

  $(".buttonAll").on("click", function () {
    var next = !allOn();
    paintToggle($(".buttonAll"), next);
    FILTERS.forEach(function (f) {
      setFilter(f, next);
    });
    refreshAllAndEmpty();
  });
  FILTERS.forEach(function (f) {
    $(f.btn).on("click", function () {
      setFilter(f, !f.on);
      refreshAllAndEmpty();
    });
  });

  // ── 카드 색 ──
  // 견본색 하나로 칠하기와 복사를 같이 한다
  // 2023: 1~4번 카드는 견본을 진한 색으로 따로 칠해 놓고, 복사는 바탕색 배열에서 꺼내 화면과 다른 값이 복사됐다
  var BASE = [
    "#f3958e", "#ffebe4", "#ba7765", "#7b6060", "#bba04f", "#d7ced1",
    "#334075", "#246d74", "#e4e0d5", "#f0f1eb", "#d3d4cc", "#353334",
    "#f57a6e", "#f88d97", "#d2393e", "#753d3c", "#c9e881", "#96b3de",
    "#ffc428", "#ac9041", "#814a7e", "#00b5d7", "#c4b396", "#4c4f47",
    "#dad9db", "#e3dac2", "#64676a", "#da997d", "#dacab1", "#f5e0b1",
    "#e7e3d8", "#a7b2b6", "#5b3532", "#44474c", "#a58f7a", "#99b6b2",
  ];
  // 앞 4장은 바탕을 원래 색으로, 견본을 한 단계 진하게 썼다
  var SWATCH_OVERRIDE = { 0: "#d85f56", 1: "#e6bcac", 2: "#984f3c", 3: "#3c2c2c" };
  // 바탕을 밝게 하면 흰 글자처럼 보이는 카드 3장은 회색 바탕
  var CARD_OVERRIDE = { 0: "#f3958e", 1: "#ffebe4", 2: "#ba7765", 3: "#7b6060", 8: "#b6b3ab", 9: "#cfcbc1", 30: "#cfcbc1" };

  // 외부 스크립트(밝게 만들기)
  function lightenColor(color, factor) {
    var num = parseInt(color.slice(1), 16);
    var r = Math.min(255, Math.max(0, (num >> 16) + factor));
    var g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + factor));
    var b = Math.min(255, Math.max(0, (num & 0xff) + factor));
    return "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  }

  var SWATCH = BASE.map(function (c, i) {
    return SWATCH_OVERRIDE[i] || c;
  });

  $cards.each(function (i) {
    var $card = $(this);
    var swatch = SWATCH[i];
    $card.parent("li").css({ backgroundColor: CARD_OVERRIDE[i] || lightenColor(BASE[i], 30) });
    $card.find(".color_box").css({ backgroundColor: swatch });
    $card.find(".button--bubble__container .effect-button").css({ backgroundColor: swatch });
    $card.find(".button--bubble__effect-container .circle").css({ backgroundColor: swatch });
    $card.children(".color_box").data("hex", swatch);
    // 모바일은 복사 대신 HEX를 카드에 바로 적는다(PC에서는 숨김)
    $card.append($("<p class=\"hex\">").text(swatch.toUpperCase()));
  });

  $(".color_box").addClass("on");

  // ── 복사 ──
  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    var textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }
  function showCopySuccessMessage() {
    var $msg = $("<div>")
      .text("색상이 복사되었습니다!")
      .css({
        position: "fixed",
        backgroundColor: "green",
        color: "white",
        padding: "40px",
        borderRadius: "5px",
        bottom: "25%",
        left: "15%",
      })
      .appendTo("body");
    setTimeout(function () {
      $msg.remove();
    }, 2000);
  }

  $(".white_con > .color_box").on("click", function () {
    // 모바일: 복사 기능을 쓰지 않는다. HEX가 카드에 적혀 있다
    if (Chroma.isMobile()) return;
    var $this = $(this);
    if ($this.hasClass("on")) {
      $this.removeClass("on");
      setTimeout(function () {
        $this.addClass("on");
      }, 800);
    }
    copyToClipboard($this.data("hex"));
    showCopySuccessMessage();
  });

  // 2023: "색상을 클릭해 색상코드를 복사하세요" 안내만 있고 클릭 코드가 없었다
  $("#con3 .color_wrap li").on("click", function () {
    if (Chroma.isMobile()) return;
    copyToClipboard($(this).children("p").eq(1).text().trim());
    showCopySuccessMessage();
  });

  // ── 스크롤 ──
  Chroma.initSmoothScroll();

  // ── 스크롤 도달 연출 ──
  // 2023: 스크롤 이벤트가 올 때마다 setTimeout과 카드 40장 fadeIn 예약을 새로 걸었다 → 섹션마다 한 번만
  $(".scroll_box ul li").fadeOut(10);

  var showCards = Chroma.once(function () {
    setTimeout(function () {
      $("#con1 .black").addClass("on");
      $("#con1 .buttonAll, #con1 .buttonF, #con1 .buttonS, #con1 .buttonT").addClass("onS");
      setTimeout(function () {
        $(".scroll_box ul li").each(function (i) {
          var $li = $(this);
          setTimeout(function () {
            $li.fadeIn();
          }, i * 50);
        });
      }, 300);
    }, 500);
  });
  var showBoard = Chroma.once(function () {
    $(".color_board").addClass("on");
    setTimeout(function () {
      $(".text_wrap").addClass("on");
    }, 1400);
  });
  var show2025 = Chroma.once(function () {
    setTimeout(function () {
      $("#con3 #inner .title").addClass("on");
      $(".color_wrap").addClass("on");
    }, 500);
    setTimeout(function () {
      $(".wee").addClass("on");
    }, 2400);
  });

  Chroma.onEnter("#con1", showCards);
  Chroma.onEnter("#con2", showBoard);
  Chroma.onEnter("#con3", show2025);
  Chroma.watchHeader({ "#visual": true, "#con1": false, "#con2": false, "#con3": false, "#footer": false });
});
