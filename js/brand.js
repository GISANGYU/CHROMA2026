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
  // 색 칩에 HEX를 적어 둔다(모바일에서만 보임). 색이 없는 빈 칸은 숨긴다
  function hexOf(rgb) {
    var m = String(rgb).match(/\d+(\.\d+)?/g);
    if (!m || (m.length > 3 && +m[3] === 0)) return "";
    return "#" + m.slice(0, 3).map(function (x) { return ("0" + (+x).toString(16)).slice(-2); }).join("").toUpperCase();
  }
  $(".colorbox li").each(function () {
    var hex = hexOf(getComputedStyle(this).backgroundColor);
    if (hex) $(this).attr("data-hex", hex).append($("<span class=\"hex\">").text(hex));
    else $(this).addClass("empty");
  });

  ["#con1", "#con2", "#con3", "#con4"].forEach(function (id) {
    Chroma.onEnter(id, showBrand(id));
  });

  Chroma.initSmoothScroll();
});
