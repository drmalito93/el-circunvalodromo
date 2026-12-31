import * as T from 'three'
import {DecalGeometry} from 'three/addons/geometries/DecalGeometry.js'
import {group,mesh,block,tube,canvasMap} from '../dacia1300/cabParts.js'
import {common,cloth,column,furnish} from './interior.js'
import {finishes,weave,pad,beam,hood,knob} from './upholstery.js'

// Cabin and clocks of the Renault Duster built in Envigado from 2012, after a
// photo of one of the first and another of its Dacia twin: charcoal dash with a pale
// band, a black stack with two round vents on top, grey seats. The shell,
// its pillars and its roof lining come from tools/carros/duster.py. Metres in
// the car's own frame, nose at -Z.
const drawn=(w,h,draw)=>typeof document==='undefined'?null:canvasMap(w,h,draw)
// "Servicio Especial", drawn from the outlines of Courgette by Sorkin Type (SIL
// OFL 1.1), so that every device shows the same letters.
const script={wide:7270,tall:1097,path:'M100 633 96 671Q96 730 135 751Q149 759 168 759Q187 759 202 752Q217 746 227 735Q248 713 248 684Q248 655 236 632Q224 608 207 585L167 537Q120 480 104 434Q88 387 88 348Q88 309 97 274Q107 239 124 208Q141 176 165 150Q189 124 218 104Q279 63 339 63Q399 63 433 80Q467 97 487 122Q525 170 525 238Q525 301 490 356Q457 407 417 421Q408 425 392 425Q377 425 366 421Q356 416 348 408Q331 391 331 371Q331 357 339 353Q376 333 404 295Q434 253 435 212Q437 171 415 151Q394 131 359 131Q324 131 295 147Q267 163 247 190Q203 248 203 326Q203 378 239 437Q254 461 272 486Q290 510 305 535Q341 594 341 641Q341 688 324 720Q307 752 279 776Q219 828 143 828Q70 828 31 785Q0 750 0 710Q0 666 25 636Q44 613 62 608Q100 598 100 633ZM491 652Q493 610 505 571Q518 532 538 496Q559 459 586 427Q614 395 646 370Q716 318 787 318Q871 318 898 387Q908 410 908 442Q907 474 896 501Q884 528 863 551Q842 573 814 590Q785 608 751 620Q682 645 603 646Q601 652 601 666Q600 680 604 697Q607 713 615 727Q633 756 666 756Q723 756 776 723Q795 711 807 699Q819 688 828 688Q837 688 844 698Q850 708 850 722Q850 748 835 767Q774 828 652 828Q581 828 537 785Q488 736 491 652ZM776 383Q725 383 678 453Q638 514 613 597Q695 588 755 532Q810 479 810 431Q810 383 776 383ZM949 740Q1049 495 1049 411Q1047 388 1033 378L1023 371Q1019 368 1018 359Q1018 351 1024 343Q1031 335 1041 329Q1062 318 1084 318Q1106 318 1119 323Q1131 328 1140 336Q1159 354 1159 373Q1159 393 1155 413Q1150 433 1144 452Q1137 471 1131 489Q1125 506 1123 514Q1119 531 1120 536Q1131 525 1134 516L1153 479Q1216 365 1277 328Q1294 318 1319 318Q1344 318 1359 335Q1374 353 1375 374Q1375 395 1372 408Q1368 422 1361 435Q1345 462 1322 462Q1315 462 1310 458L1299 448Q1283 434 1268 434Q1253 434 1232 454Q1211 473 1188 504Q1111 606 1062 732L1041 789Q1032 810 1026 819Q1020 828 1007 828Q995 828 982 823Q970 819 960 812Q950 804 944 795Q938 786 938 780Q938 773 941 763Q944 754 949 740ZM1368 776Q1360 760 1360 738Q1360 716 1367 689Q1374 663 1385 635Q1396 607 1409 578L1434 521Q1482 410 1469 390Q1463 380 1447 371Q1441 368 1441 359Q1441 351 1448 343Q1456 335 1467 329Q1491 318 1515 318Q1539 318 1551 323Q1563 328 1572 336Q1587 352 1587 375Q1587 398 1579 427Q1570 456 1557 487Q1543 519 1528 552L1499 616Q1468 687 1468 710Q1468 755 1500 755Q1582 755 1653 658Q1694 602 1712 536Q1721 505 1721 479Q1721 454 1719 437Q1717 419 1713 406Q1707 383 1692 366Q1682 353 1701 336Q1723 318 1762 318Q1787 318 1805 341Q1829 368 1829 419Q1829 470 1813 519Q1798 568 1772 614Q1746 659 1710 698Q1674 737 1632 766Q1543 828 1455 828Q1391 828 1368 776ZM2035 208Q2014 184 2014 159Q2014 134 2022 121Q2030 109 2042 101Q2066 86 2087 86Q2107 86 2119 89Q2130 92 2140 99Q2164 115 2164 138Q2164 161 2157 177Q2151 192 2140 203Q2129 215 2116 222Q2102 229 2087 231Q2072 232 2058 226Q2045 220 2035 208ZM2040 732Q2053 732 2053 749Q2053 771 2033 794Q2003 828 1954 828Q1897 828 1876 782Q1869 766 1869 743Q1869 720 1877 692Q1885 664 1897 633Q1909 602 1923 570L1949 509Q1977 440 1977 418Q1977 396 1972 389Q1968 382 1962 378L1953 371Q1948 368 1948 359Q1948 351 1954 343Q1961 335 1972 329Q1994 318 2023 318Q2095 318 2095 355Q2095 399 2072 456Q2049 512 2033 547L2003 614Q1971 688 1971 721Q1971 743 1993 743Q2014 743 2024 737Q2035 732 2040 732ZM2161 655Q2162 612 2174 570Q2187 528 2207 490Q2228 453 2257 421Q2285 389 2319 366Q2389 318 2467 318Q2547 318 2576 382Q2586 405 2585 434Q2584 463 2576 487Q2567 511 2554 530Q2524 573 2494 573Q2460 573 2444 555Q2430 539 2435 517Q2437 511 2444 506Q2451 500 2462 489Q2494 456 2496 412Q2497 381 2458 381Q2417 381 2373 427Q2307 494 2280 599Q2257 689 2289 731Q2308 756 2341 756Q2396 756 2447 717Q2463 705 2473 692Q2482 679 2491 679Q2499 679 2505 687Q2510 695 2510 708Q2510 737 2484 765Q2418 828 2325 828Q2245 828 2202 783Q2159 738 2161 655ZM2787 208Q2766 184 2766 159Q2766 134 2774 121Q2782 109 2794 101Q2817 86 2838 86Q2859 86 2870 89Q2882 92 2892 99Q2916 115 2916 138Q2916 161 2909 177Q2902 192 2892 203Q2881 215 2867 222Q2854 229 2838 231Q2823 232 2810 226Q2796 220 2787 208ZM2792 732Q2804 732 2804 749Q2804 771 2784 794Q2755 828 2706 828Q2649 828 2628 782Q2620 766 2620 743Q2620 720 2628 692Q2636 664 2648 633Q2660 602 2674 570L2700 509Q2729 440 2729 418Q2729 396 2724 389Q2719 382 2714 378L2704 371Q2699 368 2699 359Q2699 351 2706 343Q2712 335 2723 329Q2745 318 2774 318Q2846 318 2846 355Q2846 399 2823 456Q2800 512 2784 547L2755 614Q2723 688 2723 721Q2723 743 2744 743Q2765 743 2776 737Q2787 732 2792 732ZM3061 373Q3132 318 3209 318Q3310 318 3345 406Q3371 470 3348 561Q3328 645 3273 714Q3219 784 3145 813Q3108 828 3072 828Q3036 828 3008 819Q2980 810 2959 790Q2939 771 2927 740Q2916 710 2915 669Q2915 628 2925 586Q2936 544 2955 505Q2974 466 3001 432Q3028 398 3061 373ZM3221 588Q3251 509 3250 448Q3250 395 3228 380Q3219 374 3203 374Q3188 374 3167 388Q3146 403 3126 427Q3105 452 3086 484Q3067 517 3053 553Q3038 589 3030 627Q3021 666 3021 699Q3022 733 3032 753Q3042 772 3064 772Q3087 772 3109 757Q3130 741 3151 716Q3171 690 3189 657Q3208 624 3221 588ZM4209 172Q4209 131 4161 131Q4067 131 3991 218Q3946 269 3928 328Q3919 356 3919 378Q3919 400 3925 413Q3930 426 3938 435Q3954 452 3976 448Q4000 438 4018 438Q4037 438 4048 443Q4059 448 4065 455Q4080 468 4080 481Q4080 506 4063 507Q4038 509 4010 521Q3982 533 3954 552Q3925 570 3903 594Q3853 647 3853 702Q3853 728 3865 741Q3886 764 3914 764Q3942 764 3969 753Q3997 742 4019 726Q4052 702 4083 665Q4099 646 4110 646Q4122 646 4128 660Q4134 674 4134 690Q4134 722 4122 738Q4110 753 4092 768Q4073 784 4048 797Q3987 828 3917 828Q3799 828 3756 751Q3740 722 3740 692Q3740 662 3749 636Q3758 610 3772 588Q3787 565 3804 548Q3822 530 3839 517Q3873 490 3895 487Q3839 465 3820 401Q3814 381 3814 352Q3814 322 3826 287Q3837 251 3857 219Q3878 187 3906 158Q3935 130 3969 109Q4042 64 4124 64Q4209 64 4251 106Q4285 141 4285 194Q4285 254 4234 316Q4204 354 4179 367Q4154 380 4140 381Q4126 382 4115 378Q4103 373 4094 365Q4074 347 4074 333Q4074 314 4086 305L4130 273Q4209 215 4209 172ZM4222 737Q4222 722 4228 709Q4235 696 4245 688Q4265 668 4288 668Q4307 668 4307 688Q4307 739 4341 759Q4353 767 4366 767Q4379 767 4389 764Q4398 761 4406 754Q4423 740 4423 721Q4423 701 4415 685Q4406 668 4393 650L4365 611Q4306 533 4306 467Q4306 413 4353 368Q4405 318 4488 318Q4560 318 4601 354Q4634 382 4634 419Q4634 458 4604 481Q4578 501 4552 496Q4540 494 4534 484Q4527 475 4531 462Q4535 450 4535 437Q4535 424 4530 413Q4525 401 4517 394Q4500 377 4481 377Q4462 377 4450 382Q4438 386 4429 394Q4410 411 4410 437Q4410 462 4418 481Q4427 500 4440 518Q4453 537 4468 556Q4483 575 4496 596Q4527 645 4527 682Q4527 720 4511 745Q4496 770 4471 788Q4417 828 4352 828Q4289 828 4252 797Q4222 772 4222 737ZM4756 777Q4755 784 4735 854Q4714 924 4701 965Q4670 1057 4650 1079Q4634 1097 4611 1097Q4583 1097 4568 1069Q4564 1062 4564 1052Q4564 1042 4579 1011Q4617 930 4682 693Q4708 600 4716 566L4731 505Q4747 444 4749 423Q4752 401 4747 392Q4741 383 4734 378Q4728 374 4722 370Q4716 367 4717 358Q4718 349 4725 341Q4732 333 4743 328Q4765 318 4787 318Q4809 318 4822 323Q4834 329 4843 338Q4860 357 4858 375Q4854 413 4848 439Q4933 318 5025 318Q5108 318 5137 404Q5146 435 5146 478Q5146 521 5133 565Q5120 609 5098 648Q5075 687 5045 720Q5016 753 4982 777Q4912 828 4850 828Q4787 828 4756 777ZM5008 603Q5039 530 5039 465Q5039 430 5030 411Q5021 391 5001 391Q4982 391 4961 406Q4940 421 4917 446Q4894 470 4872 502Q4849 534 4831 569Q4813 603 4802 637Q4792 671 4792 700Q4792 728 4804 746Q4816 765 4840 765Q4864 765 4887 752Q4911 739 4933 717Q4956 695 4975 665Q4994 636 5008 603ZM5224 652Q5226 610 5238 571Q5250 532 5271 496Q5292 459 5319 427Q5347 395 5379 370Q5449 318 5520 318Q5604 318 5631 387Q5641 410 5641 442Q5640 474 5628 501Q5617 528 5596 551Q5575 573 5547 590Q5518 608 5484 620Q5415 645 5336 646Q5334 652 5333 666Q5333 680 5336 697Q5340 713 5348 727Q5366 756 5399 756Q5456 756 5509 723Q5528 711 5540 699Q5552 688 5561 688Q5570 688 5576 698Q5583 708 5583 722Q5583 748 5568 767Q5507 828 5385 828Q5313 828 5270 785Q5221 736 5224 652ZM5509 383Q5458 383 5411 453Q5371 514 5346 597Q5428 588 5488 532Q5543 479 5543 431Q5543 383 5509 383ZM5689 655Q5690 612 5702 570Q5715 528 5736 490Q5756 453 5785 421Q5813 389 5847 366Q5917 318 5995 318Q6075 318 6104 382Q6114 405 6114 434Q6113 463 6104 487Q6095 511 6082 530Q6052 573 6022 573Q5988 573 5972 555Q5958 539 5963 517Q5965 511 5972 506Q5979 500 5991 489Q6022 456 6024 412Q6025 381 5987 381Q5946 381 5901 427Q5835 494 5809 599Q5785 689 5817 731Q5836 756 5869 756Q5924 756 5976 717Q5991 705 6001 692Q6011 679 6019 679Q6027 679 6033 687Q6039 695 6039 708Q6039 737 6013 765Q5946 828 5853 828Q5773 828 5730 783Q5687 738 5689 655ZM6315 208Q6294 184 6294 159Q6294 134 6302 121Q6310 109 6322 101Q6346 86 6366 86Q6387 86 6399 89Q6410 92 6420 99Q6444 115 6444 138Q6444 161 6437 177Q6431 192 6420 203Q6409 215 6396 222Q6382 229 6367 231Q6352 232 6338 226Q6325 220 6315 208ZM6320 732Q6333 732 6333 749Q6333 771 6312 794Q6283 828 6234 828Q6177 828 6156 782Q6148 766 6148 743Q6148 720 6156 692Q6165 664 6177 633Q6188 602 6203 570L6229 509Q6257 440 6257 418Q6257 396 6252 389Q6248 382 6242 378L6232 371Q6228 368 6228 359Q6228 351 6234 343Q6241 335 6251 329Q6273 318 6303 318Q6375 318 6375 355Q6375 399 6352 456Q6329 512 6312 547L6283 614Q6251 688 6251 721Q6251 743 6272 743Q6293 743 6304 737Q6315 732 6320 732ZM6819 693Q6819 738 6851 738Q6873 738 6887 731Q6902 725 6907 725Q6917 725 6917 735Q6917 777 6873 808Q6827 839 6778 823Q6747 812 6731 775Q6724 756 6724 740Q6724 715 6729 687Q6684 779 6616 814Q6589 828 6559 828Q6529 828 6507 816Q6484 803 6469 781Q6437 735 6440 666Q6443 579 6491 496Q6536 417 6604 368Q6671 318 6730 318Q6790 318 6826 372Q6859 318 6885 318Q6913 318 6927 328Q6954 348 6946 362Q6824 613 6820 675Q6819 684 6819 693ZM6548 695Q6548 754 6586 754Q6615 754 6657 705Q6718 633 6766 512Q6781 474 6791 436Q6789 402 6763 387Q6754 381 6737 381Q6720 381 6697 394Q6673 407 6652 429Q6630 451 6611 481Q6592 511 6578 546Q6548 621 6548 695ZM7023 555 7064 434Q7151 180 7165 41Q7169 0 7205 0Q7228 0 7242 11Q7271 32 7270 59Q7269 85 7260 123Q7252 161 7239 205Q7226 250 7208 300L7141 498Q7083 667 7083 716Q7083 743 7104 743Q7125 743 7142 734Q7159 725 7164 725Q7174 725 7174 735Q7174 779 7129 808Q7100 828 7075 828Q7050 828 7035 822Q7020 816 7008 804Q6996 791 6988 771Q6980 751 6980 725Q6980 699 6992 655Q7004 611 7023 555Z'}
const wheel=[-.3755,1.0485,-.458]

