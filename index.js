// Variable
const canvas = document.createElement("canvas");
const context = canvas.getContext("2d");

//Size screen
const SCREEN_WIDTH = window.innerHeight;
const SCREEN_HEIGHT = window.innerHeight;
const CAMERA_NEEDS_POINTER_LOCK = false;

//fps
const TICK = 15;
//Size map cell and image
const CELL_SIZE = 64;

const PLAYER_SIZE = 10;
//Field of view
const FOV = toRadiant(60);

const COLORS = {
    ceiling: "#666666",
    rays: "#ffa600",
    floor: "#752300",
    wall: "#013aa6",
    wallDark: "#012975"
}

canvas.setAttribute("width", SCREEN_WIDTH);
canvas.setAttribute("height", SCREEN_HEIGHT);
//Adding a canvas to body
document.body.appendChild(canvas);
//anti-aliasing off
context.imageSmoothingEnabled = false

//Sprites references
const img = new Image();
img.src = 'src\\img\\pared.png';

const imgWeapon = new Image();
imgWeapon.src = 'src\\img\\camara.png';

const enemy_sprite = new Image();
enemy_sprite.src = 'src\\img\\enemy.png';

const enemy1_sprite = new Image();
enemy1_sprite.src = 'src\\img\\enemy1.png';

const enemy2_sprite = new Image();
enemy2_sprite.src = 'src\\img\\enemy2.png';

const enemy3_sprite = new Image();
enemy3_sprite.src = 'src\\img\\enemy3.png';

const enemy4_sprite = new Image();
enemy4_sprite.src = 'src\\img\\enemy4.png';

const enemy5_sprite = new Image();
enemy5_sprite.src = 'src\\img\\enemy5.png';

const enemy6_sprite = new Image();
enemy6_sprite.src = 'src\\img\\enemy6.png';

const enemy7_sprite = new Image();
enemy7_sprite.src = 'src\\img\\enemy7.png';

const enemy8_sprite = new Image();
enemy8_sprite.src = 'src\\img\\enemy8.png';

const enemy9_sprite = new Image();
enemy9_sprite.src = 'src\\img\\enemy9.png';

const enemy10_sprite = new Image();
enemy10_sprite.src = 'src\\img\\enemy10.png';

const enemy11_sprite = new Image();
enemy11_sprite.src = 'src\\img\\enemy11.png';

const enemy12_sprite = new Image();
enemy12_sprite.src = 'src\\img\\enemy12.png';

const enemy13_sprite = new Image();
enemy13_sprite.src = 'src\\img\\enemy13.png';

const enemy14_sprite = new Image();
enemy14_sprite.src = 'src\\img\\enemy14.png';

const enemy15_sprite = new Image();
enemy15_sprite.src = 'src\\img\\enemy15.png';

const enemy16_sprite = new Image();
enemy16_sprite.src = 'src\\img\\enemy16.png';

const enemy17_sprite = new Image();
enemy17_sprite.src = 'src\\img\\enemy17.png';

const enemy18_sprite = new Image();
enemy18_sprite.src = 'src\\img\\enemy18.png';

const enemy19_sprite = new Image();
enemy19_sprite.src = 'src\\img\\enemy19.png';

const enemy20_sprite = new Image();
enemy20_sprite.src = 'src\\img\\enemy20.png';

const enemy21_sprite = new Image();
enemy21_sprite.src = 'src\\img\\enemy21.png';

const enemy22_sprite = new Image();
enemy22_sprite.src = 'src\\img\\enemy22.png';

const enemy23_sprite = new Image();
enemy23_sprite.src = 'src\\img\\enemy23.png';

const enemy24_sprite = new Image();
enemy24_sprite.src = 'src\\img\\enemy24.png';

const enemy25_sprite = new Image();
enemy25_sprite.src = 'src\\img\\enemy25.png';

const enemy26_sprite = new Image();
enemy26_sprite.src = 'src\\img\\enemy26.png';


const imageData = context.getImageData(0, 0, 64, 64);
const pixels = imageData.data;

