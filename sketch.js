let trex, trexAnimation, ground, groundImage, obstacle, obs1img, obs2img, obs3img, obs4img, obs5img, obs6img, obsGrp, cldGrp, trexCollided, gameOver, gameOverImage, restart, restartImage, dieSound, jumpSound
let score = 0
let gameState = "play"

function preload() {
  trexAnimation = loadAnimation("trex1.png", "trex3.png", "trex4.png")

  groundImage = loadImage("ground2.png")

  cloudImage = loadImage("cloud.png")

  obs1img = loadImage("obstacle1.png")
  obs2img = loadImage("obstacle2.png")
  obs3img = loadImage("obstacle3.png")
  obs4img = loadImage("obstacle4.png")
  obs5img = loadImage("obstacle5.png")
  obs6img = loadImage("obstacle6.png")

  trexCollided = loadAnimation("trex_collided.png")

  gameOverImage = loadImage("gameOver.png")

  restartImage = loadImage("restart.png")

  dieSound = loadSound("die.mp3")
  jumpSound = loadSound("jump.mp3")
}

function setup() {
  createCanvas(600, 400)

  trex = createSprite(50, 200, 15, 200)
  trex.addAnimation("running", trexAnimation)
  trex.scale = 0.7

  obsGrp = new Group()
  cldGrp = new Group()

  ground = createSprite(200, 350, 400, 10)
  ground.addImage(groundImage)
  ground.velocityX = -20

  gameOver = createSprite(300, 150)
  gameOver.addImage(gameOverImage)
  gameOver.scale = 1.5
  gameOver.visible = false

  restart = createSprite(300, 190)
  restart.addImage(restartImage)
  restart.scale = 0.5
  restart.visible = false
}

function spawnClouds() {
  if (frameCount % 100 == 0) {
    cloud = createSprite(600, Math.round(random(10, 70)), 20, 30)

    cldGrp.add(cloud)

    cloud.lifetime = 300
    cloud.addImage(cloudImage)
    cloud.velocityX = -3
  }
}

function spawnObstacles() {
  if (frameCount % 90 == 0) {
    obstacle = createSprite(600, 330)
    obstacle.velocityX = -7
    obstacle.scale = 0.7

    obsGrp.add(obstacle)

    trex.depth = obstacle.depth + 1
    obstacle.lifetime = 300
    console.log("depth" + trex.depth + "," + obstacle.depth)
    let randomNum = Math.round(random(1, 6))
    // console.log("this is random num" + randomNum)
    if (randomNum == 1) {
      obstacle.addImage(obs1img)
    }

    if (randomNum == 2) {
      obstacle.addImage(obs2img)
    }

    if (randomNum == 3) {
      obstacle.addImage(obs3img)
    }

    if (randomNum == 4) {
      obstacle.addImage(obs4img)
    }

    if (randomNum == 5) {
      obstacle.addImage(obs5img)
    }

    if (randomNum == 6) {
      obstacle.addImage(obs6img)
    }

  }
}

function draw() {
  background("white")
  if (gameState == "play") {
    score = Math.round(frameCount / 100)
    // trex jumps
    if (keyDown("space") && trex.y > 270) {
      trex.velocityY = -10
      jumpSound.play()
    }

    ground.velocityX = -15
    trex.changeAnimation("running")

    // reset the ground
    if (ground.x < 0) {
      ground.x = 300
    }

    // function calling is done here
    spawnClouds()
    spawnObstacles()

    if (obsGrp.isTouching(trex)) {
      gameState = "end"
      dieSound.play()
    }
  }

  else if (gameState == "end") {
    ground.velocityX = 0
    obsGrp.setVelocityXEach(0)
    cldGrp.setVelocityXEach(0)
    obsGrp.setLifetimeEach(-1)
    cldGrp.setLifetimeEach(-1)
    trex.addAnimation("collided", trexCollided)
    trex.changeAnimation("collided")

    gameOver.visible = true
    restart.visible = true

    if (mousePressedOver(restart)) {
      location.reload(true)
    }
  }

  fill("red")
  textSize(25)
  text("Score: " + score, 20, 26)





  trex.collide(ground)

  // spare stuff
  // console.log(mouseX, mouseY)
  // console.log(frameCount)
  console.log(gameState)
  // console.log(trex.y)

  // adding gravity
  trex.velocityY = trex.velocityY + 0.5


  drawSprites()
}