/** Rev counter and road speed in bright rings, with the trip computer and the warning lamps between them. */
export function dusterDials({width,height,top,dials:[rev,speed]},redline){
  const px=1536/width
  return drawn(1536,Math.round(height*px),(c,w,h)=>{
    const ink='#eef0f1',angle=t=>(-.75+1.5*t)*Math.PI
    c.fillStyle='#17181a';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const dial=([x,y,radius],count,small,label,unit,hot,size)=>{
      const R=radius*px
      c.save();c.translate(w/2+x*px,h/2-y*px)
      c.fillStyle='#0a0b0c';c.beginPath();c.arc(0,0,R*1.04,0,7);c.fill()
      if(hot<1){c.strokeStyle='#d8301c';c.lineWidth=R*.06;c.beginPath();c.arc(0,0,R*.93,angle(hot)-Math.PI/2,angle(1)-Math.PI/2);c.stroke()}
      for(let i=0;i<=count*small;i++){
        const big=i%small===0,wide=R*(big?.036:.016)
        c.save();c.rotate(angle(i/count/small));c.fillStyle=ink;c.fillRect(-wide/2,-R*.97,wide,R*(big?.14:.08));c.restore()
        if(!big)continue
        const a=angle(i/count/small)
        c.fillStyle=ink;c.font=`bold ${R*size}px Arial, sans-serif`
        c.fillText(label(i/small),Math.sin(a)*R*.68,-Math.cos(a)*R*.68)
      }
      c.fillStyle='#b4b8bb';c.font=`${R*.12}px Arial, sans-serif`;c.fillText(unit,0,-R*.32)
      c.restore()
    }
    dial(rev,8,4,i=>i,'x1000 rpm',redline/8000,.2)
    dial(speed,top/20,4,i=>i*20,'km/h',1,.135)
    c.fillStyle='#070808';c.fillRect(w/2-.030*px,h*.20,.060*px,h*.27)
    c.fillStyle='#ffb35a'
    c.font=`bold ${h*.105}px Arial, sans-serif`;c.fillText('64 210',w/2,h*.295)
    c.font=`${h*.085}px Arial, sans-serif`;c.fillText('318.4 km',w/2,h*.405)
    // Fuel, as a row of blocks, over the lamps.
    for(let i=0;i<8;i++){c.globalAlpha=i<5?1:.18;c.fillRect(w/2+(-.0235+i*.006)*px,h*.525,.0045*px,h*.045)}
    c.globalAlpha=1
    ;['#7d1c14','#7a4a10','#1b5a2c','#1c3f77','#7d1c14','#7a4a10'].forEach((tone,i)=>{c.fillStyle=tone;c.fillRect(w/2+(-.0225+(i%3)*.017)*px,h*(.64+.13*Math.floor(i/3)),.011*px,h*.065)})
  })
}

