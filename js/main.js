jQuery(document).ready(function($){
	//cache some jQuery objects
	var modalTrigger = $('.cd-modal-trigger'),
		transitionLayer = $('.cd-transition-layer'),
		transitionBackground = transitionLayer.children(),
		modalWindow = $('.cd-modal');

	var frameProportion = 1.78, //png frame aspect ratio
		frames = 25, //number of png frames
		resize = false;

	//set transitionBackground dimentions
	setLayerDimensions();
	$(window).on('resize', function(){
		if( !resize ) {
			resize = true;
			(!window.requestAnimationFrame) ? setTimeout(setLayerDimensions, 300) : window.requestAnimationFrame(setLayerDimensions);
		}
	});
	setTimeout(function() {
		modalTrigger.click();
	  }, 10); // 3000 밀리초 (3초)
	//open modal window
	modalTrigger.on('click', function(event){	
		event.preventDefault();
		transitionLayer.addClass('visible opening');
		var delay = ( $('.no-cssanimations').length > 0 ) ? 0 :600;
		setTimeout(function(){
			modalWindow.addClass('visible');
		}, delay);
	// 2023: overflowY:"none"은 없는 값이라 무시돼 body가 hidden으로 남았고, 섹션 휠 이동만 되는 상태였다.
	// 2026: 기본 스크롤로 바꾸면서 스크롤을 다시 연다.
	$(".cd-modal").css({position:"absolute"})
	$(".cd-main-content").css({display:"none"})
	$("body").css({height:"auto",overflowY:"auto"})
	});

	//close modal window
	

	function setLayerDimensions() {
		var windowWidth = $(window).width(),
			windowHeight = $(window).height(),
			layerHeight, layerWidth;

		if( windowWidth/windowHeight > frameProportion ) {
			layerWidth = windowWidth;
			layerHeight = layerWidth/frameProportion;
		} else {
			layerHeight = windowHeight*1.2;
			layerWidth = layerHeight*frameProportion;
		}

		transitionBackground.css({
			'width': layerWidth*frames+'px',
			'height': layerHeight+'px',
		});

		resize = false;
	}
});