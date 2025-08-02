const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const dimension = Math.min(window.innerWidth, window.innerHeight);
canvas.width = canvas.height = dimension;

let n = 15;
let w = dimension / n;
let stack = [];
document.getElementById("submit").addEventListener("click",()=>{
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let side = Number.parseInt(document.getElementById("side").value.trim()); 
    console.log(typeof side);
    
    if(side<3 || side>50){
        alert("Side cannot be < 3 or >50 or string");
        return;
    }
    
    n = side;
    w = dimension/n;
    stack = [];
    current = null;
    grids = [];
    init();
    animate();
})

function index(i, j) {
    if (i < 0 || j < 0 || i >= n || j >= n) {
        return -1;
    }
    return j + i * n;
}

class Cell {
    constructor(i, j) {
        this.i = i;
        this.j = j;
        this.walls = [true, true, true, true];
        this.visited = false;
    }
    show() {
        let x = this.i * w + 0.5;
        let y = this.j * w + 0.5;

        if (this.visited) {
            ctx.fillStyle = "red";
            ctx.fillRect(x, y, w, w);
        }

        ctx.beginPath();
        ctx.lineWidth = 1;
        ctx.strokeStyle = "yellow"
        if (this.walls[0]) {
            ctx.moveTo(x, y);
            ctx.lineTo(x + w, y);
        }

        if (this.walls[1]) {
            ctx.moveTo(x + w, y);
            ctx.lineTo(x + w, y + w);
        }

        if (this.walls[2]) {
            ctx.moveTo(x + w, y + w);
            ctx.lineTo(x, y + w);
        }

        if (this.walls[3]) {
            ctx.moveTo(x, y + w);
            ctx.lineTo(x, y);
        }

        ctx.stroke();
    }
    checkNeighbours() {
        let neighbours = [];
        let top = grids[index(this.i, this.j - 1)];
        let right = grids[index(this.i + 1, this.j)];
        let bottom = grids[index(this.i, this.j + 1)];
        let left = grids[index(this.i - 1, this.j)];


        if (top && !top.visited) {
            neighbours.push(top);
        }
        if (right && !right.visited) {
            neighbours.push(right);
        }
        if (bottom && !bottom.visited) {
            neighbours.push(bottom);
        }
        if (left && !left.visited) {
            neighbours.push(left);
        }

        if (neighbours.length > 0) {
            let randInd = Math.floor(Math.random() * neighbours.length);
            return neighbours[randInd];
        }
        else {
            return undefined;
        }
    }
}

let current;
let grids = []
function init() {
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            grids.push(new Cell(i, j));
        }
    }
    current = grids[0];
}
function animate() {

    for (let i = 0; i < grids.length; i++) {
        grids[i].show();
    }
    ctx.fillStyle = "pink";
    ctx.fillRect(current.i * w, current.j * w, w, w);

    current.visited = true;
    
    let next = current.checkNeighbours();
    
    if (next) {
        // next.visited = true;
        stack.push(current);
        if (next.i - current.i < 0) {
            current.walls[3] = false;
            next.walls[1] = false;
        }
        else if (next.i - current.i > 0) {
            current.walls[1] = false;
            next.walls[3] = false;
        }
        else if (next.j - current.j > 0) {
            current.walls[2] = false;
            next.walls[0] = false;
        }
        else if (next.j - current.j < 0) {
            current.walls[0] = false;
            next.walls[2] = false;
        }
        current = next;
    }
    else if(stack.length>0){
        current = stack.pop();
    }
    requestAnimationFrame(animate);
}
init();
animate();