const radioFace=()=>drawn(1024,330,(c,w,h)=>{
  c.fillStyle='#0c0d0e';c.fillRect(0,0,w,h)
  c.fillStyle='#050505';c.fillRect(w*.16,h*.09,w*.68,h*.055)
  c.fillStyle='#1a0f05';c.fillRect(w*.27,h*.24,w*.46,h*.33)
  c.fillStyle='#ffa64a';c.textBaseline='middle';c.textAlign='left';c.font='bold 74px Arial, sans-serif';c.fillText('99.1',w*.295,h*.42)
  c.font='30px Arial, sans-serif';c.fillText('FM  MHz',w*.475,h*.47);c.textAlign='right';c.fillText('10:24',w*.715,h*.34)
  c.textAlign='center'
  const key=(t,x,y,wide)=>{
    c.fillStyle='#232528';c.fillRect(w*x-wide/2,h*y-h*.085,wide,h*.17)
    c.fillStyle='#dadde0';c.font='bold 27px Arial, sans-serif';c.fillText(t,w*x,h*y,wide*.9)
  }
  ;['1','2','3','4','5','6'].forEach((t,i)=>key(t,.315+i*.074,.71,66))
  ;['SRC','BASS','TRE','TEL','OK','BACK'].forEach((t,i)=>key(t,.315+i*.074,.90,66))
  c.fillStyle='#8d9195';c.font='22px Arial, sans-serif';c.fillText('3D SOUND BY ARKAMYS',w*.5,h*.185)
  key('◄',.215,.40,60);key('►',.785,.40,60)
})
const airFace=()=>drawn(1024,300,(c,w,h)=>{
  c.fillStyle='#101113';c.fillRect(0,0,w,h)
  for(const [n,x] of [.17,.5,.83].entries())for(let k=0;k<9;k++){
    const a=(-.72+k*.18)*Math.PI
    c.save();c.translate(w*x,h*.52);c.rotate(a);c.fillStyle=n===2?(k<4?'#4f8fe0':'#e0503a'):'#dfe1e3'
    c.beginPath();c.arc(0,-h*.41,n===1?5+k*.8:6,0,7);c.fill();c.restore()
  }
})
const print=(o,name,map,w,h,x,y,z,glow)=>mesh(o,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({name:'Car trim '+name,map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:glow,roughness:.45}),x,y,z)

