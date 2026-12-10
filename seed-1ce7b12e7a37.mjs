export const KEY='kurs-3-browser-demo-v1';
export function seed(){
 const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
 const names=['Инфоцентр','Кафе «Пауза»','Книжный магазин','Выставочный зал','Детская студия','Конференц-зал'];
 const categories=[{id:'services',name:'Услуги',color:'#3c8193'},{id:'food',name:'Еда и отдых',color:'#b88d55'},{id:'culture',name:'Культура',color:'#7177a5'}];
 const maps=[],poi=[],rooms=[];
 for(let f=1;f<=2;f++){
 const mid='floor-'+f,nodes=[180,480,780,1080].map((x,i)=>({id:`f${f}-n${i}`,coord:{x,y:420},type:i===3?'elevator':'regular',shaftId:i===3?'lift':null,elevator:i===3}));
 const roads={nodes,edges:nodes.slice(1).map((n,i)=>({id:`f${f}-e${i}`,from:nodes[i].id,to:n.id,weight:300,spaceType:'public_corridor'}))};
 maps.push({id:mid,name:`Этаж ${f}`,floor:f,size:'1260x840',isActive:true,renderStyle:'design',theme:'A',roomCount:7,imageUrl:'./floorplan.svg',originalImageUrl:'./floorplan.svg',imagePath:'./floorplan.svg',stringifyData:JSON.stringify({roads})});
 rooms.push({id:mid+'-corridor',mapId:mid,polygon:rect(70,345,1120,150),role:'corridor',name:'Галерея',enabled:true,orderNum:0});
 names.forEach((name,i)=>{const x=90+(i%3)*370,y=i<3?90:520,pid=`f${f}-p${i}`,poly=rect(x,y,340,220);poi.push({id:pid,mapId:mid,name:f===1?name:['Арт-мастерская','Лекторий','Медиатека','Сувениры','Коворкинг','Зал встреч'][i],description:'Учебный объект. Измените название, описание и категорию в админке — сохранённые правки появятся на киоске.',categoryId:categories[i%3].id,isActive:true,reviewsHidden:true,number:String(f*100+i+1),coords:poly.map(([x,y])=>({x,y})),entrancesNodeId:nodes[i%3].id,media:[],documents:[],polygonEdges:[],tags:'демо',hours:'10:00–22:00',imageUrl:null});rooms.push({id:pid+'-room',mapId:mid,polygon:poly,role:i===3?'anchor':'store',poiId:pid,name:poi.at(-1).name,enabled:true,orderNum:i+1});});
 }
 for(const row of [...maps,...poi,...rooms,...categories]){row.createdAt='2026-12-10T12:00:00.000Z';row.updatedAt=row.createdAt;}
 return {maps,poi,rooms,categories,devices:[{id:'demo-terminal',name:'Демо-киоск',status:'active',mapId:'floor-1,floor-2',startMapId:'floor-1',nodeId:'f1-n0'}],regions:[],buildingZones:[],events:[],faq:[],partners:[],posters:[],ads:[],layout:['header','map','search_button','floors','back_button','more_button','ticker'].map((type,i)=>({id:'layout-'+type,type,position:i===0?'top':'bottom',enabled:true,orderNum:i,config:{}})),translations:[],contentPages:[],blocks:[],settings:{'setup-complete':{complete:true},'object-name':{name:'Курс · демоцентр'},'object-type':{type:'generic'},'font-family':{font:'Inter'},'color-palette':{roadColor:'#d9d4c8',routeColor:'#D00E46',poiColor:'#8ba2b0',activePoiColor:'#D00E46',placeColor:'#AFB6BC',mainInterfaceColor:'#F7F8FA',secondaryInterfaceColor:'#E4E7EA',mainButtonColor:'#D00E46',secondaryButtonColor:'#D00E46'},logo:null,modules:{events:true,faq:true,partners:true,posters:true,qr:false},'map-view-mode':{mode:'design'},'route-meters-per-px':{default:0.03,maps:{}},welcome:{layout:'classic'}}};
}