const map = [
    [13, 13, 13, 13, 13, 13, 13, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 13, 13, 13, 13, 13, 13, 13, 13],
    [13, 0, 0, 0, 12, 0, 0, 13, 10, 0, 0, 0, 0, 0, 10, 0, 0, 0, 0, 0, 1, 0, 6, 0, 0, 0, 0, 10],
    [13, 0, 0, 0, 0, 0, 0, 13, 10, 0, 0, 0, 0, 0, 10, 0, 0, 0, 0, 0, 1, 0, 6, 0, 0, 0, 0, 10],
    [13, 13, 13, 13, 13, 0, 0, 13, 10, 0, 0, 0, 0, 0, 10, 0, 0, 0, 0, 0, 1, 0, 6, 0, 0, 0, 0, 10],
    [13, 10, 10, 14, 10, 0, 0, 13, 10, 0, 0, 10, 10, 10, 10, 1, 1, 0, 1, 1, 1, 0, 12, 0, 0, 0, 0, 10],
    [13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10],
    [13, 0, 0, 0, 0, 0, 0, 13, 13, 13, 13, 13, 13, 0, 1, 10, 10, 10, 10, 10, 1, 0, 6, 6, 6, 6, 6, 6],
    [13, 0, 0, 0, 0, 0, 0, 13, 13, 13, 13, 13, 13, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 10],
    [13, 10, 10, 10, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 10],
    [13, 13, 13, 13, 13, 0, 13, 13, 13, 13, 13, 13, 13, 13, 13, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 10],
    [13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 10],
    [13, 13, 13, 13, 13, 0, 13, 10, 10, 10, 0, 10, 10, 10, 10, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7],
    [13, 10, 10, 10, 10, 0, 13, 10, 0, 0, 0, 0, 0, 10, 10, 0, 0, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0, 10],
    [13, 10, 0, 0, 0, 0, 13, 10, 0, 0, 0, 0, 0, 10, 10, 0, 0, 0, 0, 0, 0, 7, 0, 0, 0, 0, 0, 10],
    [13, 10, 0, 0, 0, 13, 13, 10, 0, 0, 0, 0, 0, 10, 10, 0, 0, 0, 0, 7, 0, 7, 0, 0, 0, 0, 0, 10],
    [13, 10, 0, 0, 0, 13, 13, 10, 0, 0, 0, 0, 0, 10, 10, 10, 10, 10, 10, 7, 0, 7, 0, 0, 0, 0, 0, 10],
    [13, 10, 0, 0, 0, 13, 13, 10, 10, 10, 10, 10, 10, 10, 13, 0, 0, 0, 0, 7, 0, 7, 0, 0, 0, 0, 0, 10],
    [13, 10, 0, 0, 0, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 0, 13, 13, 0, 7, 0, 7, 0, 0, 0, 0, 0, 10],
    [13, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13, 0, 7, 0, 7, 10, 10, 10, 10, 10, 10],
    [13, 10, 10, 10, 10, 0, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 0, 13, 0, 7, 0, 7, 0, 0, 0, 0, 0, 10],
    [13, 13, 13, 13, 13, 0, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 0, 13, 0, 7, 0, 7, 0, 0, 0, 0, 0, 10],
    [10, 10, 10, 10, 10, 0, 10, 0, 0, 0, 10, 0, 0, 0, 0, 10, 0, 13, 0, 7, 0, 7, 0, 0, 0, 0, 0, 10],
    [10, 0, 0, 0, 10, 0, 10, 0, 0, 0, 10, 0, 0, 0, 0, 10, 0, 13, 0, 7, 0, 0, 0, 0, 0, 0, 0, 10],
    [10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 0, 0, 0, 0, 10, 0, 13, 0, 7, 0, 7, 0, 0, 0, 0, 0, 10],
    [10, 0, 0, 0, 10, 0, 10, 0, 0, 0, 10, 0, 0, 0, 0, 10, 0, 13, 0, 7, 0, 7, 0, 0, 0, 0, 0, 10],
    [10, 0, 0, 0, 10, 0, 10, 0, 0, 0, 10, 0, 0, 0, 0, 0, 0, 13, 0, 0, 0, 7, 0, 0, 0, 0, 0, 10],
    [10, 10, 10, 10, 10, 13, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 13, 13, 13, 13, 13, 10, 10, 10, 10, 10, 10, 10],
]

function normalizeAngle(angle) {
    let res = angle;
    if (angle < -Math.PI) {
        res += 2.0 * Math.PI
    }

    if (angle > Math.PI) {
        res -= 2.0 * Math.PI
    }
    return res;
}

// Variable para controlar el tiempo entre colisiones
let lastCollisionTime = 0;
const COLLISION_COOLDOWN = 2000; // 2 segundos entre colisiones