/** Round vent whose flap is a ball with a slot across it. */
function eyeVent(parent,m,x,y,z,r,tilt=0){
  const o=group(parent,x,y,z,tilt)
  mesh(o,new T.TorusGeometry(r,r*.12,12,48),m.silver,0,0,.002)
  mesh(o,new T.CylinderGeometry(r*.98,r*.9,.03,40,1,true),m.black,0,0,-.013,Math.PI/2)
  mesh(o,new T.CircleGeometry(r*.96,36),m.black,0,0,-.020)
  mesh(o,new T.SphereGeometry(r*.80,32,16,0,2*Math.PI,0,Math.PI/2).scale(1,.34,1),m.panel,0,0,-.012,Math.PI/2)
  mesh(o,new T.TorusGeometry(r*.60,r*.05,6,28,Math.PI*.9),m.black,0,r*.14,.0015,0,0,Math.PI*1.05)
}

// Black panel in the middle: its top runs under the two vents and its foot is round.
function stack(o,m){
  const face=group(o,0,.905,-.578,-.20),s=new T.Shape()
  s.moveTo(-.140,.155);s.quadraticCurveTo(-.122,.155,-.118,.120);s.absarc(-.0655,.128,.0535,Math.PI*1.03,Math.PI*1.87,false)
  s.quadraticCurveTo(0,.088,.0165,.108);s.absarc(.0655,.128,.0535,Math.PI*1.13,Math.PI*1.97,false)
  s.quadraticCurveTo(.122,.155,.140,.155);s.lineTo(.136,-.09);s.quadraticCurveTo(.130,-.185,.095,-.200);s.lineTo(-.095,-.200);s.quadraticCurveTo(-.130,-.185,-.136,-.09);s.closePath()
  pad(face,m.dash,[.292,.40,.13],{r:.02,crown:0},0,-.03,-.068)
  mesh(face,new T.ExtrudeGeometry(s,{depth:.010,bevelEnabled:true,bevelSize:.004,bevelThickness:.005,bevelSegments:4,curveSegments:20}),m.gloss,0,0,-.006)
  for(const x of [-.0655,.0655]){
    // The dash swells over each vent.
    mesh(face,new T.CylinderGeometry(.0535,.0535,.16,40),m.dash,x,.128,-.0785,Math.PI/2)
    eyeVent(face,m,x,.128,.0045,.0445)
  }
  pad(face,m.black,[.190,.066,.010],{r:.004,crown:0},0,.031,.008)
  print(face,'radio face',radioFace(),.180,.058,0,.031,.0136,.2)
  for(const x of [-.076,.076])knob(face,m.black,m.silver,x,.029,.0135,.0095,.012)
  // Hazard lamps between two pairs of switches.
  for(const x of [-.083,-.055,.055,.083])pad(face,m.black,[.024,.040,.010],{r:.0045,crown:.001},x,-.047,.0095)
  mesh(face,new T.CylinderGeometry(.0175,.0185,.010,32),m.black,0,-.047,.0095,Math.PI/2)
  const triangle=new T.Shape([[-.0082,-.0062],[.0082,-.0062],[0,.0082]].map(p=>new T.Vector2(...p)))
  mesh(face,new T.ShapeGeometry(triangle),m.red,0,-.0478,.0148)
  pad(face,m.black,[.232,.064,.010],{r:.0045,crown:0},0,-.121,.007)
  print(face,'air face',airFace(),.215,.0595,0,-.121,.0124,.14)
  for(const x of [-.071,0,.071]){
    knob(face,m.panel,null,x,-.122,.0125,.0175,.014)
    block(face,m.clear,.0022,.013,.0012,x,-.115,.0273)
  }
}

