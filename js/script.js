$(".family_list").hide();
$(".family_btn").click(function(){
    $(".family_list").slideToggle();  
})

$(".sub").hide();
$(".menu>li").mouseover(function(){
    $(this).children(".sub").stop().slideDown(200);
})
$(".menu>li").mouseout(function(){
    $(this).children(".sub").stop().slideUp(300);
})

$(".m_nav_wrap").hide();

$(".m_btn").click(function(){
    $(".m_nav_wrap").fadeIn();
    $(".m_nav").addClass("m_nav_active") //.m_nav_active{left: 0;}
})
$(".m_sub,.back").hide();
$(".m_close").click(function(){
    $(".m_nav_wrap").fadeOut();
    $(".m_nav").removeClass("m_nav_active")
    $(".m_sub,.back").hide();
})

$(".m_menu>li").click(function(){
    $(this).children(".m_sub").show();
    $(".back").show();
})

$(".back").click(function(){
    $(".m_sub,.back").hide();

})

$(".slide1~ .slide").hide();
setInterval(slide,500);
let i=0 //eq의 번지수로 사용
function slide(){
    i=i==6?0:i+1
    $(".slide").eq(i).show()
    $(".slide").eq(i).siblings().hide()

}
  AOS.init();

  let lastTop=0; // 직전의 스크롤탑값이 저장될 공간

  $(window).scroll(function(){
    let scrTop=$(window).scrollTop(); // 스크롤이 움직였을때마다 scrollTop값이 scrTop에 저장됨
    if(lastTop<scrTop){
        $(".header").css({marginTop:'-100px'}); //--->header의 css에 transition효과 0.5s적용
    }else{
        $(".header").css({marginTop:'0px'});
    }
    lastTop=scrTop;// if가 끝나고 현재의 scrTop 값은 lastTop에 저장됨.

    /*main title 효과 */
    //크기 조절
    let scale=1 + scrTop / 700; //300은 변경 가능, 값이 커질수록 배율이 작아짐
    //투명도 조절
    let opacity=1 - scrTop / 400;
    if (opacity < 0) opacity = 0 ; // if(opacity < 0){opacity = 0}
    //이동 조절
    let move= scrTop * 0.9 //0.6은 변경 가능, 값이 커질수록 이동거리가 커짐

    $(".top_title").css({
        transform:'translate(-' + move + 'px,0) scale(' + scale+ ')',
        opacity:opacity

    })
       $(".bt_title").css({
        transform:'translate(' + move + 'px,0) scale(' + scale+ ')',
        opacity:opacity

    })



  }) // end window scroll

  let vh=$(".main").height();
  $(".scrbtn").click(function(){
    $("html").animate({scrollTop: vh + 100},1000);
  })