//Class for render enemys sprites
class Sprite {
    constructor(x, y, image, url) {  // Añadido parámetro url
        this.x = x;
        this.y = y;
        this.image = image;
        this.url = url;  // URL para abrir al colisionar

        this.distance = 0;
        this.angle = 0;
        this.visible = false;
        this.collided = false;  // Bandera para controlar colisiones
    }

    drawSpriteMiniMap(posX = 0, posY = 0, scale = 0.5) {
        context.fillRect(posX + this.x * scale - PLAYER_SIZE / 2, posY + this.y * scale - PLAYER_SIZE / 2, PLAYER_SIZE, PLAYER_SIZE)
    }

    drawSprite() {

        var dx = this.x - player.x;
        var dy = this.y - player.y;

        this.distance = distance(this.x, this.y, player.x, player.y)


        var anglePlayerToObject = Math.atan2(dy, dx);
        this.angle = anglePlayerToObject - player.angle

        //Normalize
        this.angle = normalizeAngle(this.angle);

        var scale = canvas.width / this.distance / 2

        var xSprite = canvas.width / 2 + this.angle * canvas.width / FOV - this.image.width * scale / 2
        var ySprite = canvas.height / 2 - (this.image.height) * scale / 2

        for (let i = 0; i <= this.image.width; i++) {

            var p = parseInt(xSprite + i * scale)


            if (this.distance < zBuffer[p]) {
                context.drawImage(
                    this.image,
                    i,
                    0,
                    1,
                    this.image.height,
                    xSprite + i * scale,
                    ySprite,
                    scale,
                    this.image.height * scale);
            }

        }
    }
}

//Player
const player = {
    x: CELL_SIZE * 1.3,
    y: CELL_SIZE * 1.6,
    angle: 0,
    speedX: 0,
    speedY: 0
}

const sprites = []
const zBuffer = []

// Asigna URLs a tus enemigos (reemplaza con tus URLs reales)
sprites[0] = new Sprite(200, 400, enemy_sprite, "https://www.youtube.com/watch?v=1A9CBiF1KEE");
sprites[1] = new Sprite(200, 950, enemy1_sprite, "https://www.youtube.com/watch?v=oLW5UqRaPbI");
sprites[2] = new Sprite(200, 1100, enemy2_sprite, "https://phet.colorado.edu/sims/html/ohms-law/latest/ohms-law_all.html");
sprites[3] = new Sprite(600, 950, enemy3_sprite, "https://www.youtube.com/watch?v=qABaWjCuAbQ"); 
sprites[4] = new Sprite(100, 1500, enemy4_sprite, "https://www.youtube.com/watch?v=GUESpG6inds");
sprites[5] = new Sprite(550, 1400, enemy5_sprite, "https://phet.colorado.edu/sims/html/circuit-construction-kit-ac/latest/circuit-construction-kit-ac_all.html");
sprites[6] = new Sprite(550, 1600, enemy6_sprite, "https://www.youtube.com/watch?v=R_R-AijcpYU");
sprites[7] = new Sprite(750, 950, enemy7_sprite, "https://www.youtube.com/watch?v=sBGNyhlorfo");
sprites[8] = new Sprite(850, 150, enemy8_sprite, "https://www.youtube.com/watch?v=7jpS3FHmoWU");
sprites[9] = new Sprite(650, 150, enemy9_sprite, "https://www.youtube.com/watch?v=AYy-YejQdqA");
sprites[10] = new Sprite(1000, 150, enemy10_sprite, "https://www.youtube.com/watch?v=1vWbqf7cHLg");
sprites[11] = new Sprite(1250, 150, enemy11_sprite, "https://www.youtube.com/watch?v=YdaiLW4WOWo");
sprites[12] = new Sprite(1700, 150, enemy12_sprite, "https://www.youtube.com/watch?v=tCehrADMdAc");
sprites[13] = new Sprite(1700, 300, enemy13_sprite, "https://www.youtube.com/watch?v=2udFO2OWMtE");
sprites[14] = new Sprite(1000, 500, enemy14_sprite, "https://www.youtube.com/watch?v=wOdlHIrvi80");
sprites[15] = new Sprite(1250, 500, enemy15_sprite, "https://www.youtube.com/watch?v=n15R_n_TshA");
sprites[16] = new Sprite(1700, 500, enemy16_sprite, "https://www.youtube.com/watch?v=34PdomEQvvA");
sprites[17] = new Sprite(1700, 650, enemy17_sprite, "https://drive.google.com/file/d/1EOvrLYQuBcepH-dqPORJ3sZRfGgq7Dlc/view");
sprites[18] = new Sprite(1700, 800, enemy18_sprite, "https://view.genially.com/640e6fffb5e2d700194991e4/interactive-image-unidades-de-un-robot");
sprites[19] = new Sprite(1700, 950, enemy19_sprite, "https://www.youtube.com/watch?v=Zs9MZosVuqo");
sprites[20] = new Sprite(1700, 1100, enemy20_sprite, "https://www.youtube.com/watch?v=1-ZyM0dGCY8&list=PLkjnQ3NFTPnY1eNyLDGi547gkVui1vyn2&index=44");
sprites[21] = new Sprite(1700, 1250, enemy21_sprite, "https://www.youtube.com/watch?v=7GYdjivb6Hs");
sprites[22] = new Sprite(1700, 1400, enemy22_sprite, "https://www.tinkercad.com/things/9zBRVU2WUAP-led-intermitente?sharecode=BxIGW2rQhxabentyncyBTsrMM7msCmaVA9ZWKWzNz7s");
sprites[23] = new Sprite(1700, 1600, enemy23_sprite, "https://www.tinkercad.com/things/gYUF6DUfImz-arduino-con-potenciometro?sharecode=2-Uwx2f5NL5NRU38zQYDuhcBcBvkDXUMz9p2xUtPc9M");
sprites[24] = new Sprite(750, 1400, enemy24_sprite, "https://www.tinkercad.com/things/guuCSsPiZlp-control-onoff-de-un-motor?sharecode=SjowHemgvYZekw6CrO6sPxMUfC2rGSfHVhQXe_rIOEE");
sprites[25] = new Sprite(900, 1400, enemy25_sprite, "https://www.tinkercad.com/things/hb7zHINHCY5-control-del-zumbador?sharecode=b8as-IAFjvq1GdhhQcQ_jjhJabeM4E8fUfamUVwVcOU");
sprites[26] = new Sprite(1000, 850, enemy26_sprite, "https://www.tinkercad.com/things/9jqebHl39UI-fotorresistencia-con-arduino?sharecode=SS8qNC5sELzDSro0Jt-yafEma0wJO9SftT1OYHsulCo");