// Between the seats: tray, the rotary switch of the 4x4, the boot and cups.
function tunnel(o,m){
  pad(o,m.dash,[.235,.15,.46],{r:.035,crown:0},0,.60,-.44,.10)
  pad(o,m.dash,[.20,.13,.74],{r:.03,crown:0},0,.535,.06)
  block(o,m.black,.17,.012,.11,-.002,.690,-.545,.006,.10)
  const map=drawn(256,128,(c,w,h)=>{
    c.fillStyle='#141517';c.fillRect(0,0,w,h);c.fillStyle='#e6e8ea';c.textAlign='center';c.textBaseline='middle'
    c.font='bold 26px Arial, sans-serif';c.fillText('2WD',38,92);c.fillText('AUTO',w/2,17);c.fillText('LOCK',w-42,92)
  })
  const o4=group(o,0,.691,-.452,-Math.PI/2+.10)
  mesh(o4,new T.PlaneGeometry(.098,.049),new T.MeshStandardMaterial({name:'Car trim 4x4',map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.16,roughness:.6}),0,0,.003)
  knob(o4,m.black,m.silver,0,-.007,.003,.013,.012)
  mesh(o,new T.TorusGeometry(.076,.0045,10,40),m.gloss,0,.628,-.285,Math.PI/2)
  for(const z of [-.10,-.01]){
    mesh(o,new T.TorusGeometry(.038,.004,10,36),m.vinyl,0,.602,z,Math.PI/2)
    mesh(o,new T.CylinderGeometry(.036,.033,.004,32),m.black,0,.601,z)
  }
}

