// The belts on the two occupants pass through these paired slots at
// shoulder height. Coordinates follow the same seating datum as the crew.
export function bucket(b,m,cloth,x,y,z){
  const put=(mat,dx,h,d,w,t,l,rad=.012,incline=0)=>{
    b.box(mat,[x+dx,y+h,z+d],[w,t,l],rad,[incline,0,0])
  }
  put(m.rubber,0,.718,.251,.495,.602,.089,.036,.213)
  put(cloth,0,.731,.195,.386,.532,.058,.025,.213)
  put(cloth,0,.501,-.026,.482,.127,.508,.049,.058)
  put(m.seat,0,1.05,.317,.103,.106,.082,.014,.1)
  put(m.rubber,0,1.162,.334,.347,.184,.092,.032,.126)
  put(cloth,0,1.185,.285,.255,.142,.042,.016,.126)
  for(const a of [-1,1]){
    put(m.seat,a*.191,1.028,.304,.071,.139,.088,.019,.118)
    put(m.seat,a*.227,.788,.167,.074,.406,.189,.032,.246)
    put(m.seat,a*.222,.566,-.033,.084,.162,.482,.032,.018)
    put(m.red,a*.215,.633,-.044,.009,.011,.351,.004,.024)
    put(m.rubber,a*.108,1.084,.308,.112,.021,.068,.008)
    put(m.rubber,a*.108,1.013,.301,.112,.017,.068,.008)
    put(m.red,a*.108,1.041,.361,.047,.006,.132,.002,.121)
  }
}

export function throughGlass(b,m,dy,dz){
  // The trip computer, lamp binnacle and hydraulic handbrake bracket.
  b.box(m.rubber,[.31,.815+dy,-.459+dz],[.305,.123,.114],.009,[-.117,-.136,0])
  b.box(m.grille,[.302,.82+dy,-.402+dz],[.255,.087,.009],.004,[-.117,-.136,0])
  b.box(m.rubber,[-.066,.876+dy,-.527+dz],[.13,.043,.046],.007)
  for(let i=-2;i<=2;i++)
    b.cyl(i>0?m.red:m.steel,[-.066+i*.023,.882+dy,-.503+dz],.008,.005,'z',10)
  b.box(m.steel,[-.034,.516+dy,.094+dz],[.069,.062,.197],.005)
  b.rod(m.steel,[-.643,1.04+dy,.423+dz],[.643,1.04+dy,.423+dz],.019,10)
  for(const side of [-1,1]){
    const x=side*.636
    b.rod(m.steel,[x,.447,-.727],[x,.945,.283],.021,10)
    b.rod(m.steel,[x,.894,-.73],[x,.445,.271],.021,10)
    b.rod(m.steel,[x,.439,-.73],[x,.979,-.73],.021,10)
    b.rod(m.rubber,[x,.786,-.039],[x,.943,.285],.024,10)
  }
}
