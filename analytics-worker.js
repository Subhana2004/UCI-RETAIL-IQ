'use strict';
self.window=self;
importScripts('engine.js','data.js');
const calculate=createEngine(self.RETAIL_DATA);
self.onmessage=e=>{const {id,lo,hi,c}=e.data;try{self.postMessage({id,scope:packScope(calculate(lo,hi,c))})}catch(error){self.postMessage({id,error:'Could not calculate the selected data.'})}};