// Fit a line of text to a box, so every system font gives one size.
function fit(c,text,x,y,wide,tall,face='bold 100px "Liberation Sans Narrow","Arial Narrow",Arial,sans-serif'){
  c.save();c.font=face;c.textAlign='left';c.textBaseline='alphabetic'
  const m=c.measureText(text),up=m.actualBoundingBoxAscent
  c.translate(x-wide/2,y-tall/2)
  c.scale(wide/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight),tall/(up+m.actualBoundingBoxDescent))
  c.fillText(text,m.actualBoundingBoxLeft,up)
  c.restore()
}
/**
 * What the white one wears to work in special service: her number on the front
 * doors and the roof, the name of the service in green script low on the gate and
 * a "¿Cómo conduzco?" to the left of the plate. The telephone is nobody's.
 */
function service(groups,entry){
  const paint=groups.carroceria.children.filter(o=>o.material.name==='Car pintura')
  const onto=(map,at,turn,size)=>{
    if(map)map.anisotropy=8
    const m=new T.MeshStandardMaterial({name:'Car sign',map,transparent:true,depthWrite:false,roughness:.4,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3})
    for(const panel of paint){
      const g=new DecalGeometry(panel,new T.Vector3(...at),turn,new T.Vector3(...size))
      if(!g.attributes.position.count)continue
      const o=new T.Mesh(g,m)
      o.name='carroceria sign'
      o.receiveShadow=true
      groups.carroceria.add(o)
    }
  }
  const number=drawn(1024,460,(c,w,h)=>{
    c.fillStyle='#fbfbf8';c.beginPath();c.roundRect(8,8,w-16,h-16,36);c.fill()
    c.strokeStyle='#111';c.lineWidth=16;c.beginPath();c.roundRect(24,24,w-48,h-48,26);c.stroke()
    c.fillStyle='#111';fit(c,entry.registration.replace(' ',''),w/2,h*.42,w*.84,h*.46);fit(c,entry.city,w/2,h*.79,w*.42,h*.11)
  })
  const name=drawn(2048,Math.round(2048*script.tall/script.wide),(c,w,h)=>{
    c.clearRect(0,0,w,h);c.scale(w/script.wide,h/script.tall);c.fillStyle='#0b7a3b';c.fill(new Path2D(script.path))
  })
  const ask=drawn(1024,512,(c,w,h)=>{
    c.fillStyle='#fbfbf8';c.fillRect(0,0,w,h)
    c.fillStyle='#0b7a3b';c.fillRect(0,0,w,h*.50);c.strokeStyle='#0b7a3b';c.lineWidth=20;c.strokeRect(10,10,w-20,h-20)
    c.fillStyle='#fff';fit(c,'¿CÓMO CONDUZCO?',w/2,h*.26,w*.88,h*.30)
    c.fillStyle='#111';fit(c,'01 8000 000 000',w/2,h*.65,w*.74,h*.16);fit(c,'VEHÍCULO '+entry.registration,w/2,h*.86,w*.52,h*.11)
  })
  for(const s of [-1,1])onto(number,[s*.86,.79,-.33],new T.Euler(0,s*Math.PI/2,0),[.44,.1977,.3])
  onto(number,[0,1.60,.10],new T.Euler(-Math.PI/2,0,0),[.80,.3594,.3])
  onto(name,[0,.735,2.10],new T.Euler(0,0,0),[.56,.56*script.tall/script.wide,.3])
  onto(ask,[-.46,.86,2.07],new T.Euler(0,0,0),[.20,.10,.3])
}

