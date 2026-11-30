export class GameEvents{
 constructor(){this.recent=[];this.listeners=new Set();}
 emit(type,id,extra={}){const event={type,id,...extra,time:Date.now()};this.recent.push(event);if(this.recent.length>128)this.recent.shift();for(const listener of this.listeners)listener(event);return event;}
 subscribe(listener){this.listeners.add(listener);return()=>this.listeners.delete(listener);}
}
