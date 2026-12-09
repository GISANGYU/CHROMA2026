$(function () {
  Chroma.initMenu();

  // ── visual ──
  // 2023: i = -1에서 시작해 첫 호출이 마지막 글자(.eq(-1))를 집었고, interval을 멈추지 않았다
  setTimeout(function () {
    Chroma.revealLetters("#visual .inner h2", 100, "0.5s");
  }, 300);

  setTimeout(function () {
    $("#visual .blur").addClass("on");
  }, 1500);

  // ── 섹션 도달 연출 ──
  // 2023: 스크롤 이벤트가 올 때마다 setInterval(con1up, 100)을 새로 만들고 지우지 않았다.
  //       한 번 끝까지 내렸다 올라오면 interval 수백 개가 0.1초마다 계속 돌았다
  //       → 섹션마다 한 번만, 색 칩을 다 올리면 interval을 멈춘다
  function showBrand(id) {
    return Chroma.once(function () {
      $(id + " .left, " + id + " .right").addClass("on");
      var $chips = $(id + " .colorbox li");
      var j = 0;
      setTimeout(function () {
        var timer = setInterval(function () {
          if (j >= $chips.length) {
            clearInterval(timer);
            return;
          }
          $chips.eq(j).css({ transform: "translateY(0%)", transition: "0.5s", opacity: "100%" });
          j++;
        }, 100);
      }, 500);
    });
  }
  var shows = [showBrand("#con1"), showBrand("#con2"), showBrand("#con3"), showBrand("#con4")];

  var pos = Chroma.sectionMarks(["#visual", "#con1", "#con2", "#con3", "#con4"], 200);
  $(window).on("scroll", function () {
    var scroll = $(this).scrollTop();
    for (var k = 0; k < shows.length; k++) {
      if (scroll >= pos[k] && scroll < pos[k + 1]) {
        shows[k]();
        break;
      }
    }
  });

  Chroma.initSectionWheel();
});