function clearScreen() {
    context.fillStyle = "red"
    context.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT)
}

function outOfMapBounds(x, y) {
    return x < 0 || x >= map[0].length || y < 0 || y >= map.length
}

function distance(x1, y1, x2, y2) {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2))
}

function checkEnemyCollisions() {
    const currentTime = Date.now();
    
    // Solo verificar colisiones si ha pasado el tiempo de cooldown
    if (currentTime - lastCollisionTime < COLLISION_COOLDOWN) return;
    
    for (let i = 0; i < sprites.length; i++) {
        const enemy = sprites[i];
        const dist = distance(player.x, player.y, enemy.x, enemy.y);
        
        // Umbral de colisión (ajustable según necesidad)
        if (dist < CELL_SIZE / 1.5 && !enemy.collided) {
            // Abrir la URL asociada al enemigo
            if (enemy.url) {
                window.open(enemy.url, '_blank');
            }
            
            // Activar bandera y tiempo de cooldown
            enemy.collided = true;
            lastCollisionTime = currentTime;
            
            // Retroceso al jugador
            player.x -= Math.cos(player.angle) * 20;
            player.y -= Math.sin(player.angle) * 20;
            
            break; // Salir después de una colisión
        } else if (dist > CELL_SIZE) {
            // Restablecer bandera si el jugador se aleja
            enemy.collided = false;
        }
    }
}

function movePlayer() {

    let wall;
    var xChecker = player.x + Math.cos(player.angle) * player.speedX - Math.sin(player.angle) * player.speedY;
    var yChecker = player.y + Math.sin(player.angle) * player.speedX + Math.cos(player.angle) * player.speedY;

    const cellX = Math.floor(xChecker / CELL_SIZE)
    const cellY = Math.floor(yChecker / CELL_SIZE)

    wall = map[cellY][cellX]

    if (!wall) {
        player.x += Math.cos(player.angle) * player.speedX - Math.sin(player.angle) * player.speedY
        player.y += Math.sin(player.angle) * player.speedX + Math.cos(player.angle) * player.speedY

    }
    
    // Verificar colisiones con enemigos después de mover al jugador
    checkEnemyCollisions();
}

