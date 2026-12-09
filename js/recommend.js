$(function () {
  Chroma.initMenu();

  //visual
  // 글자 올라오는 움직임 delay up
  // 2023: i = -1에서 시작해 첫 호출이 .eq(-1), 즉 마지막 글자를 먼저 올렸고 interval도 멈추지 않았다
  setTimeout(function () {
    Chroma.revealLetters("#visual .inner h2", 100, "0.5s");
  }, 1500);

  //드래그 이벤트
  $("#visual .moveBox").draggable({
    containment: "#visual .inner",
    snap: "#visual .inner",
  });
  $("#visual .inner")
    .stop()
    .animate(
      {
        width: "120%",
        height: "120%",
      },
      1500,
      function () {
        $("#visual .inner .txt").find("p").stop().animate({});
      }
    );

  // 블러 해제
  $("#visual .bgBlur").click(function () {
    $(this).addClass("on");
    Chroma.headerColor(false);
    $("#visual .txt").addClass("on");
    $("#visual .inner").stop().animate(
      {
        width: "120%",
        height: "120%",
      },
      0
    );
    $("#visual .logo").css({
      display: "none",
    });
  });

  // 클릭시 색상 표시
  $("#visual .moveBox > div > div")
    .children(".image")
    .click(function () {
      $("#visual .moveBox > div").children("div").removeClass("on");
      $(this).parent().addClass("on");

      $("#visual .moveBox div").children(".image").removeClass("on");
      $(this).addClass("on");
    });

  //con1 글자 움직임
  function con1() {
    $("#con1 .inner .left").addClass("on");
    for (let i = 0; i < 20; i++) {
      setTimeout(function () {
        $("#con1 .inner .left h3").find("span").eq(i).addClass("on");
      }, i * 50);
    }
  }

  // con1 example 버튼
  $("#con1 .example span").click(function () {
    $(this).siblings("span").removeClass("on");
    $(this).addClass("on");

    $("#con1 .sample_box div").stop().animate(
      {
        left: "150%",
      },
      0
    );
    for (let i = 0; i < 3; i++) {
      setTimeout(function () {
        $("#con1 .sample_box div").eq(i).stop().animate(
          {
            left: "0%",
          },
          1000
        );
      }, i * 100);
    }
  });

  // 무드 버튼: span이라 키보드로 닿지 않았다 → 버튼 역할과 키 입력을 붙인다
  $("#con1 .example span").attr({ role: "button", tabindex: 0 }).on("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      $(this).trigger("click");
    }
  });

  // input 클릭
  $("#con1 .search_color input").click(function () {
    $(this).val("");
    $(this).css({
      color: "#000",
    });
  });
  $("#con1 .search_color input").change(function () {
    $("#con1 .right ul li input").val("1");
    $("#con1 .right ul li input").css({
      color: "#000",
    });
  });

  // check_color 버튼 클릭
  $("#con1 .check_color").click(function () {
    $("#con1 .example span").removeClass("on");
    $("#con1 .sample_box div").stop().animate(
      {
        left: "150%",
      },
      0
    );
    for (let i = 0; i < 3; i++) {
      setTimeout(function () {
        $("#con1 .sample_box div").eq(i).stop().animate(
          {
            left: "0%",
          },
          1000
        );
      }, i * 100);
    }

    // user 입력으로 색상변경
    // 2026: 예시 버튼은 #을 뺀 값(EF4630)을 넣어서, 그대로 CHECK를 누르면 CSS가 색으로 읽지 못했다 → #을 붙여 맞춘다
    function toHex(v) {
      v = $.trim(v || "");
      if (/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(v)) v = "#" + v;
      return v;
    }
    let inputValue1 = toHex($("#con1 .sc_box1").children("input").val());
    let inputValue2 = toHex($("#con1 .sc_box2").children("input").val());
    let inputValue3 = toHex($("#con1 .sc_box3").children("input").val());

    $("#con1 .sample_box div").eq(0).css({
      backgroundColor: inputValue1,
    });
    $("#con1 .sample_box div").eq(1).css({
      backgroundColor: inputValue2,
    });
    $("#con1 .sample_box div").eq(2).css({
      backgroundColor: inputValue3,
    });
  });

  //색상 변경
  $("#con1 .example span").each(function (idx, i) {
    $(i).click(function () {
      // console.log(idx);
      switch (idx) {
        case 0:
          $("#con1 .search_color li").eq(0).children("input").val("EF4630");
          $("#con1 .sample_box div").eq(0).css({
            backgroundColor: "#EF4630",
          });
          $("#con1 .search_color li").eq(1).children("input").val("56A4BF");
          $("#con1 .sample_box div").eq(1).css({
            backgroundColor: "#56A4BF",
          });
          $("#con1 .search_color li").eq(2).children("input").val("FFC431");
          $("#con1 .sample_box div").eq(2).css({
            backgroundColor: "#FFC431",
          });
          break;

        case 1:
          $("#con1 .search_color li").eq(0).children("input").val("FFEA55");
          $("#con1 .sample_box div").eq(0).css({
            backgroundColor: "#FFEA55",
          });
          $("#con1 .search_color li").eq(1).children("input").val("FF8710");
          $("#con1 .sample_box div").eq(1).css({
            backgroundColor: "#FF8710",
          });
          $("#con1 .search_color li").eq(2).children("input").val("49CE17");
          $("#con1 .sample_box div").eq(2).css({
            backgroundColor: "#49CE17",
          });
          break;

        case 2:
          $("#con1 .search_color li").eq(0).children("input").val("83D0E5");
          $("#con1 .sample_box div").eq(0).css({
            backgroundColor: "#83D0E5",
          });
          $("#con1 .search_color li").eq(1).children("input").val("3289D8");
          $("#con1 .sample_box div").eq(1).css({
            backgroundColor: "#3289D8",
          });
          $("#con1 .search_color li").eq(2).children("input").val("0D1FA3");
          $("#con1 .sample_box div").eq(2).css({
            backgroundColor: "#0D1FA3",
          });
          break;

        case 3:
          $("#con1 .search_color li").eq(0).children("input").val("731A0D");
          $("#con1 .sample_box div").eq(0).css({
            backgroundColor: "#731A0D",
          });
          $("#con1 .search_color li").eq(1).children("input").val("E2A73D");
          $("#con1 .sample_box div").eq(1).css({
            backgroundColor: "#E2A73D",
          });
          $("#con1 .search_color li").eq(2).children("input").val("2D632A");
          $("#con1 .sample_box div").eq(2).css({
            backgroundColor: "#2D632A",
          });
          break;

        case 4:
          $("#con1 .search_color li").eq(0).children("input").val("EA6363");
          $("#con1 .sample_box div").eq(0).css({
            backgroundColor: "#EA6363",
          });
          $("#con1 .search_color li").eq(1).children("input").val("641B68");
          $("#con1 .sample_box div").eq(1).css({
            backgroundColor: "#641B68",
          });
          $("#con1 .search_color li").eq(2).children("input").val("8449E2");
          $("#con1 .sample_box div").eq(2).css({
            backgroundColor: "#8449E2",
          });
          break;
      }
    });
  });

  $("#con2 .color_slide")
    .children("p")
    .click(function () {
      $(this).parent("div").parent("li").toggleClass("on");
    });

  Chroma.initSmoothScroll();

  // 스크롤 도달 연출
  // 2023: 스크롤 이벤트마다 setTimeout을 새로 걸었고, 정의되지 않은 colorP()를 불러 스크롤할 때마다 ReferenceError가 났다
  //       → 섹션마다 한 번만 실행, colorP 호출 삭제
  var showTitle = Chroma.once(function () {
    setTimeout(con1, 500);
  });
  var showMaker = Chroma.once(function () {
    setTimeout(function () {
      $("#con1 .right .sample_box").addClass("go");
    }, 100);
    setTimeout(function () {
      $(".button_wrap").addClass("on");
    }, 1000);
  });
  var showSites = Chroma.once(function () {
    $("#con2 .right li").each(function (i) {
      var $li = $(this);
      setTimeout(function () {
        $li.addClass("on");
      }, i * 200);
    });
  });
  var showLast = Chroma.once(function () {
    setTimeout(function () {
      $("#con3 ul li").removeClass("up down");
    }, 500);
    setTimeout(function () {
      $("#con3 .txt").each(function (i) {
        var $t = $(this);
        setTimeout(function () {
          $t.addClass("on");
        }, i * 100);
      });
    }, 1200);
  });

  Chroma.onEnter("#con1", function () { showTitle(); showMaker(); });
  Chroma.onEnter("#con2", showSites);
  Chroma.onEnter("#con3", showLast);
  Chroma.watchHeader({ "#visual": true, "#con1": false, "#con2": true, "#con3": false, "#footer": false });
});
