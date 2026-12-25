// The site loads the renderer only for visitors who want motion and have WebGL 2.
const frame = document.querySelector('.book-frame');
const canvas = frame.querySelector('canvas');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const compact = matchMedia('(max-width: 760px)');
const demo = document.querySelector('#preview');
let scene, rendering, visible = false, raf = 0, progress = 0, lastFrame = 0;

function schedule() {
    if (!visible || motion.matches || document.hidden || raf) return;
    if (!scene) {
        rendering ??= start().catch(() => frame.classList.remove('ready'));
        return;
    }
    raf = requestAnimationFrame(paint);
}
function paint(now) {
    raf = 0;
    if (!visible || motion.matches || document.hidden) return;
    const rect = frame.getBoundingClientRect();
    // The pinned desktop stage opens as the demo arrives. On mobile the book
    // stays in document flow and opens while it crosses the viewport.
    const travel = compact.matches
        ? Math.min(rect.height * .78, rect.top + scrollY - 80)
        : demo.getBoundingClientRect().top + scrollY - 90;
    const target = Math.min(1, Math.max(0, scrollY / Math.max(1, travel)));
    // Keep easing independent of refresh rate and settle immediately on deep links.
    const delta = lastFrame ? now - lastFrame : 0;
    progress += (target - progress) * (lastFrame ? 1 - Math.exp(-Math.min(delta, 60) / 64) : 1);
    lastFrame = now;
    if (Math.abs(progress - target) < .001) progress = target;
    scene(rect.width, progress);
    frame.classList.add('ready');
    if (progress !== target) schedule();
}
new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
}, {rootMargin:'100px'}).observe(frame);
new ResizeObserver(schedule).observe(frame);
window.addEventListener('scroll', schedule, {passive:true});
document.addEventListener('visibilitychange', schedule);
motion.addEventListener('change', schedule);
canvas.addEventListener('webglcontextlost', () => frame.classList.remove('ready'));
canvas.addEventListener('webglcontextrestored', () => {
    if (!motion.matches) scene?.(frame.clientWidth, progress, true);
    schedule();
});