function getVCollision(angle) {
    const right = Math.abs(Math.floor((angle - Math.PI / 2) / Math.PI) % 2)

    const firstX = right
        ? Math.floor(player.x / CELL_SIZE) * CELL_SIZE + CELL_SIZE
        : Math.floor(player.x / CELL_SIZE) * CELL_SIZE;

    const firstY = player.y + (firstX - player.x) * Math.tan(angle)

    const xA = right ? CELL_SIZE : -CELL_SIZE
    const yA = xA * Math.tan(angle)

    let idTexture = 0;
    let nextX = firstX;
    let nextY = firstY;

    while (!idTexture) {
        const cellX = right
            ? Math.floor(nextX / CELL_SIZE)
            : Math.floor(nextX / CELL_SIZE) - 1;
        const cellY = Math.floor(nextY / CELL_SIZE)

        if (outOfMapBounds(cellX, cellY)) {
            break
        }

        idTexture = map[cellY][cellX]

        if (!idTexture) {
            nextX += xA
            nextY += yA
        }
    }
    return { angle, distance: distance(player.x, player.y, nextX, nextY), idTexture, wallHit: nextY, vertical: true }
}

function getHCollision(angle) {
    const up = Math.abs(Math.floor(angle / Math.PI) % 2)

    const firstY = up
        ? Math.floor(player.y / CELL_SIZE) * CELL_SIZE
        : Math.floor(player.y / CELL_SIZE) * CELL_SIZE + CELL_SIZE;

    const firstX = player.x + (firstY - player.y) / Math.tan(angle)

    const yA = up ? -CELL_SIZE : CELL_SIZE
    const xA = yA / Math.tan(angle)

    let idTexture = 0;
    let nextX = firstX;
    let nextY = firstY;

    while (!idTexture) {
        const cellX = Math.floor(nextX / CELL_SIZE)
        const cellY = up
            ? Math.floor(nextY / CELL_SIZE) - 1
            : Math.floor(nextY / CELL_SIZE);

        if (outOfMapBounds(cellX, cellY)) {
            break
        }

        idTexture = map[cellY][cellX]

        if (!idTexture) {
            nextX += xA
            nextY += yA
        }
    }

    return { angle, distance: distance(player.x, player.y, nextX, nextY), idTexture, wallHit: nextX, vertical: false }
}

function castRay(angle) {
    const vCollision = getVCollision(angle)
    const hCollision = getHCollision(angle)

    return hCollision.distance > vCollision.distance ? vCollision : hCollision
}

function getRay() {
    const initialAngle = player.angle - FOV / 2;
    const numberOfRay = SCREEN_WIDTH;
    const angleStep = FOV / numberOfRay;

    return Array.from({ length: numberOfRay }, (_, i) => {
        const angle = initialAngle + i * angleStep;
        const ray = castRay(angle)
        return ray
    })
}

function fixFishEyes(distance, angle, playerAngle) {
    const diff = angle - playerAngle;
    return distance * Math.cos(diff);
}

function renderScene(rays) {

    context.fillStyle = COLORS.ceiling;
    context.fillRect(
        0,
        0,
        SCREEN_WIDTH,
        SCREEN_HEIGHT / 2
    )

    context.fillStyle = COLORS.floor;
    context.fillRect(
        0,
        SCREEN_HEIGHT / 2,
        SCREEN_WIDTH,
        SCREEN_HEIGHT / 2
    )

    rays.forEach((ray, i) => {

        const distance = fixFishEyes(ray.distance, ray.angle, player.angle);
        const spriteSize = 64;
        const wallHeight = (spriteSize * 2 / distance) * 277
        zBuffer[i] = distance

        var pos = parseInt(ray.wallHit / (spriteSize - 1))

        var pixelTexture = ray.wallHit - pos * (spriteSize - 1)

        context.drawImage(
            img,
            (1 - ray.vertical) * (spriteSize - 1) + pixelTexture,
            (ray.idTexture - 1) * (spriteSize),
            1,
            spriteSize,
            i,
            SCREEN_HEIGHT / 2 - wallHeight / 2,
            1,
            wallHeight
        );
    })
}