export function dusterCabin(groups,make,entry){
  if(entry?.publicService)service(groups,entry)
  const m=finishes({...common(),
    dash:{color:0x2a2b2e,roughness:.8},vinyl:{color:0x303135,roughness:.82},panel:{color:0x3c3e42,roughness:.72},pale:{color:0x8f918f,roughness:.7},
    gloss:{color:0x0c0c0d,roughness:.16,metalness:.1},silver:{color:0xb4b7ba,roughness:.32,metalness:.6},red:{color:0xd2181c,roughness:.35},
    cloth:cloth(weave('#4a4c50',[['#5f6267',900,1],['#36383b',900,1]]),0x4a4c50),carpet:cloth(weave('#1b1b1d',[['#29292c',500,2]]),0x1b1b1d),roof:{color:0x96958f,roughness:.95}})
  const half=.728
  furnish(groups,{half,wheel,belt:1.025,rearRise:.035,front:-1.04,door:[-.80,.185],rear:1.05,lever:[0,.70,-.285],
    seat:{x:.385,z:-.06,y:.60,wide:.52,back:.62,lean:.22,bolster:.034,cross:0,rest:true},bench:{y:.625,z:.665,wide:1.32},shelf:[1.075,1.50,.74],shelfHalf:.60,post:[.655,1.37,.215],
    visor:{x:.31,y:1.483,z:-.205,wide:.36,tilt:-.12},card:{strip:false,winder:false,insert:m.pale}},m,o=>{
    beam(o,m.dash,[[-1.075,.80],[-1.06,1.070,.02],[-.86,1.086,.1],[-.655,1.066,.05],[-.598,1.030,.03],[-.602,.93,.03],[-.635,.83,.04],[-.60,.77,.03],[-.625,.67,.04],[-.76,.60,.03],[-.90,.59]],-.732,.732,{bow:.045,ends:false,tuck:[-.82,-1.075]})
    // Close the way to the engine bay under the screen.
    block(o,m.black,1.3,.30,.01,0,.90,-1.055)
    hood(o,m.dash,{x:wheel[0],y:1.080,z:-.575,width:.318,height:.132,wall:.018,depth:.21,tilt:-.14,rake:.07,round:.6,below:.92})
    // Pale band: from the end of the dash to the clocks, and across to the other door.
    pad(o,m.pale,[.155,.128,.05],{r:.022,crown:.002},-.650,.972,-.592,-.04)
    pad(o,m.pale,[.560,.128,.05],{r:.022,crown:.002},.446,.972,-.592,-.04)
    for(const s of [-1,1]){
      mesh(o,new T.CylinderGeometry(.052,.052,.06,40),m.dash,s*.662,.987,-.588,Math.PI/2)
      eyeVent(o,m,s*.662,.987,-.5555,.0425,-.04)
    }
    stack(o,m)
    tunnel(o,m)
    // Glove box and the knee panel on the other side.
    pad(o,m.vinyl,[.45,.15,.05],{r:.018,crown:.004},.43,.795,-.612,.06)
    block(o,m.black,.085,.024,.008,.43,.852,-.584,.004,.06)
    pad(o,m.vinyl,[.42,.13,.05],{r:.018,crown:0},-.44,.79,-.615,.06)
    // The wells of the wheels behind and the walls of the boot.
    for(const s of [-1,1])pad(o,m.vinyl,[.13,.42,.72],{r:.05,crown:0},s*.655,.80,1.45)
    pad(o,m.dash,[.17,.028,.13],{r:.012,crown:.002},0,1.497,-.215,-.12)
    for(const s of [-1,1])block(o,m.clear,.045,.004,.04,s*.042,1.4835,-.21,.002,-.12)
    // Silver pulls and the switches of the windows on the front doors.
    for(const s of [-1,1])for(const [z,long] of [[-.30,.30],[.60,.26]]){
      const x=s*(half-.085)
      tube(o,m.silver,.0115,[[s*(half-.03),.965,z-long/2],[x,.945,z-long/2+.05],[x,.885,z+long/2-.06],[s*(half-.03),.845,z+long/2]],20,12)
      pad(o,m.black,[.048,.016,.10],{r:.006,crown:0},s*(half-.075),.862,z-long/2-.02)
      for(const e of [-1,1])block(o,m.panel,.030,.008,.030,s*(half-.075),.872,z-long/2-.02+e*.022,.003)
    }
    column(o,m,...wheel)
  })
}