async function start() {
    const context = canvas.getContext('webgl2', {alpha:true,antialias:true});
    if (!context) return;
    const T = await import('./vendor/three.module.min.js');
    const logo = new Image();
    logo.src = new URL('../icons/mesh-wordmark-alpha.png', import.meta.url);
    await Promise.all([logo.decode(),document.fonts.ready]);
    const renderer = new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
    const world = new T.Scene();
    const camera = new T.OrthographicCamera(-3,3,2.75,-2.75,.1,30);
    camera.position.z = 12;
    const group = (parent,x=0,y=0,z=0) => {
        const g = new T.Group();
        g.position.set(x,y,z);
        parent.add(g);
        return g;
    };
    function mesh(parent, geometry, material, x=0,y=0,z=0) {
        const m = new T.Mesh(geometry,material);
        m.position.set(x,y,z);
        parent.add(m);
        return m;
    }
    const finish = (color,roughness=.38,metalness=.06) =>
        new T.MeshStandardMaterial({color,roughness,metalness});
    function texture(w,h,draw) {
        const sheet = document.createElement('canvas');
        sheet.width = w;
        sheet.height = h;
        draw(sheet.getContext('2d'), w,h);
        const t = new T.CanvasTexture(sheet);
        t.colorSpace = T.SRGBColorSpace;
        t.anisotropy = 4;
        return t;
    }
    // A small studio panorama gives the chrome binding and lacquer specular reflections.
    const studio = texture(512,256,(c,w,h) => {
        const gradient = c.createLinearGradient(0,0,0,h);
        ['#fff','#b7ccff','#4e598c','#101031','#bac9ff'].forEach((v,i)=>gradient.addColorStop(i/4,v));
        c.fillStyle=gradient;
        c.fillRect(0,0,w,h);
        c.fillStyle='#fff';
        c.fillRect(18,30,95,92);
        c.fillRect(325,40,44,124);
        c.fillRect(158,122,135,13);
    });
    studio.mapping = T.EquirectangularReflectionMapping;
    world.environment = studio;
    world.environmentIntensity = .9;
    const light = (x,y,z,power,color) => {
        const source = new T.DirectionalLight(color,power);
        source.position.set(x,y,z);
        world.add(source);
    };
    light(-4,6,5,2.1,0xfffcf8);
    light(4,2,-3,3.8,0xadcaff);
    light(1,-5,2,.75,0xaaaaff);
    const chrome = finish(0xe4eeff,.16,.94);
    const blue = finish(0x174bea,.62,.01);
    const paper = finish(0xfffcf3,.85);
    const yellow = finish(0xffa51b,.47);
    const pink = finish(0xff5489,.48);
    const ink = finish(0x091e57);
    const book = group(world);
    const hinge = group(book,-1.34,0,.17);
    function extrude(shape,d,b) {
        const geo = new T.ExtrudeGeometry(shape, {depth:d,bevelSegments:4,
            bevelThickness:b,bevelSize:b,curveSegments:12});
        geo.translate(0,0,-d/2);
        return geo;
    }
    function rounded(w,h,r) {
        const path = new T.Shape(), x=w/2,y=h/2;
        path.moveTo(-x+r,-y);
        path.lineTo(x-r,-y);
        path.quadraticCurveTo(x,-y,x,-y+r);
        path.lineTo(x,y-r);
        path.quadraticCurveTo(x,y,x-r,y);
        path.lineTo(-x+r,y);
        path.quadraticCurveTo(-x,y,-x,y-r);
        path.lineTo(-x,-y+r);
        path.quadraticCurveTo(-x,-y,-x+r,-y);
        return path;
    }
    function label(parent,t,w,h,x,y,z) {
        return mesh(parent,new T.PlaneGeometry(w,h),
            new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}),x,y,z);
    }
    const covers = extrude(rounded(2.78,3.62,.16),.054,.031);
    mesh(book,covers,blue,0,0,-.17);
    mesh(hinge,covers,blue,1.34);
    const pages = extrude(rounded(2.70,3.53,.125),.022,.008);
    const edge = finish(0xc9d2ec,.72);
    for(let i=0;i<7;i++) mesh(book,pages,i%2 ? edge : paper,0,0,(i-3)*.033);
    // Page flags are sandwiched between the leaves.
    const flag = extrude(rounded(.42,.34,.06),.017,.009);
    [pink,yellow,finish(0x5cdcb3)].forEach((mat,i)=>mesh(book,flag,mat,1.37,1.12-i*.48,.065-i*.05));
    const ribbon = mesh(book,extrude(rounded(.22,.62,.018),.02,.009),pink,.91,-1.73,-.032);
    ribbon.rotation.z=.06;
    const coverPrint = texture(768,1024,(c,w,h)=>{
        c.drawImage(logo,99,180,570,174);
        c.strokeStyle='rgba(255,255,255,.55)';
        c.lineWidth=3;
        for (let i=0;i<3;i++) {
            c.beginPath();
            c.moveTo(105,636+i*63);
            c.lineTo(658,636+i*63);
            c.stroke();
        }
    });
    label(hinge,coverPrint,2.56,3.42,1.4,0,.061);
    const leaf = texture(660,870,(c,w,h) => {
        c.fillStyle='#fffdf8';
        c.fillRect(0,0,w,h);
        c.fillStyle='#132566';
        c.font='bold 54px OnestSite, sans-serif';
        c.fillText('Четверг',60,118);
        const lessons=['Информатика','Физика','Алгебра'];
        const times=['08:30','09:35','10:40'];
        lessons.forEach((name,i)=>{
            const y=225+i*157;
            c.strokeStyle='#c1cbec';
            c.lineWidth=3;
            c.beginPath(); c.moveTo(50,y-35); c.lineTo(613,y-35); c.stroke();
            c.fillStyle='#435db0';
            c.font='32px OnestSite, sans-serif';
            c.fillText(times[i],60,y+16);
            c.fillStyle='#12235a';
            c.font='bold 43px OnestSite, sans-serif';
            c.fillText(name,60,y+78);
        });
    });
    label(book,leaf,2.45,3.26,.025,0,.121);
    const grid = texture(512,640,(c,w,h)=>{
        c.fillStyle='#edf4ff';c.fillRect(0,0,w,h);
        c.fillStyle='#b9cdf5';
        for(let x=0;x<w;x+=32)c.fillRect(x,0,1.6,h);
        for(let y=0;y<h;y+=32)c.fillRect(0,y,w,1.6);
        c.fillStyle='#ff98b7';c.fillRect(80,0,3,h);
        // Blue pen doodle on the inside cover.
        c.strokeStyle='#2853cd'; c.lineCap='round'; c.lineJoin='round'; c.lineWidth=7;
        c.beginPath();c.moveTo(163,256);c.lineTo(422,110);c.lineTo(325,340);
        c.lineTo(266,275);c.lineTo(215,318);c.lineTo(226,263);c.closePath();
        c.lineTo(226,263);c.lineTo(422,110);c.lineTo(266,275);c.stroke();
        c.setLineDash([12,18]);c.beginPath();c.moveTo(194,350);
        c.bezierCurveTo(56,538,417,480,328,410);
        c.bezierCurveTo(261,350,181,578,410,553);c.stroke();
    });
    const inside = label(hinge,grid,2.57,3.36,1.34,0,-.061);
    inside.rotation.y=Math.PI;
    const ring = new T.TorusGeometry(.245,.039,12,44);
    const hole = new T.CircleGeometry(.072,20);
    for(let i=0;i<10;i++) {
        const y=1.48-.329*i;
        mesh(book,ring,chrome,-1.38,y,0).rotation.x=Math.PI/2;
        mesh(hinge,hole,ink,.194,y,.061);
    }
    const pencil = group(world);
    const cyl = (r,s,h,material,y,n=40) =>
        mesh(pencil,new T.CylinderGeometry(r,s,h,n),material,0,y,0);
    cyl(.106,.106,2.58,yellow,0,8);
    cyl(.106,.024,.35,finish(0xffd5a5),-1.465,8);
    cyl(.024,.002,.088,ink,-1.684,8);
    cyl(.108,.108,.26,chrome,1.42);
    for(const y of [1.32,1.36,1.50,1.54])cyl(.114,.114,.016,chrome,y);
    cyl(.105,.105,.18,pink,1.635);
    mesh(pencil,new T.SphereGeometry(.105,24,12),pink,0,1.72).scale.y=.38;
    function starShape() {
        const s=new T.Shape();
        for (let i=0;i<10;i++) {
            const a=i*Math.PI/5,r=i%2?.185:.38;
            s[i?'lineTo':'moveTo'](-Math.sin(a)*r,Math.cos(a)*r);
        }
        s.closePath();
        return s;
    }
    const star=mesh(world,extrude(starShape(),.072,.061),finish(0xffbb27,.38,.07));
    const grade=group(world);
    const enamel=finish(0x0bac76,.23);
    mesh(grade,extrude(rounded(.78,.78,.225),.10,.065),enamel);
    const number=texture(256,256,c=>{
        c.font='900 222px OnestSite, Arial';
        c.textAlign='center'; c.fillStyle='white'; c.fillText('5',128,207);
    });
    label(grade,number,.77,.77,0,0,.12);
    label(grade,number,.77,.77,0,0,-.12).rotation.y=Math.PI;
    const loop = mesh(world,new T.TorusGeometry(.19,.074,24,48),finish(0x9455fc,.16,.23));
    const shadow = texture(256,256,c=>{
        const g=c.createRadialGradient(128,128,0,128,128,128);
        g.addColorStop(0,'rgba(9,17,58,.38)'); g.addColorStop(1,'rgba(12,21,80,0)');
        c.fillStyle=g;c.fillRect(0,0,256,256);
    });
    label(world,shadow,4.2,.46,0,-2.36,-3);
    let resolution=0, last=-1;
    scene = (width,p,force=false) => {
        const size=Math.round(Math.min(width*devicePixelRatio,1152)/12)*12;
        if(!size || (!force && size===resolution && last===p))return;
        if(size!==resolution)renderer.setSize(size,size*11/12,false);
        resolution=size; last=p;
        const t=p*p*(3-2*p);
        const arc=Math.sin(Math.PI*t);
        book.rotation.set(-.42+.28*t,-.45+.57*t,-.31+.39*t,'ZXY');
        book.position.set(-.03+1.03*t,.095+.12*t,0);
        book.scale.setScalar(1.04-.285*t);
        hinge.rotation.y=-3.04*t;
        // Keep floating props in front of the swinging cover (max Z ~ 2.79) so nothing clips in orthographic view.
        pencil.position.set(1.99-.81*t,-.15-1.73*t,3.05);
        pencil.rotation.set(.16,-.1,-.32-1.18*t,'ZXY');
        grade.position.set(-1.89-.36*t-.14*arc,1.17+.92*t+.16*arc,3.55);
        grade.rotation.set(.18,.36+Math.PI*2*t,.27-.46*t);
        star.position.set(-1.36-.73*t,-1.51-.22*t,3.25);
        star.rotation.set(.18+.5*t,-.24-.4*t,.24-1.86*t);
        loop.position.set(1.74+.33*t,1.92-.10*t,2.55);
        loop.rotation.set(.72+Math.PI*t,-.47,.15+1.5*t);
        renderer.render(world,camera);
    };
    schedule();
}