function renderMinimap(posX = 0, posY = 0, scale = 1, rays) {
    const cellSize = scale * CELL_SIZE;
    context.fillStyle = "black"
    context.fillRect(posX, posY, map[0].length * cellSize, map.length * cellSize)
    map.forEach((row, y) => {
        row.forEach((cell, x) => {
            if (cell) {
                context.fillStyle = "grey"
                context.fillRect(posX + x * cellSize, posY + y * cellSize, cellSize, cellSize)
            }
        })
    })

    context.strokeStyle = COLORS.rays;
    rays.forEach(ray => {
        context.beginPath()
        context.moveTo(player.x * scale + posX, player.y * scale + posY)
        context.lineTo(
            (player.x + Math.cos(ray.angle) * ray.distance) * scale,
            (player.y + Math.sin(ray.angle) * ray.distance) * scale,
        )
        context.closePath()
        context.stroke()
    })

    context.fillStyle = "red"
    for (let i = 0; i < sprites.length; i++) {
        sprites[i].drawSpriteMiniMap(posX, posY, scale)

    }

    context.fillStyle = "blue"
    context.fillRect(posX + player.x * scale - PLAYER_SIZE / 2, posY + player.y * scale - PLAYER_SIZE / 2, PLAYER_SIZE, PLAYER_SIZE)

    const rayLength = PLAYER_SIZE * 2;
    context.strokeStyle = "blue"
    context.beginPath()
    context.moveTo(player.x * scale + posX, player.y * scale + posY)
    context.lineTo(
        (player.x + Math.cos(player.angle) * rayLength) * scale,
        (player.y + Math.sin(player.angle) * rayLength) * scale,
    )
    context.closePath()
    context.stroke()
}

function gameLoop() {
    clearScreen()
    movePlayer()
    const rays = getRay()
    renderScene(rays)

    renderSprites()
    // DIBUJA EL MAPA
    renderMinimap(0, 0, 0.20, rays)
    drawPlayer()
}

function drawPlayer() {
    context.drawImage(imgWeapon, SCREEN_WIDTH / 2 - imgWeapon.width / 2, SCREEN_HEIGHT - imgWeapon.height)
}

function renderSprites() {
    sprites.sort(function (spr1, spr2) {
        return spr2.distance - spr1.distance;
    });

    for (let i = 0; i < sprites.length; i++) {
        sprites[i].drawSprite()

    }
}

function toRadiant(deg) {
    return (deg * Math.PI) / 180
}

setInterval(gameLoop, TICK);

//Input events
let pointerLocked = false;
// Request pointer lock when the canvas is clicked
canvas.addEventListener('click', () => {
    canvas.requestPointerLock();
});

document.addEventListener('pointerlockchange', (e) => {
    if (e.target.pointerLockElement !== canvas){
        pointerLocked = false;
    } else {
        pointerLocked = true;
    }
});

function addCapped(a, b, min, max) {
    let result = a + b;
    result = Math.max(result, min);
    result = Math.min(result, max);
    return result;
}
document.addEventListener("keydown", (e) => {
    let dSpeedX = 0;
    let dSpeedY = 0;
    if (e.key == 'w' || e.key == 'W') {
        dSpeedX = 2;
    }

    if (e.key == 's' || e.key == 'S') {
        dSpeedX = -2;
    }

    if (e.key == 'a' || e.key == 'A') {
        dSpeedY = -2;
    }

    if (e.key == 'd' || e.key == 'D') {
        dSpeedY = 2;
    }
    player.speedX = addCapped(dSpeedX,player.speedX,-2,2);
    player.speedY = addCapped(dSpeedY,player.speedY,-2,2);
})

document.addEventListener("keyup", (e) => {
    let dSpeedX = 0;
    let dSpeedY = 0;
    if (e.key == 'w' || e.key == 'W') {
        dSpeedX = -2;
    }

    if (e.key == 's' || e.key == 'S') {
        dSpeedX = 2;
    }

    if (e.key == 'a' || e.key == 'A') {
        dSpeedY = 2;
    }

    if (e.key == 'd' || e.key == 'D') {
        dSpeedY = -2;
    }
    player.speedX = addCapped(dSpeedX,player.speedX,-2,2);
    player.speedY = addCapped(dSpeedY,player.speedY,-2,2);
})



document.addEventListener("mousemove", function (e) {
    if (!pointerLocked && CAMERA_NEEDS_POINTER_LOCK) return;
    var x = e.clientX;
    var y = e.clientY;

    var w = document.width
    var h = document.height
});


canvas.addEventListener("mousemove", (e) => {
    if (pointerLocked || !CAMERA_NEEDS_POINTER_LOCK)
        player.angle = normalizeAngle(player.angle + toRadiant(e.movementX));
})
