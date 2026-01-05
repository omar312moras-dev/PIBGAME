(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"EDITABLE_atlas_1", frames: [[0,0,1536,1024]]},
		{name:"EDITABLE_atlas_2", frames: [[0,0,1536,1024]]},
		{name:"EDITABLE_atlas_3", frames: [[0,0,1536,1024]]},
		{name:"EDITABLE_atlas_4", frames: [[0,0,1536,1024]]},
		{name:"EDITABLE_atlas_5", frames: [[1026,0,108,230],[1026,232,108,230],[1026,464,108,230],[1026,696,108,230],[1026,928,108,230],[0,0,1024,1536]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.CachedBmp_5 = function() {
	this.initialize(ss["EDITABLE_atlas_5"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_4 = function() {
	this.initialize(ss["EDITABLE_atlas_5"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_3 = function() {
	this.initialize(ss["EDITABLE_atlas_5"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_2 = function() {
	this.initialize(ss["EDITABLE_atlas_5"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_1 = function() {
	this.initialize(ss["EDITABLE_atlas_5"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.ILU1 = function() {
	this.initialize(ss["EDITABLE_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ILU2 = function() {
	this.initialize(ss["EDITABLE_atlas_5"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.ILU3 = function() {
	this.initialize(ss["EDITABLE_atlas_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ILU4 = function() {
	this.initialize(ss["EDITABLE_atlas_3"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ILU5 = function() {
	this.initialize(ss["EDITABLE_atlas_4"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.btnsig = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Capa_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#0066CC").s().p("Al3mwILuGwIruGxg");
	this.shape.setTransform(37.55,43.325);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,75.1,86.7);


(lib.btnatras = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Capa_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#0066CC").s().p("Al3AAILumwIAANhg");
	this.shape.setTransform(37.55,43.325);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,75.1,86.7);


(lib.Símbolo1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// prueba el juego
	this.text = new cjs.Text("JUGAR", "61px 'Wide Latin'", "#FFCC00");
	this.text.lineHeight = 77;
	this.text.lineWidth = 425;
	this.text.parent = this;
	this.text.setTransform(71.25,53.95);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(3));

	// Capa_1
	this.atras = new lib.btnatras();
	this.atras.name = "atras";
	this.atras.setTransform(535.9,305.4,1,1,0,0,0,37.6,43.3);
	new cjs.ButtonHelper(this.atras, 0, 1, 1);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#003399").s().p("EgpPAR/MAAAgj9MBSfAAAMAAAAj9g");
	this.shape.setTransform(264,115.075);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC33").s().p("EgpPAR/MAAAgj9MBSfAAAMAAAAj9g");
	this.shape_1.setTransform(264,115.075);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CC0033").s().p("EgpPAR/MAAAgj9MBSfAAAMAAAAj9g");
	this.shape_2.setTransform(264,115.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.atras}]}).to({state:[{t:this.shape_1},{t:this.atras}]},1).to({state:[{t:this.shape_2},{t:this.atras}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,573.4,348.8);


(lib.btnsiguiente = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Capa_1
	this.siguiente1 = new lib.btnsig();
	this.siguiente1.name = "siguiente1";
	this.siguiente1.setTransform(37.6,43.3,1,1,0,0,0,37.6,43.3);
	new cjs.ButtonHelper(this.siguiente1, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.siguiente1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,75.1,86.7);


// stage content:
(lib.EDITABLE = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,1,2,3,4];
	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		
		
		
		this.siguiente1.addEventListener("click", ira1.bind(this));
		
		function ira1()
		{
			this.gotoAndStop(1);
		}
	}
	this.frame_1 = function() {
		this.siguiente1.addEventListener("click", ira2.bind(this));
		
		function ira2()
		{
			this.gotoAndStop(2);
		}
		
		
		this.atras.addEventListener("click", atras0.bind(this));
		
		function atras0()
		{
			this.gotoAndStop(0);
		}
	}
	this.frame_2 = function() {
		this.siguiente1.addEventListener("click", ira3.bind(this));
		
		function ira3()
		{
			this.gotoAndStop(3);
		}
		
		this.atras.addEventListener("click", atras1.bind(this));
		
		function atras1()
		{
			this.gotoAndStop(1);
		}
	}
	this.frame_3 = function() {
		this.siguiente1.addEventListener("click", ira4.bind(this));
		
		function ira4()
		{
			this.gotoAndStop(4);
		}
		
		this.atras.addEventListener("click", atras2.bind(this));
		
		function atras2()
		{
			this.gotoAndStop(2);
		}
	}
	this.frame_4 = function() {
		/* Hacer clic para ir al fotograma y detener
		Al hacer clic en la instancia del símbolo especificado, la cabeza lectora se mueve hasta el fotograma especificado en la línea de tiempo y detiene la película.
		Se puede utilizar en la línea de tiempo principal o en líneas de tiempo de clips de película.
		
		Instrucciones:
		1. Reemplace el número 5 del siguiente código por el número de fotograma hasta el que quiere que se mueva la cabeza lectora cuando se haga clic en la instancia del símbolo.
		2.Los números de fotograma en EaselJS empiezan con 0 en vez de 1
		*/
		
		
		this.atras.addEventListener("click", atras3.bind(this));
		
		function atras3()
		{
			this.gotoAndStop(3);
		}
		
		
		
		
		
		this.siguiente1.addEventListener("click", ira5.bind(this));
		
		function ira5()
		{
			this.gotoAndStop(5);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(1).call(this.frame_2).wait(1).call(this.frame_3).wait(1).call(this.frame_4).wait(2));

	// BTN
	this.siguiente1 = new lib.btnsiguiente();
	this.siguiente1.name = "siguiente1";
	this.siguiente1.setTransform(853.55,519.3,1,1,0,0,0,37.6,43.3);
	new cjs.ButtonHelper(this.siguiente1, 0, 1, 1);

	this.atras = new lib.btnatras();
	this.atras.name = "atras";
	this.atras.setTransform(767.1,519.3,1,1,0,0,0,37.6,43.3);
	new cjs.ButtonHelper(this.atras, 0, 1, 1);

	this.instance = new lib.Símbolo1();
	this.instance.setTransform(484.3,391.25,1,1,0,0,0,286.7,174.3);
	new cjs.ButtonHelper(this.instance, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.atras},{t:this.siguiente1}]}).to({state:[{t:this.instance}]},5).wait(1));

	// Capa_1
	this.instance_1 = new lib.CachedBmp_1();
	this.instance_1.setTransform(888,15.65,0.5,0.5);

	this.instance_2 = new lib.CachedBmp_2();
	this.instance_2.setTransform(880.15,21.9,0.5,0.5);

	this.instance_3 = new lib.CachedBmp_3();
	this.instance_3.setTransform(891.05,11.5,0.5,0.5);

	this.instance_4 = new lib.CachedBmp_4();
	this.instance_4.setTransform(884.8,16.15,0.5,0.5);

	this.instance_5 = new lib.CachedBmp_5();
	this.instance_5.setTransform(891.05,6.8,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

	// ilustraciones
	this.instance_6 = new lib.ILU1();
	this.instance_6.setTransform(-21,0,0.651,0.5859);

	this.instance_7 = new lib.ILU2();
	this.instance_7.setTransform(0,-110,0.9766,0.7812);

	this.instance_8 = new lib.ILU3();
	this.instance_8.setTransform(-51,0,0.7031,0.7031);

	this.instance_9 = new lib.ILU4();
	this.instance_9.setTransform(-120,-120,0.7031,0.7031);

	this.instance_10 = new lib.ILU5();
	this.instance_10.setTransform(-15,0,0.651,0.651);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6}]}).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(360,180,669,910);
// library properties:
lib.properties = {
	id: '9BE11ACB48624A408621ADB9A269B59C',
	width: 960,
	height: 600,
	fps: 12,
	color: "#0066FF",
	opacity: 1.00,
	manifest: [
		{src:"images/EDITABLE_atlas_1.png?1767646930721", id:"EDITABLE_atlas_1"},
		{src:"images/EDITABLE_atlas_2.png?1767646930721", id:"EDITABLE_atlas_2"},
		{src:"images/EDITABLE_atlas_3.png?1767646930721", id:"EDITABLE_atlas_3"},
		{src:"images/EDITABLE_atlas_4.png?1767646930721", id:"EDITABLE_atlas_4"},
		{src:"images/EDITABLE_atlas_5.png?1767646930721", id:"EDITABLE_atlas_5"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['9BE11ACB48624A408621ADB9A269B59C'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;