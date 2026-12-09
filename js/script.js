$(document).ready(function () {
  Chroma.initMenu();

  // ── con2 추천 색 보드 ──
  // 2023: 보드 번호와 팝업 열림 여부를 count 변수 하나로 같이 썼다 → 각각 따로 둔다
  var BOARD_SETS = [
    [["#F9A826", "Saffron Orange"], ["#FFCF7F", "French Fry"], ["#D9604B", "Pale Coral"]],
    [["#3B5998", "Royal Blue"], ["#F1C40F", "Sunny Yellow"], ["#2ECC71", "Mint Green"]],
    [["#F2D7D5", "Mystic Rose"], ["#E6B0AA", "Flamingo Pink"], ["#E9C46A", "Amber Glow"]],
    [["#F73859", "Rose Red"], ["#3FBCE9", "Clear Blue"], ["#FFCF3F", "Gold Diesel"]],
  ];
  var boardIndex = 0;
  var popOpen = false;

  function paintBoard(n) {
    $(".color_board").each(function (k) {
      var c = BOARD_SETS[n][k];
      $(this).css({ backgroundColor: c[0] });
      $(this).find("p").text(c[0]);
      $(this).find("h3").text(c[1]);
    });
  }
  function flipBoard(step, cls) {
    $(".color_board").addClass(cls);
    boardIndex = (boardIndex + step + BOARD_SETS.length) % BOARD_SETS.length;
    var n = boardIndex;
    setTimeout(function () {
      paintBoard(n);
    }, 600);
    setTimeout(function () {
      $(".color_board").removeClass("on onR");
    }, 700);
  }
  $("#con2 .up").on("click", function (e) {
    e.preventDefault();
    flipBoard(1, "on");
  });
  $("#con2 .down").on("click", function (e) {
    e.preventDefault();
    flipBoard(-1, "onR");
  });

  $(".pop_btn").on("click", function () {
    popOpen = !popOpen;
    $(this).toggleClass("on", popOpen);
    $(".pop").toggleClass("on", popOpen);
    $("#con2 .wrap").toggleClass("on", popOpen);
  });

  // 팝업 조합 hover: 실제 있는 rec1~rec4에만 연결
  $(".pop .color_rec").each(function () {
    var $rec = $(this);
    var $cols = $rec.children("div");
    $cols.on("mouseover", function () {
      $cols.removeClass("on").addClass("off");
      $(this).removeClass("off").addClass("on");
    });
    $rec.on("mouseleave", function () {
      $cols.removeClass("on off");
    });
  });

  // ── con1 연도별 팔레트 ──
  // 2023: $(".right p")가 푸터의 <ul class="right"> 안 p까지 잡아 출처 링크를 덮어썼다 → #con1 안으로 좁힌다
  var YEARS = ["2024", "2023", "2022", "2021"];
  var $yearTabs = $("#con1 .inner a");
  var $paletteTitle = $("#con1 .right > h2");
  var $paletteDesc = $("#con1 .right > p");

  // 2026: 연도 탭은 누르는 버튼이라 role과 눌림 상태를 붙인다. 모바일은 #con1의 data-year로 해당 연도 팔레트만 보여 준다
  $yearTabs.attr({ role: "button", "aria-pressed": "false" }).eq(0).attr("aria-pressed", "true");
  $yearTabs.each(function (j) {
    $(this).on("click", function (e) {
      e.preventDefault();
      $yearTabs.removeClass("on").attr("aria-pressed", "false");
      $(this).addClass("on").attr("aria-pressed", "true");
      $("#con1").attr("data-year", j);
      $yearTabs.css({ transform: "translateY(-" + 54 * j + "px)", transition: "0.5s" });
      $(".flex_palette").css({ transform: "translateX(-" + 1020 * j + "px)", transition: "0.5s" });

      var label = YEARS[j] + " COLOR TRENDS PALETTE";
      $paletteTitle.text(label);
      $paletteDesc.text([label, label, label].join(" "));
    });
  });

  // ── con4 브랜드 포스트 자동 넘김 ──
  var BG_CLASSES = ["background-change", "background-change2", "background-change3", "background-change4"];
  var postIndex = -1;
  var POST_STEP = 650; // 포스트 한 장 600px + 여백 50px

  function showPost(n) {
    // 2023: 지우는 목록에 background-change1(없는 클래스)이 들어 있어 첫 배경 클래스가 계속 남았다
    $("#backgroundImage").removeClass(BG_CLASSES.join(" ")).addClass(BG_CLASSES[n]);
    $(".text1").css({ left: "-100%", transition: "0.5s" });
    $(".text1").eq(n).css({ left: "0px", transition: "0.5s" });
  }
  function nextPost() {
    postIndex++;
    $(".post > div").css({ transform: "translateY(-" + POST_STEP * postIndex + "px)", transition: "1s" });
    if (postIndex === 4) {
      showPost(0);
      setTimeout(function () {
        $(".post > div").css({ transform: "translateY(0px)", transition: "0s" });
      }, 1000);
      postIndex = -1;
    } else {
      showPost(postIndex);
    }
  }
  setInterval(nextPost, 3000);

  // ── con3 드래그 · 블러 (index에는 #con3이 없어 아무 요소도 잡히지 않는 코드였다 → 삭제) ──

  // ── visual 첫 화면 ──
  setTimeout(function () {
    $("#visual .wrap").css({ display: "flex" });
  }, 1000);
  setTimeout(function () {
    $(".wrap .c2").addClass("on");
  }, 3300);
  setTimeout(function () {
    $("#visual .wrap").css({ transform: "translateX(-72%)", transition: "1.5s" });
  }, 4200);
  // 2023 원본의 첫 tick(.eq(-1))은 빈 span을 집었으므로 실제 첫 글자는 한 간격 뒤에 올라왔다. 그 타이밍을 유지한다
  setTimeout(function () {
    Chroma.revealLetters(".visual_text h2", 200, "0.4s");
  }, 4400);

  // ── 스크롤 + 헤더 색 (섹션 배경이 밝음/어두움으로 번갈아 나온다) ──
  Chroma.initSmoothScroll();
  Chroma.watchHeader({ "#visual": true, "#con1": false, "#con2": true, "#con4": false, "#footer": true });

  // ── MORE 버튼 채움 색 ──
  // 2023: 36색 배열인데 30에서 0으로 돌려 31~35번 색이 나오지 않았다 → 배열 길이로 순환
  var MORE_COLORS = [
    "#f3958e", "#ffebe4", "#ba7765", "#7b6060", "#bba04f", "#d7ced1",
    "#334075", "#246d74", "#e4e0d5", "#f0f1eb", "#d3d4cc", "#353334",
    "#f57a6e", "#f88d97", "#d2393e", "#753d3c", "#c9e881", "#96b3de",
    "#ffc428", "#ac9041", "#814a7e", "#00b5d7", "#c4b396", "#4c4f47",
    "#dad9db", "#e3dac2", "#64676a", "#da997d", "#dacab1", "#f5e0b1",
    "#e7e3d8", "#a7b2b6", "#5b3532", "#44474c", "#a58f7a", "#99b6b2",
  ];
  var moreColorIndex = 0;
  $("#con1 .col_pop")
    .on("mouseenter", function () {
      moreColorIndex = (moreColorIndex + 1) % MORE_COLORS.length;
      $(this).css({ border: "1px solid white", transition: "0.5s" });
      $(this).find(".fill").css({ background: MORE_COLORS[moreColorIndex] });
    })
    .on("mouseleave", function () {
      $(this).css({ border: "1px solid black", transition: "0.5s" });
    });
});
